import type { Socket } from "socket.io-client";
import { Peer } from "./peer";
import { buildPcConfig } from "./configuration";
import type { IcePayload, SignalPayload } from "../types/socket";

export interface CallSession {
  peer: Peer;
  dispose: () => void;
}

/**
 * Wires a Peer to the signaling socket for one room and returns a handle.
 * The server relays offers/answers/ICE; media flows peer-to-peer.
 */
export async function startCallSession(opts: {
  socket: Socket;
  roomId: string;
  polite: boolean;
  /** Null when camera/mic are unavailable — session runs receive-only. */
  localStream: MediaStream | null;
  onRemoteStream: (stream: MediaStream) => void;
  onConnectionState: (state: RTCPeerConnectionState) => void;
  onRoute: (route: "direct" | "relay" | null) => void;
}): Promise<CallSession> {
  const { socket, roomId } = opts;

  // ICE config fetch is async — queue any signaling that arrives meanwhile
  // so a fast partner offer is never dropped.
  const queued: Array<() => void> = [];
  let peerRef: Peer | null = null;
  const onOffer = ({ sdp }: SignalPayload): void => {
    const run = () =>
      void peerRef?.receiveDescription(JSON.parse(sdp)).catch((err) => console.error("[webrtc] offer", err));
    if (peerRef) run(); else queued.push(run);
  };
  const onAnswer = ({ sdp }: SignalPayload): void => {
    const run = () =>
      void peerRef?.receiveDescription(JSON.parse(sdp)).catch((err) => console.error("[webrtc] answer", err));
    if (peerRef) run(); else queued.push(run);
  };
  const onIce = ({ candidate }: IcePayload): void => {
    const run = () => void peerRef?.addIceCandidate(candidate).catch(() => {});
    if (peerRef) run(); else queued.push(run);
  };
  socket.on("webrtc_offer", onOffer);
  socket.on("webrtc_answer", onAnswer);
  socket.on("webrtc_ice_candidate", onIce);

  const peer = new Peer(opts.polite, {
    onLocalDescription: (description) => {
      socket.emit(
        description.type === "offer" ? "webrtc_offer" : "webrtc_answer",
        { roomId, sdp: JSON.stringify(description) },
      );
    },
    onIceCandidate: (candidate) => {
      socket.emit("webrtc_ice_candidate", { roomId, candidate });
    },
    onRemoteStream: opts.onRemoteStream,
    onConnectionState: (state) => {
      opts.onConnectionState(state);
      if (state === "connected") {
        // Give ICE a moment to settle, then report the route for the UI badge.
        window.setTimeout(() => {
          void peer.routeSummary().then((route) => opts.onRoute(route));
        }, 2500);
      }
    },
  }, await buildPcConfig());

  if (opts.localStream) {
    peer.addLocalStream(opts.localStream);
  } else {
    peer.addReceiveOnly();
  }

  peerRef = peer;
  queued.splice(0).forEach((run) => run());

  return {
    peer,
    dispose() {
      socket.off("webrtc_offer", onOffer);
      socket.off("webrtc_answer", onAnswer);
      socket.off("webrtc_ice_candidate", onIce);
      peer.close();
    },
  };
}

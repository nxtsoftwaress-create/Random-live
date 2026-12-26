import { api } from "../services/api";

/**
 * ICE servers come from the backend (GET /ice-servers, authenticated) so
 * TURN credentials never ship in the frontend bundle. Cached in memory
 * until 5 minutes before the issued credentials expire. Falls back to
 * public STUN only if the fetch fails — direct P2P still works.
 */
const FALLBACK_STUN = [
  "stun:stun.cloudflare.com:3478",
  "stun:stun.l.google.com:19302",
];

let cache: { servers: RTCIceServer[]; expiresAt: number } | null = null;

export async function fetchIceServers(): Promise<RTCIceServer[]> {
  if (cache && cache.expiresAt - Date.now() > 5 * 60_000) {
    return cache.servers;
  }
  try {
    const res = await api.get<{
      iceServers: RTCIceServer[];
      expiresAt: number | null;
    }>("/ice-servers");
    const servers = res.data.iceServers?.length
      ? res.data.iceServers
      : FALLBACK_STUN.map((urls) => ({ urls }));
    cache = {
      servers,
      expiresAt: res.data.expiresAt ?? Date.now() + 10 * 60_000,
    };
    return servers;
  } catch {
    return FALLBACK_STUN.map((urls) => ({ urls }));
  }
}

export async function buildPcConfig(): Promise<RTCConfiguration> {
  return {
    iceServers: await fetchIceServers(),
    iceCandidatePoolSize: 4,
  };
}

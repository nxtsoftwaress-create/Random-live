import type { Socket } from "socket.io";
import { logger } from "../utils/logger.js";
import { captureError } from "../config/sentry.js";

/**
 * Socket.IO does not await event handlers, so a rejected promise inside an
 * async handler is an unhandled rejection → Node exits with status 1. This
 * registers handlers through a catch-all so a bad frame can only ever fail
 * that one request, never the whole instance.
 *
 * (Local emit of socket_error on purpose: importing socket.ts here would make
 * the websocket module graph circular.)
 */
// Per-socket event bucket: 60 events / 10s across all events. Chat has its
// own tighter flood limit; this stops generic event spam (typing, signaling).
const buckets = new Map<string, { count: number; windowStart: number; warned: boolean }>();
const BUCKET_LIMIT = 60;
const BUCKET_WINDOW_MS = 10_000;

function overBucket(socket: Socket): boolean {
  const now = Date.now();
  let b = buckets.get(socket.id);
  if (!b || now - b.windowStart >= BUCKET_WINDOW_MS) {
    b = { count: 0, windowStart: now, warned: false };
    buckets.set(socket.id, b);
    if (typeof socket.once === "function") socket.once("disconnect", () => buckets.delete(socket.id));
  }
  b.count += 1;
  if (b.count <= BUCKET_LIMIT) return false;
  if (!b.warned) {
    b.warned = true;
    try {
      socket.emit("socket_error", { code: "rate_limited", message: "Too many events, slow down" });
    } catch { /* socket gone */ }
  }
  return true;
}

export function onSafe<Args extends unknown[]>(
  socket: Socket,
  event: string,
  handler: (...args: Args) => unknown,
): void {
  socket.on(event, (...args: Args) => {
    if (overBucket(socket)) return;
    Promise.resolve()
      .then(() => handler(...args))
      .catch((err: unknown) => {
        logger.error({ err, event, userId: socket.data.user?.id }, "socket handler failed");
        captureError(err, { socketEvent: event });
        try {
          socket.emit("socket_error", {
            code: "internal",
            message: "Something went wrong, please try again",
          });
        } catch {
          /* socket already gone */
        }
      });
  });
}

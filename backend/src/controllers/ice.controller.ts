import { createHmac } from "node:crypto";
import type { Response } from "express";
import { env } from "../config/env.js";
import type { AuthedRequest } from "../middleware/auth.js";
import { unauthorized } from "../utils/errors.js";

/**
 * GET /api/v1/ice-servers — authenticated.
 * TURN credentials are issued here, never shipped in the frontend bundle.
 * With TURN_SHARED_SECRET set (coturn use-auth-secret), credentials are
 * ephemeral: username "<expiryUnix>:<userId>", credential HMAC-SHA1, 1h TTL.
 * Without it, falls back to the static backend TURN env for one transition.
 */
export async function getIceServers(req: AuthedRequest, res: Response): Promise<void> {
  if (!req.user) throw unauthorized();

  const iceServers: Array<{ urls: string[]; username?: string; credential?: string }> =
    env.stunServers.map((urls) => ({ urls: [urls] }));

  let expiresAt: number | null = null;
  if (env.turn) {
    const urls = env.turn.url.split(",").map((s) => s.trim()).filter(Boolean);
    if (env.TURN_SHARED_SECRET) {
      const expiry = Math.floor(Date.now() / 1000) + 3600;
      const username = `${expiry}:${req.user.id}`;
      const credential = createHmac("sha1", env.TURN_SHARED_SECRET)
        .update(username)
        .digest("base64");
      iceServers.push({ urls, username, credential });
      expiresAt = expiry * 1000;
    } else if (env.turn.username) {
      iceServers.push({ urls, username: env.turn.username, credential: env.turn.credential });
    }
  }

  res.json({ iceServers, expiresAt });
}

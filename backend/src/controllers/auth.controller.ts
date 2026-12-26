import { randomBytes, timingSafeEqual } from "node:crypto";
import type { Response } from "express";
import { createGuest, rotateRefreshToken, getUserById } from "../services/auth.service.js";
import type { AuthedRequest } from "../middleware/auth.js";
import { AppError, unauthorized } from "../utils/errors.js";

/**
 * Refresh token lives in an httpOnly cookie, never in JS-readable storage.
 * Frontend and API are cross-site, so the cookie is SameSite=None; Secure,
 * which makes the CSRF double-submit check on /refresh mandatory.
 *
 * Transition: responses still include refreshToken and /refresh still
 * accepts it in the body, so cached old frontends keep working for one
 * deploy. Remove both once the cookie frontend is fully live.
 */
const REFRESH_COOKIE = "rl_refresh";
const CSRF_COOKIE = "rl_csrf";
const COOKIE_PATH = "/api/v1/auth";
const MAX_AGE = 30 * 24 * 3600;

function setAuthCookies(res: Response, refreshToken: string): string {
  const csrf = randomBytes(32).toString("hex");
  const base = `Path=${COOKIE_PATH}; Secure; SameSite=None; Max-Age=${MAX_AGE}`;
  res.append("Set-Cookie", `${REFRESH_COOKIE}=${encodeURIComponent(refreshToken)}; HttpOnly; ${base}`);
  res.append("Set-Cookie", `${CSRF_COOKIE}=${csrf}; ${base}`);
  return csrf;
}

function clearAuthCookies(res: Response): void {
  const base = `Path=${COOKIE_PATH}; Secure; SameSite=None; Max-Age=0`;
  res.append("Set-Cookie", `${REFRESH_COOKIE}=; HttpOnly; ${base}`);
  res.append("Set-Cookie", `${CSRF_COOKIE}=; ${base}`);
}

function readCookie(req: AuthedRequest, name: string): string | null {
  const raw = req.headers.cookie ?? "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) {
      try {
        return decodeURIComponent(v.join("="));
      } catch {
        return null;
      }
    }
  }
  return null;
}

function csrfOk(req: AuthedRequest): boolean {
  const header = req.headers["x-csrf-token"];
  const cookie = readCookie(req, CSRF_COOKIE);
  if (typeof header !== "string" || !cookie) return false;
  const a = Buffer.from(header);
  const b = Buffer.from(cookie);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** POST /api/v1/auth/guest */
export async function postGuest(_req: AuthedRequest, res: Response): Promise<void> {
  const { user, tokens } = await createGuest();
  const csrfToken = setAuthCookies(res, tokens.refreshToken);
  res.status(201).json({ user, ...tokens, csrfToken });
}

/** POST /api/v1/auth/refresh */
export async function postRefresh(req: AuthedRequest, res: Response): Promise<void> {
  const cookieToken = readCookie(req, REFRESH_COOKIE);
  const bodyToken =
    typeof (req.body as { refreshToken?: unknown })?.refreshToken === "string"
      ? ((req.body as { refreshToken: string }).refreshToken)
      : null;

  // Cookie path is the real one and requires CSRF proof. Body path is the
  // one-deploy transition for cached old frontends.
  const refreshToken = cookieToken ?? bodyToken;
  if (!refreshToken) throw unauthorized("Missing refresh token");
  if (cookieToken && !csrfOk(req)) {
    throw new AppError(403, "csrf_failed", "CSRF check failed");
  }

  const { user, tokens } = await rotateRefreshToken(refreshToken);
  const csrfToken = setAuthCookies(res, tokens.refreshToken);
  res.json({ user, ...tokens, csrfToken });
}

/**
 * GET /api/v1/auth/csrf — returns the CSRF token matching the cookie.
 * Safe cross-site: CORS only lets our own origin read the response, and a
 * cross-site form/fetch cannot set the x-csrf-token header it protects.
 * Needed after page reload, when the in-memory token is gone.
 */
export async function getCsrf(req: AuthedRequest, res: Response): Promise<void> {
  let csrf = readCookie(req, CSRF_COOKIE);
  if (!csrf) {
    csrf = randomBytes(32).toString("hex");
    res.append(
      "Set-Cookie",
      `${CSRF_COOKIE}=${csrf}; Path=${COOKIE_PATH}; Secure; SameSite=None; Max-Age=${MAX_AGE}`,
    );
  }
  res.json({ csrfToken: csrf });
}

/** POST /api/v1/auth/logout */
export async function postLogout(_req: AuthedRequest, res: Response): Promise<void> {
  clearAuthCookies(res);
  res.status(204).send();
}

/** GET /api/v1/auth/me */
export async function getMe(req: AuthedRequest, res: Response): Promise<void> {
  if (!req.user) throw unauthorized();
  const user = await getUserById(req.user.id);
  if (!user) throw unauthorized("Unknown user");
  res.json({ user });
}

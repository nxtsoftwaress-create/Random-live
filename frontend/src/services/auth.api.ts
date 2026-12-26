import axios from "axios";
import type { PublicUser } from "../types/user";
import { useAuthStore } from "../store/auth.store";

/** Raw client (no interceptors) — used for the refresh call itself. */
const raw = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api/v1",
  withCredentials: true, // httpOnly refresh cookie must ride along
  // Generous: the first call of a visit may be waking a sleeping instance
  // (cold start 20–40s); keepAlive covers the common case, this covers the rest.
  timeout: 30_000,
});

export interface TokenResponse {
  user: PublicUser;
  accessToken: string;
  csrfToken: string | null;
  expiresIn: number;
}

export async function createGuest(): Promise<TokenResponse> {
  try {
    const res = await raw.post<TokenResponse>("/auth/guest");
    return res.data;
  } catch (err) {
    // One retry on network/timeout errors (no response): the first attempt may
    // have hit a cold instance mid-wake. Guest creation is safe to repeat.
    if (axios.isAxiosError(err) && !err.response) {
      const res = await raw.post<TokenResponse>("/auth/guest");
      return res.data;
    }
    throw err;
  }
}

/** Refresh via httpOnly cookie + CSRF double-submit header. No token in JS. */
export async function refreshTokens(): Promise<TokenResponse> {
  let csrf = useAuthStore.getState().csrfToken;
  if (!csrf) {
    const res = await raw.get<{ csrfToken: string }>("/auth/csrf");
    csrf = res.data.csrfToken;
  }
  const res = await raw.post<TokenResponse>(
    "/auth/refresh",
    {},
    { headers: csrf ? { "x-csrf-token": csrf } : {} },
  );
  return res.data;
}

export async function logoutRequest(): Promise<void> {
  await raw.post("/auth/logout").catch(() => {});
}

/**
 * Attempts a token refresh. Safe to call concurrently.
 *
 * If the refresh fails because the server no longer knows this guest (the
 * backend runs in memory mode, so a restart or redeploy wipes every user), we
 * silently register a new guest instead of logging out. The old behaviour
 * bounced people to the landing page from the middle of a chat — which looked
 * like the whole app was broken.
 */
export async function tryRefreshAuth(): Promise<boolean> {
  const { user, setSession, logout } = useAuthStore.getState();

  try {
    const res = await refreshTokens();
    setSession(res.user, res.accessToken, res.csrfToken);
    return true;
  } catch {
    /* fall through to guest re-entry (guests only) */
  }

  // Nothing to heal: a first-time visitor has no session to recover.
  if (!user) return false;

  // Registered accounts cannot be re-created silently — they must sign in.
  if (!user.isGuest) {
    logout();
    return false;
  }

  try {
    const fresh = await createGuest();
    setSession(fresh.user, fresh.accessToken, fresh.csrfToken);
    return true;
  } catch {
    logout();
    return false;
  }
}

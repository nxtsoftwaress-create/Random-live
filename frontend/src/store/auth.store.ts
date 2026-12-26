import { create } from "zustand";
import type { PublicUser } from "../types/user";

const AUTH_KEY = "rl.auth";
const AGREED_KEY = "rl.agreed";

/**
 * Refresh token is an httpOnly cookie — never in JS or localStorage.
 * Only the (non-secret) user profile persists; access + CSRF tokens are
 * memory-only and restored on reload via silent cookie refresh.
 */
interface AuthState {
  user: PublicUser | null;
  accessToken: string | null;
  csrfToken: string | null;
  agreedToTerms: boolean;
  hydrate: () => void;
  setSession: (user: PublicUser, accessToken: string, csrfToken: string | null) => void;
  setUser: (user: PublicUser) => void;
  agree: () => void;
  clearTokens: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  csrfToken: null,
  agreedToTerms: false,

  hydrate: () => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { user: PublicUser | null };
        set({ user: parsed.user ?? null });
        // Scrub legacy token fields written by older builds.
        localStorage.setItem(AUTH_KEY, JSON.stringify({ user: parsed.user ?? null }));
      }
      set({ agreedToTerms: localStorage.getItem(AGREED_KEY) === "true" });
    } catch {
      /* corrupted storage — start fresh */
    }
  },

  setSession: (user, accessToken, csrfToken) => {
    set({ user, accessToken, csrfToken });
    localStorage.setItem(AUTH_KEY, JSON.stringify({ user }));
  },

  setUser: (user) => {
    set({ user });
    localStorage.setItem(AUTH_KEY, JSON.stringify({ user }));
  },

  agree: () => {
    set({ agreedToTerms: true });
    localStorage.setItem(AGREED_KEY, "true");
  },

  clearTokens: () => {
    set({ user: null, accessToken: null, csrfToken: null });
    localStorage.removeItem(AUTH_KEY);
  },

  logout: () => {
    set({ user: null, accessToken: null, csrfToken: null });
    localStorage.removeItem(AUTH_KEY);
  },
}));

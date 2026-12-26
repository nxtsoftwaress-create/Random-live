import ReactDOM from "react-dom/client";
import { useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import App from "./App";
import "./index.css";
import { useAuthStore } from "./store/auth.store";
import { useSettingsStore } from "./store/settings.store";
import { startKeepAlive } from "./services/keepalive";
import { applyRouteSeo } from "./seo/routeMeta";
import * as Sentry from "@sentry/react";
import { tryRefreshAuth } from "./services/auth.api";

// Env-gated error tracking; no DSN = off. DSNs are public identifiers.
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.1,
  });
}

// Hydrate persisted state before first render.
useAuthStore.getState().hydrate();
// Access token is memory-only: restore session via httpOnly refresh cookie.
if (useAuthStore.getState().user) void tryRefreshAuth();
useSettingsStore.getState().hydrate();

// Wake the API (free instance sleeps) while the user reads the landing page.
startKeepAlive();

/** Keeps <title>/meta in sync with the active route. Must live inside the router. */
function RouteSeo(): null {
  const { pathname } = useLocation();
  useEffect(() => {
    applyRouteSeo(pathname);
  }, [pathname]);
  return null;
}

// No StrictMode: media + WebRTC effects must not double-invoke in dev.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <Sentry.ErrorBoundary
    fallback={
      <div style={{ padding: 32, color: "#fff", fontFamily: "system-ui" }}>
        Something went wrong. Please reload the page.
      </div>
    }
  >
    <BrowserRouter>
      <RouteSeo />
      <App />
    </BrowserRouter>
  </Sentry.ErrorBoundary>,
);

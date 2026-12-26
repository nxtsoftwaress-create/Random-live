import * as Sentry from "@sentry/node";

/**
 * Env-gated error tracking. No SENTRY_DSN = Sentry stays off with zero
 * behaviour change. Never attach chat bodies or user content to events.
 */
export function initSentry(): void {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    environment: process.env.NODE_ENV ?? "development",
    tracesSampleRate: 0.1,
  });
}

export function captureError(err: unknown, tags?: Record<string, string>): void {
  if (!process.env.SENTRY_DSN) return;
  Sentry.captureException(err, tags ? { tags } : undefined);
}

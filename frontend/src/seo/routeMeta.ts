/**
 * Per-route document metadata (title / description / Open Graph / canonical).
 *
 * The app is a client-rendered SPA, so this runs on first paint and on every
 * navigation. It only ever *updates* tags it owns — the old implementation
 * wiped every <meta> in <head>, including the viewport tag, which broke layout
 * on mobile.
 */

import { findArticle } from "../content/articles";

const BASE_URL = "https://random-live.vercel.app";

interface RouteMeta {
  title: string;
  description: string;
}

const DEFAULT_META: RouteMeta = {
  title: "Random Live — Meet people. Talk. Connect.",
  description:
    "Meet people through one-to-one random video and text chat. Matched in seconds, no signup needed. 18+.",
};

const ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: "Free Random Video Chat with Strangers | Random Live",
    description:
      "Start a one-to-one random video chat with strangers in your browser. Free, no signup, matched in seconds. 18+.",
  },
  "/safety": {
    title: "Video Chat Safety, Privacy & Reporting | Random Live",
    description:
      "Age requirements, reporting, blocking and moderation on Random Live — plus how little data we keep by design.",
  },
  "/guest": {
    title: "Start Video Chat as Guest — No Signup | Random Live",
    description:
      "Instant guest access: no account, no email, no verification. Full features with a temporary anonymous profile.",
  },
  "/permissions": {
    title: "Camera & Microphone Check | Random Live",
    description:
      "Check your camera and microphone before your first random video chat. Text chat works without devices.",
  },
  "/preferences": {
    title: "Chat Preferences — Language & Interests | Random Live",
    description:
      "Pick video or text chat, your language and interests so Random Live can match you with someone compatible.",
  },
  "/matchmaking": {
    title: "Finding Your Match | Random Live",
    description: "Random Live is matching you with someone. Matching widens after ten seconds so you are never stuck.",
  },
  "/live": {
    title: "Live Video Chat | Random Live",
    description: "You are in a live random chat on Random Live. Skip, mute or end at any time.",
  },
  "/how-it-works": {
    title: "How Random Live Works — Matching, Video & Moderation",
    description:
      "How matching, peer-to-peer video, filters, reporting and moderation work on Random Live, explained in plain English.",
  },
  "/about": {
    title: "About Random Live — Who Runs It and Why",
    description:
      "Random Live is a small, independently run random video and text chat service for adults. Who maintains it, how it is funded, and its principles.",
  },
  "/guides": {
    title: "Random Chat Guides — Safety, Icebreakers & Language Practice",
    description:
      "Practical guides for one-to-one random video chat: staying safe, icebreaker questions, etiquette and language practice.",
  },
  "/privacy": {
    title: "Privacy Policy | Random Live",
    description:
      "What Random Live stores, what it never records, how cookies and advertising work, and how to have your data removed.",
  },
  "/terms": {
    title: "Terms of Use | Random Live",
    description:
      "The rules for using Random Live: age requirement, acceptable behaviour, moderation and the limits of the service.",
  },
  "/contact": {
    title: "Contact & Report a Problem | Random Live",
    description:
      "How to reach the Random Live team about a bug, a safety report, a privacy request or an advertising question.",
  },
};

// Routes that should not be indexed: in-call and in-flow views, plus /guest,
// which redirects any visitor who has not accepted the rules to /safety (a
// crawler always is), so indexing it only produces a "page with redirect".
const NOINDEX_ROUTES = new Set([
  "/live",
  "/matchmaking",
  "/permissions",
  "/preferences",
  "/guest",
]);

function setMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

export function applyRouteSeo(rawPathname: string): void {
  // `/safety/` and `/safety` are the same page: one canonical, one meta entry.
  const pathname =
    rawPathname.length > 1 ? rawPathname.replace(/\/+$/, "") : rawPathname;
  // Guide articles are looked up from the content module so each one gets its
  // own title/description without duplicating the list here.
  const article = ROUTES[pathname] ? undefined : findArticle(pathname);
  const meta: RouteMeta = ROUTES[pathname] ??
    (article ? { title: article.title, description: article.description } : DEFAULT_META);
  const url = `${BASE_URL}${pathname === "/" ? "/" : pathname}`;

  document.title = meta.title;
  setMeta("name", "description", meta.description);
  setMeta("property", "og:site_name", "Random Live");
  setMeta("property", "og:locale", "en_US");
  setMeta("property", "og:title", meta.title);
  setMeta("property", "og:description", meta.description);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", `${BASE_URL}/og-image.png`);
  setMeta("property", "og:image:width", "1200");
  setMeta("property", "og:image:height", "630");
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:image", `${BASE_URL}/og-image.png`);
  setMeta("name", "twitter:title", meta.title);
  setMeta("name", "twitter:description", meta.description);
  setMeta("name", "robots", NOINDEX_ROUTES.has(pathname) ? "noindex,follow" : "index,follow");
  setCanonical(url);
}

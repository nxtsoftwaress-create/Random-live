import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { ARTICLES, SITE_URL, type Article } from "./src/content/articles";
import { OG_IMAGE_BASE64 } from "./src/seo/ogImage";

const PUBLISHER_RE = /ca-pub-\d{16}/;

/**
 * Google AdSense wiring that must happen at build time:
 *  - the account meta tag Google checks during site verification, and
 *  - ads.txt, which ad buyers read to authorize this publisher.
 *
 * index.html already declares the publisher, so its tags are never duplicated;
 * with no publisher id at all the build stays byte-identical to a
 * non-monetized one.
 */
function adsensePlugin(clientId: string): Plugin {
  return {
    name: "adsense",
    transformIndexHtml(html) {
      if (!clientId) return html;
      return {
        html,
        tags: [
          ...(html.includes('name="google-adsense-account"')
            ? []
            : [
                {
                  tag: "meta",
                  attrs: { name: "google-adsense-account", content: clientId },
                  injectTo: "head" as const,
                },
              ]),
          ...(html.includes("pagead2.googlesyndication.com")
            ? []
            : [
                {
                  tag: "link",
                  attrs: { rel: "preconnect", href: "https://pagead2.googlesyndication.com" },
                  injectTo: "head" as const,
                },
              ]),
        ],
      };
    },
    closeBundle() {
      if (!clientId) return;
      // ads.txt wants the bare `pub-…` id, not the `ca-` prefix.
      const publisher = clientId.replace(/^ca-/, "");
      try {
        writeFileSync(
          fileURLToPath(new URL("./dist/ads.txt", import.meta.url)),
          `google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`,
        );
      } catch {
        /* no dist output (dev server) — nothing to write */
      }
    },
  };
}

interface StaticPage {
  /** Path inside dist without a leading slash. */
  path: string;
  title: string;
  description: string;
  /** Crawler-visible HTML for the page body (outside of the React app). */
  body?: string;
  /** Populates Article structured data. */
  updated?: string;
  /** Visible Q&A on the page; emitted as FAQPage structured data. */
  faq?: { q: string; a: string }[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Text of one article as plain semantic HTML. Google (and AdSense reviewers)
 * get the publisher content before any JavaScript runs.
 */
function articleBody(article: Article): string {
  const parts: string[] = [
    `<h1>${escapeHtml(article.heading)}</h1>`,
    `<p>${escapeHtml(article.intro)}</p>`,
  ];
  for (const section of article.sections) {
    parts.push(`<h2>${escapeHtml(section.heading)}</h2>`);
    for (const paragraph of section.paragraphs) parts.push(`<p>${escapeHtml(paragraph)}</p>`);
    if (section.bullets && section.bullets.length > 0) {
      parts.push(
        `<ul>${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`,
      );
    }
  }
  if (article.faq) {
    for (const item of article.faq) {
      parts.push(`<h3>${escapeHtml(item.q)}</h3>`, `<p>${escapeHtml(item.a)}</p>`);
    }
  }
  return parts.join("\n");
}

function guideIndexBody(): string {
  const guides = ARTICLES.filter((a) => a.kind === "guide");
  const links = guides
    .map(
      (g) =>
        `<li><a href="${SITE_URL}/${g.slug}">${escapeHtml(g.heading)}</a> — ${escapeHtml(
          g.description,
        )}</li>`,
    )
    .join("");
  return [
    "<h1>Getting more out of random chat</h1>",
    "<p>Practical guides on staying safe, avoiding scams, making friends, keeping a conversation going, practising a language with strangers, and fixing camera or microphone problems in one-to-one random chat.</p>",
    `<ul>${links}</ul>`,
    `<p><a href="${SITE_URL}/how-it-works">How Random Live works</a> · <a href="${SITE_URL}/safety">Safety and community rules</a></p>`,
  ].join("\n");
}


/**
 * Homepage body for crawlers and reviewers. The React landing page replaces
 * this on boot; the text mirrors what a visitor sees below the hero, so the
 * prerendered copy and the rendered page tell the same story.
 */
function homeBody(): string {
  const guides = ARTICLES.filter((a) => a.kind === "guide");
  const featured = guides
    .slice(0, 6)
    .map(
      (g) =>
        `<li><a href="${SITE_URL}/${g.slug}">${escapeHtml(g.heading)}</a> — ${escapeHtml(g.description)}</li>`,
    )
    .join("");
  return [
    "<h1>Meet people. Talk. Connect.</h1>",
    "<p>Random Live is a free one-to-one random video and text chat service for adults. You read the community rules, confirm you are 18 or older, continue as a guest — no account, no email, no phone number — and the matchmaker pairs you with one other person who is waiting to talk at the same time. Video and audio travel directly between the two browsers, so conversations are not recorded on our side. Pressing Next ends the conversation and finds someone new; pressing End stops altogether.</p>",
    "<h2>How matching works</h2>",
    "<p>When you start a search you enter a waiting queue for the mode you picked, video or text. Filters are optional and mutual: language, interests, a chat topic, a country or an age range only pair you with someone whose choices fit yours, and shared interests rank a pair higher. If the queue is small, the search widens after about ten seconds rather than leaving you waiting forever, and people who have waited longest are prioritised. Two people who met recently are not immediately matched again, so Next always means a genuinely new conversation.</p>",
    "<h2>Who Random Live is for</h2>",
    "<p>It is for adults who want a real conversation without a feed, a follower count or a profile to maintain: language learners practising with native speakers, people in a new city or a quiet house, the curious, the shy, and anyone who misses the early internet's habit of talking to strangers. It is not a dating app, not a place to promote a business or recruit, and not a substitute for professional support if loneliness is weighing on you. Our guides cover each of those honestly.</p>",
    "<h2>Safety, stated plainly</h2>",
    "<p>The service is 18+ and age is self-declared at the safety screen; we do not demand identity documents from guests and will not pretend a checkbox is verification. Chat messages pass a filter that blocks links and abusive terms. Every call has a report button that sends the category and session reference to the server for the maintainer to review, and leaving is always one tap with no explanation owed. Video is peer-to-peer and never watched or recorded by us, which also means moderation is not live — the safety page explains exactly what that means and how to protect yourself.</p>",
    "<h2>Guides worth reading before your first call</h2>",
    `<ul>${featured}</ul>`,
    `<p><a href="${SITE_URL}/guides">Browse all guides</a> · <a href="${SITE_URL}/how-it-works">How Random Live works</a> · <a href="${SITE_URL}/about">About Random Live</a> · <a href="${SITE_URL}/safety">Safety and community rules</a> · <a href="${SITE_URL}/privacy">Privacy</a> · <a href="${SITE_URL}/terms">Terms</a> · <a href="${SITE_URL}/contact">Contact</a></p>`,
    "<h2>Common questions</h2>",
    "<h3>Is Random Live free?</h3>",
    "<p>Yes. Chat is free with no account and no paid tier. Advertising on content pages covers the running costs; ads are not placed inside calls.</p>",
    "<h3>Do I need a camera?</h3>",
    "<p>No. Text chat works without camera or microphone, and many people prefer it. Video is there when you want it.</p>",
    "<h3>Can the other person record me?</h3>",
    "<p>We never record video or audio, but no website can stop someone photographing their own screen. Treat a random chat like a public room and never share anything you would not want repeated.</p>",
    "<h3>What if a conversation goes wrong?</h3>",
    "<p>End the call — leaving needs no reason — and use the report button so the session reference is captured for review. For threats or anything illegal, contact your local police as well.</p>",
  ].join("\n");
}

const SAFETY_FAQ = [
  {
    q: "Is my age verified on Random Live?",
    a: "No. The service is 18+ and age is self-declared on the safety screen. We do not collect identity documents from guests, and a confirmation screen is not verification. If you believe you have been matched with someone under 18, end the call immediately and report it.",
  },
  {
    q: "Are calls recorded or watched by moderators?",
    a: "No. Video and audio travel directly between the two browsers and are not recorded, stored or watched by Random Live. That also means nobody monitors calls live and there is no recording to review afterwards.",
  },
  {
    q: "What happens when I report someone?",
    a: "The report sends the category, your optional note and the session reference to the server, where it is logged for the maintainer to review. The site is run by one person, so review is not instant. Guest sessions that break the rules can be banned.",
  },
  {
    q: "Can the other person record or screenshot me?",
    a: "We never record video or audio, but no website can stop someone photographing their own screen. Recording or screenshots without consent break the rules; treat a random chat like a public room and never share anything you would not want repeated.",
  },
  {
    q: "What should I do if a conversation feels unsafe?",
    a: "End the call — leaving is one tap, needs no explanation and carries no penalty — then use the report button so the session reference is captured for review. For threats, extortion or anything illegal, contact your local police as well.",
  },
];

/** Safety page body: the rules and limits, visible before any JavaScript. */
function safetyBody(): string {
  return [
    "<h1>Safety and community rules</h1>",
    "<p>Random Live is a one-to-one random video and text chat service for adults aged 18 and over. Before entering, everyone reads these rules and confirms their age. Age is self-declared — we do not collect identity documents from guests, and we will not claim a confirmation screen is verification. If you believe you have been matched with someone under 18, end the call immediately and report it.</p>",
    "<h2>The rules</h2>",
    "<ul><li>No harassment, hate speech or bullying.</li><li>No sexual content or nudity.</li><li>No threats, violence or illegal activity.</li><li>No scams, spam or impersonation.</li><li>No recording or screenshots of another person without their consent.</li></ul>",
    "<h2>What the site does</h2>",
    "<p>Chat messages pass through a filter before delivery: links are blocked and a set of abusive terms is rejected. Every call has a report button; submitting a report sends the category, your optional note and the session reference to the server, where it is logged for the maintainer to review. Guest sessions that break the rules can be banned. The matchmaker avoids immediately re-matching you with a recent partner, so ending a call and pressing Next gives you a genuinely different person.</p>",
    "<h2>What the site cannot do</h2>",
    "<p>Video and audio travel directly between the two browsers and are not recorded, stored or watched by Random Live. That protects your privacy, and it also means nobody is monitoring calls live and there is no recording to review afterwards. The site is run by one person, so report review is not instant and there is no 24-hour moderation team. Your fastest protection is always the End button: leaving is one tap, needs no explanation, and carries no penalty.</p>",
    "<h2>Protecting yourself</h2>",
    "<p>Share opinions and stories freely; share findable facts — full name, neighbourhood, school, employer, phone number, social handles — slowly or never. Check what your camera shows behind you, use headphones, and assume anything on screen could be screenshotted. Be suspicious of anyone who pushes you to move to another platform quickly, sends links, or asks for money, gift cards or verification codes: those are the standard scam scripts, covered in detail in our guides.</p>",
    "<h2>Reporting, step by step</h2>",
    "<p>During a call, open the report button and pick the category that fits — harassment, sexual content, threats, scam or spam, or a suspected minor — and add a short note if it helps. Submitting sends the category, your note and the session reference to the server, where the report is logged for the maintainer to review; you see a real confirmation, or a real error if it did not send. Because video is peer-to-peer and never recorded, a report cannot attach a recording: the session reference is what lets the maintainer find and ban a guest session that broke the rules. Reporting does not tell the other person who reported them, and it never obliges you to stay in the call — end first, report second, in whichever order feels safer.</p>",
    "<h2>If something goes wrong</h2>",
    "<p>For nudity, harassment or pressure: end the call and report it; you owe nobody a warning or an explanation. For a scam attempt — a crypto pitch, a gift-card request, a link you are pushed to open, a threat to share a recording unless you pay — do not pay, do not open the link, and do not move to another app to continue the conversation; end, report, and read the scam guide below, which walks through each script. For threats, extortion, or any sign a minor is involved, end the call, report it here, and contact your local police or a child-safety hotline in your country as well — a one-person website is not a substitute for them. If a conversation leaves you shaken, it is fine to stop for the day; the healthy-boundaries guide covers knowing when to log off.</p>",
    "<h2>Common safety questions</h2>",
    ...SAFETY_FAQ.flatMap((item) => [`<h3>${item.q}</h3>`, `<p>${item.a}</p>`]),
    `<p><a href="${SITE_URL}/guides/random-video-chat-safety">Random video chat safety checklist</a> · <a href="${SITE_URL}/guides/avoiding-scams-in-random-chat">Avoiding scams in random chat</a> · <a href="${SITE_URL}/guides/privacy-in-random-chat">Privacy in random chat</a> · <a href="${SITE_URL}/contact">Contact and report a problem</a> · <a href="${SITE_URL}/privacy">Privacy policy</a> · <a href="${SITE_URL}/terms">Terms of use</a></p>`,
  ].join("\n");
}

/**
 * Search engines and reviewers get the shell before any JavaScript runs, so a
 * client-side <title> update is invisible to them. For each public content
 * page emit a static copy of the built shell with the head rewritten and the
 * article text in #root (React replaces it once the app boots).
 */
const STATIC_PAGES: StaticPage[] = [
  {
    path: "safety",
    title: "Video Chat Safety, Privacy & Reporting | Random Live",
    description:
      "Age requirements, reporting, blocking and moderation on Random Live — plus how little data we keep by design.",
    body: safetyBody(),
    faq: SAFETY_FAQ,
    updated: "2027-01-02",
  },
  {
    path: "guides",
    title: "Random Chat Guides — Safety, Icebreakers & Language Practice",
    description:
      "Practical guides for one-to-one random video chat: staying safe, icebreaker questions, etiquette and language practice.",
    body: guideIndexBody(),
  },
  ...ARTICLES.map((article) => ({
    path: article.slug,
    title: article.title,
    description: article.description,
    body: articleBody(article),
    updated: article.updated,
  })),
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setMetaTag(
  html: string,
  attr: "name" | "property",
  key: string,
  value: string,
): string {
  const pattern = new RegExp(`<meta\\s+${attr}="${escapeRegExp(key)}"\\s+content="[^"]*"`);
  return html.replace(pattern, `<meta ${attr}="${key}" content="${value}"`);
}

function writeStaticPages(): void {
  let shell: string;
  try {
    shell = readFileSync(fileURLToPath(new URL("./dist/index.html", import.meta.url)), "utf8");
  } catch {
    return; // no build output — nothing to prerender
  }

  for (const page of STATIC_PAGES) {
    const url = `${SITE_URL}/${page.path}`;
    let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
    html = setMetaTag(html, "name", "description", page.description);
    html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`);
    html = setMetaTag(html, "property", "og:url", url);
    html = setMetaTag(html, "property", "og:title", page.title);
    html = setMetaTag(html, "property", "og:description", page.description);
    html = setMetaTag(html, "name", "twitter:title", page.title);
    html = setMetaTag(html, "name", "twitter:description", page.description);

    if (page.body) {
      html = html.replace('<div id="root"></div>', `<div id="root">\n${page.body}\n</div>`);
      const structuredData = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: page.title,
        description: page.description,
        dateModified: page.updated,
        inLanguage: "en",
        mainEntityOfPage: url,
        publisher: { "@type": "Organization", name: "Random Live", url: SITE_URL },
      });
      let headExtra = `<script type="application/ld+json">${structuredData}</script>`;
      if (page.faq && page.faq.length > 0) {
        const faqData = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        });
        headExtra += `\n<script type="application/ld+json">${faqData}</script>`;
      }
      html = html.replace("</head>", `${headExtra}\n</head>`);
    }

    const dir = fileURLToPath(new URL(`./dist/${page.path}`, import.meta.url));
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/index.html`, html);
    } catch {
      /* read-only or missing dist — skip */
    }
  }

  // Social share image: embedded base64 (text-only push route), written
  // as a real PNG here so og:image / twitter:image resolve live.
  try {
    writeFileSync(
      fileURLToPath(new URL("./dist/og-image.png", import.meta.url)),
      Buffer.from(OG_IMAGE_BASE64, "base64"),
    );
  } catch {
    /* read-only or missing dist — skip */
  }

  // Homepage last: static pages above are derived from the bare shell, so
  // filling #root here cannot leak homepage copy into guide pages.
  try {
    const home = shell.replace(
      '<div id="root"></div>',
      `<div id="root">\n${homeBody()}\n</div>`,
    );
    writeFileSync(fileURLToPath(new URL("./dist/index.html", import.meta.url)), home);
  } catch {
    /* read-only or missing dist — skip */
  }
}

const indexHtml = (() => {
  try {
    return readFileSync(fileURLToPath(new URL("./index.html", import.meta.url)), "utf8");
  } catch {
    return "";
  }
})();

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Env wins, then whatever index.html already declares — one publisher id for
  // the page, the ad units and ads.txt.
  const fromEnv = (env.VITE_ADSENSE_CLIENT_ID ?? "").trim();
  const fromHtml = indexHtml.match(PUBLISHER_RE)?.[0] ?? "";
  const validClientId = PUBLISHER_RE.test(fromEnv) ? fromEnv : fromHtml;

  return {
    plugins: [
      react(),
      adsensePlugin(validClientId),
      { name: "static-seo-pages", closeBundle: writeStaticPages },
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      port: 5173,
      proxy: {
        "/api": { target: "http://localhost:5000", changeOrigin: true },
        "/socket.io": { target: "http://localhost:5000", ws: true },
      },
    },
    build: {
      sourcemap: true,
    },
  };
});

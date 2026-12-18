import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { ARTICLES, SITE_URL, type Article } from "./src/content/articles";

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
      html = html.replace(
        "</head>",
        `<script type="application/ld+json">${structuredData}</script>\n</head>`,
      );
    }

    const dir = fileURLToPath(new URL(`./dist/${page.path}`, import.meta.url));
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/index.html`, html);
    } catch {
      /* read-only or missing dist — skip */
    }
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

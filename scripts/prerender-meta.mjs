/**
 * Post-build: give every route its own HTML file with the right <head>.
 *
 * The app is a single-file SPA, so without this every URL is served the
 * homepage title and the homepage canonical. Crawlers that do not run
 * JavaScript (and every social preview bot) read the served HTML, not the
 * rendered page. This copies dist/index.html per route and rewrites the head.
 *
 * The JS app still boots exactly as before — the body is unchanged.
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const SITE = "https://www.mheax.com";
const DEFAULT_IMAGE = `${SITE}/images/work/immigration-case-path.jpg`;
const DIST = path.resolve("dist");

const routes = {
  "/": {
    title: "M.Heax — websites, demos & AI automation for firms that sell trust",
    description:
      "One page, a three-question intake and a booking slot — live in 72 hours for $400. You see it on staging before you pay. Websites and automation for immigration firms.",
    image: DEFAULT_IMAGE,
  },
  "/work": {
    title: "Work — live demos and concept builds | M.Heax",
    description:
      "Four working demos: an immigration consultation intake in English and Arabic, a freight quote flow, and a boutique inn booking path. Self-initiated builds, honestly labelled.",
    image: DEFAULT_IMAGE,
  },
  "/live": {
    title: "Live demos — intakes, quote flows and booking paths | M.Heax",
    description:
      "Click the intake, not a screenshot. Four working demos covering a consultation, a quote and a booking — including the Arabic-first version for immigration firms.",
    image: DEFAULT_IMAGE,
  },
  "/live/immigration-case-path": {
    title: "Immigration consultation intake — live demo | M.Heax",
    description:
      "A three-question pre-screening intake that routes a visitor to the right consultation and a named slot, instead of a generic contact form.",
    image: DEFAULT_IMAGE,
  },
  "/live/arabic-intake": {
    title: "Arabic-first immigration intake — live demo | M.Heax",
    description:
      "Right-to-left, Arabic-first consultation intake: three questions, a named slot, and WhatsApp as the reply channel. Built for US firms with Arabic-speaking clients.",
    image: DEFAULT_IMAGE,
  },
  "/live/freight-quote": {
    title: "Freight quote flow — live demo | M.Heax",
    description:
      "Mode, route, weight, commodity and Incoterm — a quote request that ends in a reference number the shipper can track.",
    image: `${SITE}/images/work/freight-quote.jpg`,
  },
  "/for-immigration-law": {
    title: "Websites for immigration law firms — the $400 pilot | M.Heax",
    description:
      "One page, one three-question intake, one real consultation slot — live in 72 hours for $400. You see it on staging before you pay. First three firms.",
    image: `${SITE}/images/work/immigration-case-path.jpg`,
  },
  "/for-ai-automation": {
    title: "AI & automation for service businesses | M.Heax",
    description:
      "Lead sourcing, enrichment, outreach, reply classification, CRM pipelines and intake routing — built on your accounts, handed over with documentation.",
    image: `${SITE}/images/work/immigration-case-path.jpg`,
  },
  "/engine": {
    title: "The engine — the system this site runs on | M.Heax",
    description:
      "M.Heax runs on the same system it builds for clients: sourcing, verification, a Postgres send queue, reply classification and intake routing. Live numbers, no screenshots.",
    image: `${SITE}/images/work/immigration-case-path.jpg`,
  },
  "/websites": {
    title: "Websites — the $400 pilot, then the 14-day page | M.Heax",
    description:
      "Start with a $400, 72-hour pilot: one page, a three-question intake and a booking slot. You see it before you pay. Then the 14-Day Page or the full site.",
    image: `${SITE}/images/work/immigration-case-path.jpg`,
  },
  "/about": {
    title: "About Mohamed Samir — M.Heax",
    description:
      "One person, from research to launch. Conversion copy and strategy, design, build, and the automation behind the page.",
    image: `${SITE}/images/work/immigration-case-path.jpg`,
  },
  "/manifesto": {
    title: "Manifesto — most sites describe the work | M.Heax",
    description:
      "The beliefs behind every build, and the enemy this studio is pointed at: pages that describe the business instead of selling the next step.",
    image: DEFAULT_IMAGE,
  },
  "/research/9pm-gap": {
    title: "The 9pm gap — why immigration firm websites lose the ready client | M.Heax",
    description:
      "Five patterns that show up again and again on immigration firm websites, and what the fix looks like.",
    image: DEFAULT_IMAGE,
  },
  "/archive": {
    title: "Archive — concept work, honestly labelled | M.Heax",
    description:
      "Strategy and creative concepts from outside the current niche, kept for reference and clearly separated from client work.",
    image: DEFAULT_IMAGE,
  },
  "/for-boutique-hotels": {
    title: "Websites for boutique hotels — direct bookings | M.Heax",
    description:
      "A booking path built around the stay, so the OTA tab is not the default. For independent hotels and inns.",
    image: `${SITE}/images/work/alder-demo.jpg`,
  },
};

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setContent(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, "m");
  if (!re.test(html)) return html;
  return html.replace(re, `$1${escapeHtml(value)}$2`);
}

function withHead(html, route, meta) {
  const url = `${SITE}${route === "/" ? "/" : route}`;
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  out = out.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
    `$1${url}$2`
  );

  for (const [attr, key] of [
    ["name", "description"],
    ["property", "og:title"],
    ["property", "og:description"],
    ["property", "og:url"],
    ["property", "og:image"],
    ["name", "twitter:title"],
    ["name", "twitter:description"],
    ["name", "twitter:image"],
  ]) {
    const value =
      key === "og:url"
        ? url
        : key.includes("image")
          ? meta.image
          : key.includes("title")
            ? meta.title
            : meta.description;
    out = setContent(out, attr, key, value);
  }

  return out;
}

const base = await readFile(path.join(DIST, "index.html"), "utf8");

for (const [route, meta] of Object.entries(routes)) {
  if (route === "/") {
    await writeFile(path.join(DIST, "index.html"), withHead(base, route, meta), "utf8");
    continue;
  }
  const dir = path.join(DIST, route.replace(/^\//, ""));
  await mkdir(path.dirname(dir), { recursive: true });
  // A .html file is served at the clean URL by Cloudflare Pages, while a
  // directory index triggers a 301 to the trailing-slash version — which
  // would split analytics and create a second canonical URL.
  await writeFile(`${dir}.html`, withHead(base, route, meta), "utf8");
}

// 404: same shell, no index.
const notFound = withHead(base, "/404", {
  title: "Page not found | M.Heax",
  description: "That page does not exist. The demos and the offers are one click away.",
  image: DEFAULT_IMAGE,
}).replace('content="index,follow"', 'content="noindex,follow"');

await writeFile(path.join(DIST, "404.html"), notFound, "utf8");

console.log(`prerender-meta: ${Object.keys(routes).length} routes + 404.html`);

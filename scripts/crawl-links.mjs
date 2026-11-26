#!/usr/bin/env node
// Internal link audit for a running build of this site.
//
// Usage: node scripts/crawl-links.mjs http://localhost:PORT
//
// Starts at "/" and follows every internal <a href> breadth-first. It then reports:
//   - broken links: an internal href whose target does not answer 200 (redirects count as broken)
//   - orphans: a page in sitemap.xml or in the build output that the crawl never reached from "/"
//   - depth: a reachable page more than MAX_DEPTH clicks away from "/"
//   - posts: every page whose JSON-LD declares BlogPosting needs at least MIN_POST_LINKS distinct
//     internal pages linking to it from inside <main>, and must itself link to at least
//     MIN_POST_LINKS distinct internal pages from inside <main>
// Exit code 0 when all rules hold, 1 otherwise.

import fs from "node:fs";
import path from "node:path";

const MAX_DEPTH = 2;
const MIN_POST_LINKS = 3;
const SITE_HOSTS = new Set(["xn--bestenfitnessstudiogerte-ccc.de", "www.xn--bestenfitnessstudiogerte-ccc.de"]);
// Build artefacts that are not pages a reader can reach.
const NOT_PAGES = new Set(["/_not-found", "/_global-error", "/robots.txt", "/sitemap.xml", "/icon.svg", "/favicon.ico"]);

const base = (process.argv[2] || process.env.SITE_BASE || "").replace(/\/$/, "");
if (!base) {
  console.error("usage: node scripts/crawl-links.mjs <base-url>");
  process.exit(2);
}

/** Normalises an href found on `fromPath` to an internal path, or null if it points elsewhere. */
function toInternalPath(href, fromPath) {
  if (!href || /^(mailto:|tel:|javascript:|#)/i.test(href)) return null;
  let url;
  try {
    url = new URL(href, base + fromPath);
  } catch {
    return null;
  }
  const local = new URL(base);
  if (url.host !== local.host && !SITE_HOSTS.has(url.host)) return null;
  if (url.pathname.startsWith("/_next/") || url.pathname.startsWith("/_vercel/")) return null;
  return url.pathname.replace(/(.)\/$/, "$1");
}

function anchorHrefs(html) {
  const out = [];
  for (const m of html.matchAll(/<a\b[^>]*?\bhref\s*=\s*(["'])(.*?)\1/gis)) {
    out.push(m[2].replace(/&amp;/g, "&"));
  }
  return out;
}

function mainHtml(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return m ? m[1] : "";
}

function isBlogPosting(html) {
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const stack = [JSON.parse(m[1])];
      while (stack.length) {
        const node = stack.pop();
        if (Array.isArray(node)) stack.push(...node);
        else if (node && typeof node === "object") {
          const t = node["@type"];
          if (t === "BlogPosting" || (Array.isArray(t) && t.includes("BlogPosting"))) return true;
          if (node["@graph"]) stack.push(node["@graph"]);
        }
      }
    } catch {
      // Unparseable JSON-LD is the schema check's job; here it only means "not a post".
    }
  }
  return false;
}

async function get(pathname) {
  const res = await fetch(base + pathname, { redirect: "manual" });
  const type = res.headers.get("content-type") || "";
  const body = type.includes("text/html") ? await res.text() : (await res.arrayBuffer(), "");
  return { status: res.status, body };
}

async function sitemapPaths() {
  const res = await fetch(base + "/sitemap.xml");
  if (res.status !== 200) return { paths: [], error: `sitemap.xml answered ${res.status}` };
  const xml = await res.text();
  const paths = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/(.)\/$/, "$1"));
  return { paths, error: null };
}

function builtPaths() {
  const file = path.join(process.cwd(), ".next", "prerender-manifest.json");
  if (!fs.existsSync(file)) return [];
  const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
  return Object.keys(manifest.routes || {}).filter((p) => !NOT_PAGES.has(p) && !/\.\w+$/.test(p));
}

async function main() {
  const depth = new Map([["/", 0]]);
  const status = new Map();
  const outLinks = new Map(); // page -> Set of internal targets linked from <main>
  const posts = new Set();
  const links = []; // { from, href, target }
  const queue = ["/"];

  while (queue.length) {
    const page = queue.shift();
    const { status: code, body } = await get(page);
    status.set(page, code);
    if (code !== 200) continue;
    if (isBlogPosting(body)) posts.add(page);

    const inMain = new Set(anchorHrefs(mainHtml(body)).map((h) => toInternalPath(h, page)).filter(Boolean));
    inMain.delete(page);
    outLinks.set(page, inMain);

    for (const href of anchorHrefs(body)) {
      const target = toInternalPath(href, page);
      if (!target) continue;
      if (!depth.has(target)) {
        depth.set(target, depth.get(page) + 1);
        queue.push(target);
      }
      // Record the link now; its status is filled in once the target is fetched.
      links.push({ from: page, href, target });
    }
  }

  const brokenLinks = links
    .map((l) => ({ ...l, status: status.get(l.target) }))
    .filter((l) => l.status !== 200);
  const uniqueBroken = [...new Map(brokenLinks.map((l) => [`${l.from} -> ${l.href}`, l])).values()];

  const reached = new Set([...status].filter(([, c]) => c === 200).map(([p]) => p));
  const sm = await sitemapPaths();
  const expected = new Set([...sm.paths, ...builtPaths()]);
  const orphans = [...expected].filter((p) => !reached.has(p)).sort();
  const tooDeep = [...reached].filter((p) => depth.get(p) > MAX_DEPTH).sort();

  const inLinks = new Map([...posts].map((p) => [p, new Set()]));
  for (const [page, targets] of outLinks) {
    for (const t of targets) if (inLinks.has(t) && t !== page) inLinks.get(t).add(page);
  }
  const thinPosts = [...posts]
    .map((p) => ({ page: p, in: inLinks.get(p).size, out: outLinks.get(p)?.size ?? 0 }))
    .filter((p) => p.in < MIN_POST_LINKS || p.out < MIN_POST_LINKS);

  const problems = [];
  if (sm.error) problems.push(sm.error);
  for (const l of uniqueBroken) problems.push(`broken link on ${l.from}: ${l.href} -> HTTP ${l.status}`);
  for (const p of orphans) problems.push(`orphan (listed in sitemap or build, not reachable from /): ${p}`);
  for (const p of tooDeep) problems.push(`too deep (${depth.get(p)} clicks from /): ${p}`);
  for (const p of thinPosts) problems.push(`post ${p.page}: ${p.in} in-body links in, ${p.out} out (need ${MIN_POST_LINKS} each)`);

  const deepest = Math.max(...[...reached].map((p) => depth.get(p)));
  const summary =
    `${reached.size} pages reached, ${uniqueBroken.length} broken, ${orphans.length} orphans, ` +
    `max depth ${deepest}, ${posts.size} posts checked`;
  for (const p of problems) console.log(`  - ${p}`);
  console.log(`${problems.length ? "FAIL" : "PASS"}  links: ${summary}`);
  process.exit(problems.length ? 1 : 0);
}

main().catch((err) => {
  console.log(`FAIL  links: crawler error: ${err.message}`);
  process.exit(1);
});

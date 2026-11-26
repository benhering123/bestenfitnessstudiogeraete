#!/usr/bin/env node
// Copy-overlap check: no paragraph on this site may reuse text from the telju.de blog.
//
// Usage: node scripts/similarity.mjs http://localhost:PORT
//
// Method
//   1. Reference corpus: every post linked from https://www.telju.de/blog. Each page is cached in
//      <os tmpdir>/studio-similarity-cache for CACHE_DAYS days, so repeat runs stay offline.
//   2. Paragraphs: the text of every <p> and <li> inside <main> with at least MIN_WORDS words,
//      on this site ("/" plus every sitemap page) and in the corpus.
//   3. Normalisation: lower case, umlauts and ß folded (ä->ae, ß->ss), everything that is not a
//      letter or digit becomes a space.
//   4. Score: word 5-gram containment. For a site paragraph A and a corpus paragraph B the score is
//      |shingles(A) ∩ shingles(B)| / |shingles(A)|, the share of A's five-word sequences that also
//      appear in B. A paragraph's score is its maximum over all corpus paragraphs.
//   5. Threshold: a score of THRESHOLD or more fails. Independent German texts on the same topic
//      rarely share more than a few stock phrases (scores under 0.1); a copied or lightly edited
//      paragraph keeps most of its 5-grams and scores far above 0.25.
//   6. Self-test: before judging the site, a real corpus paragraph is lightly edited (a sentence
//      added in front, two words swapped out) and scored. If it does not reach THRESHOLD the
//      detector is broken and the check fails.
// Exit code 0 when the self-test fires and no site paragraph reaches THRESHOLD, 1 otherwise.

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BLOG_INDEX = "https://www.telju.de/blog";
const SHINGLE = 5;
const THRESHOLD = 0.25;
const MIN_WORDS = 12;
const CACHE_DAYS = 7;
const CACHE_DIR = path.join(os.tmpdir(), "studio-similarity-cache");

const base = (process.argv[2] || process.env.SITE_BASE || "").replace(/\/$/, "");
if (!base) {
  console.error("usage: node scripts/similarity.mjs <base-url>");
  process.exit(2);
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", shy: "" };

function textOf(fragment) {
  return fragment
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

function paragraphs(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
  const out = [];
  for (const m of main.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const text = textOf(m[2]);
    if (text.split(" ").length >= MIN_WORDS) out.push(text);
  }
  return out;
}

function words(text) {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

function shingles(text) {
  const w = words(text);
  const set = new Set();
  for (let i = 0; i + SHINGLE <= w.length; i++) set.add(w.slice(i, i + SHINGLE).join(" "));
  return set;
}

/** Highest containment of `text` in any corpus paragraph, with the paragraph that produced it. */
function bestMatch(text, corpus) {
  const a = shingles(text);
  let best = { score: 0, ref: null };
  if (a.size === 0) return best;
  for (const ref of corpus) {
    let shared = 0;
    for (const s of a) if (ref.shingles.has(s)) shared++;
    const score = shared / a.size;
    if (score > best.score) best = { score, ref };
  }
  return best;
}

async function cachedFetch(url) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const file = path.join(CACHE_DIR, crypto.createHash("sha1").update(url).digest("hex") + ".html");
  if (fs.existsSync(file) && Date.now() - fs.statSync(file).mtimeMs < CACHE_DAYS * 864e5) {
    return fs.readFileSync(file, "utf8");
  }
  const res = await fetch(url, { headers: { "user-agent": "copy-overlap-check/1.0" } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const html = await res.text();
  fs.writeFileSync(file, html);
  return html;
}

async function loadCorpus() {
  const index = await cachedFetch(BLOG_INDEX);
  const urls = [
    ...new Set(
      [...index.matchAll(/href=["']((?:https:\/\/(?:www\.)?telju\.de)?\/blog\/[a-z0-9-]+)\/?["']/gi)].map((m) =>
        new URL(m[1], BLOG_INDEX).href,
      ),
    ),
  ];
  if (urls.length === 0) throw new Error("no posts found on the telju.de blog index");
  const corpus = [];
  for (let i = 0; i < urls.length; i += 6) {
    const batch = await Promise.all(urls.slice(i, i + 6).map(async (url) => ({ url, html: await cachedFetch(url) })));
    for (const { url, html } of batch) {
      for (const text of paragraphs(html)) corpus.push({ url, text, shingles: shingles(text) });
    }
  }
  return { posts: urls.length, corpus };
}

/** Lightly edits a real corpus paragraph and confirms the score still reaches the threshold. */
function selfTest(corpus) {
  const sample = [...corpus].sort((x, y) => y.text.length - x.text.length || x.url.localeCompare(y.url))[0];
  const w = sample.text.split(" ");
  w[Math.floor(w.length / 3)] = "jedenfalls";
  w[Math.floor((2 * w.length) / 3)] = "durchaus";
  const edited = `Vorab ein Hinweis aus der Praxis. ${w.join(" ")}`;
  const { score } = bestMatch(edited, corpus);
  return { score, url: sample.url, excerpt: sample.text.slice(0, 90) };
}

async function sitePages() {
  const res = await fetch(`${base}/sitemap.xml`);
  if (res.status !== 200) throw new Error(`sitemap.xml answered ${res.status}`);
  const xml = await res.text();
  return [...new Set(["/", ...[...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => new URL(m[1]).pathname)])];
}

async function main() {
  const { posts, corpus } = await loadCorpus();
  const test = selfTest(corpus);
  const fired = test.score >= THRESHOLD;
  console.log(
    `  self-test: edited paragraph from ${test.url} ("${test.excerpt}...") scores ${test.score.toFixed(2)}` +
      ` -> ${fired ? "detector fires" : "detector DID NOT fire"}`,
  );

  const hits = [];
  let checked = 0;
  let top = { score: 0 };
  for (const page of await sitePages()) {
    const res = await fetch(base + page);
    if (res.status !== 200) throw new Error(`${page} answered ${res.status}`);
    for (const text of paragraphs(await res.text())) {
      checked++;
      const m = bestMatch(text, corpus);
      if (m.score > top.score) top = { ...m, page, text };
      if (m.score >= THRESHOLD) hits.push({ page, text, ...m });
    }
  }

  for (const h of hits) {
    console.log(`  - ${h.page}: ${h.score.toFixed(2)} vs ${h.ref.url}: "${h.text.slice(0, 100)}..."`);
  }
  const ok = fired && hits.length === 0;
  const highest = top.ref ? `${top.score.toFixed(2)} (${top.page} vs ${top.ref.url})` : "0.00";
  console.log(
    `${ok ? "PASS" : "FAIL"}  similarity: ${checked} paragraphs vs ${corpus.length} paragraphs from ${posts} ` +
      `telju.de/blog posts; 5-gram containment, threshold ${THRESHOLD}; highest ${highest}; ${hits.length} over`,
  );
  process.exit(ok ? 0 : 1);
}

main().catch((err) => {
  console.log(`FAIL  similarity: ${err.message}`);
  process.exit(1);
});

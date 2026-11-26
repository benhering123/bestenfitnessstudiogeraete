#!/usr/bin/env node
// JSON-LD audit for a running build of this site.
//
// Usage: node scripts/check-schema.mjs http://localhost:PORT
//
// Loads "/" and every page listed in sitemap.xml, parses each <script type="application/ld+json">
// block and checks every typed node (including nested ones and @graph members) against the
// property list below. The lists follow Google's required properties for the matching rich result
// where one exists, and schema.org's core identifying properties otherwise.
// Exit code 0 when every block parses and every node has its properties, 1 otherwise.

const base = (process.argv[2] || process.env.SITE_BASE || "").replace(/\/$/, "");
if (!base) {
  console.error("usage: node scripts/check-schema.mjs <base-url>");
  process.exit(2);
}

// A property list entry "a|b" is satisfied by either a or b.
const REQUIRED = {
  Organization: ["name", "url"],
  Person: ["name"],
  WebPage: ["name|headline", "url"],
  Article: ["headline", "author", "datePublished"],
  BlogPosting: ["headline", "author", "datePublished"],
  BreadcrumbList: ["itemListElement"],
  ItemList: ["itemListElement"],
  ListItem: ["position"],
  FAQPage: ["mainEntity"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  HowTo: ["name", "step"],
  HowToStep: ["text"],
  PostalAddress: ["addressCountry"],
};
const DATE_PROPS = ["datePublished", "dateModified"];

function present(v) {
  if (v === undefined || v === null) return false;
  if (typeof v === "string") return v.trim().length > 0;
  if (Array.isArray(v)) return v.length > 0;
  return true;
}

function typesOf(node) {
  const t = node["@type"];
  return Array.isArray(t) ? t : t ? [t] : [];
}

/** Walks a parsed block and returns a list of problems; `seen` collects the @types found. */
function auditBlock(root, seen) {
  const problems = [];
  const topLevel = Array.isArray(root) ? root : [root];
  for (const node of topLevel) {
    const ctx = node && node["@context"];
    if (typeof ctx !== "string" || !/^https?:\/\/schema\.org\/?$/.test(ctx)) {
      problems.push(`top-level node without @context https://schema.org`);
    }
  }
  const walk = (node, where, nested) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${where}[${i}]`, nested));
    if (!node || typeof node !== "object") return;
    // A nested node carrying an @id points at an entity described in full elsewhere.
    const reference = nested && present(node["@id"]);
    for (const type of typesOf(node)) {
      seen.add(type);
      if (reference) continue;
      for (const spec of REQUIRED[type] || []) {
        if (!spec.split("|").some((p) => present(node[p]))) problems.push(`${where} ${type}: missing ${spec}`);
      }
      // A breadcrumb trail must name and link every step but the current page.
      if (type === "BreadcrumbList" && Array.isArray(node.itemListElement)) {
        node.itemListElement.forEach((item, i) => {
          const last = i === node.itemListElement.length - 1;
          if (!present(item.name)) problems.push(`${where} BreadcrumbList item ${i + 1}: missing name`);
          if (!last && !present(item.item)) problems.push(`${where} BreadcrumbList item ${i + 1}: missing item URL`);
          if (item.position !== i + 1) problems.push(`${where} BreadcrumbList item ${i + 1}: position ${item.position}`);
        });
      }
    }
    for (const p of DATE_PROPS) {
      if (node[p] !== undefined && Number.isNaN(Date.parse(node[p]))) problems.push(`${where}: ${p} "${node[p]}" is not a date`);
    }
    for (const [k, v] of Object.entries(node)) if (k !== "@context" && typeof v === "object") walk(v, `${where}.${k}`, true);
  };
  walk(root, "$", false);
  return problems;
}

async function pagesToCheck() {
  const res = await fetch(`${base}/sitemap.xml`);
  if (res.status !== 200) throw new Error(`sitemap.xml answered ${res.status}`);
  const xml = await res.text();
  const paths = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  return [...new Set(["/", ...paths])];
}

async function main() {
  const problems = [];
  const seen = new Set();
  let blocks = 0;
  const pages = await pagesToCheck();
  const withoutBreadcrumb = [];

  for (const page of pages) {
    const res = await fetch(base + page);
    if (res.status !== 200) {
      problems.push(`${page}: HTTP ${res.status}`);
      continue;
    }
    const html = await res.text();
    const pageTypes = new Set();
    for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      blocks++;
      let data;
      try {
        data = JSON.parse(m[1]);
      } catch (err) {
        problems.push(`${page}: JSON-LD does not parse (${err.message})`);
        continue;
      }
      for (const p of auditBlock(data, pageTypes)) problems.push(`${page}: ${p}`);
    }
    pageTypes.forEach((t) => seen.add(t));
    if (!pageTypes.has("BreadcrumbList") && page !== "/") withoutBreadcrumb.push(page);
  }

  for (const p of problems) console.log(`  - ${p}`);
  if (withoutBreadcrumb.length) console.log(`  note: no BreadcrumbList on ${withoutBreadcrumb.join(", ")}`);
  console.log(
    `${problems.length ? "FAIL" : "PASS"}  schema: ${pages.length} pages, ${blocks} JSON-LD blocks, ` +
      `${problems.length} problems; types: ${[...seen].sort().join(", ") || "none"}`,
  );
  process.exit(problems.length ? 1 : 0);
}

main().catch((err) => {
  console.log(`FAIL  schema: ${err.message}`);
  process.exit(1);
});

// Blog posts live in content/posts/*.mdx and are served at flat URLs (/<slug>).
// Each MDX file exports `meta` (see PostMeta), `related` (paths from the link map) and, when the
// post has a FAQ section, `faqs`.
//
// Drafts (`draft: true`) are unpublished: no route, no sitemap entry, no link, no related-post
// entry. Setting SHOW_DRAFTS=1 (dev or local build only) treats drafts as published so they can be
// reviewed; a shown draft carries a noindex robots tag.
import fs from "node:fs";
import path from "node:path";

export type PostMeta = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  published: string; // ISO date
  updated: string; // ISO date
  draft?: boolean;
  image?: string; // root-relative path of the lead image
};

export type PostIndexEntry = { slug: string; title: string; updated: string; draft: boolean; file: string };

export const SHOW_DRAFTS = process.env.SHOW_DRAFTS === "1";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function field(src: string, key: string): string | undefined {
  return src.match(new RegExp(`\\b${key}:\\s*["']([^"']+)["']`))?.[1];
}

let indexCache: PostIndexEntry[] | null = null;

/**
 * Reads every post's slug, title, date and draft flag straight from the MDX source. Synchronous on
 * purpose: the link component and the sitemap need it without importing the MDX modules. The
 * `meta` export must therefore use literal strings and a literal `draft: true|false`.
 */
export function postIndex(): PostIndexEntry[] {
  if (indexCache) return indexCache;
  if (!fs.existsSync(POSTS_DIR)) return (indexCache = []);
  indexCache = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const src = fs.readFileSync(path.join(POSTS_DIR, f), "utf8");
      const slug = field(src, "slug");
      const title = field(src, "title");
      const updated = field(src, "updated");
      if (!slug || !title || !updated) throw new Error(`content/posts/${f}: meta needs slug, title and updated`);
      return { slug, title, updated, draft: /\bdraft:\s*true\b/.test(src), file: f.replace(/\.mdx$/, "") };
    });
  return indexCache;
}

/** A post is visible (routed and linkable) when it is not a draft, or when drafts are shown. */
export function isVisible(p: PostIndexEntry): boolean {
  return !p.draft || SHOW_DRAFTS;
}

export function visiblePosts(): PostIndexEntry[] {
  return postIndex().filter(isVisible);
}

export function findVisiblePost(slug: string): PostIndexEntry | undefined {
  return visiblePosts().find((p) => p.slug === slug);
}

// Every static app route, every content/pages/*.mdx slug and every published post, with a
// lastModified date. Draft posts are never listed, also not with SHOW_DRAFTS=1.
import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { postIndex } from "@/lib/posts";
import { SITE_URL } from "@/lib/schema";

const APP_DIR = path.join(process.cwd(), "app");
const PAGES_DIR = path.join(process.cwd(), "content", "pages");

function fileDate(file: string): Date {
  return fs.statSync(file).mtime;
}

function staticRoutes(dir: string, prefix: string, out: MetadataRoute.Sitemap) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("[") || entry.name.startsWith("_")) continue;
    const sub = path.join(dir, entry.name);
    const route = entry.name.startsWith("(") ? prefix : `${prefix}/${entry.name}`;
    const page = fs.readdirSync(sub).find((f) => /^page\.(tsx|ts|jsx|js|mdx)$/.test(f));
    if (page) out.push({ url: `${SITE_URL}${route}`, lastModified: fileDate(path.join(sub, page)) });
    staticRoutes(sub, route, out);
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [{ url: SITE_URL, lastModified: fileDate(path.join(APP_DIR, "page.tsx")) }];
  staticRoutes(APP_DIR, "", out);
  for (const file of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mdx"))) {
    const src = fs.readFileSync(path.join(PAGES_DIR, file), "utf8");
    const slug = src.match(/\bslug:\s*["']([^"']+)["']/)?.[1];
    if (!slug) continue;
    const updated = src.match(/\bupdated:\s*["'](\d{4}-\d{2}-\d{2})["']/)?.[1];
    out.push({
      url: `${SITE_URL}/${slug}`,
      lastModified: updated ? new Date(`${updated}T12:00:00Z`) : fileDate(path.join(PAGES_DIR, file)),
    });
  }
  for (const post of postIndex().filter((p) => !p.draft)) {
    out.push({ url: `${SITE_URL}/${post.slug}`, lastModified: new Date(`${post.updated}T12:00:00Z`) });
  }
  return out;
}

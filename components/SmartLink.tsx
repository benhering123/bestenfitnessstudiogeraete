// Link for MDX copy. A root-relative href renders as a real link only when its target is a
// published page: a static app/ route, a content/pages/*.mdx slug, or a visible post (drafts count
// only with SHOW_DRAFTS=1). Any other internal href renders as plain text, so copy can name posts
// that are not out yet and the link appears once the post is published.
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { visiblePosts } from "@/lib/posts";

let routeCache: Set<string> | null = null;

function staticAppRoutes(dir: string, prefix: string, out: Set<string>) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("[") || entry.name.startsWith("_")) continue;
    const sub = path.join(dir, entry.name);
    // Route groups "(name)" add no URL segment.
    const route = entry.name.startsWith("(") ? prefix : `${prefix}/${entry.name}`;
    if (fs.readdirSync(sub).some((f) => /^page\.(tsx|ts|jsx|js|mdx)$/.test(f))) out.add(route || "/");
    staticAppRoutes(sub, route, out);
  }
}

/** Every internal path that answers 200 in this build. */
export function publishedRoutes(): Set<string> {
  if (routeCache) return routeCache;
  const routes = new Set<string>(["/"]);
  staticAppRoutes(path.join(process.cwd(), "app"), "", routes);
  const pagesDir = path.join(process.cwd(), "content", "pages");
  for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith(".mdx"))) {
    const slug = fs.readFileSync(path.join(pagesDir, file), "utf8").match(/\bslug:\s*["']([^"']+)["']/)?.[1];
    if (slug) routes.add(`/${slug}`);
  }
  for (const post of visiblePosts()) routes.add(`/${post.slug}`);
  routeCache = routes;
  return routes;
}

export function isPublished(href: string): boolean {
  const route = href.split(/[?#]/)[0].replace(/(.)\/$/, "$1") || "/";
  return publishedRoutes().has(route);
}

export default function SmartLink({ href = "", children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    if (!isPublished(href)) return <span>{children}</span>;
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  // External, mailto and fragment links pass through unchanged.
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

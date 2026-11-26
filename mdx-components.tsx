import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";

// Internal-link guard: copy may link to posts that are not built yet. A root-relative href whose
// route does not exist renders as plain text and turns into a link once the page lands.
// Routes are read from the file system: static app/ pages plus the slugs of content/pages/*.mdx.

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

function knownRoutes(): Set<string> {
  if (routeCache) return routeCache;
  const routes = new Set<string>(["/"]);
  staticAppRoutes(path.join(process.cwd(), "app"), "", routes);
  const pagesDir = path.join(process.cwd(), "content", "pages");
  for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith(".mdx"))) {
    const slug = fs.readFileSync(path.join(pagesDir, file), "utf8").match(/\bslug:\s*["']([^"']+)["']/)?.[1];
    if (slug) routes.add(`/${slug}`);
  }
  routeCache = routes;
  return routes;
}

function GuardedLink({ href = "", children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    const route = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    if (!knownRoutes().has(route)) return <span>{children}</span>;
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

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { a: GuardedLink, ...components };
}

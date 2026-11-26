/// <reference types="mdx" />
// Flat routes (/<slug>) served from content/pages/*.mdx. Each MDX file exports
// `meta` with its URL slug, title, description and update date.
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

type PageMeta = { slug: string; title: string; description: string; updated: string };
type PageModule = { default: React.ComponentType; meta: PageMeta };

const PAGES_DIR = path.join(process.cwd(), "content", "pages");

async function loadPage(file: string): Promise<PageModule> {
  return (await import(`@/content/pages/${file}.mdx`)) as PageModule;
}

/** Map URL slug -> MDX file name (without extension). */
async function routes(): Promise<Map<string, string>> {
  const files = fs
    .readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
  const map = new Map<string, string>();
  for (const file of files) {
    const { meta } = await loadPage(file);
    if (!meta?.slug) throw new Error(`content/pages/${file}.mdx: missing meta.slug`);
    map.set(meta.slug, file);
  }
  return map;
}

async function pageFor(slug: string): Promise<PageModule | null> {
  const file = (await routes()).get(slug);
  return file ? loadPage(file) : null;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return [...(await routes()).keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await pageFor((await params).slug);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/${page.meta.slug}` },
  };
}

export default async function FlatPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = await pageFor((await params).slug);
  if (!page) notFound();
  const { default: Content, meta } = page;
  const crumbs = breadcrumbSchema([
    { name: "Start", path: "/" },
    { name: meta.title, path: `/${meta.slug}` },
  ]);
  return (
    <article className="flat">
      <style href="flat-page" precedence="default">
        {FLAT_CSS}
      </style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
      <nav aria-label="Brotkrumen" className="flat__crumbs">
        <Link href="/">Start</Link> / <span aria-current="page">{meta.title}</span>
      </nav>
      <Content />
    </article>
  );
}

const FLAT_CSS = `
.flat__crumbs { font-family: var(--font-lettering); font-size: 0.95rem; color: var(--ink-2); margin-bottom: 1.25rem; }
.flat__crumbs a { color: inherit; }
.flat > p { max-width: 40rem; }
.flat > p:first-of-type { font-size: 1.2rem; line-height: 1.5; }
`;

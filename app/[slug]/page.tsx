/// <reference types="mdx" />
// Flat routes (/<slug>) served from content/pages/*.mdx and content/posts/*.mdx. Each MDX file
// exports `meta` with its URL slug, title, description and update date. Draft posts get no route
// unless SHOW_DRAFTS=1 (see lib/posts.ts), so a production build answers 404 for them.
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostLayout from "@/components/PostLayout";
import { findVisiblePost, visiblePosts, type PostMeta } from "@/lib/posts";
import { breadcrumbSchema, contentPageSchema, faqPageSchema, jsonLd, type Faq } from "@/lib/schema";

type PageMeta = {
  slug: string;
  title: string;
  h1?: string;
  description: string;
  published?: string; // ISO date; falls back to `updated`
  updated: string; // ISO date
  type?: "WebPage" | "Article"; // defaults to Article
  image?: string; // root-relative path of the lead image
};
type PageModule = { default: React.ComponentType; meta: PageMeta; faqs?: Faq[] };
type PostModule = {
  default: React.ComponentType;
  meta: PostMeta;
  faqs?: Faq[];
  related?: string[];
  schema?: Record<string, unknown>[];
};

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

async function postFor(slug: string): Promise<PostModule | null> {
  const entry = findVisiblePost(slug);
  return entry ? ((await import(`@/content/posts/${entry.file}.mdx`)) as PostModule) : null;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = [...(await routes()).keys()];
  for (const post of visiblePosts()) {
    if (slugs.includes(post.slug)) throw new Error(`slug "${post.slug}" is used by a page and a post`);
    slugs.push(post.slug);
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const post = await postFor(slug);
  if (post) {
    const { meta } = post;
    return {
      title: meta.title,
      description: meta.description,
      alternates: { canonical: `/${meta.slug}` },
      ...(meta.draft ? { robots: { index: false, follow: false } } : {}),
      openGraph: {
        type: "article",
        title: meta.title,
        description: meta.description,
        url: `/${meta.slug}`,
        locale: "de_DE",
        publishedTime: meta.published,
        modifiedTime: meta.updated,
        ...(meta.image ? { images: [meta.image] } : {}),
      },
    };
  }
  const page = await pageFor(slug);
  if (!page) return {};
  const { meta } = page;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${meta.slug}` },
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
      url: `/${meta.slug}`,
      locale: "de_DE",
      ...(meta.image ? { images: [meta.image] } : {}),
    },
  };
}

export default async function FlatPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const post = await postFor(slug);
  if (post) {
    const { default: Body, meta, faqs, related, schema } = post;
    return (
      <>
        <style href="flat-page" precedence="default">
          {FLAT_CSS}
        </style>
        <PostLayout meta={meta} faqs={faqs} related={related} schema={schema}>
          <Body />
        </PostLayout>
      </>
    );
  }
  const page = await pageFor(slug);
  if (!page) notFound();
  const { default: Content, meta, faqs } = page;
  const schema = [
    contentPageSchema({
      type: meta.type ?? "Article",
      path: `/${meta.slug}`,
      headline: meta.h1 ?? meta.title,
      description: meta.description,
      published: meta.published ?? meta.updated,
      modified: meta.updated,
      image: meta.image,
    }),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: meta.title, path: `/${meta.slug}` },
    ]),
    ...(faqs?.length ? [faqPageSchema(faqs)] : []),
  ];
  return (
    <article className="flat">
      <style href="flat-page" precedence="default">
        {FLAT_CSS}
      </style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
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
.flat > h2 { margin-top: clamp(2.75rem, 7vw, 4.5rem); }
.flat > h3 { font-family: var(--font-lettering); font-weight: 600; font-size: 1.35rem; line-height: 1.15; margin: 2rem 0 0.5rem; }
.flat > ol { max-width: 40rem; padding-left: 1.4rem; }
.flat > ol li { margin-bottom: 0.45rem; }
.flat .money__stand { font-size: 0.85rem; font-style: italic; color: var(--ink-2); margin: -1rem 0 0; }
.zones { margin: 1.5rem 0; max-width: 56rem; }
.zones table { width: 100%; border-collapse: collapse; background: var(--paper); border: 2px solid var(--ink); font-size: 0.95rem; }
.zones caption { caption-side: top; text-align: left; padding-bottom: 0.5rem; font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); }
.zones thead th { font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; text-align: left; padding: 0.55rem 0.8rem; background: var(--paper-deep); border-bottom: 2px solid var(--ink); }
.zones tbody th, .zones td { text-align: left; vertical-align: top; padding: 0.75rem 0.8rem; border-bottom: 1px solid var(--line); }
.zones tbody th { font-family: var(--font-lettering); font-weight: 600; font-size: 1.1rem; white-space: nowrap; box-shadow: inset 6px 0 0 var(--zone); padding-left: 1.1rem; }
@media (max-width: 40rem) {
  .zones thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .zones tr { display: block; border-bottom: 1px solid var(--ink); }
  .zones tbody th, .zones td { display: block; border: 0; white-space: normal; }
  .zones td { padding-top: 0.15rem; }
  .zones td:last-child { font-style: italic; color: var(--ink-2); }
}
.shot { margin: 2rem 0; max-width: 46rem; }
.shot img { display: block; width: 100%; height: auto; border: 1px solid var(--ink); background: var(--paper-deep); }
.shot--narrow { max-width: 32rem; }
.shot--portrait { max-width: 22rem; }
.shot figcaption { margin-top: 0.5rem; font-size: 0.85rem; font-style: italic; color: var(--ink-2); }
.faq { max-width: 44rem; border-top: 2px solid var(--ink); }
.faq section { padding: 1rem 0; border-bottom: 1px solid var(--line); }
.faq h3 { margin: 0 0 0.4rem; font-family: var(--font-lettering); font-weight: 600; font-size: 1.3rem; line-height: 1.15; }
.faq p { margin: 0; }
.cta { margin: 3rem 0 2rem; max-width: 44rem; padding: 1.25rem 1.25rem 1.1rem; border: 2px solid var(--ink); background: var(--paper); box-shadow: 6px 6px 0 var(--zone); }
.cta p { margin: 0 0 0.75rem; }
.cta__title { font-family: var(--font-lettering); font-weight: 600; font-size: 1.6rem; line-height: 1.1; }
.cta__button { display: inline-block; padding: 0.6rem 1.1rem; background: var(--ink); color: var(--paper); font-family: var(--font-lettering); font-weight: 600; font-size: 1.15rem; text-decoration: none; }
.cta__button:hover { background: var(--ink-2); }
.cta__button:focus-visible { background: var(--ink); outline-color: var(--zone); }
.money__tm { font-size: 0.8rem; color: var(--ink-2); }
`;

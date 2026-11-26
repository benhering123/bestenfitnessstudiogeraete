// Frame for one blog post: breadcrumbs, H1, byline with the ownership line, the MDX body and the
// related-posts block, plus BlogPosting, BreadcrumbList and (when the post has a FAQ) FAQPage JSON-LD.
// Posts sit under the money page in the breadcrumb trail, which is the hub of this site.
import Link from "next/link";
import { Byline } from "@/app/byline";
import RelatedPosts from "@/components/RelatedPosts";
import type { PostMeta } from "@/lib/posts";
import { breadcrumbSchema, contentPageSchema, faqPageSchema, jsonLd, type Faq } from "@/lib/schema";

export const HUB = { path: "/fitnessstudio-geraete", name: "Fitnessstudio-Geräte" };

type Props = {
  meta: PostMeta;
  related?: string[];
  faqs?: Faq[];
  schema?: Record<string, unknown>[]; // extra JSON-LD the post builds itself, e.g. an ItemList
  children: React.ReactNode;
};

export default function PostLayout({ meta, related = [], faqs, schema = [], children }: Props) {
  const path = `/${meta.slug}`;
  const crumbs = [
    { name: "Start", path: "/" },
    { name: HUB.name, path: HUB.path },
    { name: meta.title, path },
  ];
  const ld = [
    contentPageSchema({
      type: "BlogPosting",
      path,
      headline: meta.h1,
      description: meta.description,
      published: meta.published,
      modified: meta.updated,
      image: meta.image,
    }),
    breadcrumbSchema(crumbs),
    ...(faqs?.length ? [faqPageSchema(faqs)] : []),
    ...schema,
  ];
  return (
    <article className="flat post">
      <style href="post-layout" precedence="default">
        {POST_CSS}
      </style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <nav aria-label="Brotkrumen" className="flat__crumbs">
        <ol className="post__crumbs">
          <li>
            <Link href="/">Start</Link>
          </li>
          <li>
            <Link href={HUB.path}>{HUB.name}</Link>
          </li>
          <li aria-current="page">{meta.title}</li>
        </ol>
      </nav>
      {meta.draft ? <p className="post__draft">Entwurf, nicht veröffentlicht</p> : null}
      <h1>{meta.h1}</h1>
      <Byline author="Damian Stal" date={meta.updated} />
      {children}
      <RelatedPosts paths={related} />
    </article>
  );
}

const POST_CSS = `
.post__crumbs { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }
.post__crumbs li + li::before { content: "/"; padding: 0 0.4rem; color: var(--ink-2); }
.post__draft { display: inline-block; margin: 0 0 0.75rem; padding: 0.15rem 0.6rem; background: var(--zone); font-family: var(--font-lettering); font-weight: 600; font-size: 0.85rem; letter-spacing: 0.08em; text-transform: uppercase; }
.related { margin: 3.5rem 0 1rem; max-width: 44rem; border-top: 2px solid var(--ink); padding-top: 1rem; }
.related h2 { margin: 0 0 0.75rem; font-size: 1.6rem; }
.related ul { list-style: none; margin: 0; padding: 0; }
.related li { padding: 0.6rem 0; border-bottom: 1px solid var(--line); }
.related a { font-family: var(--font-lettering); font-weight: 600; font-size: 1.2rem; line-height: 1.2; }
.related small { display: block; margin-top: 0.15rem; font-size: 0.85rem; color: var(--ink-2); }
.post .stand { font-size: 0.85rem; font-style: italic; color: var(--ink-2); margin: -1rem 0 0; }
.post .tm { font-size: 0.8rem; color: var(--ink-2); }
.cards { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr)); margin: 1.75rem 0; }
.card { background: var(--paper); border: 1px solid var(--ink); padding: 1rem 1.1rem 0.9rem; font-size: 0.95rem; }
.card--lead { border-width: 2px; box-shadow: 6px 6px 0 var(--zone); }
.card h3 { margin: 0 0 0.35rem; font-family: var(--font-lettering); font-weight: 600; font-size: 1.45rem; line-height: 1.1; }
.card p { margin: 0 0 0.5rem; }
.card dl { margin: 0.5rem 0 0; }
.card dt { font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); margin-top: 0.55rem; }
.card dd { margin: 0.1rem 0 0; }
.card details { margin-top: 0.7rem; font-size: 0.85rem; }
.card summary { cursor: pointer; font-family: var(--font-lettering); font-weight: 600; }
.card details ul { margin: 0.35rem 0 0; padding-left: 1.1rem; overflow-wrap: anywhere; }
.overview { margin: 1.5rem 0; max-width: 60rem; overflow-x: auto; }
.overview table { width: 100%; border-collapse: collapse; background: var(--paper); border: 2px solid var(--ink); font-size: 0.92rem; }
.overview caption { caption-side: top; text-align: left; padding-bottom: 0.5rem; font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); }
.overview th, .overview td { text-align: left; vertical-align: top; padding: 0.55rem 0.7rem; border-bottom: 1px solid var(--line); }
.overview thead th { font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.06em; text-transform: uppercase; background: var(--paper-deep); border-bottom: 2px solid var(--ink); }
.overview tbody th { font-family: var(--font-lettering); font-weight: 600; font-size: 1.05rem; white-space: nowrap; }
.overview__note { font-size: 0.85rem; color: var(--ink-2); max-width: 44rem; }
.overview__note ul { padding-left: 1.1rem; overflow-wrap: anywhere; }
`;

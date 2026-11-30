/// <reference types="mdx" />
import type { Metadata } from "next";
import Link from "next/link";
import Content, * as about from "@/content/ueber-uns.mdx";
import { Byline } from "../byline";
import {
  breadcrumbSchema,
  faqPageSchema,
  jsonLd,
  organizationSchema,
  type Faq,
} from "@/lib/schema";

type FactValue = string | { text: string; href: string }[];
type Fact = { term: string; value: FactValue };

// MDX named exports are untyped; this page owns the shape.
const { facts, faqs } = about as unknown as { facts: Fact[]; faqs: Faq[] };

export const metadata: Metadata = {
  title: "Über uns: Telju Fitness",
  description:
    "Wer hinter diesem Planungshandbuch steht: Telju Fitness baut Studiogeräte in Spanien und richtet neue Fitnessstudios von 300 bis 800 m² ein. Leistungen, Team, Ablauf und Fakten.",
  alternates: { canonical: "/ueber-uns" },
};

// Date this page's content last changed. The byline and the sitemap both read it.
const UPDATED = "2026-11-26";

function FactList({ items }: { items: Fact[] }) {
  return (
    <dl className="facts">
      {items.map((f) => (
        <div key={f.term}>
          <dt>{f.term}</dt>
          <dd>
            {typeof f.value === "string"
              ? f.value
              : f.value.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ", "}
                    <a href={l.href} target="_blank" rel="noopener">
                      {l.text}
                    </a>
                  </span>
                ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}
    </div>
  );
}

export default function UeberUnsPage() {
  const schema = [
    organizationSchema(),
    faqPageSchema(faqs),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: "Über uns", path: "/ueber-uns" },
    ]),
  ];
  return (
    <article className="doc">
      <style href="ueber-uns" precedence="default">
        {DOC_CSS}
      </style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav aria-label="Brotkrumen" className="crumbs">
        <Link href="/">Start</Link> / <span aria-current="page">Über uns</span>
      </nav>
      <h1>Über uns: Telju Fitness und dieses Handbuch</h1>
      <Byline author="Damian Stal" date={UPDATED} />
      <div className="doc__body">
        <Content components={{ FactList, FaqList }} />
      </div>
    </article>
  );
}

// Page-scoped prose styles. globals.css belongs to the site shell, so these live here.
const DOC_CSS = `
.doc { max-width: 46rem; }
.crumbs { font-family: var(--font-lettering); font-size: 0.95rem; color: var(--ink-2); margin-bottom: 1.25rem; }
.crumbs a { color: inherit; }
.doc__body > p:first-child { font-size: 1.2rem; line-height: 1.5; }
.doc__body p, .doc__body li { max-width: 40rem; }
.doc__body h2 { margin-top: 3.5rem; padding-top: 1rem; border-top: 2px solid var(--ink); }
.doc__body h3 { font-family: var(--font-lettering); font-weight: 600; font-size: 1.35rem; line-height: 1.15; margin: 2rem 0 0.4rem; }
.doc__body h3 + p { margin-top: 0; }
.doc__body ol, .doc__body ul { padding-left: 1.4rem; }
.doc__body li { margin-bottom: 0.4rem; }
.doc__body li::marker { font-family: var(--font-lettering); font-weight: 600; }
.facts { margin: 1.5rem 0 0; border-top: 2px solid var(--ink); background: var(--paper); }
.facts > div { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.15rem 1.5rem; padding: 0.7rem 0; border-bottom: 1px solid var(--line); }
@media (min-width: 40rem) { .facts > div { grid-template-columns: 11rem minmax(0, 1fr); } }
.facts dt { font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); padding-top: 0.2rem; }
.facts dd { margin: 0; }
.faq section { border-bottom: 1px solid var(--line); padding-bottom: 0.5rem; }
.faq h3 { margin-top: 1.5rem; }
`;

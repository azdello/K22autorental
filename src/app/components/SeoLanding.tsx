import Link from "next/link";
import type { ReactNode } from "react";

const SITE = "https://k22autorentals.com";

export type Faq = { q: string; a: string };

export function jsonLd(data: unknown) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function crumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.path}`,
    })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="seoFaq">
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Trail({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="seoTrail">
      {items.map((it, i) => (
        <span key={it.name}>
          {it.href ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          {i < items.length - 1 ? <i aria-hidden="true">/</i> : null}
        </span>
      ))}
    </nav>
  );
}

export function CtaBand({ title }: { title: string }) {
  return (
    <div className="ctaBand shine mt-16">
      <div className="ctaGlow" aria-hidden="true" />
      <div className="relative">
        <h2 className="display secTitle max-w-md">{title}</h2>
        <p className="lead mt-4 max-w-sm">Have your dates and vehicle type ready and we confirm on the call.</p>
      </div>
      <div className="relative flex flex-col sm:flex-row gap-4 shrink-0">
        <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
        <Link href="/enquiry" className="btnOutline">Send an enquiry</Link>
      </div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="seoSec">
      <h2 className="display">{title}</h2>
      {children}
    </section>
  );
}

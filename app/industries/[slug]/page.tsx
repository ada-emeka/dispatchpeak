import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { INDUSTRIES, getIndustry } from "@/content/industries";
import { CtaSection } from "@/components/CtaSection";
import { Faq } from "@/components/Faq";
import { JsonLd, faqLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return {
    title: ind.title,
    description: ind.description,
    alternates: { canonical: `/industries/${ind.slug}` },
    openGraph: { title: ind.title, description: ind.description, url: `${SITE.url}/industries/${ind.slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: ind.title,
    serviceType: `Remote dispatch for ${ind.name}`,
    description: ind.description,
    provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url },
    areaServed: "US",
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE.url}/industries` },
      { "@type": "ListItem", position: 3, name: ind.name, item: `${SITE.url}/industries/${ind.slug}` },
    ],
  };
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <section className="page-hero">
        <div className="section-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/industries">Industries</Link> / {ind.name}
          </nav>
          <h1 className="section-title">{ind.h1}</h1>
          <p className="section-sub">{ind.intro}</p>
          <div className="hero-cta left">
            <Link href="#get-started" className="btn btn-accent btn-lg">Book a Free Call</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">The Problem</div>
            <h2 className="section-title">Where {ind.name} Businesses Lose Jobs</h2>
          </div>
          <div className="services-grid">
            {ind.pains.map((p) => (
              <div className="service-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">What Your Dispatcher Handles</div>
            <h2 className="section-title">Your Dedicated {ind.name} Dispatcher</h2>
          </div>
          <ul className="service-features big">
            {ind.handles.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <p className="section-sub" style={{ marginTop: 24 }}>
            Plans start from $500/month, month-to-month, with a free 5-day pilot. <Link href="/#pricing">See pricing</Link>.
          </p>
        </div>
      </section>

      <section>
        <div className="section-inner">
          <div className="section-header centered">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">{ind.name} Dispatch Questions</h2>
          </div>
          <Faq items={ind.faqs} />
        </div>
      </section>

      <section className="alt">
        <div className="section-inner">
          <p className="section-label">Other industries</p>
          <div className="industry-chips left">
            {others.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="chip">
                <span aria-hidden="true">{i.icon}</span> {i.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection defaultIndustry={ind.name === "General Contractors" ? "General Contractor" : ind.name} idPrefix={`i-${ind.slug}`} title={`Get a Dedicated ${ind.name} Dispatcher This Week`} />
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd(ind.faqs)} />
      <JsonLd data={crumbs} />
    </>
  );
}

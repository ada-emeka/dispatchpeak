import Link from "next/link";
import type { Metadata } from "next";
import { INDUSTRIES } from "@/content/industries";
import { CtaSection } from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Remote Dispatch Services by Industry",
  description: "Remote dispatch for HVAC, plumbing, electrical, roofing, pest control, cleaning, locksmith, contractors and appliance repair businesses.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-inner">
          <h1 className="section-title">Remote Dispatch for Every Home Service Trade</h1>
          <p className="section-sub">Pick your industry to see how a dedicated DispatchPeak dispatcher fits your business.</p>
        </div>
      </section>
      <section>
        <div className="section-inner">
          <div className="services-grid">
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="service-card link-card">
                <div className="service-icon icon-blue" aria-hidden="true">{i.icon}</div>
                <h2 className="card-h">{i.name}</h2>
                <p>{i.description}</p>
                <span className="more">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaSection idPrefix="ind" />
    </>
  );
}

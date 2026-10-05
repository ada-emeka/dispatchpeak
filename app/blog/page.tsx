import Link from "next/link";
import type { Metadata } from "next";
import { POSTS } from "@/content/posts";

export const metadata: Metadata = {
  title: "Blog — Dispatch Tips for Home Service Businesses",
  description: "Guides on remote dispatching, answering service calls and growing a home service business.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="section-inner">
          <h1 className="section-title">DispatchPeak Blog</h1>
          <p className="section-sub">Practical guides for home service owners.</p>
        </div>
      </section>
      <section>
        <div className="section-inner">
          <div className="services-grid">
            {POSTS.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="service-card link-card">
                <time dateTime={p.date} className="post-date">{p.date}</time>
                <h2 className="card-h">{p.title}</h2>
                <p>{p.description}</p>
                <span className="more">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

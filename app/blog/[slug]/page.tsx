import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS, getPost } from "@/content/posts";
import { Faq } from "@/components/Faq";
import { JsonLd, faqLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <>
      <article className="prose">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/blog">Blog</Link>
        </nav>
        <h1>{post.title}</h1>
        <p className="post-date"><time dateTime={post.date}>{post.date}</time></p>
        <p className="answer-box"><strong>Short answer:</strong> {post.answer}</p>
        {post.sections.map((s) => (
          <section key={s.h} className="prose-section">
            <h2>{s.h}</h2>
            {s.p.map((t) => <p key={t}>{t}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <h2>Frequently asked questions</h2>
        <Faq items={post.faqs} />
        <div className="prose-cta">
          <p>Want a dispatcher of your own? <Link href="/#get-started" className="btn btn-accent">Book a free call</Link></p>
        </div>
      </article>
      <JsonLd data={articleLd} />
      <JsonLd data={faqLd(post.faqs)} />
    </>
  );
}

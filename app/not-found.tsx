import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="section-inner">
        <h1 className="section-title">Page not found</h1>
        <p className="section-sub">That page doesn&apos;t exist. <Link href="/">Return home</Link>.</p>
      </div>
    </section>
  );
}

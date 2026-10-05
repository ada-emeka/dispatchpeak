import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Your Free Call",
  robots: { index: false, follow: false },
};

export default function BookPage() {
  return (
    <section className="page-hero book">
      <div className="section-inner">
        <h1 className="section-title">Thanks — now pick a time for your free call</h1>
        <p className="section-sub">
          We&apos;ve received your details. Choose a 30-minute slot below and we&apos;ll show you how DispatchPeak works for your business.
        </p>
        {SITE.bookingUrl ? (
          <div className="booking-frame">
            <iframe src={SITE.bookingUrl} title="Book a call with DispatchPeak" loading="lazy" />
            <p className="form-note">
              Calendar not loading? <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.
            </p>
          </div>
        ) : (
          <p className="answer-box">
            We&apos;ll email you at the address you provided to schedule your call. You can also reach us at{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        )}
        <p className="form-note">
          {SITE.phoneTel && <>Prefer to talk now? Call <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>. </>}
          <Link href="/">← Back to home</Link>
        </p>
      </div>
    </section>
  );
}

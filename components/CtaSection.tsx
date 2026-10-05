import { SITE } from "@/lib/site";
import { LeadForm } from "./LeadForm";

export function CtaSection({
  defaultIndustry,
  title = "Get a Dedicated Dispatcher for Your Business This Week",
  idPrefix = "cta",
}: {
  defaultIndustry?: string;
  title?: string;
  idPrefix?: string;
}) {
  return (
    <section id="get-started">
      <div className="section-inner cta-grid">
        <div className="cta-copy">
          <div className="section-label">Ready to Stop Missing Jobs?</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-sub">
            Tell us about your business and pick a time for a free 30-minute call. We&apos;ll show you exactly how DispatchPeak works for you — no obligation.
          </p>
          <ul className="cta-contacts">
            {SITE.phoneTel && (
              <li>📞 <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
            )}
            <li>✉️ <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
        <div className="cta-form-card">
          <LeadForm defaultIndustry={defaultIndustry} idPrefix={idPrefix} />
        </div>
      </div>
    </section>
  );
}

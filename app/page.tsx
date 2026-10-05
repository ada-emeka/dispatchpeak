import Link from "next/link";
import type { Metadata } from "next";
import { CtaSection } from "@/components/CtaSection";
import { Faq } from "@/components/Faq";
import { JsonLd, faqLd } from "@/components/JsonLd";
import { INDUSTRIES } from "@/content/industries";
import { FAQS } from "@/content/faqs";

export const metadata: Metadata = {
  title: { absolute: "DispatchPeak — Remote Dispatch Services for Home Service Businesses" },
  alternates: { canonical: "/" },
};

const SERVICES = [
  { icon: "📞", cls: "icon-orange", featured: true, title: "Inbound Call Handling", text: "We answer every call in your business name, professionally and promptly — no more voicemails, no more missed leads.", features: ["Live answer during your business hours", "After-hours & weekend emergency coverage", "Call scripts tailored to your business", "Customer intake & job qualification", "Immediate escalation for emergencies"] },
  { icon: "📅", cls: "icon-blue", title: "Scheduling & Booking", text: "We book appointments directly into your software, assign the right tech, and confirm everything with the customer.", features: ["Works with Jobber, ServiceTitan, Housecall Pro", "Technician assignment by skill & location", "Customer confirmation & reminders", "Rescheduling & cancellation handling", "Same-day emergency job insertion"] },
  { icon: "📍", cls: "icon-green", title: "Tech Coordination", text: "We keep your technicians informed, on schedule, and moving efficiently from job to job throughout the day.", features: ["Job briefings before each dispatch", "Real-time schedule updates", "Customer ETA communication", "Parts & supply coordination", "End-of-day job status follow-up"] },
  { icon: "📋", cls: "icon-purple", title: "Admin & Follow-Up", text: "The paperwork and follow-up that always gets pushed aside — we handle it consistently so nothing falls through the cracks.", features: ["Post-job follow-up calls", "Review request outreach", "Invoice & job note entry", "Missed call callback within minutes", "Daily job & call summary reports"] },
];

const PROBLEMS = [
  ["📵", "Calls going to voicemail", "You're under a sink or on a roof — the phone rings, you miss it, and that customer calls your competitor instead."],
  ["😤", "Owner doing everything", "You're trying to run jobs, answer calls, book appointments, and manage techs all at once. Something always slips."],
  ["🕗", "No after-hours coverage", "Emergency calls at 7pm, Saturday mornings, and holidays go unanswered — even though that's when customers need you most."],
  ["💸", "In-house staff too expensive", "A full-time office dispatcher in the US costs $3,000–$4,500/month plus benefits. For a small operation, that's often not viable."],
];

const STEPS = [
  ["Free Discovery Call", "We learn how your business runs — your hours, your services, your team, and what a perfect dispatcher looks like for you."],
  ["We Set Everything Up", "We create your call scripts, get access to your scheduling software, and configure your call forwarding. You don't lift a finger."],
  ["Your Dispatcher Goes Live", "Within 48 hours, your dedicated dispatcher is live — answering calls, booking jobs, and coordinating your techs in real time."],
  ["You Focus on the Work", "Get daily reports, review performance anytime, and scale your dispatcher's hours as your business grows. We grow with you."],
];

const VALUE = [
  ["🎯", "Dedicated to your business only", "Your dispatcher works exclusively for you — not shared across 20 other clients"],
  ["🕐", "Coverage when you need it most", "Evenings, weekends, and holidays — we're there when your competitors go to voicemail"],
  ["📈", "More jobs booked, more revenue", "Every answered call is a potential job. Stop losing revenue to missed calls."],
  ["🔄", "No long-term contracts", "Month-to-month. Scale up or pause anytime. We earn your business every month."],
];

const PRICING = [
  ["Part-Time Dispatcher", "20 hrs/week · Mon–Fri", "From $500/mo"],
  ["Full-Time Dispatcher", "40 hrs/week · Mon–Fri", "From $800/mo"],
  ["Extended Coverage", "Includes evenings & weekends", "From $1,100/mo"],
  ["24/7 Emergency Coverage", "Around-the-clock dispatching", "Custom quote"],
];

const TRUST = [
  ["🎁", "Free 5-Day Pilot", "Try a dedicated dispatcher for a full week at no cost. You see the actual calls answered and jobs booked before you pay a cent."],
  ["👤", "A Dispatcher of Your Own", "You get a designated dispatcher assigned to your business — not a rotating pool. They learn your services, your service area, and your customers, and answer every call in your name."],
  ["⭐", "Experienced Dispatchers", "Your calls are handled by trained, experienced dispatchers who know home-service scheduling — qualifying jobs, triaging emergencies, and booking work straight into your calendar without missing a beat."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-badge">📞 Remote Dispatching · 24/7 Coverage</div>
          <h1>Never Miss a Service Call <em>Again</em></h1>
          <p>DispatchPeak provides dedicated remote dispatchers for HVAC, plumbing, electrical, and contractor businesses — so every call is answered, every job is booked, and your techs stay busy.</p>
          <div className="hero-cta">
            <Link href="#get-started" className="btn btn-accent btn-lg">Book a Free Consultation</Link>
            <Link href="#services" className="btn btn-outline btn-lg">See How It Works</Link>
          </div>
          <div className="hero-stats">
            {[
              ["62%", "of missed calls never call back"],
              ["$400", "average value of a missed service job"],
              ["70%", "less than a full-time in-house hire"],
              ["48h", "average time to onboard your dispatcher"],
            ].map(([n, l]) => (
              <div className="stat-item" key={n}>
                <span className="stat-num">{n}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="industries">
        <div className="industries-inner">
          <p>Serving small businesses in</p>
          <div className="industry-chips">
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="chip">
                <span aria-hidden="true">{i.icon}</span> {i.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <section id="problem">
        <div className="section-inner">
          <div className="problem-grid">
            <div>
              <div className="section-label">Sound Familiar?</div>
              <h2 className="section-title">Your Phone Is Costing You Thousands Every Month</h2>
              <p className="section-sub">Small home service businesses lose more revenue to missed and mishandled calls than almost anything else. DispatchPeak exists to fix exactly that.</p>
            </div>
            <div className="problem-cards">
              {PROBLEMS.map(([icon, t, p]) => (
                <div className="problem-card" key={t}>
                  <div className="problem-icon" aria-hidden="true">{icon}</div>
                  <div><h3>{t}</h3><p>{p}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="section-inner">
          <div className="section-header centered">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">Your Dedicated Remote Dispatch Team</h2>
            <p className="section-sub">We handle everything between the customer&apos;s first call and your technician arriving on-site — so you can focus on doing the actual work.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className={`service-card${s.featured ? " featured" : ""}`} key={s.title}>
                <div className={`service-icon ${s.cls}`} aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="service-features">
                  {s.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how">
        <div className="section-inner">
          <div className="section-header centered">
            <div className="section-label">The Process</div>
            <h2 className="section-title">Running in 4 Simple Steps</h2>
            <p className="section-sub">From your first call with us to a fully operational remote dispatcher — fast, simple, and built around your business.</p>
          </div>
          <div className="steps-grid">
            {STEPS.map(([t, p], i) => (
              <div className="step-card" key={t}>
                <div className="step-number">{i + 1}</div>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="section-inner">
          <div className="value-grid">
            <div>
              <div className="section-label">Why DispatchPeak</div>
              <h2 className="section-title">All the Benefits of an In-House Dispatcher — Without the Cost</h2>
              <p className="section-sub">A full-time US dispatcher costs $3,000–$4,500/month before benefits and overhead. DispatchPeak gives you the same coverage for a fraction of the price.</p>
              <div className="value-points">
                {VALUE.map(([icon, t, p]) => (
                  <div className="value-point" key={t}>
                    <div className="value-point-icon" aria-hidden="true">{icon}</div>
                    <div><h3>{t}</h3><p>{p}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Simple, Flat-Rate Pricing</h3>
                <p>No hourly surprises. No hidden fees. Just results.</p>
              </div>
              <div className="pricing-body">
                {PRICING.map(([n, sub, price]) => (
                  <div className="pricing-row" key={n}>
                    <span>{n}<br /><small>{sub}</small></span>
                    <span className="pricing-price">{price}</span>
                  </div>
                ))}
              </div>
              <p className="pricing-note">*All plans include onboarding, call scripting &amp; software setup at no extra charge</p>
              <div className="pricing-cta">
                <Link href="#get-started" className="btn btn-accent">Get a Custom Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="trust">
        <div className="section-inner">
          <div className="section-header centered">
            <div className="section-label">Why Owners Try Us</div>
            <h2 className="section-title">No Risk. No Lock-In. No Games.</h2>
            <p className="section-sub">DispatchPeak is a new service — so instead of testimonials you can&apos;t verify, we put the risk on us and let a week of real calls do the talking.</p>
          </div>
          <div className="trust-grid">
            {TRUST.map(([icon, t, p]) => (
              <div className="trust-card" key={t}>
                <div className="trust-icon" aria-hidden="true">{icon}</div>
                <h3 className="trust-title">{t}</h3>
                <p className="trust-text">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="section-inner">
          <div className="section-header centered">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">Common Questions</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      <CtaSection idPrefix="home" />
      <JsonLd data={faqLd(FAQS)} />
    </>
  );
}

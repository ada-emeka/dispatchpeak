import Link from "next/link";
import { SITE } from "@/lib/site";
import { INDUSTRIES } from "@/content/industries";

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="logo">Dispatch<span style={{ color: "var(--accent)" }}>Peak</span></Link>
          <p>Remote dispatch services for home service businesses. Every call answered. Every job booked.</p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link href="/#services">Call Handling</Link></li>
            <li><Link href="/#services">Scheduling</Link></li>
            <li><Link href="/#services">Tech Coordination</Link></li>
            <li><Link href="/#services">Admin &amp; Follow-Up</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Industries</h4>
          <ul>
            {INDUSTRIES.slice(0, 5).map((i) => (
              <li key={i.slug}><Link href={`/industries/${i.slug}`}>{i.name}</Link></li>
            ))}
            <li><Link href="/industries">All industries</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            {SITE.phoneTel && <li><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>}
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/#get-started">Book a Call</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DispatchPeak. All rights reserved.</span>
        <span><Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Terms of Service</Link></span>
      </div>
    </footer>
  );
}

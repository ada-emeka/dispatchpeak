import Link from "next/link";
import { SITE } from "@/lib/site";

export function Nav() {
  return (
    <nav aria-label="Main">
      <div className="nav-inner">
        <Link href="/" className="logo">Dispatch<span>Peak</span></Link>
        <ul className="nav-links">
          <li><Link href="/#services">Services</Link></li>
          <li><Link href="/industries">Industries</Link></li>
          <li><Link href="/#pricing">Pricing</Link></li>
          <li><Link href="/#how">How It Works</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/#faq">FAQ</Link></li>
        </ul>
        <div className="nav-actions">
          {SITE.phoneTel && (
            <a href={`tel:${SITE.phoneTel}`} className="nav-phone">{SITE.phoneDisplay}</a>
          )}
          <Link href="/#get-started" className="btn btn-primary">Get Started</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Menu">☰</summary>
          <div className="mobile-menu-panel">
            <Link href="/#services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/#how">How It Works</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/#faq">FAQ</Link>
            {SITE.phoneTel && <a href={`tel:${SITE.phoneTel}`}>📞 {SITE.phoneDisplay}</a>}
            <Link href="/#get-started" className="btn btn-primary">Get Started</Link>
          </div>
        </details>
      </div>
    </nav>
  );
}

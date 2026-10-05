import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated={SITE.lastUpdated}>
      <p>This policy explains what information DispatchPeak (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through {SITE.url.replace("https://", "")}, how we use it and the choices you have.</p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you give us:</strong> name, business name, email, phone number, country, industry, team size, call volume, coverage needs, scheduling software and any message you submit through our forms.</li>
        <li><strong>Booking information:</strong> details you provide when scheduling a call through our Google Calendar booking page.</li>
        <li><strong>Usage information:</strong> page views and basic technical data (such as browser, device and referring page) collected through Vercel Web Analytics, which is designed to operate without cookies. We also record UTM campaign parameters and the page a form was submitted from.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry, schedule and hold your consultation call and provide our services.</li>
        <li>To contact you by phone, email or text about your request and follow up on it.</li>
        <li>To understand which pages and campaigns work so we can improve the site.</li>
        <li>To protect the site from spam and abuse.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We do not sell your personal information. We use service providers who process it on our behalf: Google (Sheets and Calendar) to store leads and manage bookings, our email provider (Namecheap PrivateEmail) to send and receive email, and Vercel to host the site and provide analytics. We may also disclose information if required by law.</p>

      <h2>Text messages and calls</h2>
      <p>By submitting a form and ticking the consent box you agree that we may contact you about your request. Message and data rates may apply. You can opt out at any time by replying STOP to a text or telling us you no longer wish to be contacted.</p>

      <h2>Retention</h2>
      <p>We keep lead information for as long as needed to respond to you and operate our business, and delete it on request unless we must retain it by law.</p>

      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to certain processing. To exercise these rights, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>

      <h2>Security</h2>
      <p>We use reasonable technical and organisational measures to protect your information, but no method of transmission or storage is completely secure.</p>

      <h2>Changes</h2>
      <p>We may update this policy and will post the new date at the top of this page.</p>

      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </Legal>
  );
}

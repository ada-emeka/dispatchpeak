import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <Legal title="Terms of Service" updated={SITE.lastUpdated}>
      <p>These terms govern your use of {SITE.url.replace("https://", "")} and any DispatchPeak services. By using the site or requesting our services you agree to them.</p>

      <h2>Our services</h2>
      <p>DispatchPeak provides remote dispatch services to home service businesses, such as answering calls, booking appointments and coordinating technicians. The specific scope, hours and fees for your account are agreed with you in writing before service begins.</p>

      <h2>Free pilot</h2>
      <p>We may offer a free pilot period. A pilot carries no obligation to continue, and no payment is due unless you choose a paid plan.</p>

      <h2>Pricing and billing</h2>
      <p>Prices shown on the site are starting prices and may vary based on your requirements. Paid plans are billed month-to-month and may be cancelled by either party with notice as set out in your service agreement.</p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Provide accurate information and the access (such as scheduling-software logins and call forwarding) we need to deliver the service.</li>
        <li>Make sure you are authorised to forward calls and share customer information with us, and that your use of the service complies with applicable laws, including call-recording and consent requirements.</li>
        <li>Define the escalation rules for emergencies that you want your dispatcher to follow.</li>
      </ul>

      <h2>No guarantees</h2>
      <p>Statistics and examples on the site are illustrative and not a guarantee of results. We do not promise a particular number of booked jobs or amount of revenue.</p>

      <h2>Limitation of liability</h2>
      <p>To the fullest extent permitted by law, DispatchPeak is not liable for indirect, incidental or consequential damages, including lost profits or lost business, arising from use of the site or services. Our total liability is limited to the fees you paid us in the three months before the claim.</p>

      <h2>Acceptable use</h2>
      <p>Do not misuse the site, attempt to gain unauthorised access, or submit false or abusive information through our forms.</p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. Continued use after changes means you accept them.</p>

      <h2>Contact</h2>
      <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </Legal>
  );
}

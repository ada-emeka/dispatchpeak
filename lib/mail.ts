import nodemailer from "nodemailer";
import type { LeadInput } from "./lead";
import { SITE } from "./site";

export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function transport() {
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "mail.privateemail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

export async function sendLeadEmails(lead: LeadInput) {
  const t = transport();
  const from = `"${SITE.name}" <${process.env.SMTP_USER}>`;
  const phone = `${lead.dialCode} ${lead.phone}`.trim();

  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Business", lead.businessName],
    ["Email", lead.email],
    ["Phone", phone],
    ["Country", lead.country],
    ["Industry", lead.industry],
    ["Team size", lead.teamSize],
    ["Calls / week", lead.callVolume],
    ["Coverage wanted", lead.coverage],
    ["Software", lead.software],
    ["Message", lead.message || "—"],
    ["Source page", lead.sourcePage || "—"],
    ["UTM", [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ") || "—"],
  ];

  const notify = t.sendMail({
    from,
    to: process.env.LEAD_NOTIFY_TO || SITE.email,
    replyTo: lead.email,
    subject: `New lead: ${lead.businessName} (${lead.industry})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<h2>New DispatchPeak lead</h2><table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
      .join("")}</table>`,
  });

  const bookingLine = SITE.bookingUrl
    ? `Pick a time for your free call here: ${SITE.bookingUrl}`
    : `Reply to this email and we'll find a time that works.`;

  const confirm = t.sendMail({
    from,
    to: lead.email,
    subject: "We got your request — DispatchPeak",
    text: `Hi ${lead.name.split(" ")[0]},\n\nThanks for reaching out about dispatch coverage for ${lead.businessName}. ${bookingLine}\n\nIf you need us sooner${
      SITE.phoneDisplay ? `, call ${SITE.phoneDisplay}` : ", just reply to this email"
    }.\n\n— The DispatchPeak team`,
  });

  const results = await Promise.allSettled([notify, confirm]);
  return results.every((r) => r.status === "fulfilled");
}

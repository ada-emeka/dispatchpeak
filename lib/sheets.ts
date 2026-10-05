import { google } from "googleapis";
import type { LeadInput } from "./lead";

export const SHEET_HEADERS = [
  "Timestamp (UTC)",
  "Name",
  "Business",
  "Email",
  "Phone",
  "Country",
  "Industry",
  "Team size",
  "Calls / week",
  "Coverage wanted",
  "Software",
  "Message",
  "Source page",
  "UTM source",
  "UTM medium",
  "UTM campaign",
  "Referrer",
  "Status",
];

export function sheetsConfigured() {
  return Boolean(
    process.env.GOOGLE_SHEET_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY,
  );
}

// Prevent spreadsheet formula injection from user-supplied text.
const safe = (v: string) => (/^[=+\-@\t\r]/.test(v) ? `'${v}` : v);

export async function appendLeadToSheet(lead: LeadInput) {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const tab = process.env.GOOGLE_SHEET_TAB || "Leads";
  const range = `${tab}!A:R`;

  const row = [
    new Date().toISOString(),
    lead.name,
    lead.businessName,
    lead.email,
    `${lead.dialCode} ${lead.phone}`.trim(),
    lead.country,
    lead.industry,
    lead.teamSize,
    lead.callVolume,
    lead.coverage,
    lead.software,
    lead.message,
    lead.sourcePage,
    lead.utmSource,
    lead.utmMedium,
    lead.utmCampaign,
    lead.referrer,
    "New",
  ].map((v) => safe(String(v ?? "")));

  // Write the header row once if the tab is empty.
  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEET_ID!,
    range: `${tab}!A1:A1`,
  });
  if (!existing.data.values?.length) {
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID!,
      range,
      valueInputOption: "RAW",
      requestBody: { values: [SHEET_HEADERS] },
    });
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID!,
    range,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [row] },
  });
}

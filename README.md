# DispatchPeak website

Next.js (App Router, TypeScript) lead-generation site, deployed on Vercel.

## How a lead flows
Form (`components/LeadForm.tsx`) → `POST /api/lead` (validated with Zod, honeypot, basic throttle)
→ appended to **Google Sheets** + notification and confirmation emails via **PrivateEmail SMTP**
→ visitor is redirected to `/book` (embeds your Google Calendar booking page).
If both Sheets and email fail, the visitor sees an error (the lead is also logged in Vercel function logs).

## Vercel environment variables
See `.env.example`. Set these in Vercel → Project → Settings → Environment Variables:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (sitemap, metadata) |
| `NEXT_PUBLIC_PHONE_DISPLAY` / `NEXT_PUBLIC_PHONE_TEL` | Phone shown in nav, footer, CTA (hidden if unset) |
| `NEXT_PUBLIC_BOOKING_URL` | Google Calendar appointment page URL |
| `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_TAB` | Target spreadsheet / tab (default tab `Leads`) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` | Service account credentials |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `LEAD_NOTIFY_TO` | PrivateEmail SMTP |

### Google Sheets setup
1. Google Cloud console → create a project → enable the **Google Sheets API**.
2. Create a **service account**, then a JSON key. Use its `client_email` and `private_key`.
3. Create the spreadsheet and **share it with the service account email as Editor**. Headers are written automatically.

### Analytics
Vercel Web Analytics is included; enable it in Vercel → Project → Analytics. A `lead_submitted` custom event is tracked
(custom events need a Vercel plan that supports them).

## Content
- Industry landing pages: `content/industries.ts` (one page per entry at `/industries/<slug>`)
- Blog / AEO posts: `content/posts.ts`
- Site-wide FAQs: `content/faqs.ts`
- Stats and pricing: `app/page.tsx` (placeholders pending verified numbers)
- Privacy / Terms: `app/privacy`, `app/terms` — draft text, have it reviewed before relying on it.

## Develop
```
npm install
npm run dev
```

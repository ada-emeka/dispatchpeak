import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead";
import { appendLeadToSheet, sheetsConfigured } from "@/lib/sheets";
import { mailConfigured, sendLeadEmails } from "@/lib/mail";

export const runtime = "nodejs";
export const maxDuration = 30;

// Best-effort per-instance throttle (serverless instances don't share memory;
// the honeypot and validation do the heavy lifting).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      // Zod's default wording for missing/invalid selects is unfriendly; normalise it.
      fields[key] ??= /^(Invalid|Too big|Too small)/.test(issue.message) ? "Please check this field" : issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fields }, { status: 400 });
  }

  const lead = parsed.data;
  // Honeypot tripped: pretend success so bots learn nothing.
  if (lead.website) return NextResponse.json({ ok: true });

  const sheet = sheetsConfigured()
    ? appendLeadToSheet(lead).then(() => true, (e) => (console.error("[lead] sheets failed", e), false))
    : Promise.resolve(false);
  const mail = mailConfigured()
    ? sendLeadEmails(lead).catch((e) => (console.error("[lead] mail failed", e), false))
    : Promise.resolve(false);

  const [sheetOk, mailOk] = await Promise.all([sheet, mail]);

  if (!sheetOk && !mailOk) {
    // Never silently lose a lead: log it and tell the visitor to use another channel.
    console.error("[lead] NOT DELIVERED", JSON.stringify({ ...lead, ts: new Date().toISOString() }));
    return NextResponse.json(
      { ok: false, error: "We couldn't submit your request right now. Please email us or call instead." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

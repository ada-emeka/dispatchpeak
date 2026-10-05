"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import {
  CALL_VOLUMES,
  COUNTRIES,
  COVERAGE,
  INDUSTRIES_OPTIONS,
  SOFTWARE,
  TEAM_SIZES,
} from "@/lib/lead";

type Props = { defaultIndustry?: string; idPrefix?: string };

export function LeadForm({ defaultIndustry, idPrefix = "lf" }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [dial, setDial] = useState("US");
  const attribution = useRef({ utmSource: "", utmMedium: "", utmCampaign: "", referrer: "", sourcePage: "" });

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    attribution.current = {
      utmSource: p.get("utm_source") || "",
      utmMedium: p.get("utm_medium") || "",
      utmCampaign: p.get("utm_campaign") || "",
      referrer: document.referrer || "",
      sourcePage: window.location.pathname,
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const country = COUNTRIES.find((c) => c.code === fd.get("country"));
    const payload = {
      name: fd.get("name"),
      businessName: fd.get("businessName"),
      email: fd.get("email"),
      country: country?.name ?? "",
      dialCode: country?.dial ?? "",
      phone: fd.get("phone"),
      industry: fd.get("industry"),
      teamSize: fd.get("teamSize"),
      callVolume: fd.get("callVolume"),
      coverage: fd.get("coverage"),
      software: fd.get("software"),
      message: fd.get("message") || "",
      consent: fd.get("consent") === "on",
      website: fd.get("website") || "",
      ...attribution.current,
    };
    setStatus("sending");
    setError("");
    setFields({});
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setFields(data.fields || {});
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      track("lead_submitted", { industry: String(payload.industry), page: attribution.current.sourcePage });
      router.push("/book");
    } catch {
      setError("Network error. Please try again, or email us directly.");
      setStatus("error");
    }
  }

  const id = (n: string) => `${idPrefix}-${n}`;
  const err = (n: string) =>
    fields[n] ? (
      <span className="field-error" id={id(`${n}-err`)} role="alert">{fields[n]}</span>
    ) : null;
  const aria = (n: string) => ({
    "aria-invalid": fields[n] ? true : undefined,
    "aria-describedby": fields[n] ? id(`${n}-err`) : undefined,
  });

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <div className="field">
          <label htmlFor={id("name")}>Full name *</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required minLength={2} {...aria("name")} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={id("biz")}>Business name *</label>
          <input id={id("biz")} name="businessName" type="text" autoComplete="organization" required minLength={2} {...aria("businessName")} />
          {err("businessName")}
        </div>
      </div>

      <div className="field">
        <label htmlFor={id("email")}>Work email *</label>
        <input id={id("email")} name="email" type="email" autoComplete="email" required {...aria("email")} />
        {err("email")}
      </div>

      <div className="form-row phone-row">
        <div className="field">
          <label htmlFor={id("country")}>Country *</label>
          <select id={id("country")} name="country" value={dial} onChange={(e) => setDial(e.target.value)} required>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}{c.dial ? ` (${c.dial})` : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>Phone number *</label>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required {...aria("phone")} />
          {err("phone")}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor={id("industry")}>Industry *</label>
          <select id={id("industry")} name="industry" required defaultValue={defaultIndustry || ""} {...aria("industry")}>
            <option value="" disabled>Select…</option>
            {INDUSTRIES_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("industry")}
        </div>
        <div className="field">
          <label htmlFor={id("team")}>Team size *</label>
          <select id={id("team")} name="teamSize" required defaultValue="" {...aria("teamSize")}>
            <option value="" disabled>Select…</option>
            {TEAM_SIZES.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("teamSize")}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor={id("calls")}>Inbound calls per week *</label>
          <select id={id("calls")} name="callVolume" required defaultValue="" {...aria("callVolume")}>
            <option value="" disabled>Select…</option>
            {CALL_VOLUMES.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("callVolume")}
        </div>
        <div className="field">
          <label htmlFor={id("cov")}>Coverage you need *</label>
          <select id={id("cov")} name="coverage" required defaultValue="" {...aria("coverage")}>
            <option value="" disabled>Select…</option>
            {COVERAGE.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("coverage")}
        </div>
      </div>

      <div className="field">
        <label htmlFor={id("sw")}>Scheduling software *</label>
        <select id={id("sw")} name="software" required defaultValue="" {...aria("software")}>
          <option value="" disabled>Select…</option>
          {SOFTWARE.map((o) => <option key={o}>{o}</option>)}
        </select>
        {err("software")}
      </div>

      <div className="field">
        <label htmlFor={id("msg")}>Anything else we should know? (optional)</label>
        <textarea id={id("msg")} name="message" rows={3} maxLength={1000} />
      </div>

      {/* honeypot — hidden from humans and assistive tech */}
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="field consent">
        <label>
          <input type="checkbox" name="consent" required />
          <span>
            I agree to be contacted by DispatchPeak by phone, email or text about my request. Message/data rates may apply.
            See our <a href="/privacy">Privacy Policy</a>.
          </span>
        </label>
        {err("consent")}
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" className="btn btn-accent btn-lg submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Book My Free Call →"}
      </button>
      <p className="form-note">Free 30-minute call · No obligation · Free 5-day pilot</p>
    </form>
  );
}

import { z } from "zod";

export const COUNTRIES = [
  { code: "US", dial: "+1", name: "United States" },
  { code: "CA", dial: "+1", name: "Canada" },
  { code: "GB", dial: "+44", name: "United Kingdom" },
  { code: "AU", dial: "+61", name: "Australia" },
  { code: "NZ", dial: "+64", name: "New Zealand" },
  { code: "IE", dial: "+353", name: "Ireland" },
  { code: "NG", dial: "+234", name: "Nigeria" },
  { code: "GH", dial: "+233", name: "Ghana" },
  { code: "ZA", dial: "+27", name: "South Africa" },
  { code: "KE", dial: "+254", name: "Kenya" },
  { code: "IN", dial: "+91", name: "India" },
  { code: "PH", dial: "+63", name: "Philippines" },
  { code: "MX", dial: "+52", name: "Mexico" },
  { code: "AE", dial: "+971", name: "United Arab Emirates" },
  { code: "DE", dial: "+49", name: "Germany" },
  { code: "FR", dial: "+33", name: "France" },
  { code: "ES", dial: "+34", name: "Spain" },
  { code: "NL", dial: "+31", name: "Netherlands" },
  { code: "OTHER", dial: "", name: "Other" },
] as const;

export const INDUSTRIES_OPTIONS = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Pest Control",
  "Roofing",
  "Cleaning Services",
  "Locksmith",
  "General Contractor",
  "Appliance Repair",
  "Other",
] as const;

export const TEAM_SIZES = ["Just me", "2–5 techs", "6–15 techs", "16+ techs"] as const;
export const CALL_VOLUMES = ["Under 20 / week", "20–50 / week", "51–100 / week", "100+ / week", "Not sure"] as const;
export const COVERAGE = [
  "Part-time (20 hrs/week)",
  "Full-time (40 hrs/week)",
  "Extended (evenings & weekends)",
  "24/7 emergency coverage",
  "Not sure yet",
] as const;
export const SOFTWARE = [
  "Jobber",
  "ServiceTitan",
  "Housecall Pro",
  "Google Calendar",
  "Spreadsheet / paper",
  "Other",
  "None",
] as const;

const oneOf = <T extends readonly [string, ...string[]]>(list: T) => z.enum(list);

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  businessName: z.string().trim().min(2, "Please enter your business name").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(160),
  country: z.string().trim().min(2).max(60),
  dialCode: z.string().trim().regex(/^(\+\d{1,4})?$/, "Invalid country code"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[^\d]/g, ""))
    .pipe(z.string().min(6, "Please enter a valid phone number").max(14, "Please enter a valid phone number")),
  industry: oneOf(INDUSTRIES_OPTIONS),
  teamSize: oneOf(TEAM_SIZES),
  callVolume: oneOf(CALL_VOLUMES),
  coverage: oneOf(COVERAGE),
  software: oneOf(SOFTWARE),
  message: z.string().trim().max(1000).optional().default(""),
  consent: z.literal(true, { error: "Please agree so we can contact you" }),
  // attribution + anti-spam
  sourcePage: z.string().max(300).optional().default(""),
  utmSource: z.string().max(120).optional().default(""),
  utmMedium: z.string().max(120).optional().default(""),
  utmCampaign: z.string().max(120).optional().default(""),
  referrer: z.string().max(300).optional().default(""),
  website: z.string().max(200).optional().default(""), // honeypot: must stay empty (checked in the route)
});

export type LeadInput = z.infer<typeof leadSchema>;

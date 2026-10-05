export const SITE = {
  name: "DispatchPeak",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dispatchpeak.online").replace(/\/$/, ""),
  email: "hello@dispatchpeak.online",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "",
  phoneTel: process.env.NEXT_PUBLIC_PHONE_TEL || "",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  tagline: "Remote Dispatch Services for Home Service Businesses",
  description:
    "DispatchPeak provides dedicated remote dispatchers for HVAC, plumbing, electrical and contractor businesses — every call answered, every job booked, 24/7 coverage available.",
  lastUpdated: "October 5, 2026",
};

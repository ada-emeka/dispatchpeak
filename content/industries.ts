export type Industry = {
  slug: string;
  name: string;
  short: string; // for chips
  icon: string;
  title: string; // SEO title
  h1: string;
  description: string;
  intro: string;
  pains: { title: string; text: string }[];
  handles: string[];
  faqs: { q: string; a: string }[];
};

const common = (trade: string) => [
  {
    q: `How does remote dispatching work for a ${trade} company?`,
    a: `Your calls are forwarded from your existing business number to a dedicated DispatchPeak dispatcher. They answer in your company name, qualify the job, book it into your scheduling software, and keep your techs informed. You keep your number and your tools.`,
  },
  {
    q: `Can you handle after-hours and emergency calls for ${trade} businesses?`,
    a: `Yes. Extended and 24/7 coverage plans include evenings, weekends and holidays. Your dispatcher follows your escalation rules — for example texting you or calling an on-call tech for true emergencies.`,
  },
  {
    q: "Is there a contract?",
    a: "No. DispatchPeak is month-to-month, and we offer a free 5-day pilot so you can see real calls answered before you pay.",
  },
];

export const INDUSTRIES: Industry[] = [
  {
    slug: "hvac",
    name: "HVAC",
    short: "HVAC",
    icon: "🌡️",
    title: "Remote Dispatch for HVAC Companies",
    h1: "Remote Dispatchers for HVAC Companies",
    description:
      "Dedicated remote dispatchers for HVAC businesses. Answer every call, book every tune-up and emergency repair, and keep your technicians busy — including after hours.",
    intro:
      "When the AC dies in July or the furnace quits in January, customers call the first HVAC company that picks up. DispatchPeak gives your business a dedicated dispatcher who answers in your name, triages the call and books the job.",
    pains: [
      { title: "Seasonal call spikes", text: "Heat waves and cold snaps flood your phones exactly when your techs are on the busiest jobs." },
      { title: "After-hours emergencies", text: "No-heat and no-cool calls often come in at night and on weekends — and go to a competitor if unanswered." },
      { title: "Maintenance follow-up", text: "Tune-up reminders and callbacks get pushed aside when the schedule is full." },
    ],
    handles: [
      "Emergency vs. routine triage (no heat, no cool, maintenance)",
      "Booking installs, repairs and tune-ups into your calendar",
      "Capturing equipment type, age and issue details for the tech",
      "Same-day job insertion and customer ETA updates",
      "Maintenance-plan and review-request follow-up",
    ],
    faqs: common("HVAC"),
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    short: "Plumbing",
    icon: "🔧",
    title: "Remote Dispatch for Plumbing Companies",
    h1: "Remote Dispatchers for Plumbing Companies",
    description:
      "Remote dispatch for plumbers: every call answered, emergencies triaged, jobs booked and techs coordinated — without hiring a full-time office dispatcher.",
    intro:
      "Burst pipes and backed-up drains don't wait for business hours. A DispatchPeak dispatcher answers every plumbing call in your company name, separates true emergencies from routine work, and books jobs while you're under the sink.",
    pains: [
      { title: "Calls while you're on a job", text: "You can't answer the phone with your hands in a wall — and customers rarely leave voicemails." },
      { title: "Emergency triage", text: "A leaking tap and a burst main need very different responses. Someone has to tell them apart, fast." },
      { title: "Scheduling gaps", text: "Cancellations and reschedules leave holes in the day that nobody has time to fill." },
    ],
    handles: [
      "Emergency triage (burst pipe, sewer backup, no hot water)",
      "Booking by service area and technician skill",
      "Collecting address, access notes and issue details",
      "Rescheduling, cancellations and gap filling",
      "Post-job follow-up and review requests",
    ],
    faqs: common("plumbing"),
  },
  {
    slug: "electrical",
    name: "Electrical",
    short: "Electrical",
    icon: "⚡",
    title: "Remote Dispatch for Electrical Contractors",
    h1: "Remote Dispatchers for Electrical Contractors",
    description:
      "Remote dispatch services for electricians. Answer calls, screen safety emergencies, book jobs and coordinate your crew with a dedicated dispatcher.",
    intro:
      "Electrical calls range from a flickering light to a safety hazard. DispatchPeak dispatchers follow your escalation rules so urgent calls reach you immediately and routine jobs are booked without you lifting a finger.",
    pains: [
      { title: "Safety-critical calls", text: "Sparking outlets and power loss can't wait for a voicemail callback." },
      { title: "Quote requests", text: "Panel upgrades and rewiring leads go cold if nobody follows up quickly." },
      { title: "Owner as dispatcher", text: "Estimating, working and answering phones at once means something always slips." },
    ],
    handles: [
      "Safety screening and emergency escalation to you or an on-call tech",
      "Booking service calls and on-site estimates",
      "Capturing job scope, property type and urgency",
      "Quote follow-up calls",
      "Daily call and job summary reports",
    ],
    faqs: common("electrical"),
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    short: "Pest Control",
    icon: "🐛",
    title: "Remote Dispatch for Pest Control Companies",
    h1: "Remote Dispatchers for Pest Control Companies",
    description:
      "Remote dispatch for pest control businesses: answer every inquiry, book inspections and recurring treatments, and follow up on every lead.",
    intro:
      "Customers with a pest problem want it solved today. DispatchPeak answers every call, qualifies the infestation, books the inspection or treatment, and keeps recurring-service customers on the calendar.",
    pains: [
      { title: "Missed inquiries", text: "Most pest calls are urgent and the customer will ring the next company on the list." },
      { title: "Recurring service scheduling", text: "Quarterly treatments need steady reminders and rebooking." },
      { title: "Route efficiency", text: "Poorly clustered appointments waste drive time." },
    ],
    handles: [
      "Qualifying pest type, severity and property details",
      "Booking inspections, one-time and recurring treatments",
      "Grouping appointments by area where possible",
      "Reminder and rebooking calls",
      "Review requests after service",
    ],
    faqs: common("pest control"),
  },
  {
    slug: "roofing",
    name: "Roofing",
    short: "Roofing",
    icon: "🏠",
    title: "Remote Dispatch for Roofing Contractors",
    h1: "Remote Dispatchers for Roofing Contractors",
    description:
      "Remote dispatching for roofers: answer storm-season call surges, book inspections and estimates, and follow up on every quote.",
    intro:
      "After a storm the phones don't stop — and the roofer who answers first usually wins the job. DispatchPeak gives you a dedicated dispatcher who captures every lead and books inspections while your crews are on the roof.",
    pains: [
      { title: "Storm-driven surges", text: "Hail and wind events create call spikes no small team can absorb." },
      { title: "Long sales cycles", text: "Estimates that aren't followed up on quickly get awarded to someone else." },
      { title: "Crews unreachable", text: "Everyone is on a roof — nobody is near the phone." },
    ],
    handles: [
      "Capturing damage details, address and insurance status",
      "Booking inspections and estimates",
      "Emergency tarp / leak escalation",
      "Estimate follow-up calls",
      "Customer ETA communication",
    ],
    faqs: common("roofing"),
  },
  {
    slug: "cleaning-services",
    name: "Cleaning Services",
    short: "Cleaning Services",
    icon: "🧹",
    title: "Remote Dispatch for Cleaning Companies",
    h1: "Remote Dispatchers for Cleaning Companies",
    description:
      "Remote dispatch and scheduling for cleaning businesses: handle booking calls, manage recurring schedules, and coordinate crews.",
    intro:
      "Cleaning businesses live on recurring bookings and fast replies. DispatchPeak answers inquiries, books walkthroughs and recurring cleans, and keeps crew schedules and customer confirmations organised.",
    pains: [
      { title: "Quote requests slipping away", text: "Leads message several companies and book the first to respond." },
      { title: "Crew scheduling", text: "Last-minute changes ripple across the whole day." },
      { title: "Customer confirmations", text: "No-shows and lockouts cost real money." },
    ],
    handles: [
      "Capturing property size, frequency and special requests",
      "Booking one-time and recurring cleans",
      "Confirmation and reminder calls",
      "Rescheduling and cancellation handling",
      "Review requests after each job",
    ],
    faqs: common("cleaning"),
  },
  {
    slug: "locksmith",
    name: "Locksmith",
    short: "Locksmith",
    icon: "🔑",
    title: "Remote Dispatch for Locksmiths",
    h1: "Remote Dispatchers for Locksmith Businesses",
    description:
      "24/7 remote dispatch for locksmiths: answer lockout calls instantly, capture location details and dispatch your nearest technician.",
    intro:
      "A locked-out customer calls once and books whoever answers. DispatchPeak dispatchers answer around the clock, collect the details your technician needs, and dispatch the job in minutes.",
    pains: [
      { title: "Round-the-clock demand", text: "Lockouts happen at all hours, and callers rarely wait." },
      { title: "Location accuracy", text: "Wrong addresses and unclear access waste a technician's trip." },
      { title: "One tech, many calls", text: "When you're on a job, the next caller moves on." },
    ],
    handles: [
      "Capturing exact location, vehicle/property type and lock details",
      "Dispatching the closest available technician",
      "Giving the customer an accurate ETA",
      "Overnight and weekend coverage",
      "End-of-day job status follow-up",
    ],
    faqs: common("locksmith"),
  },
  {
    slug: "general-contractors",
    name: "General Contractors",
    short: "General Contractors",
    icon: "🛠️",
    title: "Remote Dispatch for General Contractors",
    h1: "Remote Dispatchers for General Contractors",
    description:
      "Remote dispatch and admin support for general contractors: answer every lead, book site visits and keep crews and subs coordinated.",
    intro:
      "Contractors win work by being responsive, and lose it by being on a job site when the phone rings. DispatchPeak answers every inquiry, books site visits and estimates, and keeps your crews and subcontractors informed.",
    pains: [
      { title: "Leads lost on site", text: "You can't answer calls while managing a crew." },
      { title: "Estimate follow-up", text: "Quotes sit unanswered for days." },
      { title: "Coordinating subs", text: "Scheduling many people across many jobs eats your day." },
    ],
    handles: [
      "Qualifying project type, scope and timeline",
      "Booking site visits and estimates",
      "Coordinating crew and subcontractor schedules",
      "Estimate follow-up calls",
      "Daily summary reports",
    ],
    faqs: common("contracting"),
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    short: "Appliance Repair",
    icon: "❄️",
    title: "Remote Dispatch for Appliance Repair Companies",
    h1: "Remote Dispatchers for Appliance Repair Companies",
    description:
      "Remote dispatch for appliance repair businesses: capture model and fault details, book repairs, coordinate parts and keep techs on schedule.",
    intro:
      "A broken fridge or washer is urgent for the customer. DispatchPeak dispatchers capture brand, model and symptoms so your technician arrives prepared, and book the visit while the customer is still on the line.",
    pains: [
      { title: "Incomplete job details", text: "Techs arrive without the right parts when the model and fault aren't captured." },
      { title: "Parts-driven rescheduling", text: "Return visits need careful coordination." },
      { title: "Missed calls", text: "Customers with a dead appliance call the next number immediately." },
    ],
    handles: [
      "Capturing brand, model, age and fault symptoms",
      "Booking diagnostics and repairs",
      "Parts and supply coordination",
      "Return-visit scheduling",
      "Customer ETA and confirmation calls",
    ],
    faqs: common("appliance repair"),
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);

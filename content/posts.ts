export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  answer: string; // direct-answer summary for AEO
  sections: { h: string; p: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
};

export const POSTS: Post[] = [
  {
    slug: "what-is-a-remote-dispatcher-for-home-service-businesses",
    title: "What Is a Remote Dispatcher for a Home Service Business?",
    description:
      "A remote dispatcher answers calls, books jobs and coordinates technicians for home service companies from off-site. Here's what they do, what they cost and when they make sense.",
    date: "2026-10-05",
    answer:
      "A remote dispatcher is a trained team member who works off-site to answer your business calls, qualify and book jobs into your scheduling software, and coordinate your technicians — acting as your office dispatcher without sitting in your office.",
    sections: [
      {
        h: "What does a remote dispatcher do?",
        p: [
          "A remote dispatcher handles the communication that sits between a customer's first call and your technician arriving on site. They answer in your company name, collect job details, triage emergencies, and put appointments on the calendar.",
        ],
        list: [
          "Answer inbound calls live, during business hours and after hours if needed",
          "Qualify the job and capture address, issue and urgency",
          "Book, reschedule and confirm appointments in your software",
          "Brief technicians and send customers ETA updates",
          "Make follow-up and missed-call callbacks",
        ],
      },
      {
        h: "When does it make sense?",
        p: [
          "Remote dispatch tends to fit owner-operated and small crews where the owner is also the person answering the phone. If calls regularly go to voicemail while you are on a job, you are the likely target.",
        ],
      },
      {
        h: "Remote dispatcher vs. answering service",
        p: [
          "A traditional answering service takes messages. A dispatcher is trained to book the job, work in your scheduling tools and coordinate your team, so the call turns into a scheduled appointment rather than a note to call back.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a remote dispatcher use my existing phone number?",
        a: "Yes. Calls are forwarded from your existing business number, so customers keep dialling the number they already know.",
      },
      {
        q: "What software can a remote dispatcher work in?",
        a: "Commonly Jobber, ServiceTitan, Housecall Pro, Google Calendar or a spreadsheet — whatever you already use.",
      },
    ],
  },
  {
    slug: "how-to-stop-missing-service-calls",
    title: "How to Stop Missing Service Calls (Without Hiring In-House)",
    description:
      "Missed calls mean lost jobs for HVAC, plumbing and electrical companies. Practical ways to answer every call, from call forwarding to remote dispatch.",
    date: "2026-10-05",
    answer:
      "To stop missing service calls, make sure every call has a person or system that answers within a few rings: set up overflow call forwarding, give someone dedicated ownership of the phone, cover after-hours emergencies, and call back missed calls within minutes.",
    sections: [
      {
        h: "1. Set up overflow call forwarding",
        p: [
          "Forward your business line to a second answerer whenever you don't pick up. This keeps your number the same and removes the dead end of voicemail.",
        ],
      },
      {
        h: "2. Give one person ownership of the phone",
        p: [
          "Calls get missed when answering them is everyone's job. A dedicated dispatcher — in-house or remote — makes it someone's responsibility to answer, qualify and book.",
        ],
      },
      {
        h: "3. Cover after-hours emergencies",
        p: [
          "Emergency calls often come in evenings and weekends. Decide in advance what counts as an emergency and who gets escalated to, then make sure someone is available to apply those rules.",
        ],
      },
      {
        h: "4. Call back missed calls within minutes",
        p: [
          "Customers with an urgent problem keep calling until someone picks up. A fast callback can still recover the job.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is voicemail enough for a home service business?",
        a: "Usually not. Customers with an urgent problem tend to move on to the next company rather than leave a message.",
      },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

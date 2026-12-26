export type PrTone = "sky" | "emerald" | "violet" | "amber" | "rose" | "indigo";

export type PrLead = {
  name: string;
  domain: string;
  city: string;
  size: string;
  tone: PrTone;
  why: string;
  person: string;
  role: string;
  email: string;
};

/* Sample data. Every company and person here is made up. */
export const PR_PROMPT = "B2B software companies in India, 20 to 100 people. I need the founder or head of sales.";

export const PR_LEADS: PrLead[] = [
  { name: "Lumen Ledger", domain: "lumenledger.in", city: "Pune", size: "45 people", tone: "sky", why: "Hiring 3 sales roles", person: "Ananya Rao", role: "Founder", email: "ananya@lumenledger.in" },
  { name: "Northbeam Cloud", domain: "northbeam.io", city: "Bengaluru", size: "62 people", tone: "emerald", why: "Raised a seed round in March", person: "Vikram Shah", role: "Head of Sales", email: "vikram@northbeam.io" },
  { name: "Stackwise", domain: "stackwise.app", city: "Hyderabad", size: "28 people", tone: "violet", why: "Launched a new product", person: "Meera Iyer", role: "Co-founder", email: "meera@stackwise.app" },
  { name: "Orbit Billing", domain: "orbitbilling.com", city: "Mumbai", size: "80 people", tone: "amber", why: "Expanding to the UAE", person: "Rohan Mehta", role: "Head of Sales", email: "rohan@orbitbilling.com" },
  { name: "Pixelforge Labs", domain: "pixelforge.dev", city: "Chennai", size: "34 people", tone: "rose", why: "Hiring a sales lead", person: "Kavya Nair", role: "Founder", email: "kavya@pixelforge.dev" },
  { name: "Tessera HR", domain: "tessera.hr", city: "Gurugram", size: "55 people", tone: "indigo", why: "Opened a new office", person: "Arjun Bedi", role: "Head of Sales", email: "arjun@tessera.hr" },
];

export const PR_TONE: Record<PrTone, string> = {
  sky: "bg-sky-400/15 text-sky-600 dark:text-sky-300",
  emerald: "bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
  violet: "bg-violet-400/15 text-violet-600 dark:text-violet-300",
  amber: "bg-amber-400/15 text-amber-600 dark:text-amber-300",
  rose: "bg-rose-400/15 text-rose-600 dark:text-rose-300",
  indigo: "bg-indigo-400/15 text-indigo-600 dark:text-indigo-300",
};

export const initials = (s: string) =>
  s
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

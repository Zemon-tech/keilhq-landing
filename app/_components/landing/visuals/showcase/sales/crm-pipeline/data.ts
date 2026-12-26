import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* Sample data for the pipeline use case. Every company and figure here is made up. */

export type CrmpTone = "sky" | "violet" | "amber" | "emerald";

export const CRMP_TONE_DOT: Record<CrmpTone, string> = {
  sky: "bg-sky-400",
  violet: "bg-violet-400",
  amber: "bg-amber-400",
  emerald: "bg-emerald-400",
};

export const CRMP_TONE_PILL: Record<CrmpTone | "muted", string> = {
  sky: "border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300",
  violet: "border-violet-400/30 bg-violet-400/10 text-violet-600 dark:text-violet-300",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-600 dark:text-amber-300",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300",
  muted: "border-border bg-muted text-muted-foreground",
};

export const CRMP_STAGES: { id: string; label: string; short: string; tone: CrmpTone }[] = [
  { id: "qualified", label: "Qualified", short: "Qualified", tone: "sky" },
  { id: "demo", label: "Demo scheduled", short: "Demo", tone: "violet" },
  { id: "proposal", label: "Proposal sent", short: "Proposal", tone: "amber" },
  { id: "won", label: "Won", short: "Won", tone: "emerald" },
];

const RS = "\u20b9";

export type CrmpDeal = { name: string; value: string; owner: Member; note?: string };

export const CRMP_DEALS = {
  harbor: { name: "Harbor Logistics", value: `${RS}4.2L`, owner: "Saanvi" },
  kite: { name: "Kite Studio", value: `${RS}1.8L`, owner: "Shivang" },
  northwind: { name: "Northwind Traders", value: `${RS}6.5L`, owner: "Satyajit", note: "Demo went well. Wants a quote by Friday." },
  lumen: { name: "Lumen Clinics", value: `${RS}3.0L`, owner: "Harshit" },
  orbit: { name: "Orbit Foods", value: `${RS}8.0L`, owner: "Shashi" },
  peak: { name: "Peak Fitness", value: `${RS}2.4L`, owner: "Shivansh" },
  brightway: { name: "Brightway Edu", value: `${RS}5.5L`, owner: "Satyajit" },
} satisfies Record<string, CrmpDeal>;

export const crmpInitials = (s: string) =>
  s
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

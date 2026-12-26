import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

export type StkStatus = "New" | "Triaged" | "In progress" | "Waiting on customer" | "Resolved";

export const STK_TONE: Record<StkStatus, string> = {
  New: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300",
  Triaged: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300",
  "In progress": "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300",
  "Waiting on customer": "border-orange-400/30 bg-orange-400/15 text-orange-600 dark:text-orange-300",
  Resolved: "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
};

export type StkTicket = { id: string; subject: string; customer: string; owner: Member; status: StkStatus; age: string };

export const STK_TICKETS: StkTicket[] = [
  { id: "T-112", subject: "Login link expires too fast", customer: "Kora Studio", owner: "Harshit", status: "Waiting on customer", age: "6d" },
  { id: "T-109", subject: "Export misses archived rows", customer: "Bluepeak Logistics", owner: "Shivang", status: "In progress", age: "4d" },
  { id: "T-111", subject: "Cannot invite a second admin", customer: "Northwind Textiles", owner: "Saanvi", status: "Triaged", age: "2d" },
  { id: "T-113", subject: "Wrong currency on quotes", customer: "Kora Studio", owner: "Shivansh", status: "Resolved", age: "1d" },
];

export const STK_NEW = { id: "T-114", subject: "Invoice PDF will not download", customer: "Meridian Foods", person: "Anita Desai", email: "anita@meridianfoods.example", owner: "Saanvi" as Member };
export const STK_TASK = { title: "Fix invoice PDF export", issue: "GitHub #482", owner: "Shivang" as Member };
export const STK_REPLY = "Fixed in today's release. Please try the download again.";
import { FileText, Globe, ListChecks, Mic, StickyNote, type LucideIcon } from "lucide-react";

/* Sample data. The company and people here are made up. */
export const CP_PROMPT = "Prepare me for my 3 pm call with Ananya Rao";

export const CP_LEAD = { person: "Ananya Rao", role: "Founder", company: "Lumen Ledger", when: "Today, 3:00 pm" };

export type CpSource = { key: string; label: string; sub: string; icon: LucideIcon };

export const CP_SOURCES: CpSource[] = [
  { key: "web", label: "Web research", sub: "Company site and news", icon: Globe },
  { key: "call", label: "Call transcript", sub: "Intro call, 12 Mar", icon: Mic },
  { key: "notes", label: "Notes", sub: "3 notes", icon: StickyNote },
  { key: "docs", label: "Documents", sub: "Proposal v2", icon: FileText },
  { key: "tasks", label: "Tasks", sub: "2 open", icon: ListChecks },
];

export const CP_WHO = "45-person team in Pune. Makes billing software for small retailers. Hiring 3 sales roles.";
export const CP_LAST = ["Wanted pricing for 10 seats", "Asked about WhatsApp support"];
export const CP_OPEN = ["Send the revised proposal", "Share the security document"];
export const CP_POINTS = ["Confirm the 10-seat price", "Show the WhatsApp lead capture", "Agree on a 2-week trial"];

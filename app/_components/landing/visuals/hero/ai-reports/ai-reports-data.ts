import { CheckSquare, Landmark, StickyNote } from "lucide-react";

export const AUR_PROMPT = "Weekly update for Website relaunch, 12 to 18 May";
export const AUR_TITLE = "Website relaunch: weekly update";

export const AUR_SOURCES = [
  { key: "tasks", icon: CheckSquare, label: "Tasks", sub: "24 tasks in Website relaunch" },
  { key: "notes", icon: StickyNote, label: "Notes", sub: "6 notes from this week" },
  { key: "fin", icon: Landmark, label: "Finance book", sub: "9 entries, 12 to 18 May" },
] as const;

export const AUR_PROGRESS = [
  "Pricing page shipped on Tuesday",
  "Design review closed, 9 of 12 tasks done",
  "Checkout copy approved",
];
export const AUR_BLOCKERS = ["Legal review of the terms is still pending", "Payment test is waiting on an API key"];
export const AUR_NEXT = ["QA pass starts Monday", "Launch checklist due 24 May"];

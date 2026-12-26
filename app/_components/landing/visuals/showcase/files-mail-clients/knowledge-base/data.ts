import { FileText, ListChecks, Mic } from "lucide-react";

export const KBS_QUESTION = "Why did we change the pricing model?";
export const KBS_FOLLOW = "What happened next?";

export const KBS_ANSWER = [
  "The team moved from flat plans to per-seat pricing after the 14 Feb planning meeting.",
  "Small teams were paying for seats they did not use, and the flat plan made upgrades hard to explain.",
];

export const KBS_NEXT = "The pricing page task is in progress. Rohan owns it and the copy review is still open.";

export const KBS_SOURCES = [
  { key: "meeting", icon: Mic, label: "Planning meeting", sub: "14 Feb, 42 min", tone: "bg-violet-400/15 text-violet-600 dark:text-violet-300 border-violet-400/30" },
  { key: "doc", icon: FileText, label: "Pricing review", sub: "Document, edited 16 Feb", tone: "bg-sky-400/15 text-sky-600 dark:text-sky-300 border-sky-400/30" },
  { key: "task", icon: ListChecks, label: "Update pricing page", sub: "Task, in progress", tone: "bg-amber-400/15 text-amber-600 dark:text-amber-300 border-amber-400/30" },
] as const;

export const KBS_OPEN = ["Copy review for the pricing page", "Seat limits for the free plan"];
import { Globe, FileText, ListChecks } from "lucide-react";

export const CAG_NAME = "Competitor Researcher";
export const CAG_ROLE = "Compares competitor pricing and plans, and links every claim to its source.";
export const CAG_DESCRIBE = "An agent that compares competitor pricing and links to sources";
export const CAG_INSTRUCTIONS = [
  "Find the current pricing page for each competitor.",
  "Compare plans side by side, per seat per month.",
  "Link to a source for every number.",
];
export const CAG_FORMAT = "A short table, then two lines on what stands out.";

export const CAG_TOOLS = [
  { key: "web", label: "Web search", sub: "Search and read public pages", icon: Globe, on: true },
  { key: "docs", label: "Workspace docs", sub: "Read your notes and documents", icon: FileText, on: false },
  { key: "tasks", label: "Tasks", sub: "Look up and create tasks", icon: ListChecks, on: false },
] as const;

export const CAG_REQUEST = "Compare pricing for Northwind and Fabrikam";
export const CAG_ROWS = [
  { name: "Northwind", plan: "Team", price: "\u20b9950", src: "northwind.example/pricing" },
  { name: "Fabrikam", plan: "Business", price: "\u20b91,500", src: "fabrikam.example/plans" },
  { name: "Our plan", plan: "Team", price: "\u20b91,200", src: "your pricing page" },
];
export const CAG_NOTES = [
  "Northwind is cheapest but caps projects at 10.",
  "Fabrikam charges extra for guest seats.",
];

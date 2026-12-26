

export const PHOTO = {
  Shashi: "/team/shashi.png",
  Satyajit: "/team/satyajit.jpg",
  Harshit: "/team/harshit.jpg",
  Shivang: "/team/shivang.jpg",
} as const;

export type Person = keyof typeof PHOTO;

// Ten working days, Mon 8 to Fri 19 June. Bars use day indexes 0 to 9.
export const RM_DAYS = ["M 8", "T 9", "W 10", "T 11", "F 12", "M 15", "T 16", "W 17", "T 18", "F 19"];

export const RM_TODAY = 2;

export type Phase = "design" | "build" | "launch";

export const PHASE_BAR: Record<Phase, string> = {
  design: "border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300",
  build: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300",
  launch: "border-copper/40 bg-copper/15 text-copper",
};

export type RmTask = { title: string; days: string; who: Person; start: number; len: number; done?: boolean; suggested?: boolean };

export const RM_PLAN: { phase: Phase; name: string; days: string; tasks: RmTask[] }[] = [
  {
    phase: "design",
    name: "Design",
    days: "4 days",
    tasks: [
      { title: "Wireframes for 5 pages", days: "2 days", who: "Shashi", start: 0, len: 2, done: true },
      { title: "Page copy", days: "2 days", who: "Shivang", start: 1, len: 2 },
      { title: "Visual design", days: "2 days", who: "Shashi", start: 2, len: 2 },
    ],
  },
  {
    phase: "build",
    name: "Development",
    days: "6 days",
    tasks: [
      { title: "Home and about pages", days: "3 days", who: "Satyajit", start: 3, len: 3 },
      { title: "Products and case studies", days: "3 days", who: "Harshit", start: 4, len: 3 },
      { title: "AI support chatbot", days: "5 days", who: "Satyajit", start: 2, len: 5 },
      { title: "Contact page", days: "1 day", who: "Harshit", start: 7, len: 1 },
    ],
  },
  {
    phase: "launch",
    name: "Launch",
    days: "3 days",
    tasks: [
      { title: "Testing and client revisions", days: "3 days", who: "Harshit", start: 6, len: 3, suggested: true },
      { title: "Hosting and go-live", days: "1 day", who: "Satyajit", start: 9, len: 1 },
    ],
  },
];

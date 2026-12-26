

export const DS_HOURS = [9, 10, 11, 12, 1, 2, 3, 4];

export type DsBlock = {
  title: string;
  time: string;
  top: number; // hours from 9 am
  len: number; // hours
  kind: "meeting" | "task" | "urgent";
  anim?: string;
  /** Time after the replan, for blocks whose time changes. */
  change?: { key: string; to: string };
};

export const DS_BLOCKS: DsBlock[] = [
  { title: "Team standup", time: "9:00 to 9:30", top: 0, len: 0.5, kind: "meeting" },
  { title: "Fix the mobile header", time: "9:30 to 10:30", top: 0.5, len: 1, kind: "task" },
  { title: "Client call with Acme", time: "10:30 to 12:00", top: 1.5, len: 1.5, kind: "meeting", anim: "ds-call", change: { key: "call", to: "10:30 to 12:30" } },
  { title: "Write the blog draft", time: "12:00 to 1:00", top: 3, len: 1, kind: "task", anim: "ds-blog", change: { key: "blog", to: "4:00 to 5:00" } },
  { title: "Update the roadmap", time: "2:00 to 3:00", top: 5, len: 1, kind: "task", anim: "ds-roadmap" },
  { title: "Review the Acme proposal", time: "1:00 to 2:30", top: 4, len: 1.5, kind: "urgent", anim: "ds-proposal" },
  { title: "Design review", time: "3:00 to 3:30", top: 6, len: 0.5, kind: "meeting" },
];

// Soft pastel fills at low opacity, so blocks sit quietly on the page.
export const DS_TONE = {
  meeting: "border-sky-300/20 bg-sky-300/[0.06]",
  task: "border-violet-300/20 bg-violet-300/[0.06]",
  urgent: "border-amber-300/35 bg-amber-300/[0.09]",
};

export const DS_BAR = { meeting: "bg-sky-300/70", task: "bg-violet-300/70", urgent: "bg-amber-300/80" };

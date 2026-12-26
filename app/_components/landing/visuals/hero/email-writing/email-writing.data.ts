import { FileText, FolderKanban, Mail, Sparkles } from "lucide-react";

export const EW_PROMPT = "Reply to Maya with a short update on what shipped this week.";

/** What Keil AI does before it writes. Each step ticks in one after another. */
export const EW_STEPS = [
  { Icon: Mail, text: "Read your emails to Maya" },
  { Icon: FolderKanban, text: "Opened the Acme website project" },
  { Icon: FileText, text: "Checked the Kickoff notes" },
  { Icon: Sparkles, text: "Matched your tone" },
] as const;

/** Sources the draft quotes. The number matches the superscript in the draft. */
export const EW_SOURCES = [
  { n: 1, name: "Acme website", Icon: FolderKanban },
  { n: 2, name: "Homepage feedback", Icon: Mail },
  { n: 3, name: "Kickoff notes", Icon: FileText },
] as const;

export type EwPart = string | { fact: number; text: string };

export const EW_DRAFT: { greeting: string; p1: EwPart[]; p2: EwPart[]; sign: string[] } = {
  greeting: "Hi Maya,",
  p1: [
    "Quick update on the Acme website. The ",
    { fact: 1, text: "home and about pages shipped on Tuesday" },
    ", and the chatbot is in testing. I also ",
    { fact: 2, text: "moved the pricing link into the header" },
    ", as you asked.",
  ],
  p2: ["The first draft ", { fact: 3, text: "goes live on Friday" }, ". I\u2019ll send you the link then."],
  sign: ["Thanks,", "Satyajit"],
};

export const EW_INCOMING = {
  from: "Maya Lopez",
  subject: "Homepage feedback",
  date: "Dec 8",
  body: "The new hero looks great. Could you send a quick update on where the site is, and make the pricing link easier to find?",
};

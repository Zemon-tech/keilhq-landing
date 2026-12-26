import { Globe, Megaphone, MessageCircle, type LucideIcon } from "lucide-react";

export type LgSource = "website" | "meta" | "whatsapp";

export const LG_SOURCES: Record<LgSource, { label: string; sub: string; icon: LucideIcon; tile: string; pill: string }> = {
  website: {
    label: "Website form",
    sub: "Contact page",
    icon: Globe,
    tile: "bg-sky-400/15 text-sky-600 dark:text-sky-300",
    pill: "border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300",
  },
  meta: {
    label: "Meta Lead Ads",
    sub: "Spring offer",
    icon: Megaphone,
    tile: "bg-indigo-400/15 text-indigo-600 dark:text-indigo-300",
    pill: "border-indigo-400/30 bg-indigo-400/10 text-indigo-600 dark:text-indigo-300",
  },
  whatsapp: {
    label: "WhatsApp Business",
    sub: "Business number",
    icon: MessageCircle,
    tile: "bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
    pill: "border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300",
  },
};

export type LgLead = { name: string; shared: string; source: LgSource; when: string };

/* Sample data. Every person here is made up. */
export const LG_LEADS: LgLead[] = [
  { name: "Priya Nair", shared: "Wants a demo for a 12-person team", source: "website", when: "2 min ago" },
  { name: "Sneha Kulkarni", shared: "Interested in the spring offer", source: "meta", when: "9 min ago" },
  { name: "Farhan Ali", shared: "Do you ship to Dubai?", source: "whatsapp", when: "21 min ago" },
  { name: "Karan Patel", shared: "Asked about pricing for agencies", source: "website", when: "35 min ago" },
  { name: "Isha Reddy", shared: "Message about bulk orders", source: "whatsapp", when: "1 hr ago" },
  { name: "Aman Gupta", shared: "Requested a callback", source: "meta", when: "1 hr ago" },
];

export const lgInitials = (s: string) =>
  s
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

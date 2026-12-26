import React from "react";
import { FileText } from "lucide-react";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

export const BS_DOC = "Acme launch ideas";

// Same colour per person as the brainstorming hero.
export const BS_COLOR: Partial<Record<Member, string>> = {
  Satyajit: "#38BDF8",
  Harshit: "#A78BFA",
  Shashi: "#FBBF24",
};

export function BsDocHeader({ right }: { right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <FileText className="size-3.5 shrink-0 text-sky-500" />
      <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-foreground">{BS_DOC}</span>
      {right}
    </div>
  );
}

/** An idea line with the colour bar and photo of whoever added it. */
export function BsIdea({ who, text, ai }: { who?: Member; text: string; ai?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span
        className={`h-5 w-1 shrink-0 rounded-full ${ai ? "bg-orange-400/80" : ""}`}
        style={who ? { background: BS_COLOR[who] } : undefined}
      />
      <span className="min-w-0 flex-1 truncate text-[13.5px] text-foreground">{text}</span>
      {ai ? <KeilAiTag /> : who && <Face name={who} className="size-6" />}
    </div>
  );
}

export function BsPeople() {
  return (
    <span className="flex -space-x-1.5">
      {(["Satyajit", "Harshit", "Shashi"] as Member[]).map((p) => (
        <Face key={p} name={p} className="size-6 ring-2 ring-card" />
      ))}
    </span>
  );
}

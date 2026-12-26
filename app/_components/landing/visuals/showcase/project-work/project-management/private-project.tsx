import {
  FolderKanban,
  Lock,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* Outcome 3: only the people you add can see the project */
export function PrivateProject() {
  const people: Member[] = ["Shashi", "Satyajit", "Harshit"];
  const holds = ["Tasks", "Documents", "CRM", "Finance", "Chat"];
  return (
    <div className={`${SC_CARD} max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2.5 font-display text-[15px] font-semibold text-foreground">
          <span className="grid size-8 place-items-center rounded-md border border-border bg-muted/60">
            <FolderKanban className="size-4" />
          </span>
          Acme website
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] font-medium text-foreground">
          <Lock className="size-3" />
          Private
        </span>
      </div>
      <div className="px-5 py-4">
        <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Who can see this project
        </div>
        <div className="space-y-2">
          {people.map((m) => (
            <div key={m} className="flex items-center gap-2.5 text-[13.5px] text-foreground">
              <Face name={m} className="size-6" />
              {m}
              <span className="ml-auto text-[11.5px] text-muted-foreground">Member</span>
            </div>
          ))}
          <div className="flex items-center gap-2.5 text-[13.5px] text-muted-foreground">
            <span className="grid size-6 place-items-center rounded-full border border-dashed border-border">
              <Lock className="size-3" />
            </span>
            Everyone else
            <span className="ml-auto text-[11.5px]">No access</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3.5">
          {holds.map((h) => (
            <span
              key={h}
              className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[11.5px] text-muted-foreground"
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

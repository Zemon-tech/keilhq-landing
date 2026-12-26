import {
  FolderKanban,
  Lock,
  Plus,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";
import { STEP_CARD } from "./_parts";

/* Step 1: setting up a project */
export function ProjectSetup() {
  const members: Member[] = ["Shashi", "Satyajit", "Harshit"];
  return (
    <div className={`${STEP_CARD} max-w-[460px]`}>
      <div className="border-b border-border px-5 py-4">
        <span className="font-display text-[17px] font-semibold text-foreground">
          New project
        </span>
      </div>

      <div className="space-y-5 px-5 py-5">
        <div>
          <div className="mb-2 text-[12px] font-medium text-muted-foreground">Name</div>
          <div className="flex items-center gap-3 rounded-md border border-border bg-background/60 px-3.5 py-3">
            <span className="grid size-9 place-items-center rounded-md border border-border bg-background">
              <FolderKanban className="size-4 text-foreground" />
            </span>
            <span className="text-[15px] font-medium text-foreground">
              Acme website
              <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground/70" />
            </span>
          </div>
        </div>

        <div>
          <div className="mb-2 text-[12px] font-medium text-muted-foreground">Members</div>
          <div className="flex flex-wrap gap-2">
            {members.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/60 py-1 pl-1 pr-3 text-[13px] text-foreground"
              >
                <Face name={m} className="size-6" />
                {m}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-border px-3 py-1 text-[13px] text-muted-foreground">
              <Plus className="size-3.5" />
              Add
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-md border border-border bg-background/60 px-3.5 py-3">
          <span className="grid size-9 place-items-center rounded-md border border-border bg-background">
            <Lock className="size-4 text-foreground" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-medium text-foreground">Private project</div>
            <div className="text-[12px] text-muted-foreground">
              Only the people you add can see it.
            </div>
          </div>
          <span className="flex h-5 w-9 items-center justify-end rounded-full bg-copper px-0.5">
            <span className="size-4 rounded-full bg-white" />
          </span>
        </div>
      </div>

      <div className="flex justify-end border-t border-border px-5 py-3.5">
        <span className="rounded-md bg-primary px-4 py-1.5 text-[13px] font-medium text-primary-foreground">
          Create project
        </span>
      </div>
    </div>
  );
}

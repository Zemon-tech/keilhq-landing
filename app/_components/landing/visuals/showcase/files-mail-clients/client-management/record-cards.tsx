import { FileText, Video } from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function RecordCards() {
  return (
    <div className="mx-auto w-full max-w-[500px] space-y-3">
      <div className={`${SC_CARD} max-w-[380px] px-4 py-3.5`}>
        <div className="flex items-center gap-3">
          <span className="size-4 shrink-0 rounded-full border border-muted-foreground/50" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium text-foreground">Send the pricing overview</div>
            <div className="text-[11.5px] text-muted-foreground">Task &middot; Due Fri</div>
          </div>
          <Face name="Shivang" className="size-6" />
        </div>
      </div>

      <div className={`${SC_CARD} ml-8 max-w-[380px] px-4 py-3.5`}>
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
            <FileText className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium text-foreground">Proposal.pdf</div>
            <div className="text-[11.5px] text-muted-foreground">Document &middot; Added by Satyajit</div>
          </div>
        </div>
      </div>

      <div className={`${SC_CARD} ml-16 max-w-[380px] px-4 py-3.5`}>
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
            <Video className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium text-foreground">Discovery call with Rahul</div>
            <div className="text-[11.5px] text-muted-foreground">Meeting &middot; Transcript saved</div>
          </div>
          <Face name="Shashi" className="size-6" />
        </div>
      </div>
    </div>
  );
}

import {
  Check,
  ListChecks,
} from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { MC_TITLE, MC_ITEMS } from "./meetings.data";

/* Listing card version: static and sparse. The meeting's suggested tasks. */
export function MeetingsCard() {
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-7">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>{MC_TITLE}</span>
        <span className={`inline-flex items-center gap-2 border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>
          <ListChecks className="size-4" strokeWidth={1.8} />
          Action items
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-5 px-7">
        {MC_ITEMS.map((it) => (
          <div key={it.title} className={`flex h-20 items-center gap-4 border border-border bg-card px-5 ${R.lg}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.photo} alt="" className="size-10 shrink-0 rounded-full object-cover" />
            <span className={`min-w-0 flex-1 truncate font-semibold ${C[16]}`}>{it.title}</span>
            <span className={`grid size-9 shrink-0 place-items-center bg-sky-500 text-white ${R.md}`}>
              <Check className="size-4" strokeWidth={2.6} />
            </span>
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}

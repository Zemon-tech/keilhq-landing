import { Check } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { EW_INCOMING } from "./email-writing.data";

/* Listing card version: static and sparse. A short reply, in your tone. */
export function EmailWritingCard() {
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-7">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>Reply to {EW_INCOMING.from}</span>
        <span className={`inline-flex items-center gap-1.5 border border-copper/30 bg-copper/10 px-2.5 py-1 font-medium text-copper ${R.md} ${C[12]}`}>
          <Check className="size-3.5" strokeWidth={2.6} />
          Your tone
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center px-7">
        <div className={`border border-border bg-card px-6 py-6 leading-[1.6] ${R.xl} ${C[16]}`}>
          <p>Hi Maya,</p>
          <p className="mt-3 text-foreground/90">The home and about pages shipped on Tuesday. The first draft goes live on Friday.</p>
          <p className="mt-3">
            Thanks,
            <br />
            Satyajit
          </p>
        </div>
        <div className={`mt-4 text-muted-foreground ${C[14]}`}>Uses 3 sources from your workspace</div>
      </div>
    </CardCanvas>
  );
}

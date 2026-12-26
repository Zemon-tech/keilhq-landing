import { CheckCircle2, FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";

/* How it works 1: share the roadmap with Keil AI */
export function RoadmapShare() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Project roadmap</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Keil AI</span>
      </div>
      <div className="flex flex-col items-end gap-2.5 px-5 py-5">
        <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-2.5 py-1.5 text-[12px] text-foreground">
          <FileText className="size-3.5 text-muted-foreground" />
          Acme roadmap.pdf
        </span>
        <div className="max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.55] text-foreground">
          Plan the Acme website: home, about, products, case studies and contact, plus an AI support chatbot. We have two weeks. Go-live is Fri 19.
        </div>
      </div>
      {/* Keil AI gathering context before it plans (no answer yet) */}
      <div className="mx-5 mb-4 rounded-xl border border-border bg-background/60 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <KeilAiTag />
          <span className="text-[12.5px] font-medium text-foreground">Gathering context</span>
        </div>
        <div className="mt-3 space-y-2 text-[12.5px]">
          {[
            { text: "Read Acme roadmap.pdf", done: true },
            { text: "Checked the Development project", done: true },
            { text: "Checked 4 team calendars and current tasks", done: true },
            { text: "Planning around the schedule", done: false },
          ].map((s) => (
            <div key={s.text} className="flex items-center gap-2.5">
              {s.done ? (
                <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
              ) : (
                <span className="size-3.5 shrink-0 animate-spin rounded-full border-[1.5px] border-muted-foreground/30 border-t-foreground" />
              )}
              <span className={s.done ? "text-muted-foreground" : "font-medium text-foreground"}>
                {s.text}
                {!s.done && <>&hellip;</>}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-5 mb-5 rounded-xl border border-border px-4 py-3 text-[13px] text-muted-foreground">
        Ask anything, or type @ to reference&hellip;
      </div>
    </div>
  );
}

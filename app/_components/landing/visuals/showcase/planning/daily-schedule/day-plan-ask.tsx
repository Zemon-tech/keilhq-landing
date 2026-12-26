import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { DayKind, YouSaid, DayRow } from "./_parts";

/* How it works 1: ask Keil AI to plan the day */
export function DayPlanAsk() {
  const plan: { time: string; title: string; kind: DayKind }[] = [
    { time: "9:30", title: "Fix the mobile header", kind: "task" },
    { time: "12:00", title: "Write the blog draft", kind: "task" },
    { time: "2:00", title: "Update the roadmap", kind: "task" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Tue 9 June</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <YouSaid>Plan my day around my meetings.</YouSaid>
        <div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <CheckCircle2 className="size-3.5 text-copper" />
            Checked your calendar, 6 open tasks and their due dates
          </div>
          <p className="mt-2.5 text-[13.5px] leading-[1.55] text-foreground">
            3 tasks fit around your 3 meetings today. The rest can wait until Thursday.
          </p>
          <div className="mt-3 divide-y divide-border overflow-hidden rounded-xl border border-border">
            {plan.map((p) => (
              <DayRow key={p.time} {...p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

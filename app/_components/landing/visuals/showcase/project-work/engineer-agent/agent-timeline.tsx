import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* How it works, step 3: the agent logs its progress on the task, as a timeline */
export function AgentTimeline() {
  const task = { title: "Fix checkout timeout on slow networks", owner: "Shivang" as Member };
  const entries = [
    { time: "10:12 am", text: "Started the task. Plan: retry the payment call, then add tests." },
    { time: "11:40 am", text: "Added a retry with backoff. Tests pass on my machine." },
    { time: "12:05 pm", text: "Updated the description. Left: a note in the docs." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <StatusIcon state="doing" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-foreground">{task.title}</span>
        <StatusPill label="In Progress" tone="progress" />
      </div>
      <div className="px-5 py-5">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Face name={task.owner} className="size-5" />
          <span className="font-medium text-foreground">{task.owner}</span>
          <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px]">via agent</span>
        </div>
        <ol className="relative mt-4 ml-[9px] border-l border-border">
          {entries.map((e, i) => (
            <li key={e.time} className={`relative pl-5 ${i < entries.length - 1 ? "pb-5" : ""}`}>
              <span
                className={`absolute -left-[4.5px] top-[6px] size-2 rounded-full ${i === entries.length - 1 ? "bg-sky-500" : "bg-muted-foreground/50"}`}
              />
              <div className="text-[11px] text-muted-foreground">{e.time}</div>
              <div className="mt-0.5 text-[13.5px] leading-[1.45] text-foreground">{e.text}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

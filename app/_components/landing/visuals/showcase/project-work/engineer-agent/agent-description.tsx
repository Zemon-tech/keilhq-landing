import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { ViaTag } from "./_parts";

/* Outcome 1 (wide panel, no chrome): the task description the agent keeps up to date */
export function AgentDescription() {
  const task = "Fix checkout timeout on slow networks";
  const items: { text: string; done: boolean }[] = [
    { text: "Retry the payment call with backoff", done: true },
    { text: "Add tests for the timeout case", done: true },
    { text: "Write a note in the docs", done: false },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2.5">
        <StatusIcon state="doing" />
        <span className="min-w-0 flex-1 truncate font-display text-[16px] font-semibold text-foreground">{task}</span>
        <StatusPill label="In Progress" tone="progress" />
      </div>
      <div className="mt-5 flex items-center gap-2 text-[11.5px] text-muted-foreground">
        <span className="font-semibold uppercase tracking-[0.08em]">Description</span>
        <span className="ml-auto inline-flex items-center gap-1.5">
          <Face name="Shivang" className="size-4" />
          Updated 12:05 pm
        </span>
        <ViaTag via="agent" />
      </div>
      <div className="mt-2.5 rounded-xl border border-border bg-card p-4">
        <p className="text-[13.5px] leading-[1.55] text-foreground">
          Checkout times out after 30 seconds on slow networks. The payment call now retries with backoff.
        </p>
        <ul className="mt-3.5 space-y-2.5">
          {items.map((it) => (
            <li key={it.text} className="flex items-center gap-2.5 text-[13px]">
              <StatusIcon state={it.done ? "done" : "todo"} />
              <span className={it.done ? "text-muted-foreground line-through decoration-border" : "text-foreground"}>
                {it.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

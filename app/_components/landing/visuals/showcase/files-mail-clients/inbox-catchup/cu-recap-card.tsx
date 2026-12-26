import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";

export function CuRecapCard() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">While you were away</span>
        <KeilAiTag />
      </div>
      <div className="px-4 py-3.5">
        <p className="text-[13.5px] font-semibold leading-[1.45] text-foreground">3 client emails. 2 may need a reply.</p>
        <ul className="mt-3 space-y-2.5">
          {[
            { t: "Maya wants the pricing link easier to find", flag: true },
            { t: "Ravi asks about the November invoice", flag: true },
            { t: "Dana shared kickoff notes", flag: false },
          ].map((b) => (
            <li key={b.t} className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-muted-foreground">
              <span className={`mt-[7px] size-1.5 shrink-0 rounded-full ${b.flag ? "bg-amber-400" : "bg-muted-foreground/40"}`} />
              {b.t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

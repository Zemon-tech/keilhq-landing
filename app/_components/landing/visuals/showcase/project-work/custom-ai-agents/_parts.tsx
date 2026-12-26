import type { ReactNode } from "react";
import { Bot, Check, Sparkles } from "lucide-react";
import { CAG_NAME, CAG_TOOLS } from "@/_components/landing/visuals/hero/custom-agents/custom-agents.data";

export const CAG_WRAP = "mx-auto max-w-[420px] min-h-[300px]";
export const CAG_WRAP_STEP = "mx-auto max-w-[460px] min-h-[300px]";

export function CagLabel({ children }: { children: ReactNode }) {
  return <div className="text-[11px] font-medium text-muted-foreground">{children}</div>;
}

export function CagIcon({ className = "size-8" }: { className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-md bg-sky-400/15 text-sky-600 dark:text-sky-300 ${className}`}>
      <Bot className="size-1/2" strokeWidth={1.7} />
    </span>
  );
}

export function CagHead({ sub }: { sub: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
      <CagIcon className="size-9" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-semibold text-foreground">{CAG_NAME}</div>
        <div className="text-[11.5px] text-muted-foreground">{sub}</div>
      </div>
    </div>
  );
}

export function CagToggle({ on }: { on: boolean }) {
  return (
    <span className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 ${on ? "justify-end bg-emerald-500" : "justify-start bg-muted"}`}>
      <span className="size-4 rounded-full bg-white shadow-sm" />
    </span>
  );
}

export function CagToolRows({ onlyOn = false }: { onlyOn?: boolean }) {
  const rows = onlyOn ? CAG_TOOLS.filter((t) => t.on) : CAG_TOOLS;
  return (
    <div className="space-y-2">
      {rows.map((t) => (
        <div key={t.key} className="flex items-center gap-3 rounded-md border border-border bg-background/60 px-3 py-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
            <t.icon className="size-4" strokeWidth={1.7} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">{t.label}</div>
            <div className="truncate text-[11.5px] text-muted-foreground">{t.sub}</div>
          </div>
          <CagToggle on={t.on} />
        </div>
      ))}
    </div>
  );
}

export function CagBullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1.5 space-y-1.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-[12.5px] leading-snug text-foreground">
          <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" strokeWidth={2.4} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function CagAiTag() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground">
      <Sparkles className="size-3" strokeWidth={1.8} />
      KeilHQ AI
    </span>
  );
}

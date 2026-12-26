import { LG_SOURCES, type LgSource } from "./data";

export function LgPill({ source }: { source: LgSource }) {
  const s = LG_SOURCES[source];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${s.pill}`}>
      <s.icon className="size-3" strokeWidth={2} />
      {s.label}
    </span>
  );
}

export function LgTile({ source, className = "size-9" }: { source: LgSource; className?: string }) {
  const s = LG_SOURCES[source];
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg ${s.tile} ${className}`}>
      <s.icon className="size-[48%]" strokeWidth={1.8} />
    </span>
  );
}

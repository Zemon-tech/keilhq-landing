import React from "react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";

export function IbNav({
  Icon,
  label,
  tone,
  active,
  count,
}: {
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  tone: string;
  active?: string;
  count?: number;
}) {
  return (
    <div className={`${active ?? ""} flex items-center gap-3 border border-transparent px-3 py-2 ${R.md}`}>
      <Icon className={`size-4 ${tone}`} strokeWidth={1.8} />
      <span className={`flex-1 ${T[14]}`}>{label}</span>
      {count !== undefined && (
        <span className={`ib-badge text-muted-foreground ${T[12]}`}>{count}</span>
      )}
    </div>
  );
}

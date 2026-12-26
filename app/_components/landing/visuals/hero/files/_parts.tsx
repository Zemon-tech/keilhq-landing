import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { type FmType, FM_TYPE } from "./files.data";

export function FmTile({ type, className = "size-8" }: { type: FmType; className?: string }) {
  const t = FM_TYPE[type];
  return (
    <span className={`grid shrink-0 place-items-center font-bold tracking-[0.02em] ${R.md} ${T[10]} ${t.tone} ${className}`}>{t.label}</span>
  );
}

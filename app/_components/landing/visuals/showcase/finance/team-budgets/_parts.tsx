import { FolderKanban, UserRound } from "lucide-react";

export type PtbKind = "project" | "person";

/** Pastel icon tile: sky for a project, violet for a teammate. */
export function PtbTile({ kind, className = "size-8" }: { kind: PtbKind; className?: string }) {
  const Icon = kind === "project" ? FolderKanban : UserRound;
  const tone =
    kind === "project"
      ? "bg-sky-400/15 text-sky-600 dark:text-sky-300"
      : "bg-violet-400/15 text-violet-600 dark:text-violet-300";
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg ${tone} ${className}`}>
      <Icon className="size-4" strokeWidth={1.8} />
    </span>
  );
}

export function PtbTag({ kind }: { kind: PtbKind }) {
  const tone =
    kind === "project"
      ? "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300"
      : "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300";
  return (
    <span className={`shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${tone}`}>
      {kind === "project" ? "Project" : "Teammate"}
    </span>
  );
}

export function PtbBar({ pct, className = "" }: { pct: number; className?: string }) {
  return (
    <span className={`block h-1.5 w-full overflow-hidden rounded-full bg-muted ${className}`}>
      <span className="block h-full rounded-full bg-sky-500/70" style={{ width: `${pct}%` }} />
    </span>
  );
}

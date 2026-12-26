import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { PHOTO, type Person, type Phase, PHASE_BAR, type RmTask } from "./roadmap.data";

export function Avatar({ who, className = "size-6" }: { who: Person; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={PHOTO[who]} alt="" className={`${className} shrink-0 rounded-full object-cover`} />;
}

export function RmBar({ task, phase, height }: { task: RmTask; phase: Phase; height: string }) {
  return (
    <div
      className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 overflow-hidden border px-1.5 ${height} ${R.md} ${PHASE_BAR[phase]} ${task.suggested ? "border-dashed" : ""}`}
      style={{ left: `calc(${(task.start / 10) * 100}% + 4px)`, width: `calc(${(task.len / 10) * 100}% - 8px)` }}
    >
      <Avatar who={task.who} className="size-5" />
      <span className={`truncate font-medium ${T[12]}`}>{task.title}</span>
    </div>
  );
}

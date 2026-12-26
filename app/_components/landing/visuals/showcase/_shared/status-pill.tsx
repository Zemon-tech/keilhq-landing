export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "progress" | "review" | "done" | "todo";
}) {
  const tones = {
    progress: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    review: "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
    done: "border-copper/30 bg-copper/10 text-copper",
    todo: "border-border bg-muted text-muted-foreground",
  };
  return (
    <span
      className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${tones[tone]}`}
    >
      {label}
    </span>
  );
}

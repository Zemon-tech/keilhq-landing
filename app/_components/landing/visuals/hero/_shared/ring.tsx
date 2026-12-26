

/* Task status ring, as in the app's task list */
export function Ring({ state }: { state: "doing" | "todo" }) {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden>
      <circle cx="8" cy="8" r="6.5" fill="none" strokeWidth="1.5" className={state === "doing" ? "stroke-sky-500" : "stroke-muted-foreground/60"} strokeDasharray={state === "todo" ? "2.2 2.2" : undefined} />
      {state === "doing" && <path d="M8 3.5a4.5 4.5 0 0 1 0 9z" className="fill-sky-500" />}
    </svg>
  );
}

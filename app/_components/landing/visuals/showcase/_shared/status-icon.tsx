import { CheckCircle2 } from "lucide-react";

export function StatusIcon({ state }: { state: "done" | "doing" | "todo" }) {
  if (state === "done")
    return <CheckCircle2 className="size-4 shrink-0 text-copper" />;
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" aria-hidden>
      <circle
        cx="8"
        cy="8"
        r="6.25"
        stroke={state === "doing" ? "#F59E0B" : "currentColor"}
        strokeWidth="1.5"
        strokeDasharray={state === "todo" ? "2.2 2.2" : undefined}
        className={state === "todo" ? "text-muted-foreground/60" : undefined}
      />
      {state === "doing" && <path d="M8 4a4 4 0 0 1 0 8z" fill="#F59E0B" />}
    </svg>
  );
}

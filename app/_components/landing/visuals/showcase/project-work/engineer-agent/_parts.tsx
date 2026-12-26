export function ViaTag({ via }: { via: "GitHub" | "agent" }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
      {via === "GitHub" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/github.svg" alt="" className="size-2.5 object-contain dark:invert" />
      )}
      via {via}
    </span>
  );
}

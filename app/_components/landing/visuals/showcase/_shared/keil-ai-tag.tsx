export function KeilAiTag({ label = "Keil AI" }: { label?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] font-medium text-muted-foreground">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq.svg" alt="" className="size-2.5 dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq-white.svg" alt="" className="hidden size-2.5 dark:block" />
      {label}
    </span>
  );
}

export function PmFewerMeetingsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Project Pulse</span>
        <span className="text-[10px] text-copper font-medium">78% on track</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
        <div className="h-full w-[78%] rounded-full bg-copper" />
      </div>
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground pt-0.5">
        <span>14 done · 1 blocked</span>
        <span>Updated 4m ago</span>
      </div>
    </div>
  );
}

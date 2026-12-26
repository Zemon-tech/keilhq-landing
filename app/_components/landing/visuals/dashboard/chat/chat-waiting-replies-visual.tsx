export function ChatWaitingRepliesVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Waiting on your reply</span>
        <span className="text-copper font-medium">2 direct</span>
      </div>
      {[
        { from: "Maya", msg: "\"Can we ship the billing fix today?\"" },
        { from: "Northstar", msg: "\"Uploaded the updated brand deck\"" },
      ].map((item) => (
        <div key={item.from} className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
          <span className="font-semibold text-foreground">{item.from}: </span>
          <span className="text-muted-foreground">{item.msg}</span>
        </div>
      ))}
    </div>
  );
}

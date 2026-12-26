import { Lock } from "lucide-react";

export function IntTrustAccountVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Lock className="size-3.5 text-copper" /> Per-user OAuth
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Connected as maya@acme.co
      </div>
      <div className="text-[10px] text-muted-foreground">Private to your own account</div>
    </div>
  );
}

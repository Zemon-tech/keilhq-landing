import { Check } from "lucide-react";
import { Brackets, RcpPaper } from "./_parts";

/* How it works 1: take a clear photo, on a phone */
export function RcpStepPhoto() {
  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col items-center">
      <div className="w-[230px] rounded-[34px] border-[5px] border-foreground/20 bg-[#0C0C0D] p-1 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#202022] to-[#101011] pb-5 pt-9">
          <span className="absolute left-1/2 top-2.5 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
          <div className="relative mx-6 py-5">
            <Brackets className="-inset-2" />
            <RcpPaper className="w-full" rotate={-2} />
          </div>
          <div className="mt-5 flex justify-center">
            <span className="grid size-12 place-items-center rounded-full border-2 border-white/80">
              <span className="size-9 rounded-full bg-white" />
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {["Date in view", "Total in view"].map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11.5px] text-foreground">
            <Check className="size-3 text-copper" strokeWidth={2.6} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

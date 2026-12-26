import React from "react";

export function HeroCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container w-full aspect-[16/9] overflow-hidden">
      <div
        className="flex h-full w-full bg-background text-foreground select-none"
        style={{ "--spacing": "calc(100cqw / 320)" } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- Small versions for the /use-cases listing cards ----------
   The listing frame is 4:3 with 4.3% padding, so the space inside is about
   100:72. These are drawn on a 640 x 460 canvas and scale with the card. */

export function CardCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container w-full aspect-[640/460] overflow-hidden">
      <div
        className="flex h-full w-full flex-col bg-background text-foreground select-none"
        style={{ "--spacing": "calc(100cqw / 160)" } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* 3. Booking page: others book your free slots */
export function BookingPage() {
  const days = [
    [null, null, 1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24, 25, 26],
  ];
  const open = new Set([14, 15, 16, 17, 21, 22, 23, 24]);
  const slots = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"];
  return (
    <div className={`${SC_CARD} w-[600px] max-w-none`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
        <Face name="Satyajit" className="size-9" />
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-semibold text-foreground">Book a call with Satyajit</div>
          <div className="mt-0.5 flex items-center gap-3 text-[11.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Clock className="size-3" />30 min</span>
            <span className="inline-flex items-center gap-1"><Video className="size-3" />Google Meet</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_104px]">
        <div className="px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-[15px] font-semibold text-foreground">December 2026</span>
            <span className="flex gap-2 text-muted-foreground">
              <ChevronLeft className="size-4" />
              <ChevronRight className="size-4" />
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-[10.5px] font-medium text-muted-foreground">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-2">
            {days.flat().map((d, i) => (
              <span
                key={i}
                className={`grid h-8 place-items-center rounded-md text-[12.5px] ${
                  d === 23
                    ? "bg-foreground font-semibold text-background"
                    : d && open.has(d)
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground/60"
                }`}
              >
                {d ?? ""}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-2 border-l border-border px-3 py-4">
          <div className="mb-1 text-[12.5px] font-semibold text-foreground">Wed 23rd</div>
          {slots.map((s) => (
            <div
              key={s}
              className="rounded-md border border-border py-1.5 text-center text-[12px] font-medium text-foreground"
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

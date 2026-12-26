import {
  Check,
  ChevronRight,
  Mic,
  MoreVertical,
  Plus,
  Smile,
  Sparkles,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { EA_TASK, EA_SUMMARY, EA_FEED } from "./engineer-agent.data";
import { EaSidebar } from "./ea-sidebar";
import { EaFeedItem } from "./ea-feed-item";

/* ---------- Engineer and AI agent tracking: task Activity tab ---------- */

export function EngineerAgentActivity() {
  const tabs = ["Overview", "Activity", "Dependencies", "History"];
  return (
    <HeroCanvas>
      <HeroRail />
      <EaSidebar />
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center gap-3 px-8">
          <span className={`text-muted-foreground ${T[15]}`}>Tasks</span>
          <ChevronRight className="size-4 text-muted-foreground" />
          <span className={`truncate font-medium ${T[15]}`}>{EA_TASK}</span>
          <div className={`ml-auto flex items-center gap-0.5 border border-border bg-card p-1 ${R.lg}`}>
            {tabs.map((t) => (
              <span
                key={t}
                className={`px-3 py-1.5 ${R.md} ${T[13]} ${t === "Activity" ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
              >
                {t}
              </span>
            ))}
          </div>
          <span className={`inline-flex items-center gap-2 bg-foreground px-3.5 py-2 font-semibold text-background ${R.md} ${T[13]}`}>
            <Check className="size-3.5" strokeWidth={2.4} />
            Mark Done
          </span>
          <MoreVertical className="size-4 text-muted-foreground" />
        </div>

        {/* Activity */}
        <div className="flex min-h-0 flex-1 flex-col px-10 pt-4">
          <div className={`border border-border bg-card px-5 py-4 ${R.xl}`}>
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full bg-violet-500 text-white">
                <Sparkles className="size-4" strokeWidth={2} />
              </span>
              <span className={`font-display font-semibold ${T[15]}`}>AI Summary</span>
              <span className={`ml-auto text-muted-foreground ${T[12]}`}>Updated 12 min ago</span>
            </div>
            <p className={`mt-3 pl-11 leading-[1.55] text-muted-foreground ${T[14]}`}>{EA_SUMMARY}</p>
          </div>

          <div className="mt-7 flex flex-col gap-6">
            {EA_FEED.map((item) => (
              <EaFeedItem key={item.time} item={item} />
            ))}
          </div>
        </div>

        {/* Composer over the end of the feed */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/90 to-transparent" />
        <div className={`absolute inset-x-8 bottom-5 flex items-center gap-4 border border-border bg-card px-5 py-3.5 rounded-full`}>
          <Plus className="size-5 text-muted-foreground" strokeWidth={1.6} />
          <Smile className="size-5 text-muted-foreground" strokeWidth={1.6} />
          <span className={`text-muted-foreground ${T[14]}`}>Type a message</span>
          <Mic className="ml-auto size-5 text-muted-foreground" strokeWidth={1.6} />
        </div>
      </div>
    </HeroCanvas>
  );
}

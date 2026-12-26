import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { EngineerAgentActivity } from "./engineer-agent/engineer-agent-activity";
import { EngineerAgentCard } from "./engineer-agent/engineer-agent-card";
import { RoadmapGantt } from "./roadmap/roadmap-gantt";
import { RoadmapGanttCard } from "./roadmap/roadmap-gantt-card";
import { DailyReplan } from "./daily-schedule/daily-replan";
import { DailyReplanCard } from "./daily-schedule/daily-replan-card";
import { MeetingsHero } from "./meetings/meetings-hero";
import { MeetingsCard } from "./meetings/meetings-card";
import { BrainstormDoc } from "./brainstorm/brainstorm-doc";
import { BrainstormCard } from "./brainstorm/brainstorm-card";
import { FilesFunnel } from "./files/files-funnel";
import { FilesFunnelCard } from "./files/files-funnel-card";
import { InboxHero } from "./inbox/inbox-hero";
import { InboxCard } from "./inbox/inbox-card";

export const HERO_VISUALS: Record<string, VisualComponent> = {
  "ib-hero": InboxHero,
  "fm-hero": FilesFunnel,
  "ea-hero": EngineerAgentActivity,
  "rm-hero": RoadmapGantt,
  "ds-hero": DailyReplan,
  "mc-hero": MeetingsHero,
  "tb-hero": BrainstormDoc,
};

export const HERO_CARD_VISUALS: Record<string, VisualComponent> = {
  "ea-hero": EngineerAgentCard,
  "rm-hero": RoadmapGanttCard,
  "ds-hero": DailyReplanCard,
  "mc-hero": MeetingsCard,
  "tb-hero": BrainstormCard,
  "fm-hero": FilesFunnelCard,
  "ib-hero": InboxCard,
};

import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { ProjectStack } from "@/_components/landing/visuals/showcase/project-work/project-management/project-stack";
import { TaskOwners } from "@/_components/landing/visuals/showcase/project-work/project-management/task-owners";
import { ProjectViews } from "@/_components/landing/visuals/showcase/project-work/project-management/project-views";
import { ProjectProgress } from "@/_components/landing/visuals/showcase/project-work/project-management/project-progress";
import { FeedSources } from "@/_components/landing/visuals/showcase/project-work/project-management/feed-sources";
import { PrivateProject } from "@/_components/landing/visuals/showcase/project-work/project-management/private-project";
import { BriefToPlan } from "@/_components/landing/visuals/showcase/project-work/project-management/brief-to-plan";
import { ProjectSetup } from "@/_components/landing/visuals/showcase/project-work/project-management/project-setup";
import { RoadmapChat } from "@/_components/landing/visuals/showcase/project-work/project-management/roadmap-chat";
import { TaskWork } from "@/_components/landing/visuals/showcase/project-work/project-management/task-work";
import { ProjectFeed } from "@/_components/landing/visuals/showcase/project-work/project-management/project-feed";
import { TaskCreate } from "@/_components/landing/visuals/showcase/project-work/project-management/task-create";
import { EventCreate } from "@/_components/landing/visuals/showcase/project-work/project-management/event-create";
import { BookingPage } from "@/_components/landing/visuals/showcase/project-work/project-management/booking-page";
import { McpActivity } from "@/_components/landing/visuals/showcase/project-work/project-management/mcp-activity";
import { CalendarSync } from "@/_components/landing/visuals/showcase/project-work/project-management/calendar-sync";
import { GithubFeed } from "@/_components/landing/visuals/showcase/project-work/project-management/github-feed";
import { PrMergeDone } from "@/_components/landing/visuals/showcase/project-work/project-management/pr-merge-done";
import { ConnectSources } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/connect-sources";
import { AgentTerminal } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/agent-terminal";
import { AgentTimeline } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/agent-timeline";
import { MergeSummary } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/merge-summary";
import { AgentDescription } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/agent-description";
import { GithubContext } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/github-context";
import { ShippedList } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/shipped-list";
import { AutoStatusList } from "@/_components/landing/visuals/showcase/project-work/engineer-agent/auto-status-list";
import { ActivityTimeline } from "@/_components/landing/visuals/showcase/project-work/project-management/activity-timeline";


export const PROJECT_WORK_VISUALS: Record<string, VisualComponent> = {
  "project-stack": ProjectStack,
  "task-owners": TaskOwners,
  "project-views": ProjectViews,
  // Used by FeatureBentoGrid in place of the older pm-out-1 visual.
  "pm-out-1": ProjectProgress,
  "pm-out-2": FeedSources,
  "pm-out-3": PrivateProject,
  "pm-out-4": BriefToPlan,
  // How it works tabs on the project-management page (FeatureSegmentedShowcase).
  "pm-step-1": ProjectSetup,
  "pm-step-2": RoadmapChat,
  "pm-step-3": TaskWork,
  "pm-step-4": ProjectFeed,
  // Showcase cards on the project-management page (FeatureShowcaseGrid).
  "task-create": TaskCreate,
  "event-create": EventCreate,
  "booking-page": BookingPage,
  "mcp-activity": McpActivity,
  "calendar-sync": CalendarSync,
  "github-feed": GithubFeed,
  // Engineer and agent tracking: a merged pull request marks its task done.
  "pr-merge-done": PrMergeDone,
  // How it works, step 1: GitHub, KeilHQ and coding agents connected.
  "ea-step-1": ConnectSources,
  "ea-step-2": AgentTerminal,
  "ea-step-3": AgentTimeline,
  "ea-step-4": MergeSummary,
  // "What you get" cards for the engineer and agent tracking page (FeatureBentoGrid).
  "ea-out-1": AgentDescription,
  "ea-out-2": GithubContext,
  "ea-out-3": ShippedList,
  "ea-out-4": AutoStatusList,
  "activity-timeline": ActivityTimeline,
};

import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { SuggestedOrder } from "./roadmap/suggested-order";
import { TeamLoad } from "./roadmap/team-load";
import { AgreedPlan } from "./roadmap/agreed-plan";
import { RoadmapShare } from "./roadmap/roadmap-share";
import { RoadmapDraft } from "./roadmap/roadmap-draft";
import { RoadmapReview } from "./roadmap/roadmap-review";
import { TaskBreakdown } from "./roadmap/task-breakdown";
import { OwnerSuggestions } from "./roadmap/owner-suggestions";
import { ProposedSlot } from "./roadmap/proposed-slot";
import { PriorityGroups } from "./roadmap/priority-groups";
import { SuggestedOwners } from "./roadmap/suggested-owners";
import { ProposedDates } from "./roadmap/proposed-dates";
import { PlanEdits } from "./roadmap/plan-edits";
import { DayAgenda } from "./daily-schedule/day-agenda";
import { DayChanged } from "./daily-schedule/day-changed";
import { FitsToday } from "./daily-schedule/fits-today";
import { DayPlanAsk } from "./daily-schedule/day-plan-ask";
import { DayUpdateTell } from "./daily-schedule/day-update-tell";
import { DayReplanned } from "./daily-schedule/day-replanned";
import { DayTimeline } from "./daily-schedule/day-timeline";
import { FocusBlocks } from "./daily-schedule/focus-blocks";
import { BeforeAfterDay } from "./daily-schedule/before-after-day";
import { NextTask } from "./daily-schedule/next-task";
import { MeetDecisions } from "./meetings/meet-decisions";
import { MeetFollowUp } from "./meetings/meet-follow-up";
import { MeetLanded } from "./meetings/meet-landed";
import { MeetSetup } from "./meetings/meet-setup";
import { MeetRecord } from "./meetings/meet-record";
import { MeetReview } from "./meetings/meet-review";
import { MeetApprove } from "./meetings/meet-approve";
import { MeetBrowserRecorder } from "./meetings/meet-browser-recorder";
import { MeetSummaryTranscript } from "./meetings/meet-summary-transcript";
import { MeetActionKinds } from "./meetings/meet-action-kinds";
import { MeetRecordFilter } from "./meetings/meet-record-filter";
import { MeetOwners } from "./meetings/meet-owners";
import { MeetPlaces } from "./meetings/meet-places";
import { MeetAskLater } from "./meetings/meet-ask-later";
import { BsTeamIdeas } from "./brainstorming/bs-team-ideas";
import { BsKnownNotes } from "./brainstorming/bs-known-notes";
import { BsAgreed } from "./brainstorming/bs-agreed";
import { BsQuestion } from "./brainstorming/bs-question";
import { BsCollect } from "./brainstorming/bs-collect";
import { BsExplore } from "./brainstorming/bs-explore";
import { BsDecide } from "./brainstorming/bs-decide";
import { BsIdeaList } from "./brainstorming/bs-idea-list";
import { BsReferences } from "./brainstorming/bs-references";
import { BsShortlist } from "./brainstorming/bs-shortlist";
import { BsDecisionRecord } from "./brainstorming/bs-decision-record";

export const PLANNING_VISUALS: Record<string, VisualComponent> = {
  // Roadmap planning page.
  "rm-hl-1": SuggestedOrder,
  "rm-hl-2": TeamLoad,
  "rm-hl-3": AgreedPlan,
  "rm-step-1": RoadmapShare,
  "rm-step-2": RoadmapDraft,
  "rm-step-3": RoadmapReview,
  "rm-sc-1": TaskBreakdown,
  "rm-sc-2": OwnerSuggestions,
  "rm-sc-3": ProposedSlot,
  "rm-out-1": PriorityGroups,
  "rm-out-2": SuggestedOwners,
  "rm-out-3": ProposedDates,
  "rm-out-4": PlanEdits,
  // Daily scheduling page (static).
  "ds-hl-1": DayAgenda,
  "ds-hl-2": DayChanged,
  "ds-hl-3": FitsToday,
  "ds-step-1": DayPlanAsk,
  "ds-step-2": DayUpdateTell,
  "ds-step-3": DayReplanned,
  "ds-out-1": DayTimeline,
  "ds-out-2": FocusBlocks,
  "ds-out-3": BeforeAfterDay,
  "ds-out-4": NextTask,
  // Meetings page (static).
  "mc-hl-1": MeetDecisions,
  "mc-hl-2": MeetFollowUp,
  "mc-hl-3": MeetLanded,
  "mc-step-1": MeetSetup,
  "mc-step-2": MeetRecord,
  "mc-step-3": MeetReview,
  "mc-step-4": MeetApprove,
  "mc-sc-1": MeetBrowserRecorder,
  "mc-sc-2": MeetSummaryTranscript,
  "mc-sc-3": MeetActionKinds,
  "mc-out-1": MeetRecordFilter,
  "mc-out-2": MeetOwners,
  "mc-out-3": MeetPlaces,
  "mc-out-4": MeetAskLater,
  // Brainstorming page (static).
  "bs-hl-1": BsTeamIdeas,
  "bs-hl-2": BsKnownNotes,
  "bs-hl-3": BsAgreed,
  "bs-step-1": BsQuestion,
  "bs-step-2": BsCollect,
  "bs-step-3": BsExplore,
  "bs-step-4": BsDecide,
  "bs-out-1": BsIdeaList,
  "bs-out-2": BsReferences,
  "bs-out-3": BsShortlist,
  "bs-out-4": BsDecisionRecord,
};

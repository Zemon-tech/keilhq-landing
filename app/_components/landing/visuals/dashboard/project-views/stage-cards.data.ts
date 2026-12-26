import type { PmStageCardProps } from "@/_components/landing/visuals/dashboard/_shared/pm-stage-card";

export const PM_VIEW_CALENDAR: PmStageCardProps = {
  heading: "Acme Portal Launch · Calendar View",
  meta: "Same project tasks laid out by due date and deep-work capacity",
  badge: "Calendar",
  rows: [
    { left: "Tue · Finalize onboarding copy", middle: "Linked: Copy Spec", right: "On track" },
    { left: "Thu · QA & client walkthrough", middle: "Needs Maya sign-off", right: "Approval" },
    { left: "Fri · Production cutover", middle: "2 blockers cleared", right: "Scheduled" },
  ],
};

export const PM_VIEW_BOARD: PmStageCardProps = {
  heading: "Acme Portal Launch · Board View",
  meta: "Track progress across To Do, In Progress, Waiting Approval, and Done",
  badge: "Board",
  rows: [
    { left: "In Progress · Wire billing webhooks", middle: "Owner: Alex", right: "PR #219" },
    { left: "Waiting · Mobile nav polish", middle: "Blocked by design", right: "Waiting" },
    { left: "Done · Kickoff notes & milestones", middle: "Synced from call", right: "Completed" },
  ],
};

export const PM_VIEW_LIST: PmStageCardProps = {
  heading: "Acme Portal Launch · List View",
  meta: "Filterable deliverables with owners, blockers, and attached context",
  badge: "List",
  rows: [
    { left: "Auth token migration", middle: "Spec + 2 comments", right: "Urgent" },
    { left: "Client kickoff recap", middle: "Meeting recording", right: "Linked" },
    { left: "Invoice milestone #2", middle: "Finance synced", right: "Due Fri" },
  ],
};

export const PM_VIEW_TIMELINE: PmStageCardProps = {
  heading: "Acme Portal Launch · Project Timeline",
  meta: "See sprint dependencies and milestones without status meetings",
  badge: "Timeline",
  rows: [
    { left: "Week 1 · Discovery & architecture", middle: "Oct 7 – Oct 11", right: "100%" },
    { left: "Week 2 · Core build & integrations", middle: "Oct 14 – Oct 18", right: "78%" },
    { left: "Week 3 · Client review & handoff", middle: "Oct 21 – Oct 25", right: "Upcoming" },
  ],
};

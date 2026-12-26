import type { StageApprovalCardProps } from "@/_components/landing/visuals/dashboard/workspace-ai/stage-approval-card";

export const STAGE_SCHEDULE: StageApprovalCardProps = {
  heading: "Proposed schedule adjustment for Thursday",
  meta: "KeilHQ AI checked calendar conflicts for 3 team members",
  actionLabel: "Approve schedule",
  items: [
    {
      title: "Move Q4 Release Review",
      detail: "2:00 PM → 3:30 PM (clears 90m deep-work block)",
      status: "No conflicts",
    },
    {
      title: "Lock Design Sync with Maya",
      detail: "11:00 AM – 11:30 AM · Google Meet link attached",
      status: "Ready",
    },
  ],
};

export const STAGE_MEETING_TASKS: StageApprovalCardProps = {
  heading: "Create 3 tasks from Yesterday's Client Call",
  meta: "Extracted from meeting transcript · Linked to Acme Retainer",
  actionLabel: "Create 3 tasks",
  items: [
    {
      title: "Rotate staging API keys before Friday",
      detail: "Assigned to Alex · Priority: Urgent · Due Fri",
      status: "New task",
    },
    {
      title: "Send updated onboarding timeline to Maya",
      detail: "Assigned to You · Linked to Onboarding Spec",
      status: "New task",
    },
  ],
};

export const STAGE_DEAL_UPDATE: StageApprovalCardProps = {
  heading: "Update CRM deal & flag overdue retainer",
  meta: "Synced across Relational CRM and Finance ledger",
  actionLabel: "Confirm update",
  items: [
    {
      title: "Northstar Studio · Stage → Renewal Review",
      detail: "Call scheduled Thu 11:00 AM · Invoice #1042 overdue 6d",
      status: "CRM + Finance",
    },
    {
      title: "Attach call brief to deal timeline",
      detail: "Includes last 2 meeting summaries & open deliverables",
      status: "Ready",
    },
  ],
};

export const STAGE_EXTERNAL_REPLY: StageApprovalCardProps = {
  heading: "Review draft reply before sending",
  meta: "External messages always wait for your explicit sign-off",
  actionLabel: "Approve & send",
  items: [
    {
      title: "Reply to Maya (Acme Corp)",
      detail: "\"Confirmed for Thursday at 11 AM, updated spec attached.\"",
      status: "Awaiting approval",
    },
    {
      title: "Attach Q4 Onboarding Spec v3",
      detail: "Permissions verified: shared externally with Acme Corp",
      status: "Verified",
    },
  ],
};

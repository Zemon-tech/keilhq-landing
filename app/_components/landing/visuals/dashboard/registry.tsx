import type { VisualRender } from "@/_components/landing/visuals/_shared/types";
import { AskBusinessVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/ask-business-visual";
import { ChatChannelsDmsVisual } from "@/_components/landing/visuals/dashboard/chat/chat-channels-dms-visual";
import { ChatOneClickReadVisual } from "@/_components/landing/visuals/dashboard/chat/chat-one-click-read-visual";
import { ChatSmartAlertsVisual } from "@/_components/landing/visuals/dashboard/chat/chat-smart-alerts-visual";
import { ChatTalkInContextVisual } from "@/_components/landing/visuals/dashboard/chat/chat-talk-in-context-visual";
import { ChatThreadsFilesVisual } from "@/_components/landing/visuals/dashboard/chat/chat-threads-files-visual";
import { ChatTrustPrivateVisual } from "@/_components/landing/visuals/dashboard/chat/chat-trust-private-visual";
import { ChatTrustSignalVisual } from "@/_components/landing/visuals/dashboard/chat/chat-trust-signal-visual";
import { ChatTrustTiedVisual } from "@/_components/landing/visuals/dashboard/chat/chat-trust-tied-visual";
import { ChatWaitingRepliesVisual } from "@/_components/landing/visuals/dashboard/chat/chat-waiting-replies-visual";
import { ContextPullVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/context-pull-visual";
import { ConversationActionVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/conversation-action-visual";
import { CrmAgentEnrichMiniVisual } from "@/_components/landing/visuals/dashboard/crm/crm-agent-enrich-mini-visual";
import { CrmCaptureLeadsVisual } from "@/_components/landing/visuals/dashboard/crm/crm-capture-leads-visual";
import { CrmSalesToDeliveryVisual } from "@/_components/landing/visuals/dashboard/crm/crm-sales-to-delivery-visual";
import { CrmShapePipelineVisual } from "@/_components/landing/visuals/dashboard/crm/crm-shape-pipeline-visual";
import { CrmTrustApprovalVisual } from "@/_components/landing/visuals/dashboard/crm/crm-trust-approval-visual";
import { CrmTrustHandoffsVisual } from "@/_components/landing/visuals/dashboard/crm/crm-trust-handoffs-visual";
import { CrmTrustPermissionsVisual } from "@/_components/landing/visuals/dashboard/crm/crm-trust-permissions-visual";
import { DashboardSavedThreadsVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/dashboard-saved-threads-visual";
import { DaySnapshotVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/day-snapshot-visual";
import { FinBankImportVisual } from "@/_components/landing/visuals/dashboard/finance/fin-bank-import-visual";
import { FinBentoConnectWorkVisual } from "@/_components/landing/visuals/dashboard/finance/fin-bento-connect-work-visual";
import { FinBentoInvoicesVisual } from "@/_components/landing/visuals/dashboard/finance/fin-bento-invoices-visual";
import { FinBentoPulseVisual } from "@/_components/landing/visuals/dashboard/finance/fin-bento-pulse-visual";
import { FinBentoStatementsVisual } from "@/_components/landing/visuals/dashboard/finance/fin-bento-statements-visual";
import { FinCashFlowVisual } from "@/_components/landing/visuals/dashboard/finance/fin-cash-flow-visual";
import { FinInvoicesRetainersVisual } from "@/_components/landing/visuals/dashboard/finance/fin-invoices-retainers-visual";
import { FinTrustCollectionsVisual } from "@/_components/landing/visuals/dashboard/finance/fin-trust-collections-visual";
import { FinTrustOpsVisual } from "@/_components/landing/visuals/dashboard/finance/fin-trust-ops-visual";
import { FinTrustPrivacyVisual } from "@/_components/landing/visuals/dashboard/finance/fin-trust-privacy-visual";
import { IntAiConnectorsVisual } from "@/_components/landing/visuals/dashboard/integrations/int-ai-connectors-visual";
import { IntEverydayToolsVisual } from "@/_components/landing/visuals/dashboard/integrations/int-everyday-tools-visual";
import { IntGoogleMsEmailVisual } from "@/_components/landing/visuals/dashboard/integrations/int-google-ms-email-visual";
import { IntKeilMcpVisual } from "@/_components/landing/visuals/dashboard/integrations/int-keil-mcp-visual";
import { IntLeadsCallsVisual } from "@/_components/landing/visuals/dashboard/integrations/int-leads-calls-visual";
import { IntMcpTwoWayVisual } from "@/_components/landing/visuals/dashboard/integrations/int-mcp-two-way-visual";
import { IntProductDocsVisual } from "@/_components/landing/visuals/dashboard/integrations/int-product-docs-visual";
import { IntTrustAccountVisual } from "@/_components/landing/visuals/dashboard/integrations/int-trust-account-visual";
import { IntTrustAdminVisual } from "@/_components/landing/visuals/dashboard/integrations/int-trust-admin-visual";
import { IntTrustApprovalVisual } from "@/_components/landing/visuals/dashboard/integrations/int-trust-approval-visual";
import { MorningClarityVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/morning-clarity-visual";
import { MotionConnectedToolsVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-connected-tools-visual";
import { MotionFilesVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-files-visual";
import { MotionFormsVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-forms-visual";
import { MotionMeetingRecorderVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-meeting-recorder-visual";
import { MotionPagesFoldersVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-pages-folders-visual";
import { MotionTrustAccessVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-trust-access-visual";
import { MotionTrustFindVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-trust-find-visual";
import { MotionTrustMeetingsVisual } from "@/_components/landing/visuals/dashboard/motion-docs/motion-trust-meetings-visual";
import { OrgBentoBillingVisual } from "@/_components/landing/visuals/dashboard/organisation/org-bento-billing-visual";
import { OrgBentoPersonalizeVisual } from "@/_components/landing/visuals/dashboard/organisation/org-bento-personalize-visual";
import { OrgBentoRbacVisual } from "@/_components/landing/visuals/dashboard/organisation/org-bento-rbac-visual";
import { OrgBentoSessionsVisual } from "@/_components/landing/visuals/dashboard/organisation/org-bento-sessions-visual";
import { OrgBentoTokensVisual } from "@/_components/landing/visuals/dashboard/organisation/org-bento-tokens-visual";
import { OrgTrustBoundariesVisual } from "@/_components/landing/visuals/dashboard/organisation/org-trust-boundaries-visual";
import { OrgTrustExportVisual } from "@/_components/landing/visuals/dashboard/organisation/org-trust-export-visual";
import { OrgTrustLoginsVisual } from "@/_components/landing/visuals/dashboard/organisation/org-trust-logins-visual";
import { PmAttachedContextVisual } from "@/_components/landing/visuals/dashboard/project-views/pm-attached-context-visual";
import { PmBlockersApprovalVisual } from "@/_components/landing/visuals/dashboard/project-views/pm-blockers-approval-visual";
import { PmClearBoundariesVisual } from "@/_components/landing/visuals/dashboard/project-views/pm-clear-boundaries-visual";
import { PmFewerMeetingsVisual } from "@/_components/landing/visuals/dashboard/project-views/pm-fewer-meetings-visual";
import { PmNoBrokenHandoffsVisual } from "@/_components/landing/visuals/dashboard/project-views/pm-no-broken-handoffs-visual";
import { PmStageCard } from "@/_components/landing/visuals/dashboard/_shared/pm-stage-card";
import { PmViewsSwitcherVisual } from "@/_components/landing/visuals/dashboard/project-views/pm-views-switcher-visual";
import { PromptQuestionsVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/prompt-questions-visual";
import { StageApprovalCard } from "@/_components/landing/visuals/dashboard/workspace-ai/stage-approval-card";
import { StayInControlVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/stay-in-control-visual";
import { TrustControlVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/trust-control-visual";
import { TrustGroundedVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/trust-grounded-visual";
import { TrustPermissionsVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/trust-permissions-visual";
import { WorkspaceAiVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/workspace-ai-visual";
import { WorkspacePulseVisual } from "@/_components/landing/visuals/dashboard/workspace-ai/workspace-pulse-visual";
import { STAGE_SCHEDULE, STAGE_MEETING_TASKS, STAGE_DEAL_UPDATE, STAGE_EXTERNAL_REPLY } from "@/_components/landing/visuals/dashboard/workspace-ai/stage-cards.data";
import { PM_VIEW_CALENDAR, PM_VIEW_BOARD, PM_VIEW_LIST, PM_VIEW_TIMELINE } from "@/_components/landing/visuals/dashboard/project-views/stage-cards.data";
import { MOTION_CONNECT_GDRIVE, MOTION_CONNECT_M365, MOTION_CONNECT_NOTION } from "@/_components/landing/visuals/dashboard/motion-docs/stage-cards.data";
import { CRM_AGENT_ENRICH, CRM_AGENT_PIPELINE, CRM_AGENT_OUTREACH } from "@/_components/landing/visuals/dashboard/crm/stage-cards.data";
import { ORG_ROLES_RBAC, ORG_SESSIONS_SECURITY, ORG_CONNECTORS_TOKENS, ORG_PERSONALIZE_BILLING } from "@/_components/landing/visuals/dashboard/organisation/stage-cards.data";

export const DASHBOARD_VISUALS: Record<string, VisualRender> = {
  "day-snapshot": () => <DaySnapshotVisual />,
  "workspace-ai": () => <WorkspaceAiVisual />,
  "ask-business": () => <AskBusinessVisual />,
  "stay-in-control": () => <StayInControlVisual />,
  "morning-clarity": () => <MorningClarityVisual />,
  "workspace-pulse": () => <WorkspacePulseVisual />,
  "prompt-questions": () => <PromptQuestionsVisual />,
  "dashboard-saved-threads": () => <DashboardSavedThreadsVisual />,
  "context-pull": () => <ContextPullVisual />,
  "conversation-action": () => <ConversationActionVisual />,
  "trust-grounded": () => <TrustGroundedVisual />,
  "trust-permissions": () => <TrustPermissionsVisual />,
  "trust-control": () => <TrustControlVisual />,
  "stage-schedule": () => <StageApprovalCard {...STAGE_SCHEDULE} />,
  "stage-meeting-tasks": () => <StageApprovalCard {...STAGE_MEETING_TASKS} />,
  "stage-deal-update": () => <StageApprovalCard {...STAGE_DEAL_UPDATE} />,
  "stage-external-reply": () => <StageApprovalCard {...STAGE_EXTERNAL_REPLY} />,
  "pm-views-switcher": () => <PmViewsSwitcherVisual />,
  "pm-attached-context": () => <PmAttachedContextVisual />,
  "pm-blockers-approval": () => <PmBlockersApprovalVisual />,
  "pm-no-broken-handoffs": () => <PmNoBrokenHandoffsVisual />,
  "pm-fewer-meetings": () => <PmFewerMeetingsVisual />,
  "pm-clear-boundaries": () => <PmClearBoundariesVisual />,
  "pm-view-calendar": () => <PmStageCard {...PM_VIEW_CALENDAR} />,
  "pm-view-board": () => <PmStageCard {...PM_VIEW_BOARD} />,
  "pm-view-list": () => <PmStageCard {...PM_VIEW_LIST} />,
  "pm-view-timeline": () => <PmStageCard {...PM_VIEW_TIMELINE} />,
  "motion-pages-folders": () => <MotionPagesFoldersVisual />,
  "motion-files": () => <MotionFilesVisual />,
  "motion-forms": () => <MotionFormsVisual />,
  "motion-meeting-recorder": () => <MotionMeetingRecorderVisual />,
  "motion-connected-tools": () => <MotionConnectedToolsVisual />,
  "motion-trust-find": () => <MotionTrustFindVisual />,
  "motion-trust-access": () => <MotionTrustAccessVisual />,
  "motion-trust-meetings": () => <MotionTrustMeetingsVisual />,
  "motion-connect-gdrive": () => <PmStageCard {...MOTION_CONNECT_GDRIVE} />,
  "motion-connect-m365": () => <PmStageCard {...MOTION_CONNECT_M365} />,
  "motion-connect-notion": () => <PmStageCard {...MOTION_CONNECT_NOTION} />,
  "chat-channels-dms": () => <ChatChannelsDmsVisual />,
  "chat-smart-alerts": () => <ChatSmartAlertsVisual />,
  "chat-talk-in-context": () => <ChatTalkInContextVisual />,
  "chat-waiting-replies": () => <ChatWaitingRepliesVisual />,
  "chat-threads-files": () => <ChatThreadsFilesVisual />,
  "chat-one-click-read": () => <ChatOneClickReadVisual />,
  "chat-trust-signal": () => <ChatTrustSignalVisual />,
  "chat-trust-tied": () => <ChatTrustTiedVisual />,
  "chat-trust-private": () => <ChatTrustPrivateVisual />,
  "int-everyday-tools": () => <IntEverydayToolsVisual />,
  "int-mcp-two-way": () => <IntMcpTwoWayVisual />,
  "int-google-ms-email": () => <IntGoogleMsEmailVisual />,
  "int-product-docs": () => <IntProductDocsVisual />,
  "int-leads-calls": () => <IntLeadsCallsVisual />,
  "int-keil-mcp": () => <IntKeilMcpVisual />,
  "int-ai-connectors": () => <IntAiConnectorsVisual />,
  "int-trust-account": () => <IntTrustAccountVisual />,
  "int-trust-admin": () => <IntTrustAdminVisual />,
  "int-trust-approval": () => <IntTrustApprovalVisual />,
  "crm-shape-pipeline": () => <CrmShapePipelineVisual />,
  "crm-capture-leads": () => <CrmCaptureLeadsVisual />,
  "crm-agent-enrich-mini": () => <CrmAgentEnrichMiniVisual />,
  "crm-sales-to-delivery": () => <CrmSalesToDeliveryVisual />,
  "crm-trust-handoffs": () => <CrmTrustHandoffsVisual />,
  "crm-trust-approval": () => <CrmTrustApprovalVisual />,
  "crm-trust-permissions": () => <CrmTrustPermissionsVisual />,
  "crm-agent-enrich": () => <PmStageCard {...CRM_AGENT_ENRICH} />,
  "crm-agent-pipeline": () => <PmStageCard {...CRM_AGENT_PIPELINE} />,
  "crm-agent-outreach": () => <PmStageCard {...CRM_AGENT_OUTREACH} />,
  "fin-invoices-retainers": () => <FinInvoicesRetainersVisual />,
  "fin-bank-import": () => <FinBankImportVisual />,
  "fin-cash-flow": () => <FinCashFlowVisual />,
  "fin-bento-invoices": () => <FinBentoInvoicesVisual />,
  "fin-bento-statements": () => <FinBentoStatementsVisual />,
  "fin-bento-pulse": () => <FinBentoPulseVisual />,
  "fin-bento-connect-work": () => <FinBentoConnectWorkVisual />,
  "fin-trust-privacy": () => <FinTrustPrivacyVisual />,
  "fin-trust-collections": () => <FinTrustCollectionsVisual />,
  "fin-trust-ops": () => <FinTrustOpsVisual />,
  "org-bento-rbac": () => <OrgBentoRbacVisual />,
  "org-bento-sessions": () => <OrgBentoSessionsVisual />,
  "org-bento-tokens": () => <OrgBentoTokensVisual />,
  "org-bento-personalize": () => <OrgBentoPersonalizeVisual />,
  "org-bento-billing": () => <OrgBentoBillingVisual />,
  "org-trust-boundaries": () => <OrgTrustBoundariesVisual />,
  "org-trust-logins": () => <OrgTrustLoginsVisual />,
  "org-trust-export": () => <OrgTrustExportVisual />,
  "org-roles-rbac": () => <PmStageCard {...ORG_ROLES_RBAC} />,
  "org-sessions-security": () => <PmStageCard {...ORG_SESSIONS_SECURITY} />,
  "org-connectors-tokens": () => <PmStageCard {...ORG_CONNECTORS_TOKENS} />,
  "org-personalize-billing": () => <PmStageCard {...ORG_PERSONALIZE_BILLING} />,
};

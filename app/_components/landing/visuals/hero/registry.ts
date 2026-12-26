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
import { EmailWritingHero } from "./email-writing/email-writing-hero";
import { EmailWritingCard } from "./email-writing/email-writing-card";
import { ReceiptHero } from "./receipt/receipt-hero";
import { ReceiptCard } from "./receipt/receipt-card";

import { ProspectingHero } from "./prospecting/prospecting-hero";
import { ProspectingCard } from "./prospecting/prospecting-card";

import { LeadCaptureHero } from "./lead-capture/lead-capture-hero";
import { LeadCaptureCard } from "./lead-capture/lead-capture-card";

import { CallPrepHero } from "./call-prep/call-prep-hero";
import { CallPrepCard } from "./call-prep/call-prep-card";

import { BankImportHero } from "@/_components/landing/visuals/hero/bank-import/bank-import-hero";
import { BankImportCard } from "@/_components/landing/visuals/hero/bank-import/bank-import-card";

import { CrmPipelineHero } from "@/_components/landing/visuals/hero/crm-pipeline/crm-pipeline-hero";
import { CrmPipelineCard } from "@/_components/landing/visuals/hero/crm-pipeline/crm-pipeline-card";

import { EmailActionHero } from "@/_components/landing/visuals/hero/email-action/email-action-hero";
import { EmailActionCard } from "@/_components/landing/visuals/hero/email-action/email-action-card";

import { FinanceBooksHero } from "@/_components/landing/visuals/hero/finance-books/finance-books-hero";
import { FinanceBooksCard } from "@/_components/landing/visuals/hero/finance-books/finance-books-card";

import { FinanceOverviewHero } from "@/_components/landing/visuals/hero/finance-overview/finance-overview-hero";
import { FinanceOverviewCard } from "@/_components/landing/visuals/hero/finance-overview/finance-overview-card";

import { TeamBudgetsHero } from "@/_components/landing/visuals/hero/team-budgets/team-budgets-hero";
import { TeamBudgetsCard } from "@/_components/landing/visuals/hero/team-budgets/team-budgets-card";

import { RecurringBillsHero } from "@/_components/landing/visuals/hero/recurring-bills/recurring-bills-hero";
import { RecurringBillsCard } from "@/_components/landing/visuals/hero/recurring-bills/recurring-bills-card";

import { AiResearchHero } from "@/_components/landing/visuals/hero/ai-research/ai-research-hero";
import { AiResearchCard } from "@/_components/landing/visuals/hero/ai-research/ai-research-card";

import { AiReportsHero } from "@/_components/landing/visuals/hero/ai-reports/ai-reports-hero";
import { AiReportsCard } from "@/_components/landing/visuals/hero/ai-reports/ai-reports-card";

import { CustomAgentsHero } from "@/_components/landing/visuals/hero/custom-agents/custom-agents-hero";
import { CustomAgentsCard } from "@/_components/landing/visuals/hero/custom-agents/custom-agents-card";

import { DocsFormsHero } from "@/_components/landing/visuals/hero/docs-forms/docs-forms-hero";
import { DocsFormsCard } from "@/_components/landing/visuals/hero/docs-forms/docs-forms-card";

import { RevenueForecastHero } from "@/_components/landing/visuals/hero/revenue-forecast/revenue-forecast-hero";
import { RevenueForecastCard } from "@/_components/landing/visuals/hero/revenue-forecast/revenue-forecast-card";

import { SupportTicketsHero } from "@/_components/landing/visuals/hero/support-tickets/support-tickets-hero";
import { SupportTicketsCard } from "@/_components/landing/visuals/hero/support-tickets/support-tickets-card";

import { KnowledgeBaseHero } from "@/_components/landing/visuals/hero/knowledge-base/knowledge-base-hero";
import { KnowledgeBaseCard } from "@/_components/landing/visuals/hero/knowledge-base/knowledge-base-card";

import { IntelligenceHero } from "@/_components/landing/visuals/hero/intelligence/intelligence-hero";
import { IntelligenceCard } from "@/_components/landing/visuals/hero/intelligence/intelligence-card";

export const HERO_VISUALS: Record<string, VisualComponent> = {
  "int-hero": IntelligenceHero,
  "kbs-hero": KnowledgeBaseHero,
  "stk-hero": SupportTicketsHero,
  "rfc-hero": RevenueForecastHero,
  "dwf-hero": DocsFormsHero,
  "cag-hero": CustomAgentsHero,
  "aur-hero": AiReportsHero,
  "air-hero": AiResearchHero,
  "rbl-hero": RecurringBillsHero,
  "ptb-hero": TeamBudgetsHero,
  "fnc-hero": FinanceOverviewHero,
  "fbk-hero": FinanceBooksHero,
  "eta-hero": EmailActionHero,
  "crmp-hero": CrmPipelineHero,
  "bsi-hero": BankImportHero,
  "cp-hero": CallPrepHero,
  "lg-hero": LeadCaptureHero,
  "pr-hero": ProspectingHero,
  "rc-hero": ReceiptHero,
  "ew-hero": EmailWritingHero,
  "ib-hero": InboxHero,
  "fm-hero": FilesFunnel,
  "ea-hero": EngineerAgentActivity,
  "rm-hero": RoadmapGantt,
  "ds-hero": DailyReplan,
  "mc-hero": MeetingsHero,
  "tb-hero": BrainstormDoc,
};

export const HERO_CARD_VISUALS: Record<string, VisualComponent> = {
  "int-hero": IntelligenceCard,
  "kbs-hero": KnowledgeBaseCard,
  "stk-hero": SupportTicketsCard,
  "rfc-hero": RevenueForecastCard,
  "dwf-hero": DocsFormsCard,
  "cag-hero": CustomAgentsCard,
  "aur-hero": AiReportsCard,
  "air-hero": AiResearchCard,
  "rbl-hero": RecurringBillsCard,
  "ptb-hero": TeamBudgetsCard,
  "fnc-hero": FinanceOverviewCard,
  "fbk-hero": FinanceBooksCard,
  "eta-hero": EmailActionCard,
  "crmp-hero": CrmPipelineCard,
  "bsi-hero": BankImportCard,
  "ea-hero": EngineerAgentCard,
  "rm-hero": RoadmapGanttCard,
  "ds-hero": DailyReplanCard,
  "mc-hero": MeetingsCard,
  "tb-hero": BrainstormCard,
  "fm-hero": FilesFunnelCard,
  "ib-hero": InboxCard,
  "ew-hero": EmailWritingCard,
  "cp-hero": CallPrepCard,
  "lg-hero": LeadCaptureCard,
  "pr-hero": ProspectingCard,
  "rc-hero": ReceiptCard,
};

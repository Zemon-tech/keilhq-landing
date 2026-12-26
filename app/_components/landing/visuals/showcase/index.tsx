import { mergeRegistries } from "@/_components/landing/visuals/_shared/merge-registries";
import { PROJECT_WORK_VISUALS } from "@/_components/landing/visuals/showcase/project-work/registry";
import { PLANNING_VISUALS } from "@/_components/landing/visuals/showcase/planning/registry";
import { FILES_MAIL_CLIENTS_VISUALS } from "@/_components/landing/visuals/showcase/files-mail-clients/registry";
import { FINANCE_VISUALS } from "@/_components/landing/visuals/showcase/finance/registry";
import { SALES_VISUALS } from "@/_components/landing/visuals/showcase/sales/registry";
import { BSI_VISUALS } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/registry";
import { CRMP_VISUALS } from "@/_components/landing/visuals/showcase/sales/crm-pipeline/registry";
import { ETA_VISUALS } from "@/_components/landing/visuals/showcase/files-mail-clients/email-to-action/registry";
import { FBK_VISUALS } from "@/_components/landing/visuals/showcase/finance/finance-books/registry";
import { FNC_VISUALS } from "@/_components/landing/visuals/showcase/finance/finance-overview/registry";
import { PTB_VISUALS } from "@/_components/landing/visuals/showcase/finance/team-budgets/registry";
import { RBL_VISUALS } from "@/_components/landing/visuals/showcase/finance/recurring-bills/registry";
import { AIR_VISUALS } from "@/_components/landing/visuals/showcase/project-work/ai-research/registry";
import { AUR_VISUALS } from "@/_components/landing/visuals/showcase/project-work/ai-updates-and-reports/registry";
import { CAG_VISUALS } from "@/_components/landing/visuals/showcase/project-work/custom-ai-agents/registry";
import { DWF_VISUALS } from "@/_components/landing/visuals/showcase/files-mail-clients/docs-wiki-forms/registry";
import { RFC_VISUALS } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/registry";
import { STK_VISUALS } from "@/_components/landing/visuals/showcase/files-mail-clients/support-tickets/registry";
import { KBS_VISUALS } from "@/_components/landing/visuals/showcase/files-mail-clients/knowledge-base/registry";
import { INT_VISUALS } from "@/_components/landing/visuals/showcase/project-work/intelligence/registry";

// The three shards must not share a key. In development a duplicate throws.
const SHOWCASE_VISUALS = mergeRegistries("showcase", [
  INT_VISUALS,
  KBS_VISUALS,
  STK_VISUALS,
  RFC_VISUALS,
  DWF_VISUALS,
  CAG_VISUALS,
  AUR_VISUALS,
  AIR_VISUALS,
  RBL_VISUALS,
  PTB_VISUALS,
  FNC_VISUALS,
  FBK_VISUALS,
  ETA_VISUALS,
  CRMP_VISUALS,
  BSI_VISUALS,
  PROJECT_WORK_VISUALS,
  PLANNING_VISUALS,
  FILES_MAIL_CLIENTS_VISUALS,
  FINANCE_VISUALS,
  SALES_VISUALS,
]);

export function hasShowcaseVisual(visualKey: string): boolean {
  return visualKey in SHOWCASE_VISUALS;
}

export function ShowcaseVisual({ visualKey }: { visualKey: string }) {
  const Visual = SHOWCASE_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}

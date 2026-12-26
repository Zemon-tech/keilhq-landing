import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { PtbHlProject } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-hl-project";
import { PtbHlPerson } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-hl-person";
import { PtbHlRemaining } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-hl-remaining";
import { PtbStepChoose } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-step-choose";
import { PtbStepAmount } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-step-amount";
import { PtbStepRecord } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-step-record";
import { PtbStepReview } from "@/_components/landing/visuals/showcase/finance/team-budgets/ptb-step-review";

export const PTB_VISUALS: Record<string, VisualComponent> = {
  "ptb-hl-1": PtbHlProject,
  "ptb-hl-2": PtbHlPerson,
  "ptb-hl-3": PtbHlRemaining,
  "ptb-step-1": PtbStepChoose,
  "ptb-step-2": PtbStepAmount,
  "ptb-step-3": PtbStepRecord,
  "ptb-step-4": PtbStepReview,
};

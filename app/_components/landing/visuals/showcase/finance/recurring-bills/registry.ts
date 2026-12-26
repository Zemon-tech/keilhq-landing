import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { RblAllBills } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-all-bills";
import { RblDueDates } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-due-dates";
import { RblVendorCost } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-vendor-cost";
import { RblStepAdd } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-step-add";
import { RblStepRepeat } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-step-repeat";
import { RblStepDate } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-step-date";
import { RblStepReview } from "@/_components/landing/visuals/showcase/finance/recurring-bills/rbl-step-review";

export const RBL_VISUALS: Record<string, VisualComponent> = {
  "rbl-hl-1": RblAllBills,
  "rbl-hl-2": RblDueDates,
  "rbl-hl-3": RblVendorCost,
  "rbl-step-1": RblStepAdd,
  "rbl-step-2": RblStepRepeat,
  "rbl-step-3": RblStepDate,
  "rbl-step-4": RblStepReview,
};
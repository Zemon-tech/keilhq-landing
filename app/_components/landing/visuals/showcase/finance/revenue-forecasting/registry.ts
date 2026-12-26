import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { RfcHistory } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-history";
import { RfcForecast } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-forecast";
import { RfcPlan } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-plan";
import { RfcStepOpen } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-step-open";
import { RfcStepActuals } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-step-actuals";
import { RfcStepForecast } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-step-forecast";
import { RfcStepPlan } from "@/_components/landing/visuals/showcase/finance/revenue-forecasting/rfc-step-plan";

export const RFC_VISUALS: Record<string, VisualComponent> = {
  "rfc-hl-1": RfcHistory,
  "rfc-hl-2": RfcForecast,
  "rfc-hl-3": RfcPlan,
  "rfc-step-1": RfcStepOpen,
  "rfc-step-2": RfcStepActuals,
  "rfc-step-3": RfcStepForecast,
  "rfc-step-4": RfcStepPlan,
};
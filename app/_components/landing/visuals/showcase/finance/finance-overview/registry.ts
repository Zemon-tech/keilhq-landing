import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { FncHlCreate } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-hl-create";
import { FncHlSend } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-hl-send";
import { FncHlStatus } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-hl-status";
import { FncStepForm } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-step-form";
import { FncStepSend } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-step-send";
import { FncStepPayment } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-step-payment";
import { FncStepOpen } from "@/_components/landing/visuals/showcase/finance/finance-overview/fnc-step-open";

export const FNC_VISUALS: Record<string, VisualComponent> = {
  "fnc-hl-1": FncHlCreate,
  "fnc-hl-2": FncHlSend,
  "fnc-hl-3": FncHlStatus,
  "fnc-step-1": FncStepForm,
  "fnc-step-2": FncStepSend,
  "fnc-step-3": FncStepPayment,
  "fnc-step-4": FncStepOpen,
};
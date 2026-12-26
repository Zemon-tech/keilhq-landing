import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { EtaHl1, EtaHl2, EtaHl3, EtaStep1, EtaStep2, EtaStep3, EtaStep4 } from "./eta-sections";

export const ETA_VISUALS: Record<string, VisualComponent> = {
  "eta-hl-1": EtaHl1,
  "eta-hl-2": EtaHl2,
  "eta-hl-3": EtaHl3,
  "eta-step-1": EtaStep1,
  "eta-step-2": EtaStep2,
  "eta-step-3": EtaStep3,
  "eta-step-4": EtaStep4,
};

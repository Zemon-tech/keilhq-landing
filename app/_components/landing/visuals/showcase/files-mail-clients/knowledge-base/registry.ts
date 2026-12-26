import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { KbsHl1, KbsHl2, KbsHl3, KbsStep1, KbsStep2, KbsStep3, KbsStep4 } from "./kbs-sections";

export const KBS_VISUALS: Record<string, VisualComponent> = {
  "kbs-hl-1": KbsHl1,
  "kbs-hl-2": KbsHl2,
  "kbs-hl-3": KbsHl3,
  "kbs-step-1": KbsStep1,
  "kbs-step-2": KbsStep2,
  "kbs-step-3": KbsStep3,
  "kbs-step-4": KbsStep4,
};
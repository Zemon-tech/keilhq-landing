import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { CagHl1, CagHl2, CagHl3, CagStep1, CagStep2, CagStep3, CagStep4 } from "./cag-sections";

export const CAG_VISUALS: Record<string, VisualComponent> = {
  "cag-hl-1": CagHl1,
  "cag-hl-2": CagHl2,
  "cag-hl-3": CagHl3,
  "cag-step-1": CagStep1,
  "cag-step-2": CagStep2,
  "cag-step-3": CagStep3,
  "cag-step-4": CagStep4,
};

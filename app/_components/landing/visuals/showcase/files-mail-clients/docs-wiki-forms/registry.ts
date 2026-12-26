import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { DwfHl1, DwfHl2, DwfHl3, DwfStep1, DwfStep2, DwfStep3, DwfStep4 } from "./sections";

export const DWF_VISUALS: Record<string, VisualComponent> = {
  "dwf-hl-1": DwfHl1,
  "dwf-hl-2": DwfHl2,
  "dwf-hl-3": DwfHl3,
  "dwf-step-1": DwfStep1,
  "dwf-step-2": DwfStep2,
  "dwf-step-3": DwfStep3,
  "dwf-step-4": DwfStep4,
};

import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { IntHlSave, IntHlShare, IntHlStandards, IntStepChat, IntStepPick, IntStepRefine, IntStepWrite } from "./int-sections";

export const INT_VISUALS: Record<string, VisualComponent> = {
  "int-hl-1": IntHlSave,
  "int-hl-2": IntHlShare,
  "int-hl-3": IntHlStandards,
  "int-step-1": IntStepPick,
  "int-step-2": IntStepWrite,
  "int-step-3": IntStepChat,
  "int-step-4": IntStepRefine,
};

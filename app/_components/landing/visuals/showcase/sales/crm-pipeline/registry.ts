import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import {
  CrmpHlAttention,
  CrmpHlBoards,
  CrmpHlTask,
  CrmpStepStages,
  CrmpStepMove,
  CrmpStepTask,
  CrmpStepReview,
} from "./crmp-sections";

export const CRMP_VISUALS: Record<string, VisualComponent> = {
  "crmp-hl-1": CrmpHlAttention,
  "crmp-hl-2": CrmpHlBoards,
  "crmp-hl-3": CrmpHlTask,
  "crmp-step-1": CrmpStepStages,
  "crmp-step-2": CrmpStepMove,
  "crmp-step-3": CrmpStepTask,
  "crmp-step-4": CrmpStepReview,
};

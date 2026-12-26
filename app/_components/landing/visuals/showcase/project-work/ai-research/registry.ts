import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { AirHlPlan, AirHlReview, AirHlTask, AirStepGoal, AirStepRequest, AirStepReview, AirStepSaved } from "@/_components/landing/visuals/showcase/project-work/ai-research/air-sections";

export const AIR_VISUALS: Record<string, VisualComponent> = {
  "air-hl-1": AirHlPlan,
  "air-hl-2": AirHlTask,
  "air-hl-3": AirHlReview,
  "air-step-1": AirStepGoal,
  "air-step-2": AirStepRequest,
  "air-step-3": AirStepReview,
  "air-step-4": AirStepSaved,
};

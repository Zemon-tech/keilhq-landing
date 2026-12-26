import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { StkHl1, StkHl2, StkHl3, StkStep1, StkStep2, StkStep3, StkStep4 } from "./sections";

export const STK_VISUALS: Record<string, VisualComponent> = {
  "stk-hl-1": StkHl1,
  "stk-hl-2": StkHl2,
  "stk-hl-3": StkHl3,
  "stk-step-1": StkStep1,
  "stk-step-2": StkStep2,
  "stk-step-3": StkStep3,
  "stk-step-4": StkStep4,
};
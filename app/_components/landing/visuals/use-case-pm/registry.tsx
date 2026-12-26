import type { VisualRender } from "@/_components/landing/visuals/_shared/types";
import { Problem1, Problem2, Problem3 } from "@/_components/landing/visuals/use-case-pm/problems";
import { Step1, Step2, Step3, Step4 } from "@/_components/landing/visuals/use-case-pm/steps";
import { Out1, Out2, Out3, Out4 } from "@/_components/landing/visuals/use-case-pm/outcomes";
import { Know1, Know2, Know3 } from "@/_components/landing/visuals/use-case-pm/know";

export const PM_VISUALS: Record<string, VisualRender> = {
  // When many projects run together
  "pm-problem-1": () => <Problem1 />,
  "pm-problem-2": () => <Problem2 />,
  "pm-problem-3": () => <Problem3 />,
  // How it works
  "pm-step-1": () => <Step1 />,
  "pm-step-2": () => <Step2 />,
  "pm-step-3": () => <Step3 />,
  "pm-step-4": () => <Step4 />,
  // What you get
  "pm-out-1": () => <Out1 />,
  "pm-out-2": () => <Out2 />,
  "pm-out-3": () => <Out3 />,
  "pm-out-4": () => <Out4 />,
  // What is inside every project
  "pm-know-1": () => <Know1 />,
  "pm-know-2": () => <Know2 />,
  "pm-know-3": () => <Know3 />,
};

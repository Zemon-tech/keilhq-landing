import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { FbkHlIncome } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-hl-income";
import { FbkHlSpending } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-hl-spending";
import { FbkHlProfit } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-hl-profit";
import { FbkStepBook } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-step-book";
import { FbkStepRecord } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-step-record";
import { FbkStepReview } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-step-review";
import { FbkStepProfit } from "@/_components/landing/visuals/showcase/finance/finance-books/fbk-step-profit";

export const FBK_VISUALS: Record<string, VisualComponent> = {
  "fbk-hl-1": FbkHlIncome,
  "fbk-hl-2": FbkHlSpending,
  "fbk-hl-3": FbkHlProfit,
  "fbk-step-1": FbkStepBook,
  "fbk-step-2": FbkStepRecord,
  "fbk-step-3": FbkStepReview,
  "fbk-step-4": FbkStepProfit,
};

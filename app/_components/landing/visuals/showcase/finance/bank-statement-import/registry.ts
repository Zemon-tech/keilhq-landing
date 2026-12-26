import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { BsiHlUpload } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-hl-upload";
import { BsiHlMapping } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-hl-mapping";
import { BsiHlReview } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-hl-review";
import { BsiStepUpload } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-step-upload";
import { BsiStepMap } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-step-map";
import { BsiStepImport } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-step-import";
import { BsiStepVerify } from "@/_components/landing/visuals/showcase/finance/bank-statement-import/bsi-step-verify";

export const BSI_VISUALS: Record<string, VisualComponent> = {
  "bsi-hl-1": BsiHlUpload,
  "bsi-hl-2": BsiHlMapping,
  "bsi-hl-3": BsiHlReview,
  "bsi-step-1": BsiStepUpload,
  "bsi-step-2": BsiStepMap,
  "bsi-step-3": BsiStepImport,
  "bsi-step-4": BsiStepVerify,
};

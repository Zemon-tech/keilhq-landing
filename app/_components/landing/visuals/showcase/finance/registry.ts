import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { RcpCapture } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-capture";
import { RcpDetails } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-details";
import { RcpProof } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-proof";
import { RcpStepPhoto } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-step-photo";
import { RcpStepUpload } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-step-upload";
import { RcpStepReview } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-step-review";
import { RcpStepSave } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-step-save";
import { RcpOutSource } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-out-source";
import { RcpOutDetails } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-out-details";
import { RcpOutEntry } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-out-entry";
import { RcpOutAttached } from "@/_components/landing/visuals/showcase/finance/receipt-expenses/rcp-out-attached";

export const FINANCE_VISUALS: Record<string, VisualComponent> = {
  // Receipt photo expenses page (static).
  "receipt-hl-1": RcpCapture,
  "receipt-hl-2": RcpDetails,
  "receipt-hl-3": RcpProof,
  "receipt-step-1": RcpStepPhoto,
  "receipt-step-2": RcpStepUpload,
  "receipt-step-3": RcpStepReview,
  "receipt-step-4": RcpStepSave,
  "receipt-out-1": RcpOutSource,
  "receipt-out-2": RcpOutDetails,
  "receipt-out-3": RcpOutEntry,
  "receipt-out-4": RcpOutAttached,
};

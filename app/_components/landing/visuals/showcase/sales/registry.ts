import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { PrHlList, PrHlPeople, PrHlContact } from "@/_components/landing/visuals/showcase/sales/prospecting/pr-highlights";
import { PrStepDescribe, PrStepReview, PrStepContacts, PrStepSave } from "@/_components/landing/visuals/showcase/sales/prospecting/pr-steps";
import { PrScWeb, PrScRoles, PrScLookup, PrScSignals, PrScBrief, PrScSources } from "@/_components/landing/visuals/showcase/sales/prospecting/pr-showcase";

import { LgHlList, LgHlFilled, LgHlSource } from "@/_components/landing/visuals/showcase/sales/lead-capture/lc-highlights";
import { LgStepFields, LgStepConnect, LgStepReview, LgStepAssign } from "@/_components/landing/visuals/showcase/sales/lead-capture/lc-steps";

import { CpHlWho, CpHlHistory, CpHlAgenda, CpStepRecord, CpStepAsk, CpStepReview, CpStepAgenda, CpScBrief, CpScResearch, CpScPoints } from "@/_components/landing/visuals/showcase/sales/call-prep/cp-sections";

export const SALES_VISUALS: Record<string, VisualComponent> = {
  // AI prospecting page (static).
  "prospect-hl-1": PrHlList,
  "prospect-hl-2": PrHlPeople,
  "prospect-hl-3": PrHlContact,
  "prospect-step-1": PrStepDescribe,
  "prospect-step-2": PrStepReview,
  "prospect-step-3": PrStepContacts,
  "prospect-step-4": PrStepSave,
  "prospect-sc-1": PrScWeb,
  "prospect-sc-2": PrScRoles,
  "prospect-sc-3": PrScLookup,
  "prospect-sc-4": PrScSignals,
  "prospect-sc-5": PrScBrief,
  "prospect-sc-6": PrScSources,
  // Lead capture page (static).
  "capture-hl-1": LgHlList,
  "capture-hl-2": LgHlFilled,
  "capture-hl-3": LgHlSource,
  "capture-step-1": LgStepFields,
  "capture-step-2": LgStepConnect,
  "capture-step-3": LgStepReview,
  "capture-step-4": LgStepAssign,
  // Sales call prep page (static).
  "prep-hl-1": CpHlWho,
  "prep-hl-2": CpHlHistory,
  "prep-hl-3": CpHlAgenda,
  "prep-step-1": CpStepRecord,
  "prep-step-2": CpStepAsk,
  "prep-step-3": CpStepReview,
  "prep-step-4": CpStepAgenda,
  "prep-sc-1": CpScBrief,
  "prep-sc-2": CpScResearch,
  "prep-sc-3": CpScPoints,
};
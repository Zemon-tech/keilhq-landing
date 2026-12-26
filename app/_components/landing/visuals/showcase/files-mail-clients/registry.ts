import type { VisualComponent } from "@/_components/landing/visuals/_shared/types";
import { FmKnowWhere } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-know-where";
import { FmDriveLinked } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-drive-linked";
import { FmPreviewInline } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-preview-inline";
import { FmOrganize } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-organize";
import { FmLinkDrive } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-link-drive";
import { FmUpload } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-upload";
import { FmPreviewStep } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-preview-step";
import { FmMixedFolder } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-mixed-folder";
import { FmDriveOriginal } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-drive-original";
import { FmPdfPreview } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-pdf-preview";
import { FmTree } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-tree";
import { FmDriveSources } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-drive-sources";
import { FmBesideDocs } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-beside-docs";
import { FmQuickLook } from "@/_components/landing/visuals/showcase/files-mail-clients/files/fm-quick-look";
import { MailCombined } from "@/_components/landing/visuals/showcase/files-mail-clients/email-accounts/mail-combined";
import { MailOneAccount } from "@/_components/landing/visuals/showcase/files-mail-clients/email-accounts/mail-one-account";
import { MailBesideWork } from "@/_components/landing/visuals/showcase/files-mail-clients/email-accounts/mail-beside-work";
import { MailConnect } from "@/_components/landing/visuals/showcase/files-mail-clients/email-accounts/mail-connect";
import { MailTogether } from "@/_components/landing/visuals/showcase/files-mail-clients/email-accounts/mail-together";
import { MailSwitch } from "@/_components/landing/visuals/showcase/files-mail-clients/email-accounts/mail-switch";
import { CuImportant } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-important";
import { CuRecapCard } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-recap-card";
import { CuNewsletters } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-newsletters";
import { CuCreateView } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-create-view";
import { CuRules } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-rules";
import { CuAsk } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-ask";
import { CuOpenThread } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-open-thread";
import { CuViewsList } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-views-list";
import { CuRoutes } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-routes";
import { CuReviewFirst } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-review-first";
import { CuPriorityWide } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-priority-wide";
import { CuCounts } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-counts";
import { CuReplies } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-replies";
import { CuReadingWide } from "@/_components/landing/visuals/showcase/files-mail-clients/inbox-catchup/cu-reading-wide";
import { EwVoice } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-voice";
import { EwContext } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-context";
import { EwDraftEdit } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-draft-edit";
import { EwAsk } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-ask";
import { EwLearnTone } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-learn-tone";
import { EwReview } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-review";
import { EwSend } from "@/_components/landing/visuals/showcase/files-mail-clients/ai-email-writing/ew-send";
import { CrmDatabases } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/crm-databases";
import { RecordActivityLog } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/record-activity-log";
import { CallPrep } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/call-prep";
import { DatabaseSetup } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/database-setup";
import { LeadSources } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/lead-sources";
import { RecordCards } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/record-cards";
import { LeadQuestions } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/lead-questions";
import { ClientUpdatePage } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/client-update-page";
import { RenewalsView } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/renewals-view";
import { ShareLink } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/share-link";
import { ClientRecord } from "@/_components/landing/visuals/showcase/files-mail-clients/client-management/client-record";

export const FILES_MAIL_CLIENTS_VISUALS: Record<string, VisualComponent> = {
  // File management page (static).
  "fm-hl-1": FmKnowWhere,
  "fm-hl-2": FmDriveLinked,
  "fm-hl-3": FmPreviewInline,
  "fm-step-1": FmOrganize,
  "fm-step-2": FmLinkDrive,
  "fm-step-3": FmUpload,
  "fm-step-4": FmPreviewStep,
  "fm-sc-1": FmMixedFolder,
  "fm-sc-2": FmDriveOriginal,
  "fm-sc-3": FmPdfPreview,
  "fm-out-1": FmTree,
  "fm-out-2": FmDriveSources,
  "fm-out-3": FmBesideDocs,
  "fm-out-4": FmQuickLook,
  // Email accounts page (static).
  "mail-accounts-hl-1": MailCombined,
  "mail-accounts-hl-2": MailOneAccount,
  "mail-accounts-hl-3": MailBesideWork,
  "mail-accounts-step-1": MailConnect,
  "mail-accounts-step-2": MailTogether,
  "mail-accounts-step-3": MailSwitch,
  // Inbox catch-up page (static).
  "mail-catchup-hl-1": CuImportant,
  "mail-catchup-hl-2": CuRecapCard,
  "mail-catchup-hl-3": CuNewsletters,
  "mail-catchup-step-1": CuCreateView,
  "mail-catchup-step-2": CuRules,
  "mail-catchup-step-3": CuAsk,
  "mail-catchup-step-4": CuOpenThread,
  "mail-catchup-sc-1": CuViewsList,
  "mail-catchup-sc-2": CuRoutes,
  "mail-catchup-sc-3": CuReviewFirst,
  "mail-catchup-out-1": CuPriorityWide,
  "mail-catchup-out-2": CuCounts,
  "mail-catchup-out-3": CuReplies,
  "mail-catchup-out-4": CuReadingWide,
  // AI email writing page (static).
  "mail-writing-hl-1": EwVoice,
  "mail-writing-hl-2": EwContext,
  "mail-writing-hl-3": EwDraftEdit,
  "mail-writing-step-1": EwAsk,
  "mail-writing-step-2": EwLearnTone,
  "mail-writing-step-3": EwReview,
  "mail-writing-step-4": EwSend,
  // Client-management hero cards.
  "crm-databases": CrmDatabases,
  "record-activity": RecordActivityLog,
  "call-prep": CallPrep,
  // How it works tabs for the client-management page.
  "cm-step-1": DatabaseSetup,
  "cm-step-2": LeadSources,
  "cm-step-3": RecordCards,
  "cm-step-4": LeadQuestions,
  // "What you get" cards for the client-management page (FeatureBentoGrid).
  "cm-out-1": ClientUpdatePage,
  "cm-out-2": RenewalsView,
  "cm-out-3": ShareLink,
  "cm-out-4": ClientRecord,
};

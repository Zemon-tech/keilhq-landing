import type { PmStageCardProps } from "@/_components/landing/visuals/dashboard/_shared/pm-stage-card";

export const MOTION_CONNECT_GDRIVE: PmStageCardProps = {
  heading: "Google Drive · Linked inside Motion Folders",
  meta: "Link specific Drive files or connect your full Drive without making duplicate copies",
  badge: "Google Drive",
  rows: [
    { left: "Q4-Board-Deck.gslides", middle: "Live Drive link", right: "Synced" },
    { left: "Client-Asset-Library/", middle: "Folder connected", right: "Zero copies" },
    { left: "Contract-Redlines.gdoc", middle: "Tied to Acme Project", right: "In place" },
  ],
};

export const MOTION_CONNECT_M365: PmStageCardProps = {
  heading: "Microsoft 365 & OneDrive · Seamless Editing",
  meta: "Open and edit Word, Excel, and PowerPoint files in desktop apps or online via OneDrive",
  badge: "Microsoft 365",
  rows: [
    { left: "Annual-Audit-Model.xlsx", middle: "Open in Excel / Online", right: "Live edit" },
    { left: "Enterprise-Proposal.docx", middle: "Word + OneDrive", right: "Synced" },
    { left: "Quarterly-Review.pptx", middle: "PowerPoint deck", right: "Attached" },
  ],
};

export const MOTION_CONNECT_NOTION: PmStageCardProps = {
  heading: "Notion · Import, Export & Two-Way Sync",
  meta: "Bring existing Notion pages into Motion or sync Motion docs back without losing formatting",
  badge: "Notion",
  rows: [
    { left: "Engineering Handbook Wiki", middle: "Imported with hierarchy", right: "Formatted" },
    { left: "Product Roadmap Spec", middle: "Two-way Notion sync", right: "In sync" },
    { left: "Onboarding Playbook", middle: "Exportable anytime", right: "Ready" },
  ],
};

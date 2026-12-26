import type { PmStageCardProps } from "@/_components/landing/visuals/dashboard/_shared/pm-stage-card";

export const CRM_AGENT_ENRICH: PmStageCardProps = {
  heading: "CRM AI Agent · 1-Click Research & Lead Enrichment",
  meta: "Search the web for ideal prospects or enrich company records automatically",
  badge: "Research",
  rows: [
    { left: "Northstar Studio", middle: "42 employees · Design & SaaS", right: "Enriched" },
    { left: "Founders & Decision Makers", middle: "2 verified public contacts", right: "Added" },
    { left: "Recent product launch", middle: "Pulled from public changelog", right: "Attached" },
  ],
};

export const CRM_AGENT_PIPELINE: PmStageCardProps = {
  heading: "CRM AI Agent · Ask About Your Pipeline",
  meta: "Instant answers from live deals, stages, and last-touch timestamps",
  badge: "Pipeline Q&A",
  rows: [
    { left: "\"Which deals are stuck this month?\"", middle: "3 deals > 14 days in Proposal", right: "$64k" },
    { left: "\"Enterprise leads from last week\"", middle: "5 inbound · 2 qualified", right: "Filtered" },
    { left: "Next suggested action", middle: "Follow up with Verve Co today", right: "Ready" },
  ],
};

export const CRM_AGENT_OUTREACH: PmStageCardProps = {
  heading: "CRM AI Agent · Tailored Outreach & Call Scripts",
  meta: "Draft cold emails, call scripts, or discovery agendas from the prospect's record",
  badge: "Outreach",
  rows: [
    { left: "Cold email draft · Northstar Studio", middle: "References Q4 expansion", right: "Drafted" },
    { left: "Discovery call agenda", middle: "5 tailored qualification questions", right: "Ready" },
    { left: "Send or edit", middle: "Waits for your review", right: "Approval" },
  ],
};

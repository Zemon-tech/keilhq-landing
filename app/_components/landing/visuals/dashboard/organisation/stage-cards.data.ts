import type { PmStageCardProps } from "@/_components/landing/visuals/dashboard/_shared/pm-stage-card";

export const ORG_ROLES_RBAC: PmStageCardProps = {
  heading: "Organisations & Team Roles (RBAC)",
  meta: "Separate Personal and Company Organisations with clear role-based boundaries",
  badge: "RBAC",
  rows: [
    { left: "Owner & Admin", middle: "Full workspace, billing & connector policy", right: "Full" },
    { left: "Manager & Member", middle: "Projects, docs, CRM & assigned spaces", right: "Scoped" },
    { left: "Guest Collaborator", middle: "Only explicitly shared project spaces", right: "Restricted" },
  ],
};

export const ORG_SESSIONS_SECURITY: PmStageCardProps = {
  heading: "Active Sessions & Remote Sign-Out",
  meta: "See every signed-in device and browser, and end any session with one click",
  badge: "Security",
  rows: [
    { left: "MacBook Pro · Chrome (Mumbai)", middle: "Active now", right: "Current" },
    { left: "Office iMac · Safari", middle: "Signed in 2 days ago", right: "Sign out" },
    { left: "iPhone 15 · KeilHQ Web", middle: "Signed in 5 days ago", right: "Sign out" },
  ],
};

export const ORG_CONNECTORS_TOKENS: PmStageCardProps = {
  heading: "Connectors, Custom AI & Agent API Tokens",
  meta: "Control connected apps, Gamma MCP, custom AI agents, and personal coding tokens",
  badge: "API & MCP",
  rows: [
    { left: "Google, Microsoft, Notion & GitHub", middle: "Per-user connected accounts", right: "Active" },
    { left: "AI Connectors (Gamma & upcoming)", middle: "Admin policy + user approval", right: "Enabled" },
    { left: "Personal Agent API Token", middle: "For Antigravity & Kiro coding tools", right: "Revocable" },
  ],
};

export const ORG_PERSONALIZE_BILLING: PmStageCardProps = {
  heading: "Personalization, Billing & Data Export",
  meta: "Tailor your workspace look, notifications, plan seats, and export your data anytime",
  badge: "Settings",
  rows: [
    { left: "Theme, Dashboard Cards & Shortcuts", middle: "Light/Dark + custom layout", right: "Saved" },
    { left: "Plan, Seats & AI Usage", middle: "14 active seats · Transparent metering", right: "Active" },
    { left: "Full Workspace Data Export", middle: "Download tasks, docs, CRM & books", right: "Export" },
  ],
};

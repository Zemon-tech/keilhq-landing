export interface FeatureNavItem {
  id: string;
  title: string;
  desc: string;
  href: string;
  iconName: string;
}

export interface FeatureCategoryColumn {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  items: FeatureNavItem[];
}

export const featureNavColumns: FeatureCategoryColumn[] = [
  {
    id: "core-ai",
    title: "Supervisor AI & Core",
    subtitle: "Autonomous workspace intelligence",
    iconName: "Brain",
    items: [
      {
        id: "smart-dashboard",
        title: "Smart Dashboard",
        desc: "3D context wheel, blocker triage & Supervisor AI",
        href: "/features/smart-dashboard",
        iconName: "LayoutDashboard",
      },
      {
        id: "task-management",
        title: "Project Management",
        desc: "Shared home for sprints, deliverables, docs & approvals",
        href: "/features/task-management",
        iconName: "CheckSquare",
      },
      {
        id: "docs-notes",
        title: "Motion",
        desc: "Pages, files, forms, meeting memory & Drive/Notion sync",
        href: "/features/docs-notes",
        iconName: "FileText",
      },
    ],
  },
  {
    id: "intelligence-comms",
    title: "Intelligence & Comms",
    subtitle: "Real-time voice, sync & messaging",
    iconName: "Sparkles",
    items: [
      {
        id: "team-chat",
        title: "Chats & Notifications",
        desc: "Project channels, 1-on-1 DMs & smart alerts",
        href: "/features/team-chat",
        iconName: "MessageSquare",
      },
      {
        id: "integrations",
        title: "Integrations & MCP",
        desc: "Google, Microsoft, GitHub, Notion, KeilHQ MCP & Gamma",
        href: "/features/integrations",
        iconName: "Plug",
      },
    ],
  },
  {
    id: "business-engine",
    title: "Business Engine",
    subtitle: "Revenue, finance & governance",
    iconName: "ShieldCheck",
    items: [
      {
        id: "crm",
        title: "CRM & CRM Agent",
        desc: "Custom pipelines, lead capture, AI research & delivery handoff",
        href: "/features/crm",
        iconName: "Database",
      },
      {
        id: "finance",
        title: "Finance",
        desc: "Invoices, cash flow & private Books linked to projects",
        href: "/features/finance",
        iconName: "Receipt",
      },
      {
        id: "workspace",
        title: "Org & Permissions",
        desc: "Isolated workspaces, RBAC roles, sessions & data export",
        href: "/features/workspace",
        iconName: "Shield",
      },
    ],
  },
];

// Flat array for backward compatibility and mobile navigation
export const featureNavItems: FeatureNavItem[] = featureNavColumns.flatMap((col) => col.items);

export const featureHrefById: Record<string, string> = {
  ...Object.fromEntries(featureNavItems.map((item) => [item.id, item.href])),
  "meeting-recorder": "/features/docs-notes",
};

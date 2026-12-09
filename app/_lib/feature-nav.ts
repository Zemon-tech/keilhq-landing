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
    id: "core-intelligence",
    title: "Core & Intelligence",
    subtitle: "Daily command, Mastra AI & MCP",
    iconName: "Brain",
    items: [
      {
        id: "smart-dashboard",
        title: "Smart Dashboard",
        desc: "Daily command center, 3D context wheel & blocker triage",
        href: "/features/smart-dashboard",
        iconName: "LayoutDashboard",
      },
      {
        id: "ai-intelligence",
        title: "AI and Intelligence",
        desc: "Mastra 7-agent supervisor, Context Engine & generative UI",
        href: "/features/ai-intelligence",
        iconName: "Sparkles",
      },
      {
        id: "integrations",
        title: "MCP & Integrations",
        desc: "Google, Microsoft, GitHub, Notion, KeilHQ MCP & connectors",
        href: "/features/integrations",
        iconName: "Plug",
      },
    ],
  },
  {
    id: "workspace-comms",
    title: "Workspace & Inbox",
    subtitle: "Docs, projects & unified comms",
    iconName: "Layers",
    items: [
      {
        id: "docs-notes",
        title: "Motion",
        desc: "Rich docs, folders, files, forms & meeting memory",
        href: "/features/docs-notes",
        iconName: "FileText",
      },
      {
        id: "task-management",
        title: "Project",
        desc: "Spaces, Kanban & Timeline views, sprints & approvals",
        href: "/features/task-management",
        iconName: "CheckSquare",
      },
      {
        id: "inbox",
        title: "Inbox",
        desc: "Notifications, team chat & unified Gmail/Zoho mailbox",
        href: "/features/inbox",
        iconName: "Inbox",
      },
    ],
  },
  {
    id: "business-engine",
    title: "Revenue & Finance",
    subtitle: "Pipelines, deals & private books",
    iconName: "ShieldCheck",
    items: [
      {
        id: "crm",
        title: "CRM & CRM Agent",
        desc: "Custom databases, pipelines, lead capture & AI research",
        href: "/features/crm",
        iconName: "Database",
      },
      {
        id: "finance",
        title: "Finance",
        desc: "Multi-currency invoices, bank OCR & private Books",
        href: "/features/finance",
        iconName: "Receipt",
      },
    ],
  },
];

// Flat array for backward compatibility and mobile navigation
export const featureNavItems: FeatureNavItem[] = featureNavColumns.flatMap((col) => col.items);

export const featureHrefById: Record<string, string> = {
  ...Object.fromEntries(featureNavItems.map((item) => [item.id, item.href])),
  "team-chat": "/features/inbox",
  "workspace": "/features/workspace",
  "meeting-recorder": "/features/docs-notes",
};

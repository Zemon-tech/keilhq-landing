import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata(
  "Enterprise Privacy & RBAC",
  "Organisation isolation, team roles, and admin connector controls in KeilHQ.",
  "/enterprise-privacy"
);

export default function EnterprisePrivacyPage() {
  return (
    <LegalDoc
      title="Enterprise Privacy & RBAC"
      updated="January 1, 2027"
      sections={[
        {
          heading: "Organisation isolation",
          paragraphs: [
            "Your personal workspace and each company organisation are kept separate from one another.",
          ],
        },
        {
          heading: "Roles",
          paragraphs: ["Each member of an organisation has one of these roles: Owner, Admin, Manager, Member or Guest."],
          bullets: [
            "Owners and admins manage the workspace, billing and connector settings.",
            "Managers and members work in the projects, documents, CRM and spaces assigned to them.",
            "Guests see only what is explicitly shared with them.",
          ],
        },
        {
          heading: "Connectors",
          paragraphs: [
            "Admins decide which connectors are available to the team and can switch off specific actions. Each person connects their own account.",
          ],
        },
        {
          heading: "Sessions and data",
          bullets: [
            "Members can sign out any of their active sessions.",
            "Personal agent API tokens can be revoked at any time.",
            "Workspace data can be exported.",
          ],
          links: [{ label: "Security overview", href: "/security" }],
        },
      ]}
    />
  );
}

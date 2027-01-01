import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata("Enterprise Privacy", "Data handling and enterprise workspace responsibilities.", "/enterprise-privacy");

export default function EnterprisePrivacyPage() {
  return <LegalDoc title="Enterprise Privacy" updated="January 1, 2027" sections={[
    {
      heading: "Workspace responsibility",
      paragraphs: ["Organisations should manage workspace membership and ensure users have permission to share content. Workspace administrators may need to assist with access or deletion requests involving organisation data."],
    },
    {
      heading: "Connected services",
      paragraphs: ["Integrations and AI features may send relevant data to providers to perform requested actions. Review the provider information in our Privacy Policy before enabling features for sensitive content."],
      links: [{ label: "Privacy Policy", href: "/privacy" }],
    },
    {
      heading: "Enterprise agreements",
      paragraphs: ["We currently sign an RSA and NDA with enterprise clients. Contact us to discuss data processing requirements and available controls."],
      links: [{ label: "Enterprise agreements", href: "/dpa" }],
    },
  ]} />;
}

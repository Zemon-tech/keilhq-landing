import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata("Trust", "KeilHQ data handling and assurance status.", "/trust");

export default function TrustPage() {
  return <LegalDoc title="Trust" updated="January 1, 2027" sections={[
    {
      heading: "Your data",
      paragraphs: ["You retain rights to your content. We do not sell personal data or use workspace data to train AI models. We use service providers to operate the platform and deliver requested AI features."],
      links: [{ label: "Privacy Policy", href: "/privacy" }],
    },
    {
      heading: "Resilience",
      paragraphs: ["Our servers run on AWS. We maintain data backups and backup servers with different providers to support recovery from provider outages or security incidents."],
      links: [{ label: "Security Overview", href: "/security" }],
    },
    {
      heading: "Compliance plans",
      paragraphs: ["KeilHQ currently has no SOC reports or formal compliance certifications. We are working on India’s DPDP requirements and planning for GDPR readiness and SOC 1 and SOC 2 Type 2 examinations. July 2027 is our target, subject to registration and assessment."],
    },
    {
      heading: "Enterprise assurances",
      paragraphs: ["We currently sign an RSA and NDA with enterprise clients. Contact us to discuss your requirements."],
      links: [{ label: "Enterprise agreements", href: "/dpa" }, { label: "Contact us", href: "mailto:hello@keilhq.in" }],
    },
  ]} />;
}

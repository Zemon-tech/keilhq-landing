import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata("Security Overview", "Current infrastructure, backup practices and security plans.", "/security");

export default function SecurityPage() {
  return <LegalDoc title="Security Overview" updated="January 1, 2027" sections={[
    {
      heading: "Infrastructure",
      paragraphs: ["Our servers run on AWS and we use PostgreSQL for our database. We use backup servers with different providers to support recovery if a provider experiences an outage or security incident."],
    },
    {
      heading: "Backups and recovery",
      paragraphs: ["We maintain backups of data for recovery. Backups and alternate infrastructure reduce reliance on a single provider. Recovery time and data loss limits are not guaranteed unless agreed in writing."],
    },
    {
      heading: "AI and data",
      paragraphs: ["We do not sell customer data or use it to train AI models. AI and voice requests may be processed by OpenRouter, Sarvam AI, Cartesia or ElevenLabs as relevant to the feature."],
      links: [{ label: "Privacy Policy", href: "/privacy" }],
    },
    {
      heading: "Assurance status",
      paragraphs: ["We do not currently hold SOC 1 or SOC 2 reports. We are working on India’s DPDP requirements and planning for GDPR readiness and SOC 1 and SOC 2 examinations, including Type 2 for SOC 2. Our target is July 2027. These plans do not constitute certification or an assurance of completion."],
    },
    {
      heading: "Report a concern",
      paragraphs: ["Send suspected vulnerabilities or security questions to hello@keilhq.in. Please include enough detail to investigate and avoid accessing other users’ data."],
      links: [{ label: "Report a security concern", href: "mailto:hello@keilhq.in?subject=Security%20report" }],
    },
  ]} />;
}

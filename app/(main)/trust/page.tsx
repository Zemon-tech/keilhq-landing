import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata(
  "Trust",
  "How KeilHQ protects your data and keeps AI actions under your control.",
  "/trust"
);

export default function TrustPage() {
  return (
    <LegalDoc
      title="Trust"
      updated="January 1, 2027"
      sections={[
        {
          heading: "Your data is yours",
          paragraphs: ["You keep all ownership rights in the content you store in KeilHQ."],
          bullets: [
            "We do not sell your personal data.",
            "We access private workspace content only as required to deliver the service or when you ask us to.",
            "You can export your workspace data and request permanent deletion.",
          ],
        },
        {
          heading: "AI and your workspace",
          bullets: [
            "We do not use your private workspace data to train generalized AI or machine learning foundation models.",
            "AI agents work within the permissions of your own role.",
            "Actions such as sending an external reply, updating a CRM record or making a financial change wait for a person to approve them.",
          ],
        },
        {
          heading: "Security",
          bullets: [
            "Data is encrypted in transit with TLS 1.3 and at rest with AES-256.",
            "Role-based access controls keep organisations separate.",
          ],
          links: [{ label: "Security overview", href: "/security" }],
        },
        {
          heading: "Policies",
          links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Data Processing Addendum", href: "/dpa" },
            { label: "Enterprise Privacy & RBAC", href: "/enterprise-privacy" },
          ],
        },
      ]}
    />
  );
}

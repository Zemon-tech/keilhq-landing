import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata(
  "Security Overview",
  "Encryption, access controls, and how to report a vulnerability to KeilHQ.",
  "/security"
);

export default function SecurityPage() {
  return (
    <LegalDoc
      title="Security Overview"
      updated="January 1, 2027"
      sections={[
        {
          heading: "Encryption",
          bullets: [
            "TLS 1.3 for data in transit.",
            "AES-256 for data at rest.",
            "OAuth refresh tokens and credentials are encrypted and stored with restricted access.",
          ],
        },
        {
          heading: "Infrastructure and access",
          bullets: [
            "Workspace infrastructure runs on isolated cloud environments.",
            "Role-based access controls prevent unauthorised access across organisations.",
            "Database isolation and row-level security keep each tenant's data confidential.",
            "You can see your active sessions and sign any of them out.",
          ],
        },
        {
          heading: "Reviews and reporting",
          paragraphs: [
            "We conduct regular security reviews. If you find a vulnerability, please report it to our security team and give us a chance to fix it before disclosing it.",
          ],
          links: [{ label: "security@keilhq.in", href: "mailto:security@keilhq.in" }],
        },
        {
          heading: "Audit requests",
          paragraphs: ["For security questionnaires or audit documentation, email our security team."],
          links: [
            {
              label: "Request security information",
              href: "mailto:security@keilhq.in?subject=Security%20Audit%20Report%20Request",
            },
          ],
        },
      ]}
    />
  );
}

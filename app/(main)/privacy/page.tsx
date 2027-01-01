import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata("Privacy Policy", "How KeilHQ handles personal and workspace information.", "/privacy");

export default function PrivacyPage() {
  return (
    <LegalDoc title="Privacy Policy" updated="January 1, 2027" sections={[
      {
        heading: "Scope and contact",
        paragraphs: [
          "This policy covers the KeilHQ website and workspace service. KeilHQ currently operates as an unregistered business. Contact hello@keilhq.in for privacy questions or requests.",
          "For company workspaces, the organisation may determine why its members’ data is processed. Contact your workspace administrator about data they control.",
        ],
        links: [{ label: "Email privacy requests", href: "mailto:hello@keilhq.in?subject=Privacy%20request" }],
      },
      {
        heading: "Information we handle",
        bullets: [
          "Account information, such as your name, email and authentication information.",
          "Workspace content you or your team submit, including documents, messages, tasks, files and meeting content.",
          "Technical and usage information, such as IP address, browser information, logs and product events.",
          "Information from integrations you authorize and billing status or transaction references from our payment provider.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "We use information to provide and maintain accounts and workspaces, respond to support requests, process subscriptions, understand product usage and protect the service.",
          "Where applicable, processing may be necessary to perform our agreement, meet legal obligations, pursue legitimate security and service interests, or act on your consent. You can withdraw consent where processing relies on it.",
          "We do not sell personal data or use your workspace data to train AI models.",
        ],
      },
      {
        heading: "Service providers",
        paragraphs: [
          "We share information with providers as needed to deliver features. AWS hosts our servers and PostgreSQL is our database technology. Dodo Payments handles payments and billing.",
          "OpenRouter and Sarvam AI provide AI model services. Sarvam, Cartesia and ElevenLabs provide voice services. Content submitted to an AI or voice feature may be sent to the relevant provider to perform that request.",
          "When configured, PostHog helps us understand product usage. Google integration data is used for the features you authorize, subject to the Google API Services User Data Policy.",
          "We may disclose information when legally required. Providers may process information in other countries. Where applicable, international transfers require appropriate safeguards.",
        ],
      },
      {
        heading: "Google API data",
        paragraphs: [
          "Our use and transfer of information received from Google APIs follows the Google API Services User Data Policy, including its Limited Use requirements. You can revoke access from your Google Account permissions.",
        ],
        links: [
          { label: "Google API Services User Data Policy", href: "https://developers.google.com/terms/api-services-user-data-policy" },
          { label: "Google Account permissions", href: "https://myaccount.google.com/permissions" },
        ],
      },
      {
        heading: "Storage, backups and retention",
        paragraphs: [
          "We maintain data backups and backup servers with different providers to support recovery if a provider fails or suffers a security incident. Backup copies may remain until they are replaced or deleted under the applicable retention process.",
          "We retain information for as long as needed to provide the service and meet legal, security and operational obligations. Contact us for information about retention or to request deletion.",
        ],
      },
      {
        heading: "Your choices and rights",
        paragraphs: [
          "Depending on applicable law, you may request access, correction, deletion, portability or restriction of processing, or object to certain processing. We may need to verify your identity and coordinate with your workspace administrator.",
          "Contact hello@keilhq.in to make a request or raise a concern. Where applicable, you may also complain to the relevant data protection authority.",
        ],
        links: [{ label: "Contact us", href: "mailto:hello@keilhq.in?subject=Privacy%20request" }],
      },
      {
        heading: "Changes",
        paragraphs: ["We may update this policy as the service or applicable law changes. The date above indicates the latest revision."],
      },
    ]} />
  );
}

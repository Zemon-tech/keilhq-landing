import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata("Terms of Service", "Terms for using the KeilHQ workspace.", "/terms");

export default function TermsPage() {
  return (
    <LegalDoc title="Terms of Service" updated="January 1, 2027" sections={[
      {
        heading: "Agreement",
        paragraphs: [
          "These terms govern access to KeilHQ. By creating an account or using the service, you agree to these terms. If you act for an organisation, you must have authority to bind it.",
          "KeilHQ currently operates as an unregistered business. Contact hello@keilhq.in with questions about these terms.",
        ],
      },
      {
        heading: "Accounts and workspaces",
        paragraphs: [
          "Provide accurate account information, protect your credentials and notify us of suspected unauthorized access. Workspace administrators may manage membership and access to workspace content.",
          "You are responsible for having the rights and permissions needed to submit content and connect third-party accounts.",
        ],
      },
      {
        heading: "Content and intellectual property",
        paragraphs: [
          "You retain rights to your content. You authorize us to host, process and display it as needed to provide the service, including through relevant service providers.",
          "KeilHQ and its licensors retain rights to the platform, software and branding. These terms grant you a limited right to use the service while your access is valid.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "Do not use KeilHQ unlawfully, infringe others’ rights, distribute malware or spam, attempt unauthorized access, or disrupt the service. Do not reverse engineer the service except where applicable law permits it.",
          "We may restrict access when reasonably necessary to protect users or the service or to comply with law.",
        ],
      },
      {
        heading: "Subscriptions and payments",
        paragraphs: [
          "Paid plans are subject to the prices, billing periods and renewal terms shown at checkout. Dodo Payments handles payments and billing as merchant of record where applicable.",
          "You can request cancellation or a refund through the Dodo customer portal or by contacting hello@keilhq.in. Refunds are subject to applicable law and the terms presented at purchase. Cancelling renewal does not by itself guarantee a refund.",
        ],
        links: [{ label: "Dodo buyer support", href: "https://dodopayments.com/support" }],
      },
      {
        heading: "AI features",
        paragraphs: [
          "AI output may be inaccurate or incomplete. Review it before relying on it or taking consequential action. AI and voice features may send relevant inputs to the providers listed in our Privacy Policy.",
        ],
        links: [{ label: "Privacy Policy", href: "/privacy" }],
      },
      {
        heading: "Enterprise agreements",
        paragraphs: ["Enterprise customers may enter into a separate RSA and NDA with us. Signed agreements govern the matters they cover and take precedence over conflicting terms for those matters."],
      },
      {
        heading: "Availability and liability",
        paragraphs: [
          "The service is provided as available. We do not promise uninterrupted or error-free operation. To the extent permitted by law, we disclaim implied warranties and liability for indirect or consequential losses. Nothing here excludes rights or liability that cannot legally be excluded.",
        ],
      },
      {
        heading: "Changes and contact",
        paragraphs: ["We may revise these terms and update the date above. For questions or notices, email hello@keilhq.in."],
        links: [{ label: "Contact KeilHQ", href: "mailto:hello@keilhq.in" }],
      },
    ]} />
  );
}

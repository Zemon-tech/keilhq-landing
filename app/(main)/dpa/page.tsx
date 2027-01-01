import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata("Enterprise Agreements", "Request an RSA, NDA or data processing terms.", "/dpa");

export default function DpaPage() {
  return <LegalDoc title="Enterprise Agreements" updated="January 1, 2027" sections={[
    {
      heading: "Current agreements",
      paragraphs: ["We currently sign an RSA and a non-disclosure agreement with enterprise clients. The signed documents determine the scope of the commitments for each engagement."],
    },
    {
      heading: "Data processing terms",
      paragraphs: ["If your organisation requires a data processing agreement, contact us to discuss the required terms before sharing personal data. This page is an overview and does not itself constitute a signed DPA."],
      links: [{ label: "Privacy Policy", href: "/privacy" }],
    },
    {
      heading: "Request an agreement",
      paragraphs: ["Email hello@keilhq.in with your organisation name, jurisdiction and agreement requirements."],
      links: [{ label: "Request enterprise agreements", href: "mailto:hello@keilhq.in?subject=Enterprise%20agreement%20request" }],
    },
  ]} />;
}

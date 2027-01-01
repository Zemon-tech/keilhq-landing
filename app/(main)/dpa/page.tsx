import { LegalDoc, legalMetadata } from "@/_components/legal/legal-doc";

export const metadata = legalMetadata(
  "RSA & Data Processing Addendum",
  "How to request a regional service agreement or data processing addendum from KeilHQ.",
  "/dpa"
);

export default function DpaPage() {
  return (
    <LegalDoc
      title="RSA & Data Processing Addendum"
      updated="January 1, 2027"
      sections={[
        {
          heading: "About this page",
          paragraphs: [
            "A regional service agreement (RSA) or data processing addendum (DPA) sets out the terms for handling your organisation's data. This page explains how to request one. It is a summary and is not the agreement itself.",
          ],
        },
        {
          heading: "Our current commitments",
          bullets: [
            "We use your data to operate, improve and secure KeilHQ, and we do not sell personal data.",
            "We do not use your private workspace data to train generalized AI or machine learning foundation models.",
            "Data is encrypted in transit and at rest.",
            "You can access, correct, export and request deletion of your data.",
          ],
          links: [{ label: "Read the Privacy Policy", href: "/privacy" }],
        },
        {
          heading: "Request an agreement",
          paragraphs: [
            "Email our legal team with your organisation's name, the country you operate in, and the agreement you need.",
          ],
          links: [{ label: "legal@keilhq.in", href: "mailto:legal@keilhq.in?subject=RSA%20%26%20DPA%20Request" }],
        },
      ]}
    />
  );
}

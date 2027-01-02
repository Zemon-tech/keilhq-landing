import type { Metadata } from "next";
import Link from "next/link";
import { SITE_SETTINGS } from "@/_lib/site-content";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with your KeilHQ account, billing, or desktop installation.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <main className="site-container-reading page-hero flex-1">
      <h1 className="type-h1">KeilHQ support</h1>
      <p className="type-lead mt-5">
        Email us at{" "}
        <a className="text-foreground underline underline-offset-4" href={`mailto:${SITE_SETTINGS.contactEmail}`}>
          {SITE_SETTINGS.contactEmail}
        </a>{" "}
        for help with your workspace or account.
      </p>
      <nav aria-label="Support resources" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/pricing#faq" className="inline-flex min-h-11 items-center underline underline-offset-4">
          Billing and trial questions
        </Link>
        <Link href="/download#installation-title" className="inline-flex min-h-11 items-center underline underline-offset-4">
          Desktop installation guide
        </Link>
      </nav>
    </main>
  );
}

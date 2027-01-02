"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
} from "lucide-react";
import { APP_LOGIN_URL } from "@/_lib/site-content";
import { trackStartFreeClick } from "@/_lib/analytics";
import { FinalCta } from "@/_components/landing/final-cta";
import { PricingComparison } from "./comparison";

/* ─── FAQs ────────────────────────────────────────────────────────────────── */
const faqs = [
  { q: "Does the free trial require a credit card?", a: "A card is optional. Each account can use one 7-day trial across Personal Pro and Teams Pro." },
  { q: "What is included in the trial?", a: "Personal Pro includes 2M AI tokens and Teams Pro includes 5M. Both include one hour of transcription during the trial." },
  { q: "How does seat pricing work?", a: "Teams Pro includes five seats. Extra seats cost ₹1,800 per month before tax on monthly billing. Changes are prorated immediately and prevented if payment fails." },
  { q: "How does annual billing work?", a: "Yearly billing costs 10 monthly payments. Prices show the monthly equivalent, excluding tax. AI and transcription allowances reset monthly." },
  { q: "How do lead credits work?", a: "Search and import cost zero credits. An email costs 1 credit and a phone number costs 8. Misses and errors are free. The default organization cap is 500 credits per day." },
  { q: "Can I buy more lead credits?", a: "A one-time $5 USD pack adds 100 lead credits. Top-up credits do not expire." },
  { q: "Is my data used to train AI?", a: "KeilHQ does not use your workspace data to train AI models. See the Privacy Policy for provider details." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border/40 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
      >
        <span className="text-[15px] font-medium text-foreground group-hover:text-muted-foreground transition-colors font-sans">
          {q}
        </span>
        <ChevronDown
          className={`size-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-180 text-foreground" : ""
            }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${open ? "max-h-48 pb-5" : "max-h-0"
          }`}
      >
        <p className="text-[14px] text-muted-foreground leading-relaxed font-sans">
          {a}
        </p>
      </div>
    </div>
  );
}

/* ─── Plan pricing data ──────────────────────────────────────────────────── */
const plans = {
  personal: {
    monthly: { regular: "₹2,000", sub: "/ mo" },
    annual: { regular: "₹1,666.67", sub: "/ mo" },
  },
  teams: {
    monthly: { regular: "₹10,000", sub: "/ mo for 5 seats", extraSeat: "₹1,800" },
    annual: { regular: "₹8,333.33", sub: "/ mo for 5 seats", extraSeat: "₹1,500" },
  },
} as const;

export function PricingClient() {
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");
  const isAnnual = billingCycle === "annual";
  const personal = plans.personal[billingCycle];
  const teams = plans.teams[billingCycle];

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-[var(--color-copper)]/20 select-text">

      {/* ── 1. HEADER HERO ── */}
      <section className="w-full page-hero">
        <div className="site-container flex flex-col items-center text-center">

          <h1 className="type-h1">
            Product plans
          </h1>

          <p className="mt-4 type-lead max-w-[54ch]">
            Choose Personal Pro, Teams Pro or Enterprise. Prices exclude tax.
          </p>

          {/* Billing cycle toggle */}
          <div className="mt-8 flex items-center gap-3 text-xs font-medium font-sans">
            {/* Monthly label, left side = OFF */}
            <span className={!isAnnual ? "text-foreground font-semibold" : "text-muted-foreground"}>
              Monthly
            </span>

            {/* Toggle: right = annual (ON) */}
            <button
              onClick={() => setBillingCycle(isAnnual ? "monthly" : "annual")}
              className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border/80 bg-muted transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 before:absolute before:-inset-y-2.5 before:inset-x-0 before:content-['']"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle billing cycle"
            >
              <span
                className={`pointer-events-none inline-block size-5 transform rounded-full bg-foreground shadow-xs transition duration-200 ease-in-out ${isAnnual ? "translate-x-5" : "translate-x-0"
                  }`}
              />
            </button>

            {/* Annual label, right side = ON */}
            <span className={isAnnual ? "text-foreground font-semibold" : "text-muted-foreground"}>
              Annual
            </span>

            {/* Savings pill, only visible when annual is active */}
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold font-display transition-all duration-200 ${isAnnual
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 opacity-100"
                : "opacity-0 pointer-events-none"
                }`}
            >
              2 months free
            </span>
          </div>

        </div>
      </section>

      {/* ── 2. 4-COLUMN FLAT LINEAR PRICING GRID ── */}
      <section className="w-full pb-24">
        <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-8 lg:px-12">

          {/* Grid without heavy boxes, flat Linear border dividers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/60">

            {/* Plan 1: Free Trial */}
            <div className="bg-background p-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Free Trial</h3>
                  <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed font-sans">
                    For individuals &amp; teams exploring unified AI clarity.
                  </p>
                </div>

                <div className="flex flex-col gap-0.5 font-display">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-semibold text-foreground">₹0</span>
                    <span className="text-xs text-muted-foreground font-sans">/ 7 days</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-sans">7 days free · Card optional</span>
                </div>

                <Link
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackStartFreeClick({
                      location: "pricing_card_trial",
                      label: "Start free trial",
                      plan: "Trial",
                      href: APP_LOGIN_URL,
                    })
                  }
                  className="w-full py-2.5 px-4 rounded-md bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold text-center border border-border/60 transition-transform duration-150 active:scale-[0.97] font-display"
                >
                  Start free trial
                </Link>

                <div className="flex flex-col gap-3 pt-4 border-t border-border/40 text-[13px] text-muted-foreground font-sans">
                  <span className="text-[11px] uppercase tracking-wider text-foreground font-semibold font-display">Includes:</span>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>7-day trial for eligible accounts</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>One trial per account</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Personal or Teams trial</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>2M Personal or 5M Teams AI tokens</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>1 hour of transcription</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Card optional</span></div>
                </div>
              </div>
            </div>

            {/* Plan 2: Personal */}
            <div className="bg-background p-8 flex flex-col justify-between gap-8 relative">
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-foreground">Personal Pro</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-copper)]/15 text-[var(--color-copper)] font-semibold uppercase tracking-wider font-display">
                      Popular
                    </span>
                  </div>
                  <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed font-sans">
                    For power users, founders, and solo operators.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 font-display">
                  {/* Regular price, hero number */}
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold text-foreground">{personal.regular}</span>
                    <span className="text-xs text-muted-foreground font-sans">{personal.sub}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-sans">
                    {isAnnual ? "Billed yearly" : "Billed monthly"} · Tax excluded
                  </span>
                </div>

                <Link
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackStartFreeClick({
                      location: "pricing_card_personal",
                      label: "Get Personal",
                      plan: "Personal",
                      href: APP_LOGIN_URL,
                    })
                  }
                  className="w-full py-2.5 px-4 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold text-center transition-transform duration-150 active:scale-[0.97] font-display shadow-xs"
                >
                  Get Personal
                </Link>

                <div className="flex flex-col gap-3 pt-4 border-t border-border/40 text-[13px] text-muted-foreground font-sans">
                  <span className="text-[11px] uppercase tracking-wider text-foreground font-semibold font-display">Personal Pro allowances:</span>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>7-day trial for eligible accounts</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>120M AI tokens / month</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>1 personal seat</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>200 lead credits / period</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>100 transcription hours / month</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Full Relational CRM pipelines</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Zero AI model training</span></div>
                </div>
              </div>
            </div>

            {/* Plan 3: Teams (5 to 20 People) */}
            <div className="bg-background p-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Teams Pro</h3>
                  <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed font-sans">
                    For growing squads needing shared context and speed.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 font-display">
                  {/* Regular price, hero number */}
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold text-foreground">{teams.regular}</span>
                    <span className="text-xs text-muted-foreground font-sans">{teams.sub}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-sans">
                    {isAnnual ? "Billed yearly" : "Billed monthly"} · Tax excluded
                  </span>
                </div>

                <Link
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackStartFreeClick({
                      location: "pricing_card_teams",
                      label: "Get Teams",
                      plan: "Teams",
                      href: APP_LOGIN_URL,
                    })
                  }
                  className="w-full py-2.5 px-4 rounded-md bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold text-center border border-border/60 transition-transform duration-150 active:scale-[0.97] font-display"
                >
                  Get Teams
                </Link>

                <div className="flex flex-col gap-3 pt-4 border-t border-border/40 text-[13px] text-muted-foreground font-sans">
                  <span className="text-[11px] uppercase tracking-wider text-foreground font-semibold font-display">Teams Pro allowances:</span>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Includes 5 workspace members</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>500M AI tokens / month for 5 seats</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>{teams.extraSeat} / extra seat / mo</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>200 lead credits / seat / period</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>40 transcription hours / seat / month</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Single Sign-On (SAML / SSO)</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Detailed audit &amp; activity logs</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Advanced admin permissions</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Centralized billing</span></div>
                </div>
              </div>
            </div>

            {/* Plan 4: Enterprise */}
            <div className="bg-background p-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Enterprise</h3>
                  <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed font-sans">
                    For organizations with custom usage and agreement needs.
                  </p>
                </div>

                <div className="flex flex-col gap-0.5 font-display">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-semibold text-foreground">Custom</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-sans">Custom pricing and allowances</span>
                </div>

                <a
                  href="mailto:hello@keilhq.in"
                  className="w-full py-2.5 px-4 rounded-md bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold text-center border border-border/60 transition-transform duration-150 active:scale-[0.97] font-display"
                >
                  Contact sales
                </a>

                <div className="flex flex-col gap-3 pt-4 border-t border-border/40 text-[13px] text-muted-foreground font-sans">
                  <span className="text-[11px] uppercase tracking-wider text-foreground font-semibold font-display">Enterprise options:</span>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Custom pricing</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Custom transcription allowances</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Enterprise RSA and NDA</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Custom AI allowances</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>1,000 lead credits / period</span></div>
                  <div className="flex items-center gap-2.5"><Check className="size-3.5 text-foreground shrink-0 stroke-[2.5]" /> <span>Custom usage allowances</span></div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      <PricingComparison />

      {/* ── 7. COMMON QUESTIONS (FAQ), Seamless without top separator ── */}
      <section id="faq" className="w-full scroll-mt-20 py-24">
        <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">

          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-medium leading-tight text-foreground tracking-tight">
              Common questions
            </h2>
            <p className="text-[15px] text-muted-foreground leading-relaxed font-sans">
              Everything you need to know about billing, security, and trial parameters. Need more answers?{" "}
              <a href="mailto:hello@keilhq.in" className="text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors">
                Talk to sales
              </a>.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col border-t border-border/40">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>

        </div>
      </section>

      {/* ── 8. AI NATIVE OPERATING SYSTEM FOR WORK (HOME-LIKE CTA) ── */}
      <FinalCta
        finalCtaTitle="AI Native Operating System for Work"
        finalCtaButtonLabel="Get started"
        finalCtaButtonLink={APP_LOGIN_URL}
        finalCtaSecondaryButtonLabel="Talk to sales"
        finalCtaSecondaryButtonLink="mailto:hello@keilhq.in"
      />

    </main>
  );
}

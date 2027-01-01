const sources = {
  Notion: "https://www.notion.com/en-us/pricing",
  "monday.com": "https://monday.com/crm/pricing",
  Slack: "https://slack.com/pricing",
  ClickUp: "https://clickup.com/pricing",
  Fireflies: "https://fireflies.ai/pricing",
};

type ComparisonRow = {
  feature: string;
  keilhq: string;
  alternative: keyof typeof sources;
  detail: string;
};

const groups: { name: string; rows: ComparisonRow[] }[] = [
  {
    name: "Projects and knowledge",
    rows: [
      { feature: "Project tracking", keilhq: "Tasks, boards and timelines in the workspace", alternative: "ClickUp", detail: "Tasks and project views are core features." },
      { feature: "Docs and knowledge", keilhq: "Docs linked to projects and conversations", alternative: "Notion", detail: "Pages and databases are central to its workspace." },
      { feature: "Team conversations", keilhq: "Chat alongside tasks, docs and CRM", alternative: "Slack", detail: "Channels, DMs and searchable message history." },
    ],
  },
  {
    name: "AI and meetings",
    rows: [
      { feature: "Workspace AI", keilhq: "AI assistance across workspace content", alternative: "Notion", detail: "Notion AI works with pages and connected sources; access varies by plan." },
      { feature: "Meeting notes", keilhq: "Transcription and meeting context in the workspace", alternative: "Fireflies", detail: "Dedicated meeting recording, transcription and summaries." },
      { feature: "AI usage", keilhq: "120M tokens on Personal; 100M per Teams seat monthly", alternative: "ClickUp", detail: "AI usage depends on plan and credit allowances." },
      { feature: "Transcription allowance", keilhq: "100 hours on Personal; 40 per Teams seat monthly", alternative: "Fireflies", detail: "Plans vary by recording, storage and AI features." },
    ],
  },
  {
    name: "Customer operations",
    rows: [
      { feature: "CRM and deals", keilhq: "CRM pipelines connected to project delivery", alternative: "monday.com", detail: "CRM is sold as its own product with contact and deal management." },
      { feature: "Lead enrichment", keilhq: "Lead credits included on paid plans; top-ups available", alternative: "monday.com", detail: "Lead sourcing and enrichment are available on eligible CRM plans." },
      { feature: "Finance", keilhq: "Invoices and finance tools alongside projects", alternative: "monday.com", detail: "CRM includes quotes and invoices with plan-specific limits." },
    ],
  },
  {
    name: "Team administration",
    rows: [
      { feature: "Team billing", keilhq: "Teams Pro includes five seats and centralized billing", alternative: "Slack", detail: "Slack bills by active user on paid plans." },
      { feature: "SSO and audit logs", keilhq: "Available on Teams Pro and Enterprise", alternative: "ClickUp", detail: "Advanced SSO and audit controls vary by plan." },
    ],
  },
];

function Source({ name }: { name: keyof typeof sources }) {
  return <a href={sources[name]} target="_blank" rel="noreferrer"
    className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
    {name}<span className="sr-only"> pricing (opens in a new tab)</span>
  </a>;
}

export function PricingComparison() {
  return (
    <section className="w-full py-16 sm:py-24" aria-labelledby="comparison-title">
      <div className="site-container">
        <div className="mb-8 max-w-2xl">
          <p className="type-eyebrow mb-3">Comparison</p>
          <h2 id="comparison-title" className="type-h2">How KeilHQ compares</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            See how KeilHQ brings projects, customer work and AI into one workspace, alongside tools focused on individual workflows.
          </p>
        </div>

        <div className="hidden overflow-hidden rounded-xl border border-border md:block">
          <table className="w-full table-fixed border-collapse text-left text-sm">
            <thead className="bg-muted/40">
              <tr>
                <th scope="col" className="w-[22%] px-5 py-4 font-medium">Workflow</th>
                <th scope="col" className="w-[39%] px-5 py-4 font-semibold">KeilHQ</th>
                <th scope="col" className="px-5 py-4 font-medium">Other tools</th>
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.name}>
                <tr className="border-y border-border bg-muted/20">
                  <th colSpan={3} scope="rowgroup" className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.name}</th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.feature} className="border-b border-border last:border-0">
                    <th scope="row" className="px-5 py-3.5 align-top font-medium">{row.feature}</th>
                    <td className="px-5 py-3.5 align-top leading-relaxed">{row.keilhq}</td>
                    <td className="px-5 py-3.5 align-top leading-relaxed text-muted-foreground">
                      <Source name={row.alternative} /> · {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <div className="space-y-6 md:hidden">
          {groups.map((group) => (
            <section key={group.name} className="overflow-hidden rounded-xl border border-border">
              <h3 className="border-b border-border bg-muted/30 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.name}</h3>
              {group.rows.map((row) => (
                <article key={row.feature} className="border-b border-border px-4 py-4 last:border-0">
                  <h4 className="font-medium">{row.feature}</h4>
                  <dl className="mt-2 space-y-2 text-sm leading-relaxed">
                    <div><dt className="text-xs font-semibold text-foreground">KeilHQ</dt><dd>{row.keilhq}</dd></div>
                    <div className="text-muted-foreground"><dt className="text-xs"><Source name={row.alternative} /></dt><dd>{row.detail}</dd></div>
                  </dl>
                </article>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Based on public product pages linked above. Features and limits vary by plan and may change. KeilHQ allowances shown are defaults.
        </p>
      </div>
    </section>
  );
}

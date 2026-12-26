# Faux UI visuals

Static, product-like mock screens used on the use case and feature pages. Each visual is a small component registered under a string key. Pages refer to the key (`visualKey`, or `heroVisual` for heroes) and never import a visual directly.

## Layout

```
visuals/
  _shared/            types.ts (VisualComponent, VisualRender), merge-registries.ts
  showcase/           large faux UIs (ShowcaseVisual, hasShowcaseVisual in index.tsx)
    _shared/          primitives used by several domains (StatusIcon, StatusPill, TEAM, Face, SC_CARD, KeilAiTag)
    project-work/     registry.ts + project-management/, engineer-agent/, ai-research/, ai-updates-and-reports/, custom-ai-agents/, intelligence/
    planning/         registry.ts + roadmap/, daily-schedule/, meetings/, brainstorming/
    finance/          registry.ts + receipt-expenses/, finance-books/, finance-overview/, recurring-bills/, bank-statement-import/, team-budgets/, revenue-forecasting/
    sales/            registry.ts + prospecting/, lead-capture/, call-prep/, crm-pipeline/
    files-mail-clients/  registry.ts + files/, email-accounts/, inbox-catchup/, ai-email-writing/, client-management/, email-to-action/, docs-wiki-forms/, support-tickets/, knowledge-base/
  dashboard/          older FeatureVisual set (registry.tsx, index.tsx), one folder per domain
  use-case-pm/        PM_VISUALS (always dark palette), merged into USE_CASE_VISUALS
  hero/               use case heroes: registry.ts (HERO_VISUALS, HERO_CARD_VISUALS), index.tsx
```

## Key prefixes

| Prefix | Domain |
|---|---|
| `pm-*`, `project-stack`, `task-*`, `event-create`, `booking-page`, `mcp-activity`, `calendar-sync`, `github-feed`, `pr-merge-done`, `activity-timeline` | showcase/project-work/project-management |
| `ea-*` | showcase/project-work/engineer-agent |
| `rm-*`, `ds-*`, `mc-*`, `bs-*` | showcase/planning |
| `fm-*`, `mail-accounts-*`, `mail-catchup-*`, `mail-writing-*`, `cm-*`, `crm-databases`, `record-activity`, `call-prep` | showcase/files-mail-clients |
| `receipt-*` | showcase/finance/receipt-expenses |
| `fbk-*`, `fnc-*`, `rbl-*`, `bsi-*`, `ptb-*`, `rfc-*` | showcase/finance (finance-books, finance-overview, recurring-bills, bank-statement-import, team-budgets, revenue-forecasting) |
| `prospect-*`, `capture-*`, `prep-*`, `crmp-*` | showcase/sales (prospecting, lead-capture, call-prep, crm-pipeline) |
| `eta-*`, `dwf-*`, `stk-*`, `kbs-*` | showcase/files-mail-clients (email-to-action, docs-wiki-forms, support-tickets, knowledge-base) |
| `air-*`, `aur-*`, `cag-*`, `int-*` | showcase/project-work (ai-research, ai-updates-and-reports, custom-ai-agents, intelligence) |
| everything else in `dashboard/registry.tsx` | dashboard |
| `rc-hero`, `ew-hero`, `ib-hero`, `fm-hero`, `ea-hero`, `rm-hero`, `ds-hero`, `mc-hero`, `tb-hero`, `pr-hero`, `lg-hero`, `cp-hero`, `eta-hero`, `crmp-hero`, `fbk-hero`, `rbl-hero`, `bsi-hero`, `fnc-hero`, `ptb-hero`, `rfc-hero`, `dwf-hero`, `stk-hero`, `air-hero`, `aur-hero`, `cag-hero`, `kbs-hero`, `int-hero` | hero |

Roles in a key: `hl` highlight, `step` how it works, `sc` scenario, `out` outcome, followed by a number: `<prefix>-<role>-<n>`.

## How a key resolves

`VisualPreview` (`feature-sections/visual-preview.tsx`):

1. the showcase registry (`hasShowcaseVisual`), then
2. `FeatureVisual`: the dashboard registry, then
3. `USE_CASE_VISUALS`: the spec data in `feature-sections/use-case-visual-data.ts`, overridden by `PM_VISUALS`.

Heroes use `hero/registry.ts` only. Cards use `HERO_CARD_VISUALS` and fall back to `HERO_VISUALS`.

## Add a new faux UI

1. Pick the domain folder. For a new domain, create a folder with its own `_parts.tsx` for helpers used by two or more files.
2. Create `<kebab-name>.tsx` with one exported function component without props. Name the file after the component (`ProjectStack` is `project-stack.tsx`). Use theme tokens (`bg-card`, `border-border`, `text-muted-foreground`). Only `use-case-pm` uses fixed dark colors.
3. Import shared primitives from `@/_components/landing/visuals/showcase/_shared/...`. Do not copy them. Helpers used by one component stay in its file.
4. Add `"<key>": Component,` to the domain's `registry.ts`. For a hero add it to both maps. Keys must be unique across the showcase shards.
5. Reference the key as `visualKey` in `app/_lib/use-cases.ts` (or on the page).
6. Run `node .agents/tasks/faux-ui-split/scripts/compare-keys.mjs` to check the key sets against the baseline. It fails on any change, so for an intentional new key regenerate the baseline first.

## Rules

- **Server-safe:** no `"use client"`, hooks, event handlers, `window` or `document` in a visual file. The visuals render on the server. Client components receive them as already rendered nodes (see `feature-sections/feature-segmented-showcase.tsx`).
- **Static imports:** registries import components by literal path. Hero visuals paint first, so never wrap them in `next/dynamic`.
- **No `export *`, no default exports.**
- **Duplicate keys:** `mergeRegistries` (`_shared/merge-registries.ts`) throws in development when a key appears in more than one layer, unless it is listed in `allowOverrides`. The showcase merge has no allow-list. `use-case-visuals.tsx` allows the 14 `pm-*` keys that `PM_VISUALS` replaces. Production builds skip the check.
- **Sample data:** inline in the component. Heroes keep data in `<domain>.data.ts` and CSS strings in `<domain>.css.ts`.

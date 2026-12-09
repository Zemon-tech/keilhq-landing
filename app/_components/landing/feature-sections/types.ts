export type VisualTone = "slate" | "neutral" | "sage" | "sand";

export interface SegmentedShowcaseTab {
  id: string;
  label: string;
  title: string;
  description: string;
  visualKey: string;
}

export interface SegmentedShowcaseData {
  variant: "segmented";
  headline: string;
  headlineAccent?: string;
  tabs: SegmentedShowcaseTab[];
}

export interface BentoShowcaseCard {
  id: string;
  colSpan?: 1 | 2 | 3;
  title: string;
  description: string;
  badge?: string;
  visualKey: string;
}

export interface BentoShowcaseData {
  variant: "bento";
  title: string;
  description: string;
  cards: BentoShowcaseCard[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface VisualGridCard {
  id: string;
  title: string;
  description: string;
  tone?: VisualTone;
  backgroundImage?: string;
  visualKey: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface VisualGridData {
  variant: "visual-grid";
  eyebrow?: string;
  title: string;
  ctaLabel?: string;
  ctaHref?: string;
  cards: VisualGridCard[];
}

export interface TabbedStageTab {
  id: string;
  label: string;
  visualKey: string;
  footerTitle: string;
  footerDescription: string;
}

export interface TabbedStageData {
  variant: "tabbed-stage";
  title: string;
  description: string;
  linkLabel?: string;
  linkHref?: string;
  tabs: TabbedStageTab[];
}

export type RichFeatureSection =
  | SegmentedShowcaseData
  | BentoShowcaseData
  | VisualGridData
  | TabbedStageData;


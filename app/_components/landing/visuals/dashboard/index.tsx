import { USE_CASE_VISUALS } from "@/_components/landing/feature-sections/use-case-visuals";
import { DASHBOARD_VISUALS } from "@/_components/landing/visuals/dashboard/registry";

export function FeatureVisual({ visualKey }: { visualKey: string }) {
  const render = DASHBOARD_VISUALS[visualKey] ?? USE_CASE_VISUALS[visualKey];
  if (!render) return null;
  return <>{render()}</>;
}

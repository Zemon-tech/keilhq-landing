import { mergeRegistries } from "@/_components/landing/visuals/_shared/merge-registries";
import { PROJECT_WORK_VISUALS } from "@/_components/landing/visuals/showcase/project-work/registry";
import { PLANNING_VISUALS } from "@/_components/landing/visuals/showcase/planning/registry";
import { FILES_MAIL_CLIENTS_VISUALS } from "@/_components/landing/visuals/showcase/files-mail-clients/registry";

// The three shards must not share a key. In development a duplicate throws.
const SHOWCASE_VISUALS = mergeRegistries("showcase", [
  PROJECT_WORK_VISUALS,
  PLANNING_VISUALS,
  FILES_MAIL_CLIENTS_VISUALS,
]);

export function hasShowcaseVisual(visualKey: string): boolean {
  return visualKey in SHOWCASE_VISUALS;
}

export function ShowcaseVisual({ visualKey }: { visualKey: string }) {
  const Visual = SHOWCASE_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}

import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { CRMP_DEALS, CRMP_STAGES, CRMP_TONE_DOT, CRMP_TONE_PILL } from "@/_components/landing/visuals/showcase/sales/crm-pipeline/data";

/* Listing card version: static and sparse. Three stages, one deal each, one with its next task. */
export function CrmPipelineCard() {
  const cols = [
    { stage: CRMP_STAGES[0], deal: CRMP_DEALS.harbor, ring: false },
    { stage: CRMP_STAGES[1], deal: CRMP_DEALS.lumen, ring: false },
    { stage: CRMP_STAGES[2], deal: CRMP_DEALS.northwind, ring: true },
  ];
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-4 px-8">
        {cols.map(({ stage, deal, ring }) => (
          <div key={stage.id} className="min-w-0 flex-1">
            <div className="mb-3 flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${CRMP_TONE_DOT[stage.tone]}`} />
              <span className={`truncate font-semibold ${C[14]}`}>{stage.short}</span>
            </div>
            <div className={`border bg-card px-3 py-4 ${R.xl} ${ring ? "border-sky-400/60" : "border-border"}`}>
              <div className={`truncate font-semibold ${C[14]}`}>{deal.name.split(" ")[0]}</div>
              <div className="mt-2 flex items-center gap-2">
                <span className={`text-muted-foreground ${C[12]}`}>{deal.value}</span>
                <Face name={deal.owner} className="ml-auto size-6" />
              </div>
            </div>
            {ring ? (
              <div className={`mt-2 inline-block whitespace-nowrap border px-2 py-1 font-medium ${R.md} ${C[12]} ${CRMP_TONE_PILL.sky}`}>Due Fri</div>
            ) : null}
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}

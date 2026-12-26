import { ArrowRight, FileSpreadsheet } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { BSI_FILE, BSI_ROWS } from "./bank-import.data";

/* Listing card version: static and sparse. A statement file becomes transactions. */
export function BankImportCard() {
  const rows = BSI_ROWS.slice(0, 3);
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`flex w-[calc(var(--spacing)*44)] shrink-0 flex-col items-center gap-3 border border-border bg-card px-4 py-6 ${R.xl}`}>
          <span className={`grid size-[calc(var(--spacing)*12)] place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.lg}`}>
            <FileSpreadsheet className="size-6" strokeWidth={1.7} />
          </span>
          <div className={`w-full break-all text-center font-medium ${C[12]}`}>{BSI_FILE}</div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-4 ${R.xl}`}>
          {rows.map((r) => (
            <div key={r.ref} className="flex items-center gap-3 border-b border-border py-2 last:border-b-0">
              <div className="min-w-0 flex-1">
                <div className={`truncate font-semibold ${C[14]}`}>{r.desc}</div>
                <div className={`text-muted-foreground ${C[12]}`}>{r.date}</div>
              </div>
              <span className={`shrink-0 font-semibold ${C[14]} ${r.credit ? "text-emerald-600 dark:text-emerald-300" : ""}`}>
                {r.credit ? "+" : "-"}
                {r.amount.replace(".00", "")}
              </span>
            </div>
          ))}
          <span className={`mt-3 inline-flex items-center whitespace-nowrap border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-1 font-medium text-emerald-600 dark:text-emerald-300 ${R.md} ${C[12]}`}>
            5 imported
          </span>
        </div>
      </div>
    </CardCanvas>
  );
}

import { Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileType, FileTile, DriveMark } from "./_parts";

export function FmLinkDrive() {
  const picks = [
    { type: "xls" as FileType, name: "Q2 budget.xlsx", on: true },
    { type: "doc" as FileType, name: "Acme contract.docx", on: true },
    { type: "pdf" as FileType, name: "Old proposal.pdf", on: false },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-3">
        <DriveMark className="size-5" />
        <span className="text-[13.5px] font-semibold text-foreground">Google Drive</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {picks.map((p) => (
          <div key={p.name} className="flex items-center gap-3 px-5 py-3">
            <span
              className={`grid size-4 shrink-0 place-items-center rounded border ${p.on ? "border-sky-500 bg-sky-500 text-white" : "border-border"}`}
            >
              {p.on && <Check className="size-3" strokeWidth={3} />}
            </span>
            <FileTile type={p.type} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{p.name}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-[11.5px] text-muted-foreground">Originals stay in Drive</span>
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Link 2 files</span>
      </div>
    </div>
  );
}

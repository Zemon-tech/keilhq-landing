import {
  CheckCircle2,
  FolderKanban,
} from "lucide-react";

export function ProjectStack() {
  // Back cards peek out above the front card, each one a separate project space.
  const cards = [
    { name: "Sales", inset: "inset-x-7", top: "top-0" },
    { name: "Marketing", inset: "inset-x-3.5", top: "top-5" },
  ];
  return (
    <div className="relative mx-auto h-[250px] w-full max-w-[270px]">
      {cards.map((c) => (
        <div
          key={c.name}
          className={`absolute ${c.inset} ${c.top} h-40 rounded-2xl border border-border bg-card shadow-[0_8px_24px_rgba(0,0,0,0.25)] overflow-hidden`}
        >
          <div className="h-[22px] bg-indigo/15 dark:bg-indigo/30 px-4 flex items-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
              {c.name}
            </span>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 top-11 rounded-2xl border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="relative h-[68px] bg-gradient-to-b from-indigo/25 to-indigo/5 dark:from-indigo/45 dark:to-indigo/10 border-b border-border">
          <div className="absolute -bottom-5 left-4 grid size-11 place-items-center rounded-xl border border-border bg-background shadow-sm">
            <FolderKanban className="size-[18px] text-foreground" />
          </div>
          <span className="absolute right-4 top-3.5 rounded-full border border-border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground">
            9 people
          </span>
        </div>
        <div className="px-4 pb-5 pt-8">
          <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
            Development
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
              <CheckCircle2 className="size-3.5 text-copper" />
              35 active
            </span>
            <span className="flex -space-x-1.5">
              {["RI", "AR", "NE"].map((n) => (
                <span
                  key={n}
                  className="grid size-5 place-items-center rounded-full border border-card bg-muted text-[8px] font-semibold text-foreground"
                >
                  {n}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

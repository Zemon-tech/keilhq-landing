/* How it works, step 1: GitHub connects to KeilHQ, and KeilHQ connects to coding agents.
   No card behind it: tiles and labels sit straight on the section background. */
export function ConnectSources() {
  const agents = [
    { name: "Claude", src: "/brand/claude.svg" },
    { name: "Codex", src: "/brand/codex.svg" },
    { name: "Antigravity", src: "/brand/antigravity.png" },
  ];
  const tile =
    "grid shrink-0 place-items-center border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]";
  const label =
    "rounded-full border border-border bg-card px-3 py-1 text-[12.5px] font-semibold text-foreground shadow-[0_6px_16px_rgba(0,0,0,0.25)]";
  const linkLabel =
    "relative rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground";
  const line = "bg-white/45";

  const Link = ({ text }: { text: string }) => (
    <div className="relative flex h-16 items-center justify-center">
      <span className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 ${line}`} />
      <span className={linkLabel}>{text}</span>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col items-center">
      {/* GitHub */}
      <span className={`${tile} size-14 rounded-2xl`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/github.svg" alt="" className="size-7 object-contain" />
      </span>
      <span className={`mt-2.5 ${label}`}>
        GitHub <span className="font-mono text-[11px] font-normal text-muted-foreground">keilhq/web</span>
      </span>

      <Link text="Issues, PRs" />

      {/* KeilHQ */}
      <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-border bg-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/keilhq-logo-white.svg" alt="" className="size-8 object-contain dark:hidden" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/keilhq.svg" alt="" className="hidden size-8 object-contain dark:block" />
      </span>
      <span className={`mt-2.5 ${label}`}>KeilHQ</span>

      <Link text="Agent" />

      {/* Branch out to the three coding agents */}
      <div className="relative w-full">
        <span className={`absolute left-[16.667%] right-[16.667%] top-0 h-px ${line}`} />
        <div className="grid grid-cols-3">
          {agents.map((a) => (
            <div key={a.name} className="flex flex-col items-center">
              <span className={`h-5 w-px ${line}`} />
              <span className={`${tile} size-12 rounded-xl`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.src} alt="" className="size-6 object-contain" />
              </span>
              <span className={`mt-2.5 ${label}`}>{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

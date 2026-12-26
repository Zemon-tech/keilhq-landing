import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { EwToneTag } from "./_parts";

/* Highlight 3: a draft with one small edit, ready to send */
export function EwDraftEdit() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Draft reply</span>
        <EwToneTag />
      </div>
      <div className="space-y-3 px-4 py-4 text-[13.5px] leading-[1.6] text-foreground">
        <p>Hi Maya,</p>
        <p>
          The first draft goes live on{" "}
          <span className="text-muted-foreground line-through">Thursday</span>{" "}
          <span className="rounded-[4px] bg-foreground/10 px-0.5">Friday</span>
          <span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-foreground" />. I&rsquo;ll send you the link then.
        </p>
      </div>
      <div className="flex items-center gap-2 border-t border-border px-4 py-3">
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Send</span>
        <span className="rounded-md border border-border px-3 py-1.5 text-[12px] text-muted-foreground">Edit</span>
      </div>
    </div>
  );
}

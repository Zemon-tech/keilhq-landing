import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { BsDocHeader, BS_DOC } from "./_parts";

/* How it works 1: the question, written down with its limits */
export function BsQuestion() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <BsDocHeader right={<Face name="Satyajit" className="size-6" />} />
      <div className="px-6 py-6">
        <div className="font-display text-[22px] font-bold tracking-[-0.02em] text-foreground">{BS_DOC}</div>
        <div className="mt-5 text-[14px] font-semibold text-foreground">Question</div>
        <p className="mt-1 text-[13.5px] leading-[1.55] text-foreground/90">How do we get the first 100 sign-ups in launch week?</p>
        <div className="mt-4 text-[14px] font-semibold text-foreground">Limits</div>
        <ul className="mt-1.5 space-y-1.5 text-[13.5px] text-foreground/90">
          <li className="flex gap-2.5"><span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-foreground/60" />No paid ads</li>
          <li className="flex gap-2.5"><span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-foreground/60" />Two people for one week</li>
        </ul>
      </div>
    </div>
  );
}

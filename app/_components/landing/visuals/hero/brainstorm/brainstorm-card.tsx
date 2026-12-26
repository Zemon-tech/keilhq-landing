import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { TB_PEOPLE } from "./brainstorm.data";
import { TbFlag, TbBullet } from "./_parts";

/* Listing card version: static and sparse. Three ideas, one from Keil AI, one cursor. */
export function BrainstormCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col px-9 pt-9">
        <div className="font-display font-bold tracking-[-0.02em] text-[length:calc(var(--spacing)*7.5)]">Acme launch ideas</div>
        <ul className={`mt-6 space-y-4 text-foreground/90 ${C[16]}`}>
          <TbBullet>Post a launch thread on LinkedIn</TbBullet>
          <TbBullet>
            Run a live demo on launch day
            <span className="relative ml-0.5 inline-block h-[1.2em] w-0.5 translate-y-[0.2em]" style={{ background: TB_PEOPLE.Harshit.color }}>
              <TbFlag who="Harshit" className="absolute left-full top-1/2 ml-2 -translate-y-1/2" />
            </span>
          </TbBullet>
        </ul>
        <div className={`mt-5 border-2 border-orange-400/60 px-4 py-3 ${R.lg} ${C[16]}`}>
          <div className="text-foreground/90">Add a referral link for each sign-up</div>
          <div className={`mt-1 text-muted-foreground ${C[12]}`}>Suggested by Keil AI</div>
        </div>
      </div>
    </CardCanvas>
  );
}

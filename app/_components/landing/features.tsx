import { ArrowText } from "./arrow-text";
import { StagedProductShot } from "./staged-product-shot";
import { STAGE_COLORS } from "./screenshot-stage";
import { cn } from "@/_lib/utils";

export interface StickyScrollSection {
  id: string;
  badgeText?: string;
  title: string;
  description: string;
  lightImage: string;
  darkImage: string;
  alt: string;
}

export function Features({ data }: { data: StickyScrollSection[] }) {
  if (!data.length) return null;

  return (
    <section aria-label="KeilHQ features" className="bg-background py-16 sm:py-24">
      <div className="site-container flex flex-col gap-24 sm:gap-32">
        {data.map((item, index) => {
          return (
            <article key={item.id} className={cn(
              "grid items-center gap-8 lg:gap-14",
              "lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]"
            )}>
              <div className={"flex flex-col gap-4"}>
                {item.badgeText && <p className="type-eyebrow"><ArrowText text={item.badgeText} /></p>}
                <h2 className="type-h2">{item.title}</h2>
                <p className="text-[16px] leading-relaxed text-muted-foreground text-pretty">{item.description}</p>
              </div>
              <div className={"min-w-0"}>
                <StagedProductShot lightSrc={item.lightImage} darkSrc={item.darkImage}
                  alt={item.alt} color={STAGE_COLORS[index % STAGE_COLORS.length]} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

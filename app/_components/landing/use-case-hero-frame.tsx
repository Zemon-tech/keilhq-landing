import Image from "next/image";

export function UseCaseHeroFrame({
  mockup,
  background,
  priority = false,
  compact = false,
  hero = false,
  children,
}: {
  mockup: { light: string; dark: string; alt: string };
  background: string;
  priority?: boolean;
  compact?: boolean;
  /** Page hero: phones drop the backdrop and enlarge the UI off the right edge. */
  hero?: boolean;
  /** Faux UI to show instead of the mockup images. */
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative rounded-sm overflow-hidden isolate ${compact ? "w-full h-full flex items-center p-[4.3%]" : hero ? "-mr-6 sm:mr-0 sm:p-10 lg:p-14" : "w-full p-5 sm:p-10 lg:p-14"}`}>
      <div
        aria-hidden
        className={`absolute -inset-3 -z-10 bg-cover bg-center ${hero ? "hidden sm:block" : ""}`}
        style={{ backgroundImage: background }}
      />
      <div className={`mx-auto ${hero ? "w-[175%] sm:w-full" : "w-full"} max-w-[1040px] rounded-sm border border-border bg-card overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.25)]`}>
        {children ? (
          <div role="img" aria-label={mockup.alt}>
            {children}
          </div>
        ) : (
          <>
            <Image src={mockup.light} alt={mockup.alt} width={1600} height={1000} className="w-full h-auto object-cover object-top dark:hidden" priority={priority} />
            <Image src={mockup.dark} alt={mockup.alt} width={1600} height={1000} className="w-full h-auto object-cover object-top hidden dark:block" priority={priority} />
          </>
        )}
      </div>
      {hero && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent sm:hidden" />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent sm:hidden" />
        </>
      )}
    </div>
  );
}

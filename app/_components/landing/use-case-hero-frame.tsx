import Image from "next/image";

export function UseCaseHeroFrame({
  mockup,
  background,
  priority = false,
  compact = false,
  children,
}: {
  mockup: { light: string; dark: string; alt: string };
  background: string;
  priority?: boolean;
  compact?: boolean;
  /** Faux UI to show instead of the mockup images. */
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative w-full rounded-sm overflow-hidden isolate ${compact ? "h-full flex items-center p-[4.3%]" : "p-5 sm:p-10 lg:p-14"}`}>
      <div
        aria-hidden
        className="absolute -inset-3 -z-10 bg-cover bg-center"
        style={{ backgroundImage: background }}
      />
      <div className="mx-auto w-full max-w-[1040px] rounded-sm border border-border bg-card overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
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
    </div>
  );
}

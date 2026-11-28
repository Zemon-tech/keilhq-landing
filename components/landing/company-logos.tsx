import React from "react";

export interface CompanyItem {
  name: string;
  svg?: React.ReactNode;
  imageSrc?: string;
  href?: string;
}

export const DEFAULT_COMPANIES: CompanyItem[] = [
  {
    name: "Guardex AI",
    imageSrc: "/customers/guardex-ai.png",
  },
  {
    name: "Milopure AI",
    imageSrc: "/customers/milopure-ai.png",
  },
  {
    name: "Nuzio AI",
    imageSrc: "/customers/nuzio-ai.png",
  },
  {
    name: "Qeno AI",
    imageSrc: "/customers/qeno-ai.png",
  },
  {
    name: "Unmaster",
    imageSrc: "/customers/unmaster.png",
  },
  {
    name: "Visomni AI",
    imageSrc: "/customers/visomni-ai.png",
  },
];

interface CompanyLogosProps {
  heading?: string;
  companies?: CompanyItem[];
  className?: string;
}

export function CompanyLogos({
  heading = "POWERING THE COMPANIES BUILDING THE FUTURE",
  companies = DEFAULT_COMPANIES,
  className = "",
}: CompanyLogosProps) {
  return (
    <section
      aria-label="Companies using our software"
      className={`w-full bg-background select-none pt-6 pb-16 sm:pt-8 sm:pb-24 lg:pt-10 lg:pb-28 ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col items-center gap-6 sm:gap-8">
        {/* Logos Row */}
        <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-8 sm:gap-10 lg:gap-12">
          {companies.map((company) => (
            <div
              key={company.name}
              className="group flex items-center justify-center cursor-default"
              title={company.name}
            >
              {company.imageSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={company.imageSrc}
                  alt={company.name}
                  loading="lazy"
                  decoding="async"
                  className="h-7 sm:h-8 w-auto max-w-[140px] object-contain grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 transition-[filter,opacity] duration-200"
                />
              ) : company.svg ? (
                <div className="text-foreground/50 group-hover:text-foreground transition-colors duration-200">
                  {company.svg}
                </div>
              ) : (
                <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-foreground/60 group-hover:text-foreground transition-colors duration-200">
                  {company.name}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Muted label / caption */}
        {heading && (
          <p className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted-foreground/60 text-center mt-2">
            {heading}
          </p>
        )}
      </div>
    </section>
  );
}

export default CompanyLogos;

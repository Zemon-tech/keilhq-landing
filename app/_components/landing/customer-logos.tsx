import React from "react";

const CUSTOMER_LOGOS = [
  { name: "Guardex AI", src: "/customers/guardex-ai.png" },
  { name: "Unmaster", src: "/customers/unmaster.png" },
  { name: "Visomni AI", src: "/customers/visomni-ai.png" },
  { name: "Milopure AI", src: "/customers/milopure-ai.png" },
  { name: "Nuzio AI", src: "/customers/nuzio-ai.png" },
  { name: "Qeno AI", src: "/customers/qeno-ai.png" },
] as const;

export function CustomerLogos({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-14 sm:gap-y-6 opacity-75 ${className}`}
    >
      {CUSTOMER_LOGOS.map((logo) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={logo.name}
          src={logo.src}
          alt={logo.name}
          className="h-6 sm:h-10 w-auto object-contain grayscale contrast-125 dark:invert"
        />
      ))}
    </div>
  );
}

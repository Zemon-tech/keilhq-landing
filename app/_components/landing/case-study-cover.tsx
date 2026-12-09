import React from "react";
import Image from "next/image";

export function CaseStudyCover({
  bgImage,
  mockupImage,
  alt,
  variant = "card",
  priority = false,
}: {
  bgImage: string;
  mockupImage: string;
  alt: string;
  variant?: "hero" | "card" | "gallery";
  priority?: boolean;
}) {
  const paddingClass =
    variant === "hero"
      ? "p-6 sm:p-10 lg:p-12"
      : variant === "gallery"
        ? "p-4 sm:p-6"
        : "p-4 sm:p-5";

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-cover bg-center flex items-center justify-center ${paddingClass}`}
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/15"
      />

      {/* Framed product screenshot */}
      <div className="relative z-10 w-full rounded-sm border border-white/15 bg-background overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.32)]">
        <Image
          src={mockupImage}
          alt={alt}
          width={1400}
          height={900}
          priority={priority}
          className="w-full h-auto object-cover object-top"
        />
      </div>
    </div>
  );
}

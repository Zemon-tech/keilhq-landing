import React from "react";
import { T } from "@/_components/landing/visuals/hero/_shared/tokens";
import { TB_PEOPLE, type TbPerson } from "./brainstorm.data";

/** A collaborator's name flag with their avatar, in their colour. */
export function TbFlag({ who, className = "" }: { who: TbPerson; className?: string }) {
  const p = TB_PEOPLE[who];
  return (
    <span
      className={`inline-flex w-max max-w-none shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full py-0.5 pl-0.5 pr-2.5 leading-normal font-semibold text-[#0D0E10] shadow-[0_6px_16px_rgba(0,0,0,0.25)] ${T[12]} ${className}`}
      style={{ background: p.color }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.photo} alt="" className="size-5 rounded-full object-cover" />
      {who}
    </span>
  );
}

export function TbBullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground/70" />
      <span className="min-w-0">{children}</span>
    </li>
  );
}

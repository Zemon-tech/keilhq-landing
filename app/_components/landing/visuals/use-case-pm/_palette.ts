/**
 * Faux UI for the Project management use case cards.
 *
 * Built from the real KeilHQ app screens in public/use-cases-mockups: always
 * dark, near-black surfaces with hairline borders, a violet accent for AI,
 * blue half-filled status dots, amber priority labels, green "Done" pills and
 * cyan confirm buttons. The palette is fixed on purpose, so the product looks
 * the same in light and dark site themes.
 */
export const C = {
  surface: "bg-[#1b1b1d]",
  raised: "bg-[#232326]",
  text: "text-[#ededed]",
  muted: "text-[#8d8d93]",
  dim: "text-[#5c5c63]",
  hair: "border-white/[0.08]",
};

export type Tone = "violet" | "green" | "amber" | "blue" | "gray";

export const TAG: Record<Tone, string> = {
  violet: "bg-[#8b7cf6]/15 text-[#a99dfa] border-[#8b7cf6]/25",
  green: "bg-[#34d399]/10 text-[#4ade9f] border-[#34d399]/25",
  amber: "bg-[#f5b21b]/10 text-[#f5b21b] border-[#f5b21b]/25",
  blue: "bg-[#3b82f6]/10 text-[#6ea2f8] border-[#3b82f6]/25",
  gray: "bg-white/[0.05] text-[#a0a0a6] border-white/10",
};

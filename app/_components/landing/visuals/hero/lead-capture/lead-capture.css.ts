import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

/* One 16s loop. Six enquiries arrive, one every 1.8s, from three sources:
   website, Meta, WhatsApp, website, WhatsApp, Meta.
   Each time the source card lights up, then the lead opens at the top of the list.
   15-16s fade back to the start. */
export const LG_TIMES = [1.5, 3.3, 5.1, 6.9, 8.7, 10.5];
export const LG_ORDER = ["website", "meta", "whatsapp", "website", "whatsapp", "meta"] as const;

export const LG_CSS = (() => {
  let css = `.lg-cycle{animation:lg-cycle 16s infinite}
@keyframes lg-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.lg-flow{animation:lg-flow 1s linear infinite}
@keyframes lg-flow{to{stroke-dashoffset:-14}}
`;
  // A pulse on each source card, once per enquiry it sends.
  (["website", "meta", "whatsapp"] as const).forEach((src) => {
    const ts = LG_TIMES.filter((_, i) => LG_ORDER[i] === src);
    const stops = ts
      .map((t) => `${pc(t - 0.1)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(t + 0.2)},${pc(t + 0.9)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(t + 1.5)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}`)
      .join("");
    css += `.lg-src-${src}{animation:lg-src-${src} 16s infinite}@keyframes lg-src-${src}{0%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${stops}100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}\n`;
  });
  // Rows open at the top, newest first. Row n opens at LG_TIMES[n].
  LG_TIMES.forEach((t, i) => {
    css += kf(`lg-row${i + 1}`, "grid-template-rows:0fr;opacity:0", "grid-template-rows:1fr;opacity:1", t + 0.3, t + 1.0);
    css += `.lg-ring${i + 1}{animation:lg-ring${i + 1} 16s infinite}@keyframes lg-ring${i + 1}{0%,${pc(t + 0.8)}{box-shadow:inset 0 0 0 0 rgb(56 189 248 / 0)}${pc(t + 1.1)},${pc(t + 2.2)}{box-shadow:inset 0 0 0 2px rgb(56 189 248 / .55)}${pc(t + 3)},100%{box-shadow:inset 0 0 0 0 rgb(56 189 248 / 0)}}\n`;
  });
  return css;
})();

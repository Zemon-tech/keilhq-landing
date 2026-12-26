import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

/* Opacity layer: hidden until b, visible b..c, hidden from d. */
const win = (name: string, a: number, b: number, c: number, d: number) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{opacity:0}${pc(b)},${pc(c)}{opacity:1}${pc(d)},100%{opacity:0}}\n`;

/* Layer that is visible from the start until c, hidden from d. */
const first = (name: string, c: number, d: number) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(c)}{opacity:1}${pc(d)},100%{opacity:0}}\n`;

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

/* One 16s loop:
   0-1.5s     the invoice list: paid, overdue, sent
   1.5-2.3    a new invoice opens at the top as a draft, outlined
   4.4-4.8    Draft turns into Sent, the PDF toast slides in, Outstanding goes up
   7.4-7.8    toast leaves
   9.0-9.4    a payment is recorded: Sent turns into Partly paid, Outstanding drops
   9.2-9.9    the row opens to show what was paid and what is left
   15-16      fade back to the start */
export const FNC_CSS = (() => {
  let css = `.fnc-cycle{animation:fnc-cycle 16s infinite}
@keyframes fnc-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.fnc-ring{animation:fnc-ring 16s infinite}
@keyframes fnc-ring{0%,${pc(2.0)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(2.4)},${pc(4.0)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(4.6)},100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}
`;
  css += kf("fnc-row", "grid-template-rows:0fr;opacity:0", "grid-template-rows:1fr;opacity:1", 1.5, 2.3);
  css += first("fnc-p1", 4.4, 4.8);
  css += win("fnc-p2", 4.4, 4.8, 8.8, 9.2);
  css += win("fnc-p3", 9.0, 9.4, 15.3, 15.5);
  css += first("fnc-o1", 4.6, 4.9);
  css += win("fnc-o2", 4.6, 4.9, 9.1, 9.4);
  css += win("fnc-o3", 9.1, 9.4, 15.3, 15.5);
  css += kf("fnc-detail", "grid-template-rows:0fr;opacity:0", "grid-template-rows:1fr;opacity:1", 9.2, 9.9);
  css += `.fnc-toast{animation:fnc-toast 16s infinite}
@keyframes fnc-toast{0%,${pc(4.5)}{opacity:0;transform:translateY(8px)}${pc(4.9)},${pc(7.4)}{opacity:1;transform:none}${pc(7.8)},100%{opacity:0;transform:translateY(8px)}}
`;
  return css;
})();

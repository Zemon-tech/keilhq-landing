import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

/* Ring that appears at a, holds from b to c, and is gone by d (all inset, so overflow can't clip it). */
const ring = (name: string, rgb: string, a: number, b: number, c: number, d: number) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{box-shadow:inset 0 0 0 0 rgb(${rgb} / 0)}${pc(b)},${pc(c)}{box-shadow:inset 0 0 0 2px rgb(${rgb} / .55)}${pc(d)},100%{box-shadow:inset 0 0 0 0 rgb(${rgb} / 0)}}\n`;

const CLOSED = "grid-template-rows:0fr;opacity:0";
const OPEN = "grid-template-rows:1fr;opacity:1";

/* One 16s loop.
   1.6s  Northwind Traders is opened in Demo scheduled (ring) and a note is recorded (2.0s).
   4.0s  The deal moves to Proposal sent (leaves one column, opens in the next).
   7.0s  A follow-up task with owner and due date is linked to the deal.
   9.4s  The Stalled view lights up, and stalled deals show how long they have sat in a stage.
   15-16s fade back to the start. */
export const CRMP_CSS = (() => {
  let css = `.crmp-cycle{animation:crmp-cycle 16s infinite}
@keyframes crmp-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
`;
  css += kf("crmp-note", CLOSED, OPEN, 2.0, 2.7);
  css += ring("crmp-pick", "56 189 248", 1.4, 1.8, 3.8, 4.2);
  css += kf("crmp-out", OPEN, CLOSED, 4.0, 4.7);
  css += kf("crmp-in", CLOSED, OPEN, 4.4, 5.1);
  css += ring("crmp-moved", "56 189 248", 4.8, 5.2, 6.8, 7.2);
  css += kf("crmp-task", CLOSED, OPEN, 7.0, 7.7);
  css += ring("crmp-tab", "251 191 36", 9.2, 9.6, 15.2, 15.3);
  css += ring("crmp-stall", "251 191 36", 9.9, 10.3, 15.2, 15.3);
  css += kf("crmp-age", "opacity:0", "opacity:1", 10.0, 10.5);
  return css;
})();

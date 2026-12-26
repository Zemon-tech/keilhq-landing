import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0-1s      the list of recurring bills
   1-1.6s    a New expense sheet slides in
   2.0-4.8   vendor, amount, repeat interval and next date are filled in
   5.2-5.8   Save expense is pressed, the sheet closes
   7.4-8.2   the bill lands at the top of the list, outlined
   10.2-13   its next due date is highlighted
   15-16     fade back to the start */
export const RBL_CSS = (() => {
  let css = `.rbl-cycle{animation:rbl-cycle 16s infinite}
@keyframes rbl-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.rbl-press{animation:rbl-press 16s infinite}
@keyframes rbl-press{0%,${pc(5.2)}{transform:scale(1)}${pc(5.35)}{transform:scale(.95)}${pc(5.6)},100%{transform:scale(1)}}
.rbl-ring{animation:rbl-ring 16s infinite}
@keyframes rbl-ring{0%,${pc(7.6)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(8.2)},${pc(10)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(11)},100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}
.rbl-due{animation:rbl-due 16s infinite}
@keyframes rbl-due{0%,${pc(10.2)}{background-color:rgb(56 189 248 / 0)}${pc(10.7)},${pc(13)}{background-color:rgb(56 189 248 / .18)}${pc(13.5)},100%{background-color:rgb(56 189 248 / 0)}}
`;
  css += kf("rbl-sheet", "opacity:0;transform:translateX(calc(var(--spacing)*6))", "opacity:1;transform:none", 1.0, 1.6, 6.0);
  [2.0, 2.8, 3.6, 4.4].forEach((t, i) => {
    css += kf(`rbl-f${i + 1}`, OFF, ON, t, t + 0.4, 6.0);
  });
  css += kf("rbl-btn", OFF, ON, 4.8, 5.2, 6.0);
  css += kf("rbl-row", "grid-template-rows:0fr;opacity:0", "grid-template-rows:1fr;opacity:1", 7.4, 8.2);
  css += kf("rbl-n1", "opacity:1", "opacity:0", 7.6, 7.9);
  css += kf("rbl-n2", "opacity:0", "opacity:1", 7.6, 7.9);
  return css;
})();
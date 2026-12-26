import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.5   the goal is sent in chat
   2.0   AI repeats the plan back
   3.6   the ask for a document and tasks is sent
   5.0   AI says it has a draft
   5.6-8.1  the proposed document and three tasks appear on the right
   8.4   the approve button shows
   10.3  approved: button becomes "Added to project", ticks appear
   15-16 fade back to the start */
export const AIR_CSS = (() => {
  let css = `.air-cycle{animation:air-cycle 16s infinite}
@keyframes air-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
`;
  css += kf("air-u1", OFF, ON, 0.2, 0.6);
  css += kf("air-a1", OFF, ON, 1.7, 2.1);
  css += kf("air-u2", OFF, ON, 3.3, 3.7);
  css += kf("air-a2", OFF, ON, 4.7, 5.1);
  css += kf("air-panel", "opacity:0", "opacity:1", 5.3, 5.7);
  [6.2, 6.9, 7.5, 8.1].forEach((t, i) => {
    css += kf(`air-r${i + 1}`, OFF, ON, t - 0.3, t);
  });
  [10.4, 10.6, 10.8, 11.0].forEach((t, i) => {
    css += kf(`air-tick${i + 1}`, "opacity:0;transform:scale(.6)", "opacity:1;transform:none", t - 0.2, t);
  });
  css += `.air-btn{animation:air-btn 16s infinite}
@keyframes air-btn{0%,${pc(8.2)}{opacity:0}${pc(8.7)},${pc(9.9)}{opacity:1}${pc(10.0)}{opacity:1;transform:scale(.94)}${pc(10.3)},100%{opacity:0}}
`;
  css += kf("air-added", "opacity:0", "opacity:1", 10.2, 10.6);
  return css;
})();

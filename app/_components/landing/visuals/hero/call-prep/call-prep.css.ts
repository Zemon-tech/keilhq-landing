import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.5-3.2s  the ask is typed
   3.4       send is pressed
   3.8-7.6   five sources are checked one by one (spinner, then a tick)
   4.6-8.8   the brief fills in: who they are, last time, open items, talking points
   15-16     fade back to the start */
export const CP_TIMES = [3.8, 4.6, 5.4, 6.2, 7.0];
export const CP_BLOCKS = [4.8, 6.2, 7.6, 9.0];

export const CP_CSS = (() => {
  let css = `.cp-cycle{animation:cp-cycle 16s infinite}
@keyframes cp-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.cp-ph{animation:cp-ph 16s infinite}
@keyframes cp-ph{0%,${pc(0.4)}{opacity:1}${pc(0.7)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.cp-type{animation:cp-type 16s infinite steps(44,end)}
@keyframes cp-type{0%,${pc(0.5)}{clip-path:inset(0 100% 0 0)}${pc(3.2)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.cp-press{animation:cp-press 16s infinite}
@keyframes cp-press{0%,${pc(3.3)}{transform:scale(1)}${pc(3.4)}{transform:scale(.88)}${pc(3.65)},100%{transform:scale(1)}}
`;
  CP_TIMES.forEach((t, i) => {
    css += kf(`cp-s${i + 1}`, OFF, ON, t - 0.3, t);
    css += kf(`cp-spin${i + 1}`, "opacity:0", "opacity:0", t, t).replace(
      /@keyframes cp-spin\d\{[^\n]*/,
      `@keyframes cp-spin${i + 1}{0%,${pc(t - 0.3)}{opacity:0}${pc(t)},${pc(t + 0.6)}{opacity:1}${pc(t + 0.8)},100%{opacity:0}}`,
    );
    css += kf(`cp-tick${i + 1}`, "opacity:0;transform:scale(.6)", "opacity:1;transform:none", t + 0.5, t + 0.8);
  });
  CP_BLOCKS.forEach((t, i) => {
    css += kf(`cp-b${i + 1}`, OFF, ON, t, t + 0.5);
  });
  css += kf("cp-brief", "opacity:0", "opacity:1", 4.0, 4.5);
  return css;
})();

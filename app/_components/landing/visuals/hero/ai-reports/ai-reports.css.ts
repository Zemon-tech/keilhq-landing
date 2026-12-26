import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.5-3.4s  the ask is typed
   3.5       send is pressed
   3.9-6.3   three sources are checked one by one (spinner, then a tick)
   5.0-9.6   the report fills in: progress, blockers, next steps
   15-16     fade back to the start */
export const AUR_TIMES = [3.9, 4.7, 5.5];
export const AUR_BLOCKS = [5.4, 7.0, 8.6];

export const AUR_CSS = (() => {
  let css = `.aur-cycle{animation:aur-cycle 16s infinite}
@keyframes aur-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.aur-ph{animation:aur-ph 16s infinite}
@keyframes aur-ph{0%,${pc(0.4)}{opacity:1}${pc(0.7)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.aur-type{animation:aur-type 16s infinite steps(48,end)}
@keyframes aur-type{0%,${pc(0.5)}{clip-path:inset(0 100% 0 0)}${pc(3.4)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.aur-press{animation:aur-press 16s infinite}
@keyframes aur-press{0%,${pc(3.5)}{transform:scale(1)}${pc(3.6)}{transform:scale(.88)}${pc(3.85)},100%{transform:scale(1)}}
`;
  AUR_TIMES.forEach((t, i) => {
    css += kf(`aur-s${i + 1}`, OFF, ON, t - 0.3, t);
    css += `.aur-spin${i + 1}{animation:aur-spin${i + 1} 16s infinite}@keyframes aur-spin${i + 1}{0%,${pc(t - 0.3)}{opacity:0}${pc(t)},${pc(t + 0.7)}{opacity:1}${pc(t + 0.9)},100%{opacity:0}}\n`;
    css += kf(`aur-tick${i + 1}`, "opacity:0;transform:scale(.6)", "opacity:1;transform:none", t + 0.6, t + 0.9);
  });
  AUR_BLOCKS.forEach((t, i) => {
    css += kf(`aur-b${i + 1}`, OFF, ON, t, t + 0.5);
  });
  css += kf("aur-doc", "opacity:0", "opacity:1", 4.8, 5.3);
  return css;
})();

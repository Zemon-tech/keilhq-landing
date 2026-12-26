import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.5-3.2s  the question is typed
   3.4       send is pressed
   3.8-6.0   three sources are checked (spinner, then a tick)
   5.0-7.5   the answer fills in
   7.8       source links appear under the answer
   10-13     a follow-up is typed and answered
   15-16     fade back to the start */
export const KBS_TIMES = [3.8, 4.6, 5.4];

export const KBS_CSS = (() => {
  let css = `.kb-cycle{animation:kb-cycle 16s infinite}
@keyframes kb-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.kb-ph{animation:kb-ph 16s infinite}
@keyframes kb-ph{0%,${pc(0.4)}{opacity:1}${pc(0.7)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.kb-type{animation:kb-type 16s infinite steps(36,end)}
@keyframes kb-type{0%,${pc(0.5)}{clip-path:inset(0 100% 0 0)}${pc(3.2)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.kb-press{animation:kb-press 16s infinite}
@keyframes kb-press{0%,${pc(3.3)}{transform:scale(1)}${pc(3.4)}{transform:scale(.88)}${pc(3.65)},100%{transform:scale(1)}}
.kb-ftype{animation:kb-ftype 16s infinite steps(20,end)}
@keyframes kb-ftype{0%,${pc(10)}{clip-path:inset(0 100% 0 0)}${pc(11.2)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
`;
  KBS_TIMES.forEach((t, i) => {
    css += kf(`kb-s${i + 1}`, OFF, ON, t - 0.3, t);
    css += `.kb-spin${i + 1}{animation:kb-spin${i + 1} 16s infinite}@keyframes kb-spin${i + 1}{0%,${pc(t - 0.3)}{opacity:0}${pc(t)},${pc(t + 0.6)}{opacity:1}${pc(t + 0.8)},100%{opacity:0}}\n`;
    css += kf(`kb-tick${i + 1}`, "opacity:0;transform:scale(.6)", "opacity:1;transform:none", t + 0.5, t + 0.8);
  });
  css += kf("kb-card", "opacity:0", "opacity:1", 4.8, 5.3);
  css += kf("kb-a1", OFF, ON, 5.2, 5.8);
  css += kf("kb-a2", OFF, ON, 6.6, 7.2);
  css += kf("kb-src", OFF, ON, 7.8, 8.4);
  css += kf("kb-fup", OFF, ON, 9.4, 9.9);
  css += kf("kb-next", OFF, ON, 12.2, 12.8);
  return css;
})();
import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.5-3.0s  the ask is typed, 3.2 send is pressed
   3.8, 6.0, 8.2  the request, the meeting time and the decision are marked in the email
   4.2, 6.4, 8.6  the task, the event and the document appear on the right
   15-16     fade back to the start */
export const ETA_MARK = [3.8, 6.0, 8.2];
export const ETA_OUT = [4.2, 6.4, 8.6];

export const ETA_CSS = (() => {
  let css = `.eta-cycle{animation:eta-cycle 16s infinite}
@keyframes eta-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.eta-ph{animation:eta-ph 16s infinite}
@keyframes eta-ph{0%,${pc(0.4)}{opacity:1}${pc(0.7)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.eta-type{animation:eta-type 16s infinite steps(46,end)}
@keyframes eta-type{0%,${pc(0.5)}{clip-path:inset(0 100% 0 0)}${pc(3.0)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.eta-press{animation:eta-press 16s infinite}
@keyframes eta-press{0%,${pc(3.1)}{transform:scale(1)}${pc(3.2)}{transform:scale(.88)}${pc(3.45)},100%{transform:scale(1)}}
`;
  ETA_MARK.forEach((t, i) => {
    css += kf(`eta-m${i + 1}`, "opacity:0", "opacity:1", t - 0.3, t);
  });
  ETA_OUT.forEach((t, i) => {
    css += kf(`eta-o${i + 1}`, OFF, ON, t - 0.3, t + 0.2);
  });
  return css;
})();

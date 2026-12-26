import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.4-1.4   agent name and role appear
   1.6-3.2   instructions appear line by line
   3.6       web search is switched on
   4.6       Create is pressed, the agent is saved
   5.4-7.6   the request is typed in chat with the agent mentioned
   8.0-13    the result builds: table rows, then notes
   15-16     fade back to the start */
export const CAG_CSS = (() => {
  let css = `.cag-cycle{animation:cag-cycle 16s infinite}
@keyframes cag-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.cag-type{animation:cag-type 16s infinite steps(42,end)}
@keyframes cag-type{0%,${pc(5.6)}{clip-path:inset(0 100% 0 0)}${pc(7.6)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.cag-ph{animation:cag-ph 16s infinite}
@keyframes cag-ph{0%,${pc(5.4)}{opacity:1}${pc(5.7)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.cag-knob{animation:cag-knob 16s infinite}
@keyframes cag-knob{0%,${pc(3.5)}{transform:translateX(0)}${pc(3.8)},${pc(15.3)}{transform:translateX(calc(var(--spacing)*4))}${pc(15.5)},100%{transform:translateX(0)}}
.cag-track{animation:cag-track 16s infinite}
@keyframes cag-track{0%,${pc(3.5)}{background-color:var(--muted)}${pc(3.8)},${pc(15.3)}{background-color:rgb(16 185 129)}${pc(15.5)},100%{background-color:var(--muted)}}
.cag-press{animation:cag-press 16s infinite}
@keyframes cag-press{0%,${pc(4.5)}{transform:scale(1)}${pc(4.65)}{transform:scale(.94)}${pc(4.95)},100%{transform:scale(1)}}
.cag-send{animation:cag-send 16s infinite}
@keyframes cag-send{0%,${pc(7.7)}{transform:scale(1)}${pc(7.85)}{transform:scale(.88)}${pc(8.1)},100%{transform:scale(1)}}
`;
  css += kf("cag-name", OFF, ON, 0.4, 0.8);
  css += kf("cag-role", OFF, ON, 0.8, 1.2);
  [1.6, 2.2, 2.8].forEach((t, i) => {
    css += kf(`cag-ins${i + 1}`, OFF, ON, t - 0.1, t + 0.3);
  });
  css += kf("cag-fmt", OFF, ON, 3.0, 3.4);
  css += kf("cag-saved", "opacity:0;transform:scale(.9)", "opacity:1;transform:none", 4.8, 5.2);
  css += kf("cag-chip", "opacity:0", "opacity:1", 5.3, 5.6);
  css += kf("cag-reply", OFF, ON, 8.2, 8.7);
  [9.2, 10.0, 10.8].forEach((t, i) => {
    css += kf(`cag-row${i + 1}`, OFF, ON, t - 0.2, t + 0.2);
  });
  [11.8, 12.6].forEach((t, i) => {
    css += kf(`cag-note${i + 1}`, OFF, ON, t - 0.2, t + 0.2);
  });
  return css;
})();

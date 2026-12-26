import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.4-3.4s  the skill page fills in: when to use, details, format, guidelines
   4.0-6.8   a request is typed in chat, starting with the skill mention
   7.0       send is pressed
   7.4-11.4  the answer is built section by section in the skill's format
   15-16     fade back to the start */
export const INT_SKILL_AT = [0.5, 1.2, 1.9, 2.6];
export const INT_RESULT_AT = [8.0, 9.0, 10.0, 11.0];

export const INT_CSS = (() => {
  let css = `.int-cycle{animation:int-cycle 16s infinite}
@keyframes int-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.int-ph{animation:int-ph 16s infinite}
@keyframes int-ph{0%,${pc(3.9)}{opacity:1}${pc(4.1)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.int-type{animation:int-type 16s infinite steps(64,end)}
@keyframes int-type{0%,${pc(4.0)}{clip-path:inset(0 100% 0 0)}${pc(6.8)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.int-press{animation:int-press 16s infinite}
@keyframes int-press{0%,${pc(6.9)}{transform:scale(1)}${pc(7.0)}{transform:scale(.88)}${pc(7.25)},100%{transform:scale(1)}}
`;
  INT_SKILL_AT.forEach((t, i) => {
    css += kf(`int-k${i + 1}`, OFF, ON, t, t + 0.5);
  });
  css += kf("int-reply", OFF, ON, 7.3, 7.8);
  INT_RESULT_AT.forEach((t, i) => {
    css += kf(`int-r${i + 1}`, OFF, ON, t, t + 0.5);
  });
  css += kf("int-used", "opacity:0", "opacity:1", 7.4, 7.9);
  return css;
})();

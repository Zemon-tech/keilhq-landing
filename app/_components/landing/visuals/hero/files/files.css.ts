import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";
import { FM_FILES, FM_MOUTH, FM_T0, FM_GAP, FM_FLIGHT } from "./files.data";

export const FM_CSS = (() => {
  let css = `
.fm-cycle{animation:fm-cycle 16s infinite}
@keyframes fm-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.fm-busy{animation:fm-busy 16s infinite}.fm-done{animation:fm-done 16s infinite}
@keyframes fm-busy{0%,46%{opacity:1}48%,100%{opacity:0}}
@keyframes fm-done{0%,46%{opacity:0}48%,95%{opacity:1}97%,100%{opacity:0}}
.fm-type{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;animation:fm-type 16s infinite}
@keyframes fm-type{0%,${pc(8.5)}{max-width:0}${pc(10.4)},${pc(15.2)}{max-width:calc(var(--spacing)*80)}${pc(15.6)},100%{max-width:0}}
.fm-ph{animation:fm-ph 16s infinite}
@keyframes fm-ph{0%,${pc(8.4)}{opacity:1}${pc(8.5)},${pc(15.5)}{opacity:0}${pc(15.6)},100%{opacity:1}}
.fm-think{animation:fm-think 16s infinite}
@keyframes fm-think{0%,${pc(10.5)}{opacity:0}${pc(10.7)},${pc(11.6)}{opacity:1}${pc(11.8)},100%{opacity:0}}
.fm-answer{animation:fm-answer 16s infinite}
@keyframes fm-answer{0%,${pc(11.7)}{opacity:0;transform:translateY(6px)}${pc(12.1)},${pc(15.2)}{opacity:1;transform:none}${pc(15.5)},100%{opacity:0}}
.fm-hit{animation:fm-hit 16s infinite}
@keyframes fm-hit{0%,${pc(11.9)}{background:transparent;box-shadow:none}${pc(12.3)},${pc(15.2)}{background:rgb(251 146 60 / .1);box-shadow:inset 0 0 0 1.5px rgb(251 146 60 / .6)}${pc(15.5)},100%{background:transparent;box-shadow:none}}
.fm-pulse{animation:fm-pulse 1.4s ease-in-out infinite}
@keyframes fm-pulse{0%,100%{opacity:.35}50%{opacity:1}}
`;
  FM_FILES.forEach((f, i) => {
    const t = FM_T0 + i * FM_GAP;
    const dx = FM_MOUTH.x - f.x;
    const dy = FM_MOUTH.y - f.y;
    css += `.fm-f${i}{animation:fm-f${i} 16s infinite}
@keyframes fm-f${i}{0%,${pc(t)}{opacity:1;transform:none}${pc(t + FM_FLIGHT * 0.8)}{opacity:1;transform:translate(calc(var(--spacing)*${dx}),calc(var(--spacing)*${dy})) scale(.7)}${pc(t + FM_FLIGHT)},${pc(15.3)}{opacity:0;transform:translate(calc(var(--spacing)*${dx + 6}),calc(var(--spacing)*${dy})) scale(.4)}${pc(15.4)}{opacity:0;transform:none}100%{opacity:1;transform:none}}
.fm-r${i}{animation:fm-r${i} 16s infinite}
@keyframes fm-r${i}{0%,${pc(t + FM_FLIGHT + 0.4)}{opacity:0;transform:translateX(-10px)}${pc(t + FM_FLIGHT + 0.8)},${pc(15.3)}{opacity:1;transform:none}${pc(15.5)},100%{opacity:0}}
`;
  });
  return css;
})();

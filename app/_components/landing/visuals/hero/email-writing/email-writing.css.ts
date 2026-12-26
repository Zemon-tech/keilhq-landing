import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   1.2-2.2   you ask for a reply to Maya
   3.0-5.1   Keil AI ticks off what it reads: emails, project, doc, your tone
   5.8       the reply composer opens; the draft writes in, block by block
   10.8-11.6 the facts it pulled in are marked, with their sources
   11.0      "Draft ready" in the AI panel
   15-16     fade back to the start */
export const EW_CSS = (() => {
  let css = `.ew-cycle{animation:ew-cycle 16s infinite}
@keyframes ew-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.ew-dot{animation:ew-dot 1.2s infinite}.ew-dot:nth-child(2){animation-delay:.2s}.ew-dot:nth-child(3){animation-delay:.4s}
@keyframes ew-dot{0%,100%{opacity:.25}50%{opacity:1}}
.ew-write{animation:ew-write 16s infinite}
@keyframes ew-write{0%,${pc(5.7)}{opacity:0}${pc(6.0)},${pc(10.8)}{opacity:1}${pc(11.0)},100%{opacity:0}}
`;
  css += kf("ew-hint", "opacity:1", "opacity:0", 1.0, 1.4);
  css += kf("ew-ask", OFF, ON, 1.2, 1.9);
  [3.0, 3.7, 4.4, 5.1].forEach((t, i) => {
    css += kf(`ew-s${i + 1}`, OFF, ON, t, t + 0.5);
  });
  css += kf("ew-composer", "opacity:0;transform:translateY(10px)", ON, 5.8, 6.5);
  [6.4, 7.1, 8.7, 9.9].forEach((t, i) => {
    css += kf(`ew-b${i + 1}`, "opacity:0;transform:translateY(4px)", ON, t, t + 0.6);
  });
  css += kf("ew-fact", "background:transparent", "background:rgb(56 189 248 / .16)", 10.8, 11.4);
  css += kf("ew-sup", "opacity:0", "opacity:1", 10.8, 11.4);
  css += kf("ew-sources", "opacity:0", "opacity:1", 10.9, 11.5);
  css += kf("ew-tone", "opacity:0;transform:scale(.92)", "opacity:1;transform:none", 10.9, 11.5);
  css += kf("ew-ready", OFF, ON, 11.0, 11.6);
  return css;
})();

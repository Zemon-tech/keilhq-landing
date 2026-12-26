import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0-0.6s    empty prompt box
   0.6-3.8   the ICP is typed
   4.0-4.2   send is pressed
   4.4-8.4   "Searching the web", table header appears
   5.0-7.5   six prospects appear one by one
   8.6       "6 prospects match" and Add to CRM
   9.6-10.4  Get email is pressed on the first row and the address shows
   15-16     fade back to the start */
export const PR_CSS = (() => {
  let css = `.pr-cycle{animation:pr-cycle 16s infinite}
@keyframes pr-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.pr-ph{animation:pr-ph 16s infinite}
@keyframes pr-ph{0%,${pc(0.5)}{opacity:1}${pc(0.8)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.pr-type{animation:pr-type 16s infinite steps(60,end)}
@keyframes pr-type{0%,${pc(0.6)}{clip-path:inset(0 100% 0 0)}${pc(3.8)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.pr-press{animation:pr-press 16s infinite}
@keyframes pr-press{0%,${pc(4.0)}{transform:scale(1)}${pc(4.1)}{transform:scale(.88)}${pc(4.35)},100%{transform:scale(1)}}
.pr-gp{animation:pr-gp 16s infinite}
@keyframes pr-gp{0%,${pc(9.5)}{transform:scale(1)}${pc(9.65)}{transform:scale(.92)}${pc(9.9)},100%{transform:scale(1)}}
.pr-ring{animation:pr-ring 16s infinite}
@keyframes pr-ring{0%,${pc(9.4)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(9.8)},${pc(12.5)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(13.4)},100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}
`;
  css += kf("pr-th", OFF, ON, 4.4, 4.8);
  css += `.pr-s1{animation:pr-s1 16s infinite}@keyframes pr-s1{0%,${pc(4.3)}{opacity:0}${pc(4.6)},${pc(8.3)}{opacity:1}${pc(8.6)},100%{opacity:0}}\n`;
  css += kf("pr-s2", "opacity:0", "opacity:1", 8.5, 8.9);
  for (let i = 0; i < 6; i++) css += kf(`pr-r${i + 1}`, OFF, ON, 5.0 + i * 0.5, 5.5 + i * 0.5);
  css += kf("pr-g1", "opacity:1", "opacity:0", 10.0, 10.3);
  css += kf("pr-g2", "opacity:0", "opacity:1", 10.0, 10.3);
  return css;
})();


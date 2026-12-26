import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   2.0-6.9s  seven transactions are recorded, one every 0.7s (income and expenses)
   3.9       Income total appears (both income entries are in)
   6.7       Expenses total appears
   7.2-9.6   spending by category: bars grow, largest first
   9.0       Profit appears, outlined, then "57% kept"
   15-16     fade back to the start */
export const FBK_CSS = (() => {
  let css = `.fbk-cycle{animation:fbk-cycle 16s infinite}
@keyframes fbk-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.fbk-ring{animation:fbk-ring 16s infinite}
@keyframes fbk-ring{0%,${pc(9.0)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(9.4)},${pc(12.0)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(13.0)},100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}
`;
  for (let i = 0; i < 7; i++) css += kf(`fbk-r${i + 1}`, OFF, ON, 2.0 + 0.7 * i, 2.4 + 0.7 * i);
  css += kf("fbk-v1", OFF, ON, 3.9, 4.4);
  css += kf("fbk-v2", OFF, ON, 6.7, 7.2);
  css += kf("fbk-v3", OFF, ON, 9.0, 9.5);
  css += kf("fbk-kept", OFF, ON, 9.8, 10.3);
  for (let i = 0; i < 4; i++) {
    css += kf(`fbk-b${i + 1}`, "transform:scaleX(0)", "transform:scaleX(1)", 7.4 + 0.5 * i, 8.2 + 0.5 * i);
    css += kf(`fbk-ca${i + 1}`, OFF, ON, 7.4 + 0.5 * i, 7.9 + 0.5 * i);
  }
  return css;
})();

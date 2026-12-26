import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.8-2.6   the statement file is chosen and read
   3.3-3.6   the page switches to the field mapping
   3.8-5.2   Date, Description and Amount are matched to columns
   5.0-6.7   the lines it read appear in a preview
   7.6-7.9   Import is pressed
   8.9-9.3   the imported transactions list opens
   11.2-13.0 lines are verified one by one, one stays marked for review
   15-16     fade back to the start */
export const BSI_CSS = (() => {
  let css = `.bsi-cycle{animation:bsi-cycle 16s infinite}
@keyframes bsi-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.bsi-a{animation:bsi-a 16s infinite}
@keyframes bsi-a{0%,${pc(3.0)}{opacity:1}${pc(3.3)},100%{opacity:0}}
.bsi-b{animation:bsi-b 16s infinite}
@keyframes bsi-b{0%,${pc(3.2)}{opacity:0}${pc(3.5)},${pc(8.6)}{opacity:1}${pc(8.9)},100%{opacity:0}}
.bsi-c{animation:bsi-c 16s infinite}
@keyframes bsi-c{0%,${pc(8.8)}{opacity:0}${pc(9.2)},${pc(15.3)}{opacity:1}${pc(15.5)},100%{opacity:0}}
.bsi-bar{animation:bsi-bar 16s infinite}
@keyframes bsi-bar{0%,${pc(1.3)}{width:0}${pc(2.6)},100%{width:100%}}
.bsi-press{animation:bsi-press 16s infinite}
@keyframes bsi-press{0%,${pc(7.6)}{transform:scale(1)}${pc(7.75)}{transform:scale(.94)}${pc(8.0)},100%{transform:scale(1)}}
`;
  css += kf("bsi-file", OFF, ON, 0.6, 1.0);
  css += kf("bsi-read", OFF, ON, 2.6, 2.9);
  [3.8, 4.2, 4.6].forEach((t, i) => {
    css += kf(`bsi-m${i + 1}`, OFF, ON, t, t + 0.4);
  });
  [5.0, 5.35, 5.7, 6.05, 6.4].forEach((t, i) => {
    css += kf(`bsi-r${i + 1}`, OFF, ON, t, t + 0.35);
  });
  css += kf("bsi-btn", OFF, ON, 6.8, 7.2);
  [9.4, 9.7, 10.0, 10.3, 10.6].forEach((t, i) => {
    css += kf(`bsi-c${i + 1}`, OFF, ON, t, t + 0.35);
  });
  // Lines 1, 2, 4 and 5 get verified, line 3 keeps its review flag.
  [11.2, 11.8, null, 12.4, 13.0].forEach((t, i) => {
    if (t === null) return;
    css += kf(`bsi-pv${i + 1}`, "opacity:1", "opacity:0", t, t + 0.3);
    css += kf(`bsi-vv${i + 1}`, "opacity:0", "opacity:1", t, t + 0.3);
  });
  css += kf("bsi-n1", "opacity:1", "opacity:0", 13.0, 13.3);
  css += kf("bsi-n2", "opacity:0", "opacity:1", 13.0, 13.3);
  return css;
})();

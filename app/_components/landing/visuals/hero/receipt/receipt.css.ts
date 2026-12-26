import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0-2.5s    the phone frames a paper receipt
   2.5-3s    shutter, flash
   3.4-4.4   the photo is read (scan line), then the fields tick in one by one
   6.2-6.7   Save expense is pressed, the phone shows "Expense saved"
   7.0-7.8   the expense lands at the top of the ledger, outlined
   10-10.7   the row opens to show the attached receipt
   15-16     fade back to the start */
export const RC_CSS = (() => {
  let css = `.rc-cycle{animation:rc-cycle 16s infinite}
@keyframes rc-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.rc-cam{animation:rc-cam 16s infinite}
@keyframes rc-cam{0%,${pc(3.0)}{opacity:1}${pc(3.3)},100%{opacity:0}}
.rc-flash{animation:rc-flash 16s infinite}
@keyframes rc-flash{0%,${pc(2.5)}{opacity:0}${pc(2.6)}{opacity:.95}${pc(3.0)},100%{opacity:0}}
.rc-shutter{animation:rc-shutter 16s infinite}
@keyframes rc-shutter{0%,${pc(2.4)}{transform:scale(1)}${pc(2.5)}{transform:scale(.86)}${pc(2.75)},100%{transform:scale(1)}}
.rc-rev{animation:rc-rev 16s infinite}
@keyframes rc-rev{0%,${pc(3.0)}{opacity:0}${pc(3.4)},${pc(6.6)}{opacity:1}${pc(6.9)},100%{opacity:0}}
.rc-read{animation:rc-read 16s infinite}
@keyframes rc-read{0%,${pc(3.3)}{opacity:0}${pc(3.5)},${pc(4.3)}{opacity:1}${pc(4.5)},100%{opacity:0}}
.rc-scan{animation:rc-scan 16s infinite}
@keyframes rc-scan{0%,${pc(3.4)}{top:0;opacity:0}${pc(3.5)}{top:0;opacity:1}${pc(4.3)}{top:100%;opacity:1}${pc(4.4)},100%{top:100%;opacity:0}}
.rc-press{animation:rc-press 16s infinite}
@keyframes rc-press{0%,${pc(6.2)}{transform:scale(1)}${pc(6.35)}{transform:scale(.94)}${pc(6.6)},100%{transform:scale(1)}}
.rc-saved{animation:rc-saved 16s infinite}
@keyframes rc-saved{0%,${pc(6.8)}{opacity:0;transform:scale(.96)}${pc(7.2)},${pc(15.3)}{opacity:1;transform:none}${pc(15.5)},100%{opacity:0}}
.rc-ring{animation:rc-ring 16s infinite}
@keyframes rc-ring{0%,${pc(7.4)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(7.8)},${pc(9.2)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(10.2)},100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}
`;
  [4.4, 4.8, 5.2, 5.6].forEach((t, i) => {
    css += kf(`rc-f${i + 1}`, OFF, ON, t, t + 0.4);
  });
  css += kf("rc-btn", OFF, ON, 5.8, 6.2);
  css += kf("rc-row", "grid-template-rows:0fr;opacity:0", "grid-template-rows:1fr;opacity:1", 7.0, 7.8);
  css += kf("rc-detail", "grid-template-rows:0fr;opacity:0", "grid-template-rows:1fr;opacity:1", 10.0, 10.7);
  css += kf("rc-n1", "opacity:1", "opacity:0", 7.3, 7.6);
  css += kf("rc-n2", "opacity:0", "opacity:1", 7.3, 7.6);
  return css;
})();

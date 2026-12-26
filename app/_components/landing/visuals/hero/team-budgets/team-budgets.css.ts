import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";
const CLOSED = "grid-template-rows:0fr;opacity:0";
const OPEN = "grid-template-rows:1fr;opacity:1";

/* One 16s loop:
   0-1.2s    two budgets are already listed (a project and a teammate)
   1.2-2.0   a new project budget lands in the list: Website redesign, 1,50,000
   2.6-3.4   first expense is recorded, spent and remaining update
   5.0-5.8   second expense
   7.5-8.3   third expense, the bar settles near 44%
   10-15     hold on the remaining balance
   15-16     fade back to the start */
export const PTB_CSS = (() => {
  let css = `.ptb-cycle{animation:ptb-cycle 16s infinite}
@keyframes ptb-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.ptb-bar{animation:ptb-bar 16s infinite}
@keyframes ptb-bar{0%,${pc(2.6)}{width:0%}${pc(3.2)},${pc(5.0)}{width:8%}${pc(5.6)},${pc(7.5)}{width:40%}${pc(8.1)},${pc(15.3)}{width:44.3%}${pc(15.5)},100%{width:0%}}
.ptb-ring{animation:ptb-ring 16s infinite}
@keyframes ptb-ring{0%,${pc(1.6)}{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}${pc(2.0)},${pc(2.6)}{box-shadow:0 0 0 2px rgb(56 189 248 / .55)}${pc(3.4)},100%{box-shadow:0 0 0 0 rgb(56 189 248 / 0)}}
`;
  // Number states: s0 is shown first, s1..s3 replace it as expenses are recorded.
  const win = [
    [0, 2.8],
    [2.8, 5.0],
    [5.0, 7.5],
    [7.5, 15.3],
  ];
  win.forEach(([a, b], i) => {
    if (i === 0) {
      css += `.ptb-s0{animation:ptb-s0 16s infinite}@keyframes ptb-s0{0%,${pc(b)}{opacity:1}${pc(b + 0.3)},${pc(15.5)}{opacity:0}${pc(15.7)},100%{opacity:1}}\n`;
    } else {
      const end = i === 3 ? 15.3 : b;
      css += `.ptb-s${i}{animation:ptb-s${i} 16s infinite}@keyframes ptb-s${i}{0%,${pc(a)}{opacity:0}${pc(a + 0.3)},${pc(end)}{opacity:1}${pc(end + 0.3)},100%{opacity:0}}\n`;
    }
  });
  css += kf("ptb-new", CLOSED, OPEN, 1.2, 2.0);
  css += kf("ptb-l1", CLOSED, OPEN, 2.6, 3.3);
  css += kf("ptb-l2", CLOSED, OPEN, 5.0, 5.7);
  css += kf("ptb-l3", CLOSED, OPEN, 7.5, 8.2);
  css += kf("ptb-fine", OFF, ON, 8.6, 9.2);
  return css;
})();

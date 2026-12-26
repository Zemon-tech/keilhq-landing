import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

/* Visible only between a and b, hidden otherwise */
const win = (name: string, a: number, b: number) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{opacity:0}${pc(a + 0.3)},${pc(b)}{opacity:1}${pc(b + 0.3)},100%{opacity:0}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.5-3.0s  the ticket subject is typed into the support form
   3.4       Submit is pressed
   4.0       a new row lands in the Tickets list (status New)
   6.0       triaged and given an owner
   8.0       In progress, a linked bug task appears with its GitHub issue
   10.0      the form gives way to a reply sent from the record
   12.0      status becomes Resolved
   15-16     fade back to the start */
export const STK_CSS = `.stk-cycle{animation:stk-cycle 16s infinite}
@keyframes stk-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.stk-ph{animation:stk-ph 16s infinite}
@keyframes stk-ph{0%,${pc(0.4)}{opacity:1}${pc(0.7)},${pc(15.3)}{opacity:0}${pc(15.5)},100%{opacity:1}}
.stk-type{animation:stk-type 16s infinite steps(28,end)}
@keyframes stk-type{0%,${pc(0.5)}{clip-path:inset(0 100% 0 0)}${pc(3)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.stk-press{animation:stk-press 16s infinite}
@keyframes stk-press{0%,${pc(3.3)}{transform:scale(1)}${pc(3.4)}{transform:scale(.92)}${pc(3.65)},100%{transform:scale(1)}}
.stk-form{animation:stk-form 16s infinite}
@keyframes stk-form{0%,${pc(10)}{opacity:1}${pc(10.4)},${pc(15.5)}{opacity:0}${pc(15.7)},100%{opacity:1}}
` +
  kf("stk-row", OFF, ON, 3.8, 4.3) +
  win("stk-p-new", 3.8, 6.0) +
  win("stk-p-tri", 6.0, 8.0) +
  win("stk-p-prog", 8.0, 12.0) +
  win("stk-p-res", 12.0, 15.3) +
  win("stk-dash", 3.8, 6.0) +
  kf("stk-owner", "opacity:0", "opacity:1", 6.0, 6.4) +
  kf("stk-task", OFF, ON, 8.0, 8.5) +
  kf("stk-reply", OFF, ON, 10.2, 10.7);
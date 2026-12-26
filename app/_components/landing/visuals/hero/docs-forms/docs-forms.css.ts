import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

/* Visible only between two moments, hidden before and after. */
const win = (name: string, a: number, b: number, c: number, d: number) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{opacity:0}${pc(b)},${pc(c)}{opacity:1}${pc(d)},100%{opacity:0}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.8-2.6   Harshit types a line into the shared spec (caret label shows)
   2.8-4.4   Saanvi types the next line
   4.8       the share link card appears with views and visitors
   7.0       the feedback form card appears, linked to the Feedback database
   9.0-11.0  three responses land in the database table, one by one
   13.0      each new response is moved to Triage
   15-16     fade back to the start */
export const DWF_CSS = `.dwf-cycle{animation:dwf-cycle 16s infinite}
@keyframes dwf-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.dwf-l2{animation:dwf-l2 16s infinite steps(40,end)}
@keyframes dwf-l2{0%,${pc(0.8)}{clip-path:inset(0 100% 0 0)}${pc(2.6)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
.dwf-l3{animation:dwf-l3 16s infinite steps(40,end)}
@keyframes dwf-l3{0%,${pc(2.8)}{clip-path:inset(0 100% 0 0)}${pc(4.4)},${pc(15.3)}{clip-path:inset(0 0 0 0)}${pc(15.5)},100%{clip-path:inset(0 100% 0 0)}}
${win("dwf-c2", 0.6, 0.8, 2.7, 3.0)}${win("dwf-c3", 2.6, 2.8, 4.5, 4.8)}${kf("dwf-share", OFF, ON, 4.5, 5.0)}${kf("dwf-form", OFF, ON, 6.7, 7.2)}${kf("dwf-views", "opacity:0", "opacity:1", 5.0, 5.4)}${[9.0, 10.0, 11.0]
  .map((t, i) => kf(`dwf-r${i + 1}`, "opacity:0;transform:translateY(-8px)", ON, t - 0.3, t) + win(`dwf-new${i + 1}`, t - 0.3, t, 12.8, 13.1) + kf(`dwf-tri${i + 1}`, "opacity:0", "opacity:1", 12.8, 13.1))
  .join("")}${kf("dwf-count", "opacity:0", "opacity:1", 9.0, 9.3)}`;

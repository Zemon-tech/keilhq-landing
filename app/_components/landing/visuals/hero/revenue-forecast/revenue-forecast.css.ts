import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const OFF = "opacity:0;transform:translateY(6px)";
const ON = "opacity:1;transform:none";

/* One 16s loop:
   0.8-3.4s  the six recorded months grow one by one, left to right
   3.8-4.2   the recorded total appears
   6.0-8.0   the four forecast months grow, dashed and tinted
   8.4-8.8   the forecast total appears
   10.5-11.3 the planning panel slides in
   11.6-13.0 the two planned costs tick in, then the comparison bar fills
   15-16     fade back to the start */
export const RF_CSS = (() => {
  let css = `.rf-cycle{animation:rf-cycle 16s infinite}
@keyframes rf-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
`;
  for (let i = 0; i < 10; i++) {
    const t = i < 6 ? 0.8 + i * 0.45 : 6.0 + (i - 6) * 0.5;
    css += kf(`rf-g${i}`, "transform:scaleY(0)", "transform:scaleY(1)", t, t + 0.5);
    css += kf(`rf-v${i}`, OFF, ON, t + 0.2, t + 0.6);
  }
  css += kf("rf-k1", OFF, ON, 3.8, 4.2);
  css += kf("rf-k2", OFF, ON, 8.4, 8.8);
  css += kf("rf-fc", "opacity:0", "opacity:1", 5.6, 6.0);
  css += kf("rf-plan", "opacity:0;transform:translateX(16px)", "opacity:1;transform:none", 10.5, 11.3);
  css += kf("rf-p1", OFF, ON, 11.6, 12.0);
  css += kf("rf-p2", OFF, ON, 12.1, 12.5);
  css += kf("rf-cmp", OFF, ON, 12.8, 13.2);
  css += kf("rf-fill", "transform:scaleX(0)", "transform:scaleX(1)", 12.9, 13.9);
  return css;
})();

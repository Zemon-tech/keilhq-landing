import { pc } from "@/_components/landing/visuals/hero/_shared/keyframes";

const kf = (name: string, from: string, to: string, a: number, b: number, end = 15.3) =>
  `.${name}{animation:${name} 16s infinite}@keyframes ${name}{0%,${pc(a)}{${from}}${pc(b)},${pc(end)}{${to}}${pc(end + 0.2)},100%{${from}}}\n`;

const IB_OUT_AT = [3.0, 3.35, 3.7, 4.05, 4.4];

export const IB_CSS = (() => {
  let css = `.ib-cycle{animation:ib-cycle 16s infinite}
@keyframes ib-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.ib-think{animation:ib-think 16s infinite}
@keyframes ib-think{0%,${pc(8.7)}{opacity:0}${pc(9.0)},${pc(9.9)}{opacity:1}${pc(10.1)},100%{opacity:0}}
.ib-dot{animation:ib-dot 1.2s infinite}.ib-dot:nth-child(2){animation-delay:.2s}.ib-dot:nth-child(3){animation-delay:.4s}
@keyframes ib-dot{0%,100%{opacity:.25}50%{opacity:1}}
`;
  IB_OUT_AT.forEach((t, i) => {
    css += `.ib-o${i}{animation:ib-o${i} 16s infinite}@keyframes ib-o${i}{0%,${pc(t)}{grid-template-rows:1fr;opacity:1;transform:none}${pc(t + 0.9)},${pc(15.4)}{grid-template-rows:0fr;opacity:0;transform:translateX(calc(var(--spacing)*-12))}${pc(15.5)},100%{grid-template-rows:1fr;opacity:1;transform:none}}\n`;
  });
  css += kf("ib-star", "opacity:0", "opacity:1", 5.2, 5.8);
  css += kf("ib-badge", "opacity:0;transform:scale(.85)", "opacity:1;transform:none", 4.6, 5.2);
  css += kf("ib-h1", "opacity:1", "opacity:0", 6.0, 6.4);
  css += kf("ib-h2", "opacity:0", "opacity:1", 6.0, 6.4);
  css += kf("ib-nav1", "background:var(--muted);border-color:var(--border)", "background:transparent;border-color:transparent", 6.0, 6.4);
  css += kf("ib-nav2", "background:transparent;border-color:transparent", "background:var(--muted);border-color:var(--border)", 6.0, 6.4);
  css += kf("ib-hint", "opacity:1", "opacity:0", 6.9, 7.3);
  css += kf("ib-ask", "opacity:0;transform:translateY(8px)", "opacity:1;transform:none", 7.0, 7.6);
  css += kf("ib-answer", "opacity:0;transform:translateY(6px)", "opacity:1;transform:none", 10.0, 10.6);
  css += kf("ib-hit", "background:transparent", "background:rgb(251 191 36 / .08)", 11.2, 11.7);
  css += kf("ib-flag", "opacity:0;transform:scale(.9)", "opacity:1;transform:none", 11.2, 11.7);
  css += kf("ib-dim", "opacity:1", "opacity:.45", 11.2, 11.7);
  return css;
})();

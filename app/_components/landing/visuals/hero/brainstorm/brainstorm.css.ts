

export const TB_CSS = `
.tb-cycle{animation:tb-cycle 16s infinite}
.tb-type{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;animation:tb-type 16s infinite}
.tb-caret{animation:tb-caret 16s infinite}
.tb-shashi{animation:tb-shashi 16s infinite}
.tb-sel{animation:tb-sel 16s infinite}
.tb-ask{animation:tb-ask 16s infinite}
.tb-think{animation:tb-think 16s infinite}
.tb-reply{animation:tb-reply 16s infinite}
.tb-open{display:grid;animation:tb-open 16s infinite}
.tb-ring{animation:tb-ring 16s infinite}
.tb-actions{animation:tb-actions 16s infinite}
.tb-accepted{animation:tb-accepted 16s infinite}
.tb-you{animation:tb-you 16s infinite}
.tb-press{animation:tb-press 16s infinite}
.tb-dot{animation:tb-dot 1.2s infinite}
.tb-dot:nth-child(2){animation-delay:.2s}.tb-dot:nth-child(3){animation-delay:.4s}
@keyframes tb-cycle{0%,95%{opacity:1}97.5%,98.5%{opacity:0}100%{opacity:1}}
@keyframes tb-type{0%,9%{max-width:0}31%,100%{max-width:calc(var(--spacing)*90)}}
@keyframes tb-caret{0%,5%{opacity:0}7%,95%{opacity:1}97%,100%{opacity:0}}
@keyframes tb-shashi{0%,18%{opacity:0;transform:translate(calc(var(--spacing)*40),calc(var(--spacing)*24))}22%{opacity:1}30%,95%{opacity:1;transform:none}97%,100%{opacity:0}}
@keyframes tb-sel{0%,31%{background:transparent}36%,95%{background:rgb(251 191 36 / .22)}97%,100%{background:transparent}}
@keyframes tb-ask{0%,37%{opacity:0;transform:translateY(8px)}41%,95%{opacity:1;transform:none}97%,100%{opacity:0}}
@keyframes tb-think{0%,44%{opacity:0}47%,54%{opacity:1}57%,100%{opacity:0}}
@keyframes tb-reply{0%,56%{opacity:0;transform:translateY(6px)}60%,95%{opacity:1;transform:none}97%,100%{opacity:0}}
@keyframes tb-open{0%,59%{grid-template-rows:0fr;opacity:0}66%,95%{grid-template-rows:1fr;opacity:1}97%,100%{grid-template-rows:0fr;opacity:0}}
@keyframes tb-ring{0%,77%{border-color:rgb(251 146 60 / .7);box-shadow:0 0 0 4px rgb(251 146 60 / .15)}81%,100%{border-color:transparent;box-shadow:none}}
@keyframes tb-actions{0%,78%{opacity:1}80%,100%{opacity:0}}
@keyframes tb-accepted{0%,79%{opacity:0}82%,95%{opacity:1}97%,100%{opacity:0}}
@keyframes tb-you{0%,66%{opacity:0;transform:translate(calc(var(--spacing)*-50),calc(var(--spacing)*30))}69%{opacity:1}75%,86%{opacity:1;transform:none}90%,100%{opacity:0;transform:none}}
@keyframes tb-press{0%,75%{transform:none}76.5%{transform:scale(.92)}78%,100%{transform:none}}
@keyframes tb-dot{0%,100%{opacity:.25}50%{opacity:1}}
`;

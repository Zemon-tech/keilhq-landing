

export const DS_CSS = `
.ds-cycle{animation:ds-cycle 14s infinite}
.ds-user{animation:ds-user 14s infinite}
.ds-think{animation:ds-think 14s infinite}
.ds-answer{animation:ds-answer 14s infinite}
.ds-call{animation:ds-call 14s infinite}

.ds-blog{animation:ds-blog 14s infinite}

.ds-roadmap{animation:ds-roadmap 14s infinite}
.ds-proposal{animation:ds-proposal 14s infinite}
.ds-tomorrow{animation:ds-tomorrow 14s infinite}
.ds-old-call{animation:ds-old-call 14s infinite}
.ds-new-call{animation:ds-new-call 14s infinite}
.ds-old-blog{animation:ds-old-blog 14s infinite}
.ds-new-blog{animation:ds-new-blog 14s infinite}
.ds-dot{animation:ds-dot 1.2s infinite}
.ds-dot:nth-child(2){animation-delay:.2s}.ds-dot:nth-child(3){animation-delay:.4s}
@keyframes ds-cycle{0%,92%{opacity:1}95%,96%{opacity:0}100%{opacity:1}}
@keyframes ds-user{0%,14%{opacity:0;transform:translateY(8px)}18%,94%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-think{0%,26%{opacity:0}29%,43%{opacity:1}46%,100%{opacity:0}}
@keyframes ds-answer{0%,46%{opacity:0;transform:translateY(6px)}50%,94%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-call{0%,47%{height:calc(var(--h)*1.5 - 4px)}53%,95%{height:calc(var(--h)*2 - 4px)}96%,100%{height:calc(var(--h)*1.5 - 4px)}}

@keyframes ds-blog{0%,49%{transform:none}57%,95%{transform:translateY(calc(var(--h)*4))}96%,100%{transform:none}}

@keyframes ds-roadmap{0%,48%{opacity:1;transform:none}55%,95%{opacity:0;transform:translateX(24px)}96%,100%{opacity:1;transform:none}}
@keyframes ds-proposal{0%,54%{opacity:0;transform:scale(.97)}60%,95%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-tomorrow{0%,55%{opacity:0;transform:translateY(6px)}60%,95%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-old-call{0%,50%{opacity:1}51%,95%{opacity:0}96%,100%{opacity:1}}
@keyframes ds-new-call{0%,50%{opacity:0}51%,95%{opacity:1}96%,100%{opacity:0}}
@keyframes ds-old-blog{0%,53%{opacity:1}54%,95%{opacity:0}96%,100%{opacity:1}}
@keyframes ds-new-blog{0%,53%{opacity:0}54%,95%{opacity:1}96%,100%{opacity:0}}
@keyframes ds-dot{0%,100%{opacity:.25}50%{opacity:1}}

`;

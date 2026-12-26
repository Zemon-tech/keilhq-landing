

export const MC_CSS = `
@property --mc-s{syntax:'<integer>';initial-value:12;inherits:false}
.mc-a{animation:mc-a 18s infinite}
.mc-b{animation:mc-b 18s infinite}
.mc-stop{animation:mc-stop 18s infinite}
.mc-rec{animation:mc-rec 1.2s infinite}
.mc-wave{animation:mc-wave .9s ease-in-out infinite alternate;transform-origin:center}
.mc-speak{animation:mc-speak 6s infinite;opacity:0}
.mc-time::after{animation:mc-time 18s linear infinite;counter-reset:mcs var(--mc-s);content:counter(mcs,decimal-leading-zero)}
.mc-tab{animation:mc-tab 18s infinite}
.mc-p1{animation:mc-p1 18s infinite}
.mc-p2{animation:mc-p2 18s infinite}
.mc-p3{animation:mc-p3 18s infinite}
.mc-t1{animation:mc-t1 18s infinite}
.mc-t2{animation:mc-t2 18s infinite}
.mc-t3{animation:mc-t3 18s infinite}
.mc-s1{animation:mc-s1 18s infinite}
.mc-s2{animation:mc-s2 18s infinite}
.mc-s3{animation:mc-s3 18s infinite}
.mc-s4{animation:mc-s4 18s infinite}
.mc-i1{animation:mc-i1 18s infinite}
.mc-i2{animation:mc-i2 18s infinite}
.mc-i3{animation:mc-i3 18s infinite}
@keyframes mc-a{0%,40%{opacity:1}44%,96%{opacity:0}100%{opacity:1}}
@keyframes mc-b{0%,42%{opacity:0}46%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes mc-stop{0%,32%{opacity:0;transform:translate(-50%,8px)}35%,42%{opacity:1;transform:translate(-50%,0)}45%,100%{opacity:0}}
@keyframes mc-rec{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes mc-wave{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
@keyframes mc-speak{0%,3%{opacity:0}8%,27%{opacity:1}32%,100%{opacity:0}}
@keyframes mc-time{0%{--mc-s:12}38%,100%{--mc-s:19}}
@keyframes mc-tab{0%,60%{transform:translateX(0)}63%,72%{transform:translateX(100%)}75%,100%{transform:translateX(200%)}}
@keyframes mc-t1{0%,60%{color:var(--foreground)}63%,100%{color:var(--muted-foreground)}}
@keyframes mc-t2{0%,60%{color:var(--muted-foreground)}63%,72%{color:var(--foreground)}75%,100%{color:var(--muted-foreground)}}
@keyframes mc-t3{0%,72%{color:var(--muted-foreground)}75%,100%{color:var(--foreground)}}
@keyframes mc-p1{0%,60%{opacity:1}62%,100%{opacity:0}}
@keyframes mc-p2{0%,61%{opacity:0;transform:translateY(6px)}64%,72%{opacity:1;transform:none}74%,100%{opacity:0}}
@keyframes mc-p3{0%,73%{opacity:0}76%,100%{opacity:1}}
@keyframes mc-s1{0%,46%{opacity:.25}49%,100%{opacity:1}}
@keyframes mc-s2{0%,49%{opacity:.25}52%,100%{opacity:1}}
@keyframes mc-s3{0%,61%{opacity:.25}64%,100%{opacity:1}}
@keyframes mc-s4{0%,74%{opacity:.25}77%,100%{opacity:1}}
@keyframes mc-i1{0%,76%{opacity:0;transform:translateY(8px)}79%,100%{opacity:1;transform:none}}
@keyframes mc-i2{0%,78%{opacity:0;transform:translateY(8px)}81%,100%{opacity:1;transform:none}}
@keyframes mc-i3{0%,80%{opacity:0;transform:translateY(8px)}83%,100%{opacity:1;transform:none}}
`;

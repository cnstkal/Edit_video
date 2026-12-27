/* 앱 전환기 67~73 · 화면 전환 74~80 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,P,L,T,G,clip,rr,cir,shade,txt,tw,touch,press}=K,{F,mid}=FID,{SW,SH,SR,scr,wall,lockui,APPS,an,skin,icon,pos,appscr,zoom,home,etop,spot,W}=HM;
const Z=[SW,SH],D={ond:1},Bx=[620,760],MX=310,MY=400,CS=.69,ORD=[3,8,1,5,11];
/* 카드 하나. (x,y)=중심, s=배율, nm 이름 투명도, v 뒤 카드의 흐린 막 */
const card=(i,x,y,s,o)=>{o=o||{};G({a:o.a},()=>{shade(26,8,`rgba(0,0,0,${o.sh==null?.22:o.sh})`,()=>rr(x-SW*s/2,y-SH*s/2,SW*s,SH*s,SR*s,'#888'));G({dx:x-SW*s/2,dy:y-SH*s/2,s,x:0,y:0},()=>{scr(()=>{appscr(i);if(o.v)rr(-2,-2,SW+4,SH+4,0,O.dark?`rgba(0,0,0,${.35*o.v})`:`rgba(214,214,222,${.5*o.v})`)});});const h=o.hd==null?1:o.hd;G({a:h},()=>{const X=x-SW*s/2+34,Y=y-SH*s/2-22;skin(i,X,Y,29,0);G({a:o.nm},()=>txt(an(i),X+23,Y+6,16.5,600,W))})})};
/* 카드 배열(문서 그림 기준): 오른쪽 카드가 위에 겹치고, 왼쪽 카드는 조금씩만 보이며 뒤로 물러남 */
const off=d=>d>=0?222*d+18*d*Math.min(1,d):-118*(1-Math.exp(.95*d));
const deck=(p,o)=>{o=o||{};const list=o.list||ORD.map((i,j)=>[i,j]);list.slice().sort((a,b)=>b[1]-a[1]).forEach(q=>{const d=p-q[1],n=clamp(-d,0,3);if(d>2.2||d<-3.5)return;const s=CS*(1-.055*Math.min(1.6,n))*(o.s||1);card(q[0],MX+off(d)*(o.sp==null?1:o.sp)+(q[3]||0),MY+(q[2]||0),s,{nm:clamp(1-Math.abs(d)*1.6,0,1),v:clamp(n,0,1),a:(q[4]==null?1:q[4])*(d<-2.5?clamp(d+3.5,0,1):1)*(o.a==null?1:o.a),hd:o.hd})})};
/* d = p - 순번: 순번이 클수록 예전 앱(왼쪽 뒤) */
const pickCard=(t,a,p)=>{const k=S(t,a,.5,.88),q=clamp(k,0,1),j=Math.round(p),L1=ORD.map((i,n)=>[i,n]).filter(z=>z[1]!==j);deck(p,{list:L1.map(z=>[z[0],z[1],0,(z[1]<j?1:-1)*260*q,1-q]),hd:1-q});card(ORD[j],MX,lerp(MY,380,k),lerp(CS,.89,k)*(1-.02*press(t,a-.2)),{hd:1-q*2,nm:1,sh:.22*(1-q)})};
/* j번째를 위로 밀어 종료: u 올라간 정도, 그 뒤 카드가 k만큼 앞으로 */
/* 앱 전환 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(12,67,'app_switcher_open','앱 전환 1',Bx,3,'앱 화면, 앱 카드, 앱 아이콘과 이름|아래에서 쓸어올림 → 화면이 카드로 작아짐 → 가운데서 멈추면 뒤에 있던 앱 카드가 왼쪽에서 나타남|앱 화면|앱 카드 배열','5',t=>{switch((K.O.opt||{})['jn_app_switcher_open']){
case 'app_switcher_layout':{const k=S(t,.25,.65,.8);deck(1,{sp:clamp(k,0,1.1),s:lerp(.94,1,k),hd:clamp(k*2-1,0,1)});break}
case 'app_switcher_card_swipe':{const p=S(t,.5,.65,.9)+S(t,2.1,.65,.9);deck(p);touch(lerp(200,430,E(t,.45,.4)),420,IO(t,.35,.85,.15));touch(lerp(200,430,E(t,2.05,.4)),420,IO(t,1.95,2.45,.15));break}
case 'app_switcher_card_select':{touch(MX,420,IO(t,.4,.75,.2));pickCard(t,.8,1);break}
case 'app_switcher_card_dismiss':{const u=.18*E(t,.45,.35)+S(t,.85,.4,1),k=S(t,1,.55,.86);deck(0,{list:ORD.map((i,j)=>j===0?[i,0,-u*760,0,1-E(t,1,.2)]:[i,j-k,0])});touch(MX,lerp(470,230,E(t,.45,.55)),IO(t,.35,1,.15));break}
case 'app_switcher_card_dismiss_multi':{const A=[.6,1.9,3.2],k=A.map(a=>S(t,a+.2,.5,.86));deck(0,{list:ORD.map((i,j)=>{let q=j;k.forEach((v,n)=>{if(n<j)q-=v});return j<3?[i,Math.max(q,t>A[j]?0:q),-S(t,A[j],.42,1)*760,0,1-E(t,A[j]+.18,.18)]:[i,q]})});A.forEach(a=>touch(MX,lerp(470,230,E(t,a-.15,.35)),IO(t,a-.25,a+.2,.15)));break}
case 'app_switcher_close':{const e=E(t,.75,.35),k=S(t,.95,.55,.84);touch(MX,735,IO(t,.4,.75,.2));if(e<1)deck(1,{a:1-e,s:1-.16*e,sp:1-.2*e});if(t>.95)G({a:k*1.6,s:lerp(1.35,1,k),x:MX,y:MY},()=>{for(let i=0;i<16;i++){const p=pos(i,MY-150);icon(i,p[0]+113.5,p[1])}});break}
default:{const g=E(t,.35,.8),k=S(t,1.3,.5,.84),s=lerp(1,.72,g),c=lerp(s,CS,k);touch(MX,lerp(770,470,g),IO(t,.25,1.45,.2));if(t>1.2)deck(0,{list:ORD.slice(1).map((i,j)=>[i,j+1]),sp:lerp(.2,1,k),a:clamp(k*1.6,0,1)});card(ORD[0],MX,MY+lerp(0,-30,g)*(1-k),c*lerp(.89,1,E(s<1?1-s:0,0,.28)),{hd:clamp(k*2-1,0,1),nm:1});}}},K.one('jn_app_switcher_open',['app_switcher_open','app_switcher_layout','app_switcher_card_swipe','app_switcher_card_select','app_switcher_card_dismiss','app_switcher_card_dismiss_multi','app_switcher_close'],[D,
 D,
 D,
 D,
 D,
 D,
 D]));
K.acts('jn_app_switcher_open',[['app_switcher_open','앱 전환기 진입'],['app_switcher_layout','앱 카드 배열'],['app_switcher_card_swipe','앱 카드 좌우 이동'],['app_switcher_card_select','앱 카드 선택'],['app_switcher_card_dismiss','앱 카드 종료'],['app_switcher_card_dismiss_multi','여러 앱 카드 종료'],['app_switcher_close','앱 전환기 종료']],{'app_switcher_open':{dur:3,parts:null,box:[620,760],spec:{"el":"앱 화면, 앱 카드, 앱 아이콘과 이름","steps":"아래에서 쓸어올림 → 화면이 카드로 작아짐 → 가운데서 멈추면 뒤에 있던 앱 카드가 왼쪽에서 나타남","enter":"앱 화면","hold":"","exit":"앱 카드 배열"},rl:null,ond:1,poster:null,k:[]},
'app_switcher_layout':{dur:2.4,parts:null,box:[620,760],spec:{"el":"앱 카드 4장, 앱 아이콘과 이름","steps":"겹쳐 있던 카드가 좌우로 펼쳐짐 → 가운데 카드만 또렷하고 양옆은 일부만 보임","enter":"한데 겹친 카드","hold":"","exit":"펼쳐진 카드 배열"},rl:null,ond:1,poster:null,k:[]},
'app_switcher_card_swipe':{dur:4,parts:null,box:[620,760],spec:{"el":"앱 카드 5장, 앱 아이콘과 이름","steps":"오른쪽으로 쓸면 예전 앱이 가운데로 옴 → 한 번 더 → 가운데에 정렬","enter":"첫 번째 앱이 가운데","hold":"","exit":"세 번째 앱이 가운데"},rl:null,ond:1,poster:null,k:[]},
'app_switcher_card_select':{dur:2.6,parts:null,box:[620,760],spec:{"el":"앱 카드, 앱 화면","steps":"가운데 카드를 누름 → 카드가 커지며 앱 화면이 됨 → 나머지 카드는 양옆으로 물러남","enter":"앱 카드 배열","hold":"","exit":"앱 화면"},rl:null,ond:1,poster:null,k:[]},
'app_switcher_card_dismiss':{dur:3,parts:null,box:[620,760],spec:{"el":"앱 카드 4장","steps":"카드를 위로 밀어 올림 → 화면 위로 빠져나가며 사라짐 → 남은 카드가 빈자리를 채움","enter":"앱 카드 배열","hold":"","exit":"한 장 줄어든 배열"},rl:null,ond:1,poster:null,k:[]},
'app_switcher_card_dismiss_multi':{dur:5,parts:null,box:[620,760],spec:{"el":"앱 카드 5장","steps":"카드를 차례로 위로 밀어 사라지게 함 → 한 장 사라질 때마다 다음 카드가 가운데로","enter":"앱 카드 5장","hold":"","exit":"앱 카드 2장"},rl:null,ond:1,poster:null,k:[]},
'app_switcher_close':{dur:2.8,parts:null,box:[620,760],spec:{"el":"앱 카드, 홈 화면 앱 아이콘","steps":"카드 바깥을 누름 → 카드가 작아지며 물러남 → 홈 화면 아이콘이 등장","enter":"앱 카드 배열","hold":"","exit":"홈 화면 아이콘"},rl:null,ond:1,poster:null,k:[]}});
/* ── 13 화면 전환 ── */
const H=(t,o)=>home(Object.assign({t},o)),iP=pos(9,300);
/* 앱 전환 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(13,74,'transition_home_to_app','앱 전환 2',Z,2.4,'홈 화면 전체, 앱 화면|아이콘을 누름 → 아이콘 자리에서 앱 화면이 커짐 → 뒤의 홈 화면은 살짝 작아지며 어두워짐|홈 화면|앱 화면','4b',t=>{switch((K.O.opt||{})['jn_transition_home_to_app']){
case 'transition_app_to_home':{const g=E(t,.35,.4),k=Math.max(0,1-.2*g-.8*S(t,.85,.55,.9)),q=clamp(k,0,1);scr(()=>{wall(0);G({s:1-.1*q,x:SW/2,y:SH/2},()=>H(t,{skip:k>.004?9:-1}));rr(-2,-2,SW+4,SH+4,0,`rgba(0,0,0,${.35*q})`);if(k>.004)zoom(k,9,iP[0],iP[1],62)});touch(SW/2,lerp(840,600,g),IO(t,.25,.85,.15));break}
case 'transition_home_to_spotlight':{const g=E(t,.4,.35),k=S(t,.75,.5,.88)-S(t,2.9,.5,.9),q=clamp(k,0,1);scr(()=>{wall(0);const d=clamp((t<2.9?.25*g:0)+k,0,1);G({a:1-d,dy:80*d,s:1-.06*d,x:SW/2,y:SH/2},()=>H(t));rr(-2,-2,SW+4,SH+4,0,`rgba(0,0,0,${.22*q})`);if(k>.003)G({dy:60},()=>spot(q,'',t,{ky:524,sug:1}))});touch(200,lerp(300,480,g),IO(t,.3,.85,.15));touch(200,lerp(480,280,E(t,2.65,.4)),IO(t,2.55,3.05,.15));break}
case 'transition_home_edit_enter':{const j=S(t,.95,.35,.75);scr(()=>{wall(0);H(t,{jk:j});etop(j,0,0,22)});touch(SW/2,690,IO(t,.3,1.05,.2));break}
case 'transition_home_edit_exit':{const j=1-S(t,1.1,.3,1);scr(()=>{wall(0);H(t,{jk:clamp(j,0,1)});etop(clamp(j,0,1),0,press(t,.85),22)});touch(SW-53,41,IO(t,.6,.95,.2));break}
case 'transition_lock_to_home':{const g=.16*E(t,.4,.35),u=t<.8?g:lerp(.16,1.05,S(t,.8,.6,1)),k=S(t,.85,.65,.86);scr(()=>{wall(0);rr(-2,-2,SW+4,SH+4,0,`rgba(0,0,0,${.2*(1-clamp(k,0,1))})`);if(t>.85)H(t,{k});if(u<1.04)G({dy:-SH*u},()=>shade(30,6,'rgba(0,0,0,.4)',()=>scr(()=>{wall(3);lockui({})})))});touch(SW/2,lerp(830,560,E(t,.4,.5)),IO(t,.3,.9,.15));break}
case 'transition_switcher_to_app':{const k=S(t,.8,.5,.9),q=clamp(k,0,1);scr(()=>{G({s:1.06,x:SW/2,y:SH/2},()=>wall(0));rr(-2,-2,SW+4,SH+4,0,'rgba(0,0,0,.2)');G({dx:SW/2-MX,dy:SH/2-MY-6},()=>{const L1=ORD.map((i,n)=>[i,n]).filter(z=>z[1]!==1);deck(1,{list:L1.map(z=>[z[0],z[1],0,(z[1]<1?1:-1)*200*q,1-q]),hd:1-q})});card(ORD[1],SW/2,lerp(SH/2-6,SH/2,k),lerp(CS,1,k)*(1-.02*press(t,.6)),{hd:1-q*2,nm:1})});touch(SW/2,450,IO(t,.4,.75,.2));break}
default:{const k=S(t,.6,.52,.88),q=clamp(k,0,1);scr(()=>{wall(0);G({s:1-.1*q,x:SW/2,y:SH/2},()=>H(t,{skip:t>.6?9:-1}));rr(-2,-2,SW+4,SH+4,0,`rgba(0,0,0,${.35*q})`);if(t>.6)zoom(k,9,iP[0],iP[1],62);else icon(9,iP[0],iP[1],{dim:press(t,.35),l:0})});touch(iP[0],iP[1],IO(t,.2,.55,.2));}}},K.one('jn_transition_home_to_app',['transition_home_to_app','transition_app_to_home','transition_home_to_spotlight','transition_home_edit_enter','transition_home_edit_exit','transition_lock_to_home','transition_switcher_to_app'],[null,
 null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_transition_home_to_app',[['transition_home_to_app','홈 화면에서 앱으로 확대'],['transition_app_to_home','앱에서 홈 화면으로 축소'],['transition_home_to_spotlight','홈 화면과 Spotlight 전환'],['transition_home_edit_enter','홈 화면 편집 진입'],['transition_home_edit_exit','홈 화면 편집 종료'],['transition_lock_to_home','잠금 화면에서 홈 화면 전환'],['transition_switcher_to_app','앱 전환기에서 앱 전환']],{'transition_home_to_app':{dur:2.4,parts:null,box:[393,852],spec:{"el":"홈 화면 전체, 앱 화면","steps":"아이콘을 누름 → 아이콘 자리에서 앱 화면이 커짐 → 뒤의 홈 화면은 살짝 작아지며 어두워짐","enter":"홈 화면","hold":"","exit":"앱 화면"},rl:null,ond:null,poster:null,k:[]},
'transition_app_to_home':{dur:2.6,parts:null,box:[393,852],spec:{"el":"앱 화면, 홈 화면 전체","steps":"앱 화면이 아래에서 끌려 올라오며 작아짐 → 아이콘 자리로 들어감 → 홈 화면이 제자리로","enter":"앱 화면","hold":"","exit":"홈 화면"},rl:null,ond:null,poster:null,k:[]},
'transition_home_to_spotlight':{dur:4.2,parts:null,box:[393,852],spec:{"el":"홈 화면 전체, 검색 칸, 키보드","steps":"홈 화면이 아래로 끌려 내려가며 옅어짐 → 검색 화면 등장 → 위로 쓸면 되돌아옴","enter":"홈 화면","hold":"","exit":"홈 화면"},rl:null,ond:null,poster:null,k:[]},
'transition_home_edit_enter':{dur:3,parts:null,box:[393,852],spec:{"el":"홈 화면 전체, − 표시, 편집·완료 버튼","steps":"배경을 길게 누름 → 아이콘과 위젯이 흔들리기 시작 → − 표시와 위쪽 버튼 등장","enter":"홈 화면","hold":"","exit":"편집 상태"},rl:null,ond:null,poster:null,k:[]},
'transition_home_edit_exit':{dur:2.6,parts:null,box:[393,852],spec:{"el":"홈 화면 전체, − 표시, 편집·완료 버튼","steps":"완료 누름 → 흔들림이 멈춤 → − 표시와 버튼이 사라짐","enter":"편집 상태","hold":"","exit":"홈 화면"},rl:null,ond:null,poster:null,k:[]},
'transition_lock_to_home':{dur:2.8,parts:null,box:[393,852],spec:{"el":"잠금 화면 층, 홈 화면 층","steps":"아래에서 쓸어올림 → 잠금 화면이 위로 밀려 올라감 → 그 아래 홈 화면 아이콘이 모여들며 등장","enter":"잠금 화면","hold":"","exit":"홈 화면"},rl:null,ond:null,poster:null,k:[]},
'transition_switcher_to_app':{dur:2.6,parts:null,box:[393,852],spec:{"el":"배경, 앱 카드, 앱 화면","steps":"카드를 누름 → 카드가 화면 전체로 커짐 → 배경과 다른 카드는 가려짐","enter":"앱 전환기","hold":"","exit":"앱 화면"},rl:null,ond:null,poster:null,k:[]}});
})();

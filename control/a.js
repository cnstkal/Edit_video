/* 01~57 열고 닫기 · 토글 · 막대 · 연결 · 음악 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,rr,cir,line,clip,txt,ic,touch,press}=K,{mid,check}=FID,{W,S0,PT,M2,BL,GR,Z,BB,MB,GY,px,py,F,mat,panel,I,ctl,pop,conn,CON,mus,slider,focus,blur,back,FAV,fav,top,dots,grid6,NM,list,menu,spin}=CC,PI=Math.PI;
const R={raw:1},RL={raw:1,lit:1},FO=(m,d)=>({raw:1,parts:[m,d]});
/* 등장: 위쪽 묶음부터 차례로 내려오며 커짐 */
const sg=(t,a,out)=>(i,q)=>S(t,a+q[2]*.035+q[1]*.018,.52,.8)-(out==null?0:S(t,out,.42,.96));
/* ── 01 열고 닫기 ── */
/* 열고 닫기 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,1,'center-swipe-open','열고 닫기 1',Z,2.8,'홈 화면, 흐린 배경, 제어 버튼 전체|화면 오른쪽 위 모서리를 쓸어내림 → 배경이 흐려지며 버튼들이 손가락을 따라 내려옴 → 튕기며 자리 잡음|홈 화면|제어 센터',1,t=>{switch((K.O.opt||{})['jn_control-center-swipe-open']){
case 'control-center-close-to-app':{const g=E(t,.35,.3),u=clamp(S(t,.6,.5,1),0,1);back(1-u,{app:8});fav((i,q)=>1-clamp(S(t,.6+(5-q[2])*.02,.38,1),0,1),{mus:{on:0,n:0},y:-40*g*(1-u)});G({a:1-u},()=>{top(1);dots(0)});touch(196,lerp(830,560,g),IO(t,.25,.65,.12));break}
case 'control-center-background':{return back(E(t,.3,.55)-E(t,2.550,.45));break}
default:{const g=E(t,.35,.45),k=.35*g+.65*S(t,.75,.5,.88);back(clamp(k,0,1));top(clamp(k*1.500-.5,0,1));if(t>.4)fav((i,q)=>.3*g+.7*S(t,.62+q[2]*.03+q[1]*.012,.52,.8),{mus:{on:0,n:0},dy:-90});dots(0,{x:373+20*(1-clamp(k,0,1)),l:k>.5?undefined:[]});touch(lerp(352,322,g),lerp(16,330,g),IO(t,.2,.85,.15));}}},K.one('jn_control-center-swipe-open',['control-center-swipe-open','control-center-close-to-app','control-center-background'],[RL,
 RL,
 {raw:1,lit:1,parts:[.9,2.500]}]));
K.acts('jn_control-center-swipe-open',[['control-center-swipe-open','오른쪽 위에서 쓸어내려 열기'],['control-center-close-to-app','닫고 원래 앱으로 돌아가기'],['control-center-background','배경 흐려짐과 어두워짐']],{'control-center-swipe-open':{dur:2.8,parts:null,box:[393,852],spec:{"el":"홈 화면, 흐린 배경, 제어 버튼 전체","steps":"화면 오른쪽 위 모서리를 쓸어내림 → 배경이 흐려지며 버튼들이 손가락을 따라 내려옴 → 튕기며 자리 잡음","enter":"홈 화면","hold":"","exit":"제어 센터"},rl:null,ond:0,poster:null,k:[]},
'control-center-close-to-app':{dur:2.4,parts:null,box:[393,852],spec:{"el":"앱 화면, 흐린 배경, 제어 버튼 전체","steps":"아래에서 쓸어올림 → 버튼이 위로 사라짐 → 흐린 배경이 또렷해지며 쓰던 앱이 나타남","enter":"앱 위의 제어 센터","hold":"","exit":"앱 화면"},rl:null,ond:0,poster:null,k:[]},
'control-center-background':{dur:3.4,parts:[0.9,2.5],box:[393,852],spec:{"el":"배경만 (버튼 없음)","steps":"홈 화면이 점점 흐려지면서 어두워짐 → 유지 → 다시 또렷해짐","enter":"또렷한 홈 화면","hold":"","exit":"또렷한 홈 화면"},rl:null,ond:0,poster:null,k:[]}});
F(1,6,'center-glass','반투명 유리 효과',[340,340],4.400,'유리 버튼 네 가지, 뒤에서 움직이는 색 배경|유리 판 뒤로 흐린 색이 지나가며 비침 → 테두리 빛은 그대로 유지|유리 버튼|유리 버튼',2,t=>{clip(0,0,340,340,48,()=>{K.rr(0,0,340,340,0,K.grad(0,0,340,340,['#2a2320','#4b3f3a']));[['#2f7de0',60,80],['#34c759',90,250],['#ff375f',280,90],['#ffb020',250,260]].forEach((q,i)=>cir(q[1]+40*Math.sin(t*1.400+i*1.700),q[2]+34*Math.cos(t*1.100+i*2),58,q[0]));blur(1)});G({s:1.050,x:170,y:170},()=>{mat(12,12,M2,M2,38);mat(178,12,68,68,34);mat(262,12,68,151,34);mat(178,95,68,68,34);mat(12,178,M2,68,34);mat(178,178,M2,M2,38);mat(12,262,68,68,34);mat(95,262,68,68,34)})},{lit:1});
/* 열고 닫기 3: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,3,'center-close','열고 닫기 3',Z,2,'제어 버튼 전체 (배경 투명)|아래에서 쓸어올림 → 버튼들이 위로 올라가며 작아지고 옅어짐|제어 센터|아무것도 없음',1,t=>{switch((K.O.opt||{})['jn_control-center-close']){
case 'control-center-panel':{return [0,1].forEach(i=>{const k=K.en(S,t,.15,i*.05,.52,.78)-S(t,2.650+i*.03,.42,1);G({a:clamp(k*1.600,0,1),s:lerp(.7,1,k),x:i?258:82,y:85,dy:(1-k)*-46},()=>i?mus(182,9,{on:0}):conn(9,9))});break}
default:{const g=E(t,.35,.3),u=S(t,.6,.42,1);touch(196,lerp(830,560,g),IO(t,.25,.65,.12));fav((i,q)=>1-clamp(S(t,.6+(5-q[2])*.02,.38,1),0,1),{mus:{on:0,n:0},y:-40*g*(1-u)});G({a:1-u},()=>{top(1);dots(0)});}}},K.one('jn_control-center-close',['control-center-close','control-center-panel'],[{raw:1,own:1,parts:[.35,.6]},
 {raw:1,own:1,parts:[.9,2.600]}]));
K.acts('jn_control-center-close',[['control-center-close','제어 센터 닫기'],['control-center-panel','제어 센터 묶음의 등장과 퇴장']],{'control-center-close':{dur:2,parts:[0.35,0.6],box:[393,852],spec:{"el":"제어 버튼 전체 (배경 투명)","steps":"아래에서 쓸어올림 → 버튼들이 위로 올라가며 작아지고 옅어짐","enter":"제어 센터","hold":"","exit":"아무것도 없음"},rl:null,ond:1,poster:null,k:[]},
'control-center-panel':{dur:3.4,parts:[0.9,2.6],box:[340,170],spec:{"el":"연결 묶음, 음악 묶음","steps":"두 판이 위에서 내려오며 커짐 → 유지 → 위로 올라가며 사라짐","enter":"아무것도 없음","hold":"","exit":"아무것도 없음"},rl:null,ond:1,poster:null,k:[]}});
/* 열고 닫기 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,2,'center-open','열고 닫기 2',Z,2.200,'제어 버튼 전체, 위쪽 버튼, 쪽 표시 (배경 투명)|위에 있는 버튼부터 차례로 내려오며 커짐 → 살짝 튕기며 정착|아무것도 없음|제어 센터',1,t=>{switch((K.O.opt||{})['jn_control-center-open']){
case 'control-center-scroll':{const y=-120*E(t,.4,.5)*(1-S(t,1.050,.55,.72))+70*E(t,2.200,.4)*(1-S(t,2.700,.55,.72));fav(1,{mus:{on:0},y});G({a:1},()=>{top(1,y*.25);dots(0)});touch(200,t<1.500?lerp(560,410,E(t,.4,.5)):lerp(420,520,E(t,2.200,.4)),IO(t,.3,1.050,.12)+IO(t,2.100,2.700,.12));break}
default:{fav(sg(t,.15),{mus:{on:0,n:0}});top(S(t,.35,.45,.9));G({a:E(t,.5,.3)},()=>dots(0));}}},K.one('jn_control-center-open',['control-center-open','control-center-scroll'],[FO(1.100,2.200),
 R]));
K.acts('jn_control-center-open',[['control-center-open','제어 센터 전체 등장'],['control-center-scroll','위아래로 움직이기']],{'control-center-open':{dur:2.2,parts:[1.1,2.2],box:[393,852],spec:{"el":"제어 버튼 전체, 위쪽 버튼, 쪽 표시 (배경 투명)","steps":"위에 있는 버튼부터 차례로 내려오며 커짐 → 살짝 튕기며 정착","enter":"아무것도 없음","hold":"","exit":"제어 센터"},rl:null,ond:1,poster:null,k:[]},
'control-center-scroll':{dur:4,parts:null,box:[393,852],spec:{"el":"제어 버튼 전체, 쪽 표시","steps":"위로 끌면 버튼 전체가 따라 올라감 → 놓으면 튕기며 제자리로 → 아래로도 당겨졌다 돌아옴","enter":"제어 센터","hold":"","exit":"제어 센터"},rl:null,ond:1,poster:null,k:[]}});
/* ── 02 토글 ── 버튼 하나를 크게 */
const one=(t,fn)=>G({s:2,x:100,y:100},()=>fn(100,100));
const tog=(no,id,nm,n,dir,o)=>{o=o||{};const both=dir==='both',st=dir==='on'?0:1;F(2,no,id,nm+(both?' 켜기·끄기':st?' 끄기':' 켜기'),BB,both?4:2.600,`${nm} 버튼|${both?'누름 → 켜지며 색과 아이콘이 바뀜 → 다시 눌러 끔':`버튼을 누름 → 작아졌다 튕기며 ${st?'꺼진':'켜진'} 색으로 바뀜`}|${st?'켜진':'꺼진'} 버튼|${both||st?'꺼진':'켜진'} 버튼`,o.rl||1,t=>{const a=1.050,b=2.600,k=both?S(t,a,.3,.9)-S(t,b,.3,.9):st?1-S(t,a,.3,.9):S(t,a,.3,.9),p=press(t,a-.1)+(both?press(t,b-.1):0),z=pop(t,a)*(both&&t>b?pop(t,b):1);one(t,(x,y)=>{ctl(n,x,y,{on:k,p,s:z,io:o.io?o.io(clamp(k,0,1),t):{}});touch(x,y,IO(t,a-.3,a+.050,.15)+(both?IO(t,b-.3,b+.050,.15):0))})})};
const wio=k=>({n:lerp(1,3,k)});
tog(9,'wifi-on','Wi-Fi','wifi','on',{io:(k,t)=>({n:t<1.050?3:clamp((t-1.050)*6,.3,3)})});tog(10,'wifi-off','Wi-Fi','wifi','off');
tog(11,'bluetooth-on','Bluetooth','bt','on');tog(12,'bluetooth-off','Bluetooth','bt','off');
tog(13,'airplane-mode-on','에어플레인 모드','air','on');tog(14,'airplane-mode-off','에어플레인 모드','air','off');
tog(15,'cellular-on','셀룰러 데이터','cell','on',{io:(k,t)=>({n:t<1.050?0:clamp((t-1.050)*6,0,3)})});tog(16,'cellular-off','셀룰러 데이터','cell','off',{io:k=>({n:3*k})});
tog(18,'personal-hotspot','개인용 핫스팟','link','both',{io:k=>({off:k<.5})});
const foc=(t,on)=>{const a=1.050,k=on?S(t,a,.35,.85):1-S(t,a,.35,.85);G({s:1.500*(1-.06*press(t,a-.1))*(1+(pop(t,a)-1)*.5),x:130,y:65},()=>focus(130-M2/2,31,{on:clamp(k,0,1)}));touch(80,65,IO(t,a-.3,a+.050,.15))};
/* AirDrop·집중·표시: 한 모션. 고른 동작에 따라 이어 그림 */
F(2,17,'airdrop','AirDrop·집중·표시',[300,330],4.600,'AirDrop 버튼, 수신 설정 메뉴|버튼을 누름 → 설정 메뉴가 펼쳐짐 → 연락처만 선택 → 메뉴가 닫히고 버튼이 켜짐|꺼진 AirDrop 버튼|켜진 AirDrop 버튼',2,t=>{switch((K.O.opt||{})['jn_control-airdrop']){
case 'control-focus-on':{return foc(t,1);break}
case 'control-focus-off':{return foc(t,0);break}
default:{const k=S(t,1.050,.45,.8)-S(t,2.950,.35,1),on=S(t,3,.3,.9);ctl('drop',56,278,{on,p:press(t,.95),d:84});const y=menu(14,60,272,[[null,L('수신 끔','Receiving Off')],[null,L('연락처만','Contacts Only')],[null,L('모두에 대해(10분 동안)','Everyone for 10 Minutes')]],k,{ax:56,ay:240,sel:1,ks:IO(t,2.400,2.900,.15)});touch(56,278,IO(t,.75,1.100,.15));touch(150,y(1),IO(t,2.350,2.750,.15));}}},K.one('jn_control-airdrop',['control-airdrop','control-focus-on','control-focus-off'],[null,
 null,
 null]));
K.acts('jn_control-airdrop',[['control-airdrop','AirDrop 켜기와 수신 설정'],['control-focus-on','집중 모드 켜기'],['control-focus-off','집중 모드 끄기']],{'control-airdrop':{dur:4.6,parts:[0.6,4.6],box:[300,330],spec:{"el":"AirDrop 버튼, 수신 설정 메뉴","steps":"버튼을 누름 → 설정 메뉴가 펼쳐짐 → 연락처만 선택 → 메뉴가 닫히고 버튼이 켜짐","enter":"꺼진 AirDrop 버튼","hold":"","exit":"켜진 AirDrop 버튼"},rl:null,ond:1,poster:null,k:[]},
'control-focus-on':{dur:2.6,parts:[0.6,2.6],box:[260,130],spec:{"el":"집중 모드 버튼","steps":"누름 → 작은 아이콘 세 개가 하나의 달 아이콘으로 모이며 켜짐","enter":"집중 모드 꺼짐","hold":"","exit":"방해금지 켜짐"},rl:null,ond:1,poster:null,k:[]},
'control-focus-off':{dur:2.6,parts:[0.6,2.6],box:[260,130],spec:{"el":"집중 모드 버튼","steps":"누름 → 달 아이콘이 작아지며 기본 모습으로 돌아감","enter":"방해금지 켜짐","hold":"","exit":"집중 모드 꺼짐"},rl:null,ond:1,poster:null,k:[]}});
tog(21,'rotation-lock','화면 방향 고정','rot','both',{io:(k,t)=>({k,r:PI*2*(S(t,1.050,.6,.8)-S(t,2.600,.6,.8))})});
tog(22,'low-power-mode','저전력 모드','batt','both',{io:k=>({k})});
tog(23,'dark-mode','다크 모드','dark','both',{io:(k,t)=>({r:PI*(S(t,1.050,.5,.8)+S(t,2.600,.5,.8))})});
tog(24,'silent-mode','무음 모드','bell','both',{io:k=>({k})});
/* ── 03 막대 ── */
const SB=[150,250],sl=(t,n,v,o)=>G({s:1.450,x:75,y:125},()=>slider(n,75-S0/2,125-M2/2,v,o)),yv=v=>125+(M2*(.5-v))*1.450;
const pull=(n,no,a,b,c,d,ico)=>{
F(3,no,a,b+' 막대 기본 상태',SB,2.400,`${b} 막대|절반쯤 채워진 막대가 그대로 있음|막대|막대`,1,t=>sl(t,n,.5));
F(3,no+1,a+'-drag',b+' 막대 끌기',SB,4.200,`${b} 막대|위로 끌어올림 → 채워진 부분이 손가락을 따라옴 → 아래로 내림 → 가운데로|절반|절반`,1,t=>{const v=.5+.36*E(t,.7,.7)-.66*E(t,1.700,.9)+.3*E(t,2.900,.6);sl(t,n,v);touch(75,yv(v),IO(t,.5,3.600,.15))});
F(3,no+2,a+'-min',b+' 최소값',SB,3,`${b} 막대|끝까지 내림 → 채움이 비고 막대가 아래로 살짝 늘어났다 돌아옴|절반|가장 낮음`,2,t=>{const v=.5*(1-E(t,.6,.7)),ov=E(t,1.200,.25)*(1-S(t,1.700,.4,.6));sl(t,n,v,{ov:-ov});touch(75,yv(v)+20*ov,IO(t,.45,1.700,.15))});
F(3,no+3,a+'-max',b+' 최대값',SB,3,`${b} 막대|끝까지 올림 → 막대가 꽉 차고 위로 살짝 늘어났다 돌아옴|절반|가장 높음`,2,t=>{const v=lerp(.5,1,E(t,.6,.7)),ov=E(t,1.200,.25)*(1-S(t,1.700,.4,.6));sl(t,n,v,{ov});touch(75,yv(v)+10-20*ov,IO(t,.45,1.700,.15))})};
pull('sun',25,'brightness-slider','밝기');
F(3,29,'brightness-change','밝기에 따른 아이콘과 배경 변화',Z,4.400,'밝기 막대, 뒤 화면 밝기|막대를 내리면 해 아이콘이 작아지고 화면이 어두워짐 → 올리면 밝아짐|절반 밝기|높은 밝기',2,t=>{const v=.55-.5*E(t,.6,1)+.9*E(t,2.200,1.200);HM.scr(()=>{HM.wall(0);HM.home({t:0,k:1});rr(-2,-2,397,856,0,`rgba(0,0,0,${.62*(1-clamp(v,0,1))})`)});G({s:1.700,x:196,y:426},()=>slider('sun',196-34,426-M2/2,v));touch(196,426+M2*1.700*(.5-v),IO(t,.45,3.600,.15))},RL);
pull('spk',30,'volume-slider','음량');
F(3,34,'volume-icon','음량에 따른 스피커 아이콘 변화',[220,220],4.600,'스피커 아이콘|소리 물결이 세 개에서 하나씩 줄어 ×가 됨 → 다시 하나씩 늘어남|보통 음량|큰 음량',2,t=>{const v=.6*(1-E(t,.7,1.200))+E(t,2.500,1.400);cir(110,110,92,W);I.spk(106,110,104,CC.CY,{v})});
/* 확장 화면: 실제 iOS 26 화면을 잰 값. 막대는 커져도 끝이 완전히 둥글고, 아이콘은 막대 위로 빠져나옴 */
const rays=(x,y,s,c)=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;line([[x+Math.cos(a)*s*.42,y+Math.sin(a)*s*.42],[x+Math.cos(a)*s*.48,y+Math.sin(a)*s*.48]],c,s*.085)}},half=(x,y,s,c,b)=>{const g=K.c();cir(x,y,s*.5,c);g.fillStyle=b;g.beginPath();g.arc(x,y,s*.42,-Math.PI/2,Math.PI/2);g.fill();g.beginPath();g.arc(x,y,s*.2,Math.PI/2,-Math.PI/2);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y,s*.2,-Math.PI/2,Math.PI/2);g.fill()},nsh=(x,y,s,c,b)=>{rays(x,y,s,c);cir(x,y,s*.27,c);clip(x-s*.2,y-s*.2,s*.4,s*.4,s*.2,()=>{cir(x+s*.09,y-s*.09,s*.2,b);const g=K.c();g.save();g.globalCompositeOperation='source-atop';g.restore()})},tt=(x,y,s,c)=>{rays(x,y,s,c);clip(x-s*.27,y-s*.27,s*.54,s*.54,s*.27,()=>{for(let i=0;i<5;i++)rr(x-s*.3,y-s*.27+i*s*.115,s*.6,s*.07,0,c)})};
const big=(n,no,a,b)=>F(3,no,a+'-expand',b+' 막대 확장 화면',Z,4.600,`큰 ${b} 막대, 위쪽 ${n==='sun'?'해 아이콘, 다크 모드·Night Shift·True Tone 버튼':'스피커 아이콘'}|막대를 길게 누름 → 둥근 모양 그대로 커지며 가운데로 이동 → 아이콘이 위로 빠져나옴 → 끌어서 조절|작은 막대|큰 막대`,n==='sun'?1:2,t=>{const k=S(t,.95,.5,.82),q=clamp(k,0,1),v=.5+.3*E(t,2,.6)-.18*E(t,3,.6),w=lerp(S0,140,k),h=lerp(M2,370,k),y=426;slider(n,196.500-w/2,y-h/2,v,{w,h,r:w/2,is:38,ia:1-clamp(q*3,0,1)});if(q>.2)G({a:clamp(q*1.600-.4,0,1)},()=>{const iy=lerp(y+h/2-35,145,k),s=lerp(38,42,q);n==='sun'?I.sun(196.500,iy,s,W,{k:.75}):I.spk(196.500,iy,s,W,{v})});touch(196,t<1.500?y+40:y+h*(.5-v),IO(t,.45,1,.15)+IO(t,1.850,3.700,.15));if(n==='sun')[[half,L('다크 모드','Dark Mode'),W,'#000'],[nsh,T('Night Shift'),'#ee9141',W],[tt,T('True Tone'),null,W]].forEach((c,i)=>{const e=S(t,1.150+i*.06,.45,.85),x=[84,196.500,309][i];G({a:clamp(e*1.500,0,1),s:lerp(.6,1,e),x,y:711},()=>{mat(x-28,683,56,56,28,{f:'rgba(110,110,114,.5)'});if(c[2])cir(x,711,28,c[2]);c[0](x,711,27,c[3],c[2]);mid(c[1],x,760,14,600,W);mid(i<2?L('켬','On'):L('끔','Off'),x,779,14,500,W)})})});
big('sun',35,'brightness','밝기');big('spk',36,'volume','음량');
/* ── 04 연결 ── */
const EB=[340,470],cons=(t,k,o)=>{o=o||{};const q=clamp(k,0,1),w=lerp(M2,318.200,k),h=lerp(M2,424,k),x=lerp(12,170-w/2,q),y=lerp(12,235-h/2,q);if(q<1)G({a:1-clamp(q*2.500,0,1),s:lerp(1,1.500,q),x:x+w/2,y:y+h/2},()=>conn(x+w/2-M2/2,y+h/2-M2/2,o.on,o.pr));if(q>.02)G({a:clamp(q*3,0,1)},()=>panel(x,y,w,h,lerp(38,46,q),()=>G({a:clamp(q*2-.7,0,1),s:lerp(.6,1,q),x:x+w/2,y:y+h/2},()=>grid6(170-159.100,235-212,o.on||{wifi:1,cell:1,bt:1,drop:1},o.pg,{sub:o.sub}))))};
F(4,37,'connectivity-expand','연결 묶음 확장',EB,3,'연결 묶음, 이름이 있는 버튼 6개|묶음을 길게 누름 → 커지면서 버튼 여섯 개와 이름이 나타남|작은 연결 묶음|펼쳐진 연결 판',1,t=>{cons(t,S(t,1,.52,.78));touch(88,88,IO(t,.5,1.050,.15))},FO(1.700,3));
const det=(no,id,nm,n,title,rows,hc,ft,dur,ex)=>F(4,no,id,nm,[340,430],dur||3.600,`${nm}, 제목과 목록|버튼을 길게 누름 → 버튼 자리에서 판이 펼쳐짐 → 목록이 위에서부터 나타남|버튼 하나|펼쳐진 메뉴`,2,t=>{const k=S(t,.9,.5,.8),q=clamp(k,0,1),r=rows(t),h=62+r.length*48+(ft?52:12);G({a:1-clamp(q*3,0,1)},()=>ctl(n,60,60,{d:80,flat:0,on:n==='drop'||n==='link'?0:1,p:press(t,.6),io:{off:n==='link'}}));touch(60,60,IO(t,.35,.95,.15));if(k>.01)G({a:clamp(q*2.500,0,1),s:lerp(.28,1,k),x:40,y:40},()=>{const o=ex?ex(t):{};const z=list(12,14,316,title(),n,r,Object.assign({hc,ft:ft&&ft(),ka:E(t,.95,.6)*1.600},o));if(o.tp!=null)touch(150,z.y(o.sel),o.tp)})},FO(1.900,dur||3.600));
const lk=(n,l)=>(x,y)=>{I.wifi(x,y,17,W,{n});if(l)I.lock(x-22,y,12,GY)};
det(38,'wifi-menu','Wi-Fi 상세 메뉴','wifi',()=>T('Wi-Fi'),t=>[[null,L('우리집','Home Wi-Fi'),L('연결됨','Connected'),1],[null,L('카페 손님용','Cafe Guest'),'',lk(3,1)],[null,L('회사','Office'),'',lk(2,1)],[null,L('도서관','Library'),'',lk(1,0)]],BL,()=>L('Wi-Fi 설정…','Wi-Fi Settings…'));
det(39,'bluetooth-menu','Bluetooth 상세 메뉴','bt',()=>T('Bluetooth'),t=>[['bud',L('민지의 이어폰','Minji’s Earbuds'),L('연결됨','Connected'),1],['box',L('거실 스피커','Living Room Speaker'),L('연결 안 됨','Not Connected')],['hp',L('헤드폰','Headphones'),L('연결 안 됨','Not Connected')]],BL,()=>L('Bluetooth 설정…','Bluetooth Settings…'));
det(40,'airdrop-menu','AirDrop 수신 범위 선택','drop',()=>T('AirDrop'),t=>{const k=E(t,2.700,.25);return[[null,L('수신 끔','Receiving Off'),'',0],[null,L('연락처만','Contacts Only'),'',1-k],[null,L('모두에 대해(10분 동안)','Everyone for 10 Minutes'),'',k]]},BL,null,4.200,t=>({sel:2,ks:IO(t,2.500,2.900,.15),tp:IO(t,2.350,2.750,.15)}));
det(41,'hotspot-menu','개인용 핫스팟 상세 메뉴','link',()=>L('개인용 핫스팟','Personal Hotspot'),t=>{const k=E(t,2.700,.25);return[[null,L('검색 불가능','Not Discoverable'),'',1-k],[null,L('검색 가능','Discoverable'),L('다른 기기에서 찾을 수 있음','Others can find this phone'),k]]},GR,()=>L('핫스팟 설정…','Hotspot Settings…'),4.200,t=>({sel:1,ks:IO(t,2.500,2.900,.15),tp:IO(t,2.350,2.750,.15)}));
det(42,'cellular-menu','셀룰러 데이터 상세 메뉴','cell',()=>L('셀룰러 데이터','Cellular Data'),t=>[['cell',L('기본 회선','Primary'),L('5G 사용 중','Using 5G'),1],['cell',L('여행용 eSIM','Travel eSIM'),L('사용 안 함','Off')]],GR,()=>L('셀룰러 설정…','Cellular Settings…'));
/* 연결 묶음: 한 모션. 고른 동작에 따라 이어 그림 */
F(4,43,'airplane-mode','연결 묶음',[320,320],4.400,'연결 묶음의 버튼들|비행기를 누름 → 주황색으로 켜지고 셀룰러가 꺼짐 → 다시 누르면 셀룰러가 돌아옴|셀룰러·Wi-Fi 켜짐|셀룰러·Wi-Fi 켜짐',2,t=>{switch((K.O.opt||{})['jn_control-airplane-mode']){
case 'control-connectivity-collapse':{cons(t,1-S(t,.8,.48,.86));touch(300,462,IO(t,.45,.8,.15));break}
case 'control-connectivity-select':{const b=1-S(t,1.150,.3,.9),h=S(t,2.700,.3,.9);cons(t,1,{on:{wifi:1,cell:1,drop:1,bt:b,link:h},sub:{link:h>.5?L('검색 가능','Discoverable'):L('검색 불가능','Not Discoverable')},pg:{bt:press(t,1.050),link:press(t,2.600)}});touch(10.900+318.200*.27,23+58+252,IO(t,.85,1.200,.15));touch(10.900+318.200*.73,23+58+252,IO(t,2.400,2.750,.15));break}
default:{const k=S(t,1.050,.3,.9)-S(t,3,.3,.9),c=S(t,1.250,.3,.9)-S(t,3.200,.3,.9);G({s:2,x:160,y:160},()=>{conn(160-M2/2,160-M2/2,{air:k,wifi:1,bt:1,cell:1-c},{air:press(t,.95)+press(t,2.900)});touch(160-M2/2+41,160-M2/2+42,IO(t,.75,1.100,.15)+IO(t,2.700,3.050,.15))});}}},K.one('jn_control-airplane-mode',['control-airplane-mode','control-connectivity-collapse','control-connectivity-select'],[null,
 null,
 null]));
K.acts('jn_control-airplane-mode',[['control-airplane-mode','에어플레인 모드로 연결 상태 바뀜'],['control-connectivity-collapse','연결 묶음 축소'],['control-connectivity-select','연결 판 안의 버튼 선택']],{'control-airplane-mode':{dur:4.4,parts:[0.6,4.4],box:[320,320],spec:{"el":"연결 묶음의 버튼들","steps":"비행기를 누름 → 주황색으로 켜지고 셀룰러가 꺼짐 → 다시 누르면 셀룰러가 돌아옴","enter":"셀룰러·Wi-Fi 켜짐","hold":"","exit":"셀룰러·Wi-Fi 켜짐"},rl:null,ond:1,poster:null,k:[]},
'control-connectivity-collapse':{dur:2.4,parts:[0.6,2.4],box:[340,470],spec:{"el":"이름이 있는 버튼 6개, 연결 묶음","steps":"바깥을 누름 → 이름이 사라지고 판이 작아짐 → 작은 묶음으로 정착","enter":"펼쳐진 연결 판","hold":"","exit":"작은 연결 묶음"},rl:null,ond:1,poster:null,k:[]},
'control-connectivity-select':{dur:5,parts:[0.6,5],box:[340,470],spec:{"el":"이름이 있는 버튼 6개","steps":"Bluetooth를 눌러 끔 → 핫스팟을 눌러 켬 → 아래 글자도 함께 바뀜","enter":"펼쳐진 연결 판","hold":"","exit":"바뀐 연결 판"},rl:null,ond:1,poster:null,k:[]}});
/* ── 05 음악 ── */
const mb=(t,o)=>G({s:1.400,x:115,y:115},()=>mus(115-M2/2,115-M2/2,o)),mp=(a,b)=>[115+(a-M2/2)*1.400,115+(b-M2/2)*1.400];
const tp=(t,a,b,at)=>{const p=mp(a,b);touch(p[0],p[1],IO(t,at-.2,at+.150,.15))};
const chg=(t,a,A,b,d)=>{const k=E(t,a,.35),q=clamp(k,0,1);G({a:1-q},()=>mb(t,A));if(q>0)G({a:q},()=>mb(t,b))};
const XB=[393,560],mx=(t,k,o)=>{const q=clamp(k,0,1),w=lerp(M2,345,k),h=lerp(M2,470,k),x=196.500-w/2,y=280-h/2;if(q<1)G({a:1-clamp(q*2.500,0,1),s:w/M2*.6+.4,x:196.500,y:280},()=>mus(196.500-M2/2,280-M2/2,{}));if(q>.02)G({a:clamp(q*3,0,1)},()=>panel(x,y,w,h,lerp(38,46,q),()=>G({a:clamp(q*2-.7,0,1),s:lerp(.55,1,q),x:196.500,y:280},()=>{const X=24,Y=45,s=DI.SG(0);DI.art(0,X+62,Y+66,76,14);txt(s[0],X+116,Y+60,18,700,W);txt(s[1],X+116,Y+82,15.500,400,GY);const p=.34+.004*t,len=DI.sec(T('3:24'));rr(X+24,Y+128,297,6,3,'rgba(255,255,255,.28)');rr(X+24,Y+128,297*p,6,3,W);txt(DI.ms(len*p),X+24,Y+153,12.500,500,GY);txt('-'+DI.ms(len*(1-p)),X+321,Y+153,12.500,500,GY,'right');DI.skip(X+92,Y+200,36,W,-1);DI.skip(X+253,Y+200,36,W,1);ic('pause',X+172,Y+200,46,W);rr(X+24,Y+246,297,.8,0,'rgba(255,255,255,.2)');(o&&o.rows||dev()).forEach((r,i)=>{const yy=Y+282+i*56,a=o&&o.ka!=null?clamp(o.ka*2-i*.2,0,1):1;G({a},()=>{cir(X+44,yy,19,'rgba(255,255,255,.2)');I[r[0]](X+44,yy,22,W);txt(r[1],X+76,yy+(r[2]?-1:6),16,500,W);if(r[2])txt(r[2],X+76,yy+16,12.500,400,GY);if(r[3]>0)check(X+311,yy,22,clamp(r[3],0,1),W,2.300);if(r[4]>0)G({a:r[4]},()=>spin(X+311,yy,9,t))})})})))};
const dev=(a,b,c)=>[['phone',L('내 iPhone','My iPhone'),'',a==null?0:a],['bud',L('민지의 이어폰','Minji’s Earbuds'),L('배터리 86%','86% Battery'),b==null?1:b],['box',L('거실 스피커','Living Room Speaker'),'',c==null?0:c]];
const LB=[340,330],out=(t,rows,o)=>list(12,14,316,L('오디오 출력','Audio Output'),'play',rows,Object.assign({hc:'rgba(255,255,255,.22)',rh:58},o));
/* 음악 위젯 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,53,'music-expand','음악 위젯 2',XB,3,'음악 위젯, 확장 판, 출력 기기 목록|위젯을 길게 누름 → 가운데로 커지며 진행 막대와 기기 목록이 나타남|음악 위젯|음악 확장 판',2,t=>{switch((K.O.opt||{})['jn_control-music-expand']){
case 'control-airplay-menu':{const k=S(t,.95,.5,.8);G({a:1-clamp(k*3,0,1),s:1-.1*press(t,.8),x:290,y:52},()=>{mat(258,20,64,64,32);I.play(290,52,30,W)});touch(290,52,IO(t,.55,.95,.15));if(k>.01)G({a:clamp(k*2.500,0,1),s:lerp(.25,1,k),x:290,y:46},()=>out(t,dev().concat([['tv',L('거실 TV','Living Room TV')]]),{ka:E(t,1,.6)*1.600}));break}
default:{mx(t,S(t,1,.52,.78),{ka:E(t,1.150,.5)*1.500});touch(196,250,IO(t,.5,1.050,.15));}}},K.one('jn_control-music-expand',['control-music-expand','control-airplay-menu'],[FO(1.800,3),
 FO(1.900,3.400)]));
K.acts('jn_control-music-expand',[['control-music-expand','음악 위젯 확장'],['control-airplay-menu','AirPlay 오디오 출력 메뉴']],{'control-music-expand':{dur:3,parts:[1.8,3],box:[393,560],spec:{"el":"음악 위젯, 확장 판, 출력 기기 목록","steps":"위젯을 길게 누름 → 가운데로 커지며 진행 막대와 기기 목록이 나타남","enter":"음악 위젯","hold":"","exit":"음악 확장 판"},rl:null,ond:1,poster:null,k:[]},
'control-airplay-menu':{dur:3.4,parts:[1.9,3.4],box:[340,330],spec:{"el":"AirPlay 버튼, 출력 기기 목록","steps":"AirPlay 버튼을 누름 → 버튼 자리에서 목록이 펼쳐짐","enter":"AirPlay 버튼","hold":"","exit":"출력 기기 목록"},rl:null,ond:1,poster:null,k:[]}});
/* 음악 위젯 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,46,'music-widget','음악 위젯 1',MB,3,'앨범 사진, 제목, 가수, 재생 버튼, 출력 버튼|재생 중인 모습 유지|음악 위젯|음악 위젯',1,t=>{switch((K.O.opt||{})['jn_control-music-widget']){
case 'control-music-album-art':{const k=S(t,1,.45,.75);G({a:1-clamp(k*2,0,1)},()=>mb(t,{none:1}));G({a:clamp(k*2-.4,0,1)},()=>mb(t,{on:1}));break}
case 'control-music-play':{mb(t,{on:S(t,1.050,.35,.75),pa:press(t,.95)});tp(t,76,129,.95);break}
case 'control-music-pause':{mb(t,{on:1-S(t,1.050,.35,.85),pa:press(t,.95)});tp(t,76,129,.95);break}
case 'control-music-next':{const pn=press(t,.95);chg(t,1.100,{n:0,pn},{n:1,pn});tp(t,118,129,.95);break}
case 'control-music-previous':{const pb=press(t,.95);chg(t,1.100,{n:1,pb},{n:0,pb});tp(t,34,129,.95);break}
case 'control-music-scrub':{const g=S(t,.8,.3,.8)-S(t,3,.3,.9),q=.24+.42*E(t,1.150,1.500),h=lerp(7,13,g),len=DI.sec(T('3:24'));rr(20,46-h/2,320,h,h/2,'rgba(255,255,255,.3)');rr(20,46-h/2,320*q,h,h/2,W);txt(DI.ms(len*q),20,80,14,600,W);txt('-'+DI.ms(len*(1-q)),340,80,14,600,W,'right');touch(20+320*q,46,IO(t,.65,3,.15));break}
case 'control-music-collapse':{mx(t,1-S(t,.8,.48,.86));touch(350,545,IO(t,.45,.8,.15));break}
case 'control-audio-output-select':{const k=E(t,2.300,.3),r=dev(0,1-E(t,1.200,.2),k);r[2][4]=E(t,1.200,.2)*(1-E(t,2.200,.2));mx(t,1,{rows:r});touch(200,439,IO(t,.85,1.250,.15));break}
case 'control-audio-devices':{return out(t,[['bud',L('민지의 이어폰','Minji’s Earbuds'),L('배터리 86%','86% Battery'),1],['hp',L('헤드폰','Headphones'),L('배터리 54%','54% Battery')],['box',L('거실 스피커','Living Room Speaker'),L('연결됨','Connected')]],{ka:E(t,.3,.7)*1.600});break}
default:{return mb(t,{});}}},K.one('jn_control-music-widget',['control-music-widget','control-music-album-art','control-music-play','control-music-pause','control-music-next','control-music-previous','control-music-scrub','control-music-collapse','control-audio-output-select','control-audio-devices'],[null,
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_control-music-widget',[['control-music-widget','음악 위젯 기본 상태'],['control-music-album-art','앨범 사진 표시'],['control-music-play','재생 버튼'],['control-music-pause','일시정지 버튼'],['control-music-next','다음 곡 버튼'],['control-music-previous','이전 곡 버튼'],['control-music-scrub','진행 막대 이동'],['control-music-collapse','음악 위젯 축소'],['control-audio-output-select','오디오 출력 장치 선택'],['control-audio-devices','연결된 이어폰과 스피커 표시']],{'control-music-widget':{dur:3,parts:[0.6,3],box:[230,230],spec:{"el":"앨범 사진, 제목, 가수, 재생 버튼, 출력 버튼","steps":"재생 중인 모습 유지","enter":"음악 위젯","hold":"","exit":"음악 위젯"},rl:null,ond:1,poster:null,k:[]},
'control-music-album-art':{dur:2.8,parts:[0.6,2.8],box:[230,230],spec:{"el":"앨범 사진, 제목","steps":"재생 중이 아닌 빈칸 → 앨범 사진이 커지며 나타나고 제목이 바뀜","enter":"재생 중이 아님","hold":"","exit":"앨범 사진 표시"},rl:null,ond:1,poster:null,k:[]},
'control-music-play':{dur:2.6,parts:[0.6,2.6],box:[230,230],spec:{"el":"재생 버튼, 앨범 사진","steps":"재생을 누름 → 일시정지 모양으로 바뀌고 앨범 사진이 살짝 커짐","enter":"멈춤","hold":"","exit":"재생 중"},rl:null,ond:1,poster:null,k:[]},
'control-music-pause':{dur:2.6,parts:[0.6,2.6],box:[230,230],spec:{"el":"일시정지 버튼, 앨범 사진","steps":"일시정지를 누름 → 재생 모양으로 바뀌고 앨범 사진이 살짝 작아짐","enter":"재생 중","hold":"","exit":"멈춤"},rl:null,ond:1,poster:null,k:[]},
'control-music-next':{dur:2.8,parts:[0.6,2.8],box:[230,230],spec:{"el":"다음 버튼, 앨범 사진, 제목","steps":"다음을 누름 → 버튼이 눌리고 앨범 사진과 제목이 다음 곡으로 바뀜","enter":"첫 번째 곡","hold":"","exit":"다음 곡"},rl:null,ond:1,poster:null,k:[]},
'control-music-previous':{dur:2.8,parts:[0.6,2.8],box:[230,230],spec:{"el":"이전 버튼, 앨범 사진, 제목","steps":"이전을 누름 → 버튼이 눌리고 앨범 사진과 제목이 이전 곡으로 바뀜","enter":"두 번째 곡","hold":"","exit":"첫 번째 곡"},rl:null,ond:1,poster:null,k:[]},
'control-music-scrub':{dur:4,parts:[0.6,4],box:[360,110],spec:{"el":"진행 막대, 지난 시간, 남은 시간","steps":"막대를 누르면 두꺼워짐 → 끌면 시간이 바뀜 → 놓으면 원래 두께로","enter":"재생 초반","hold":"","exit":"재생 후반"},rl:null,ond:1,poster:null,k:[]},
'control-music-collapse':{dur:2.4,parts:[0.6,2.4],box:[393,560],spec:{"el":"음악 확장 판, 음악 위젯","steps":"바깥을 누름 → 판이 작아지며 원래 위젯으로 돌아감","enter":"음악 확장 판","hold":"","exit":"음악 위젯"},rl:null,ond:1,poster:null,k:[]},
'control-audio-output-select':{dur:4,parts:[0.6,4],box:[393,560],spec:{"el":"음악 확장 판, 출력 기기 목록, 체크 표시","steps":"거실 스피커를 누름 → 연결하는 동안 돌아가는 표시 → 체크가 옮겨감","enter":"이어폰 선택됨","hold":"","exit":"스피커 선택됨"},rl:null,ond:1,poster:null,k:[]},
'control-audio-devices':{dur:3,parts:[0.6,3],box:[340,330],spec:{"el":"이어폰, 스피커, 헤드폰 이름과 배터리","steps":"기기 목록이 위에서부터 차례로 나타남 → 유지","enter":"빈 판","hold":"","exit":"기기 목록"},rl:null,ond:1,poster:null,k:[]}});
CC.one=one;CC.tog=tog;CC.sg=sg;CC.dev=dev;CC.cons=cons;CC.out=out;
})();

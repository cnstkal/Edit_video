/* A 기본 말풍선 · B 탭백 · C 메시지 효과/텍스트 효과/서식 */
(function(){
const {O,D,clamp,lerp,E,Lin,S,IO,rnd,P,L,G,fade,rr,cir,line,grad,shade,glass,txt,tw,bub,blue,msg,stack,ic,TB,tap,badge,tapbar,menu,msgMenu,field,sendBtn,type,touch,press,flw,fitw,T,slot,cover}=K;const C=()=>K.c();
const sub=(s,x,y,a,al,dy)=>G({a:a,dy:dy||0},()=>txt(s,x,y,11.5,600,P().sub,al||'right'));

/* ───── A ───── */
[['blue',1],['gray',0]].forEach(([c,me])=>D(1,3,'message_group_'+c,'연속 메시지 그룹 ('+(me?'파랑':'회색')+')',[300,170],3,'말풍선 3개|첫 메시지 등장 → 다음 메시지가 밀어 올림 → 꼬리가 마지막 말풍선으로 옮겨감|아래에서 확대 등장|붙어 있는 묶음, 꼬리는 마지막에만|함께 옅어짐',(t,w,h)=>{
  stack(t,[{s:me?O.me:O.you,t:0,me},{s:L('영화 어때?','Movie night?'),t:.75,me},{s:L('예매는 내가 할게','I’ll get the tickets'),t:1.5,me}],12,w-12,h-14)}));
D(1,5,'typing_indicator','입력 중 표시',[150,90],3.6,'회색 말풍선, 점 3개|작은 원 → 말풍선 확대 → 점이 차례로 밝아짐 → 사라짐|왼쪽 아래 기준 확대|점 3개가 순서대로 밝기 변화|왼쪽 아래로 줄어듦',(t,w,h)=>{
  const k=S(t,0,.42,.72)-S(t,3.15,.3,1),g=P().gray,y=22;
  G({s:k,x:32,y:72,a:k*2},()=>{rr(34,y,70,40,20,g);cir(41,y+36,7.5,g);cir(31,y+47,3.6,g);
    for(let i=0;i<3;i++){const v=.5+.5*Math.cos((t*1.15-i*.17)*2*Math.PI);cir(54+i*15,y+20,4.6,O.dark?`rgba(235,235,245,${.28+.5*v})`:`rgba(60,60,67,${.24+.42*v})`)}})},{own:1});
/* 메시지 주고받기: 한 모션. 고른 동작에 따라 이어 그림 */
D(1,1,'message_send_blue','메시지 주고받기',[fitw('me',46),90],1.5,'파란 말풍선|오른쪽 아래에서 작게 시작 → 위로 올라오며 커짐 → 제자리|오른쪽 아래 기준 확대 + 위로 이동 (스프링)|말풍선 정지|옅어지며 사라짐',(t,w,h)=>{switch((K.O.opt||{})['jn_message_send_blue']){
case 'message_receive_gray':{const k=S(t,0,.5,.78),z=bub(O.you);msg(O.you,0,14,(h-z.h)/2,{s:lerp(.45,1,k),a:Lin(t,0,.14),dy:(1-k)*16});break}
case 'message_status':{const m=msg(O.me,1,w-14,18,{}),y=m.y+m.h+16,x=w-18,a=E(t,.3,.25),b=E(t,1.4,.28),c=E(t,2.6,.3);
  sub(L('전송됨','Delivered'),x,y,a*(1-b),0,(1-a)*-5);
  G({a:b},()=>{const n=L('읽음 ','Read '),p=L('오후 ',''),q=L('',' PM'),tm=['2:41','2:43'],r=x-tw(q,11.5,600);txt(q,x,y,11.5,600,P().sub,'right');
    K.clip(0,y-11,w,15,0,()=>{G({a:1-c,dy:-c*11},()=>txt(tm[0],r,y,11.5,600,P().sub,'right'));G({a:c,dy:(1-c)*11},()=>txt(tm[1],r,y,11.5,600,P().sub,'right'))});txt(n+p,r-tw(tm[1],11.5,600)-1,y,11.5,600,P().sub,'right')});break}
case 'inline_reply':{const d=62*(E(t,.25,.42)-S(t,.82,.42,.86)),z=bub(O.you),y=14,sn=2.9,k=S(t,sn,.46,.78),f=S(t,1.15,.45,.86)-S(t,sn,.35,1);
  G({s:clamp(d/52,0,1),a:d/45,x:22,y:y+z.h/2},()=>{cir(22,y+z.h/2,13,P().fill);ic('reply',22,y+z.h/2,16,P().sub,2.2)});
  msg(O.you,0,10+d,y,{});touch(60+d,y+20,E(t,.1,.15)*(1-E(t,.8,.2)));
  if(k>0){const r=bub(L('그때 봐!','See you then!')),ry=118,ex=w-14-r.w-4,p=E(t,sn+.12,.45);
    G({a:p},()=>{const c=C();c.beginPath();c.moveTo(30,y+z.h+7);c.lineTo(30,ry+r.h/2-16);c.quadraticCurveTo(30,ry+r.h/2,46,ry+r.h/2);c.lineTo(lerp(46,ex-9,p),ry+r.h/2);c.strokeStyle=P().gray;c.lineWidth=2.4;c.lineCap='round';c.stroke()});
    msg(L('그때 봐!','See you then!'),1,w-14,ry,{s:lerp(.5,1,k),a:Lin(t,sn,.1),dy:(1-k)*50})}
  const tx=type(L('그때 봐!','See you then!'),t,1.7,11);G({a:f,dy:(1-f)*26},()=>{field(10,166,w-20,tx,L('답장','Reply'),t);sendBtn(w-29,185,S(t,1.75,.3,.7),press(t,sn-.14))});break}
case 'catch_up_arrow':{const ls=[L('어디야?','Where are you?'),L('나 도착했어','I’m here'),L('입구 앞이야','By the entrance'),L('커피 살까?','Want coffee?'),L('아메리카노?','Americano?'),L('답 없으면 시킨다','Ordering for you'),L('시켰어 ㅋㅋ','Ordered haha'),L('창가 자리야','Window seat'),L('천천히 와','Take your time')],
   p=E(t,1.5,1.15),off=lerp(-(ls.length*50-h+24),24,p),a=S(t,.15,.42,.7)-S(t,2.75,.3,1);
  fade(0,0,w,h,26,()=>{G({a:p},()=>{line([[12,off+6],[w-12,off+6]],P().line,1);const s=L('읽지 않은 메시지','Unread Messages');rr(w/2-62,off-6,124,24,12,P().glass);txt(s,w/2,off+10.5,12,600,P().sub,'center')});ls.forEach((s,i)=>msg(s,0,10,off+26+i*50,{}))});
  G({s:a*(1-.12*press(t,1.35)),x:w-34,y:h-52,a:a*2},()=>{glass(w-54,h-72,40,40,20);ic('catchup',w-34,h-52,20,P().blue,2.4)});touch(w-34,h-52,IO(t,1.25,1.5,.2));break}
default:{const k=S(t,0,.46,.76),z=bub(O.me);msg(O.me,1,w-14,(h-z.h)/2,{s:lerp(.5,1,k),a:Lin(t,0,.1),dy:(1-k)*34,tail:clamp(k*1.2-.2,0,1)});}}},K.one('jn_message_send_blue',['message_send_blue','message_receive_gray','message_status','inline_reply','catch_up_arrow'],[null,
 null,
 null,
 null,
 null]));
K.acts('jn_message_send_blue',[['message_send_blue','파란색 메시지 전송'],['message_receive_gray','회색 메시지 수신'],['message_status','메시지 전송 상태'],['inline_reply','인라인 답장'],['catch_up_arrow','새 메시지 위치 이동']],{'message_send_blue':{dur:1.5,parts:null,spec:{"el":"파란 말풍선","steps":"오른쪽 아래에서 작게 시작 → 위로 올라오며 커짐 → 제자리","enter":"오른쪽 아래 기준 확대 + 위로 이동 (스프링)","hold":"말풍선 정지","exit":"옅어지며 사라짐"},rl:null,ond:null,poster:null,k:[],box:[fitw('me',46),90]},
'message_receive_gray':{dur:1.5,parts:null,spec:{"el":"회색 말풍선","steps":"왼쪽 아래에서 등장 → 글자와 함께 커짐 → 제자리","enter":"왼쪽 아래 기준 확대 (스프링)","hold":"말풍선 정지","exit":"옅어지며 사라짐"},rl:null,ond:null,poster:null,k:[],box:[fitw('you',46),90]},
'message_status':{dur:3.6,parts:null,spec:{"el":"파란 말풍선, 상태 글자","steps":"말풍선 → 전송됨 → 읽음 → 읽음 시간 변경","enter":"글자가 살짝 내려오며 나타남","hold":"상태 글자 유지","exit":"함께 옅어짐"},rl:null,ond:null,poster:null,k:[],box:[fitw('me',46),100]},
'inline_reply':{dur:5.2,parts:null,box:[320,220],spec:{"el":"회색 말풍선, 답장 화살표, 입력창, 연결선, 파란 답장","steps":"말풍선을 오른쪽으로 밀기 → 화살표 → 입력창 → 답장 전송 → 선으로 연결","enter":"밀리는 만큼 화살표가 커짐","hold":"원본과 답장이 선으로 연결","exit":"함께 옅어짐"},rl:null,ond:null,poster:null,k:[]},
'catch_up_arrow':{dur:4.2,parts:null,box:[300,330],spec:{"el":"따라잡기 화살표, 회색 말풍선들","steps":"화살표 등장 → 누름 → 안 읽은 첫 메시지로 스크롤 → 화살표 사라짐","enter":"화살표가 작은 크기에서 확대","hold":"대화가 부드럽게 스크롤","exit":"화살표 축소"},rl:null,ond:null,poster:null,k:[]}});

/* ───── B ───── */
const TN={heart:'하트',up:'엄지 위',down:'엄지 아래',haha:'HAHA',bang:'느낌표',q:'물음표'},FN={heart:'heart',up:'thumbs_up',down:'thumbs_down',haha:'haha',bang:'exclamation',q:'question'};
/* 반응이 붙는 기본 말풍선: 오른쪽 위에 붙인다. 회색 말풍선으로도 바꿀 수 있음 */
const base=(w,y,o)=>O.tbGray?msg(O.you,0,(w-bub(O.you).w)/2-4,y,o):msg(O.me,1,(w+bub(O.me).w)/2+4,y,o);
const bx=m=>[m.x+m.w-1,m.y-9];
TB.forEach(n=>D(2,8,'tapback_'+FN[n],'Tapback 추가 · '+TN[n],[()=>clamp(bub(O.tbGray?O.you:O.me).w+70,200,330),110],1.8,'말풍선, 반응 아이콘|말풍선 → 오른쪽 위에 아이콘 → 살짝 커졌다 정착|작은 크기에서 확대 + 약한 탄성|말풍선에 붙은 채 유지|함께 옅어짐',(t,w)=>{const m=base(w,48),[a,b]=bx(m);badge(n,a,b,S(t,.2,.42,.55),O.tbGray)}));
TB.forEach(n=>D(2,8,'tapback_remove_'+FN[n],'Tapback 제거 · '+TN[n],[()=>clamp(bub(O.tbGray?O.you:O.me).w+70,200,330),110],1.2,'말풍선, 반응 아이콘|붙어 있던 아이콘이 줄어들며 사라짐|없음(붙은 상태로 시작)|말풍선 유지|아이콘 축소 후 말풍선이 옅어짐',(t,w)=>{const m=base(w,48),[a,b]=bx(m);badge(n,a,b,1+.1*E(t,.15,.12)-1.1*E(t,.27,.22),O.tbGray)}));
/* 반응·말풍선 효과 1: 한 모션. 고른 동작에 따라 이어 그림 */
D(2,9,'tapback_change','반응·말풍선 효과 1',[330,150],3.6,'말풍선, 반응 막대, 아이콘|길게 누름 → 반응 막대 → 다른 반응 선택 → 아이콘 전환|막대가 모서리에서 펼쳐짐|선택 표시|막대 접힘',(t,w,h)=>{switch((K.O.opt||{})['jn_tapback_change']){
case 'message_long_press_menu':{const o=S(t,.42,.42,.78)-S(t,2.75,.34,1),pr=IO(t,0,.42,.4),z=bub(O.me),y=78;G({a:.3*clamp(o,0,1)},()=>{C().fillStyle='#000';C().fillRect(-900,-900,2700,2700)});
  menu(w-12-236,y+z.h+14,236,msgMenu(),o,-1,0,w-20);G({s:1-.05*pr+.04*o,x:w-40,y:y+z.h/2},()=>msg(O.me,1,w-12,y,{}));tapbar(w-12-292,14,o,t,.45,-1,0,w-16-z.w);touch(w-80,y+20,IO(t,0,.5,.2));break}
default:{const pr=IO(t,.1,.55,.4),sel=E(t,1.55,.15),open=S(t,.5,.42,.74)-S(t,2,.32,1),f=E(t,2.1,.32);let m;
  G({s:1-.05*pr+.03*(S(t,.5,.4,.8)-S(t,2,.4,1)),x:w/2,y:105},()=>{m=base(w,88);const [a,b]=bx(m);G({a:1-clamp(open*1.5,0,1)},()=>badge('heart',a,b,1,O.tbGray,()=>{const c=Math.cos(f*Math.PI);G({sx:Math.max(.02,Math.abs(c)),x:a,y:b},()=>{const n=c>0?'heart':'haha';tap(n,a,b,18,K.tapc(n,O.tbGray))})}))});
  tapbar((w-292)/2,14,open,t,.5,t<1.55?0:3,t<1.55?1-sel:S(t,1.55,.3,.7),O.tbGray?m.x+m.w:m.x);touch(m.x+m.w/2,m.y+20,IO(t,0,.6,.2));touch((w-292)/2+169,38,IO(t,1.45,1.75,.2));}}},K.one('jn_tapback_change',['tapback_change','message_long_press_menu'],[null,
 {own:0}]));
K.acts('jn_tapback_change',[['tapback_change','Tapback 반응 변경'],['message_long_press_menu','메시지 길게 누르기 메뉴']],{'tapback_change':{dur:3.6,parts:null,box:[330,150],spec:{"el":"말풍선, 반응 막대, 아이콘","steps":"길게 누름 → 반응 막대 → 다른 반응 선택 → 아이콘 전환","enter":"막대가 모서리에서 펼쳐짐","hold":"선택 표시","exit":"막대 접힘"},rl:null,ond:null,poster:null,k:[]},
'message_long_press_menu':{dur:3.4,parts:null,box:[320,400],spec:{"el":"말풍선, 어두운 배경, 반응 막대, 메뉴","steps":"길게 누름 → 말풍선이 떠오르고 주변이 어두워짐 → 막대·메뉴 펼침 → 닫힘","enter":"말풍선 쪽에서 확대","hold":"메뉴 열린 상태","exit":"역순으로 접히고 어두움이 걷힘"},rl:null,ond:null,poster:null,k:[]}});

/* ───── C 말풍선 효과 ───── */
/* 반응·말풍선 효과 2: 한 모션. 고른 동작에 따라 이어 그림 */
D(3,11,'effect_slam','반응·말풍선 효과 2',[320,150],1.9,'파란 말풍선|크게 나타남 → 빠르게 떨어짐 → 쿵 → 미세한 흔들림 → 정지|확대 상태에서 가속하며 낙하|말풍선 정지|옅어짐',(t,w)=>{switch((K.O.opt||{})['jn_effect_slam']){
case 'effect_loud':{const z=bub(O.me),y=96,k=S(t,0,.5,.72),b=S(t,1.15,.5,.8),am=clamp(k,0,1)*(1-clamp(b,0,1)),mx=Math.min(1.75,300/z.w);
  msg(O.me,1,(w+z.w)/2+4,y,{cx:w/2+z.w*.25,cy:y+z.h,s:lerp(.4,1,clamp(k*2,0,1))+(mx-1)*(k-b),a:Lin(t,0,.1),r:Math.sin(t*46)*.02*am,dx:Math.sin(t*61)*1.4*am});break}
case 'effect_gentle':{const z=bub(O.me),y=36,k=E(t,.55,1.5),q=S(t,0,.6,1);msg(O.me,1,(w+z.w)/2+4,y,{s:lerp(.72,1,k)*lerp(.8,1,q),a:E(t,0,.35),body:m=>G({s:lerp(.5,1,k),x:m.x+m.w/2,y:m.y+m.h/2},()=>m.ls.forEach((l,i)=>txt(l,m.x+13,m.y+23.5+i*22,17,400,'#fff')))});break}
case 'effect_invisible_ink':{const z=bub(O.me),y=36,p=E(t,.9,1),bk=E(t,3.2,.8);msg(O.me,1,(w+z.w)/2+4,y,{s:lerp(.6,1,S(t,0,.45,.8)),a:Lin(t,0,.12),body:m=>{const fx=m.x-30+(m.w+60)*p,rv=q=>clamp((fx-q)/34,0,1)*(1-bk);
    let cx=m.x+13;G({mask:c=>{const g=c.createLinearGradient(m.x,0,m.x+m.w,0);for(let i=0;i<=16;i++)g.addColorStop(i/16,`rgba(0,0,0,${rv(m.x+m.w*i/16)})`);c.fillStyle=g;c.fillRect(m.x,m.y,m.w,m.h)}},()=>m.ls.forEach((l,i)=>txt(l,cx,m.y+23.5+i*22,17,400,'#fff')));
    K.clip(m.x,m.y,m.w,m.h,18,()=>{const c=C();for(let i=0;i<m.w*m.h/7;i++){const a=rnd(i)*6.28+t*(.6+rnd(i+.3)),ox=m.x+rnd(i*1.7)*m.w,v=rv(ox),qx=ox+Math.cos(a)*3+v*(rnd(i+9)-.5)*34,qy=m.y+rnd(i*2.3+5)*m.h+Math.sin(a*1.3)*3+v*(rnd(i+4)-.5)*26,al=(.35+.65*Math.abs(Math.sin(t*3*(.5+rnd(i+2))+i)))*(1-v);if(al>.02){c.fillStyle=`rgba(255,255,255,${al*.95})`;const r=.75+rnd(i+7)*.75;c.fillRect(qx,qy,r,r)}}});touch(fx,m.y+22,IO(t,.85,1.9,.2))}});break}
default:{const p=Lin(t,.05,.26),q=p*p*p,z=bub(O.me),y=62,u=Math.max(0,t-.31),sh=u>0?Math.exp(-u*9)*Math.sin(u*55):0;
  msg(O.me,1,(w+z.w)/2+4,y,{cx:w/2,cy:y+z.h/2,s:(2.7-1.7*q)*(u>0?1-.07*Math.exp(-u*14)*Math.cos(u*32):1),r:-.16*(1-q)+sh*.012,a:Lin(t,0,.1),dy:-26*(1-q)+sh*2.6});}}},K.one('jn_effect_slam',['effect_slam','effect_loud','effect_gentle','effect_invisible_ink'],[null,
 null,
 null,
 null]));
K.acts('jn_effect_slam',[['effect_slam','말풍선 효과 · Slam'],['effect_loud','말풍선 효과 · Loud'],['effect_gentle','말풍선 효과 · Gentle'],['effect_invisible_ink','말풍선 효과 · Invisible Ink']],{'effect_slam':{dur:1.9,parts:null,box:[320,150],spec:{"el":"파란 말풍선","steps":"크게 나타남 → 빠르게 떨어짐 → 쿵 → 미세한 흔들림 → 정지","enter":"확대 상태에서 가속하며 낙하","hold":"말풍선 정지","exit":"옅어짐"},rl:null,ond:null,poster:null,k:[]},
'effect_loud':{dur:2.3,parts:null,box:[340,190],spec:{"el":"파란 말풍선","steps":"등장 → 크게 부풀며 떨림 → 원래 크기","enter":"제자리에서 확대","hold":"커진 상태에서 글자와 함께 떨림","exit":"옅어짐"},rl:null,ond:null,poster:null,k:[]},
'effect_gentle':{dur:2.8,parts:null,spec:{"el":"파란 말풍선, 작은 글자","steps":"작은 글자로 등장 → 천천히 원래 크기로","enter":"부드러운 확대","hold":"천천히 커지는 글자","exit":"옅어짐"},rl:null,ond:null,poster:null,k:[],box:[fitw('me',50),110]},
'effect_invisible_ink':{dur:4.4,parts:null,spec:{"el":"파란 말풍선, 반짝이는 입자","steps":"입자로 가려진 상태 → 손가락으로 문지름 → 글자 드러남 → 다시 가려짐","enter":"입자가 덮인 채 등장","hold":"입자가 계속 반짝이며 움직임","exit":"옅어짐"},rl:null,ond:null,poster:null,k:[],box:[fitw('me',50),110]}});

/* ───── C 전체 화면 효과(입자·그래픽만) ───── */
const RC=['#ff3b30','#ff9500','#ffcc00','#34c759','#30b0ff','#5856d6','#ff2d92'];
const FX=(id,n,d,sp,fn)=>D(3,12,'effect_'+id,'화면 효과 · '+n,[393,698],d,sp,fn,{full:1,own:1});
FX('echo','Echo',3.6,'같은 말풍선 여러 개|가운데서 복제됨 → 화면 전체로 퍼짐 → 사라짐|원래 자리에서 튀어나오며 퍼짐|제각각 크기로 떠다님|작아지며 옅어짐',(t,w,h)=>{
  const z=bub(O.me);for(let i=0;i<34;i++){const a=.02+i*.035,k=S(t,a,.75,.8),e=E(t,2.3+rnd(i+5)*.7,.5),s=.35+rnd(i+1)*.95,tx=rnd(i*3+2)*w,ty=rnd(i*5+3)*h;if(k>0)G({a:Lin(t,a,.12)*(1-e),s:s*lerp(.3,1,k)*(1-.4*e),dx:lerp(w*.68,tx,k)-z.w/2,dy:lerp(h*.78,ty,k)-t*7*s-z.h/2,x:z.w/2,y:z.h/2},()=>msg(O.me,1,z.w+4,0,{}))}});
FX('spotlight','Spotlight',3.4,'말풍선, 빛줄기, 어두운 막|주변이 어두워짐 → 위에서 조명이 내려와 메시지를 비춤 → 조명 꺼짐|빛이 좌우로 움직이다 멈춤|빛이 아주 약하게 흔들림|밝아지며 사라짐',(t,w,h)=>{
  const z=bub(O.me),x=w/2,y=h*.56,a=E(t,0,.4)*(1-E(t,2.9,.45)),sw=Math.sin(t*3.4)*Math.exp(-t*1.5)*120+Math.sin(t*1.6)*4,R=Math.max(z.w*.72,95),c=C(),X=x+sw;
  G({a},()=>{const c=C();c.fillStyle='rgba(0,0,0,.62)';c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-out';c.save();c.translate(X,y);c.scale(1,.62);let g=c.createRadialGradient(0,0,R*.55,0,0,R);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);c.restore();c.globalCompositeOperation='source-over';
    c.beginPath();c.moveTo(x-10,-10);c.lineTo(x+10,-10);c.lineTo(X+R*.92,y);c.ellipse(X,y,R*.92,R*.57,0,0,Math.PI);c.closePath();c.fillStyle=grad(0,0,0,y+R*.5,['rgba(255,250,225,.6)','rgba(255,250,225,.16)','rgba(255,250,225,.12)']);c.fill()});
  G({a:E(t,0,.25)*(1-E(t,3.05,.3))},()=>msg(O.me,1,x+z.w/2+4,y-z.h/2,{}))});
FX('balloons','Balloons',5,'색색의 풍선|아래에서 떠올라 → 좌우로 흔들리며 → 위로 빠져나감|화면 아래에서 진입|서로 다른 속도로 상승|화면 위로 나감',(t,w,h)=>{
  for(let i=0;i<22;i++){const s=.62+rnd(i+1)*.75,d=rnd(i*2+1)*1.7,u=t-d;if(u<0)continue;const v=h/(1.75+rnd(i+7)*.7),y=h+80*s-u*v*.72-u*u*v*.12,x=w*(rnd(i*3+4)*1.02-.01)+Math.sin(u*1.7+i)*13;if(y<-220)continue;const col=RC[i%7];
    G({dx:x,dy:y,s,r:Math.sin(u*1.7+i+.8)*.07},()=>{const c=C();c.beginPath();c.moveTo(0,50);c.bezierCurveTo(9+Math.sin(u*4)*5,75,-9,95,Math.sin(u*3)*7,128);c.strokeStyle='rgba(150,150,155,.8)';c.lineWidth=1;c.stroke();
      const g=c.createRadialGradient(-12,-17,3,0,0,54);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.2,col+'dd');g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.moveTo(0,48);c.bezierCurveTo(-24,34,-38,12,-38,-8);c.bezierCurveTo(-38,-32,-20,-46,0,-46);c.bezierCurveTo(20,-46,38,-32,38,-8);c.bezierCurveTo(38,12,24,34,0,48);c.fill();c.beginPath();c.moveTo(-5,54);c.lineTo(5,54);c.lineTo(0,46);c.fillStyle=col;c.fill()})}});
FX('confetti','Confetti',4.6,'색종이|위에서 쏟아짐 → 뒤집히며 흩날림 → 아래로 사라짐|화면 위에서 진입|회전하며 낙하|화면 아래로 나감',(t,w,h)=>{
  const c=C();for(let i=0;i<230;i++){const d=rnd(i)*1.5,u=t-d;if(u<0)continue;const v=h/(1.7+rnd(i+3)*1.15),y=-20+u*v,x=rnd(i*2+7)*w+Math.sin(u*(1.5+rnd(i)*2)+i)*22;if(y>h+20)continue;c.save();c.translate(x,y);c.rotate(u*(rnd(i+5)-.5)*7+i);c.scale(1,Math.cos(u*(5+rnd(i+6)*6)+i));c.fillStyle=RC[i%7];const z=.7+rnd(i+8)*.7;if(i%4===0){c.beginPath();c.arc(0,0,3.6*z,0,7);c.fill()}else c.fillRect(-3.2*z,-5.5*z,6.4*z,11*z);c.restore()}});
FX('love','Love',3.6,'커다란 하트 풍선|말풍선 자리에서 하트가 부풀어 오름 → 두근 → 위로 떠오름|작은 점에서 확대|두 번 두근거림|위로 떠올라 나감',(t,w,h)=>{
  const k=S(t,0,.75,.62),b=.05*(Math.exp(-Math.pow((t-1.25)*9,2))+Math.exp(-Math.pow((t-1.62)*9,2))),up=Math.pow(Math.max(0,t-2.05),2)*h*.62;
  G({dx:lerp(w*.7,w/2,clamp(k,0,1))+Math.sin(t*3)*4*Lin(t,1.8,.5),dy:lerp(h*.72,h*.46,clamp(k,0,1))-up,s:Math.max(0,k)*(1+b)*1.08,r:Math.sin(t*2.6)*.05*Lin(t,1.8,.5)},()=>{const c=C(),q=new Path2D('M0 118C-86 52-134 12-134-44-134-90-100-118-66-118-38-118-14-102 0-74 14-102 38-118 66-118 100-118 134-90 134-44 134 12 86 52 0 118z'),g=c.createRadialGradient(-52,-62,8,0,0,185);g.addColorStop(0,'#ff9db8');g.addColorStop(.35,'#ff3b6e');g.addColorStop(1,'#d4003f');c.fillStyle=g;c.fill(q);c.save();c.clip(q);c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-70,-72,30,16,-.7,0,7);c.fill();c.restore()})});
FX('lasers','Lasers',4,'레이저 광선|아래쪽 한 점에서 발사 → 색이 바뀌며 화면을 훑음 → 꺼짐|빛줄기가 빠르게 뻗음|여러 색이 엇갈려 움직임|빛이 옅어짐',(t,w,h)=>{
  const c=C(),al=E(t,0,.25)*(1-E(t,3.5,.45)),R=Math.hypot(w,h)*1.1*E(t,0,.35),x0=w/2,y0=h*.8;c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<18;i++){const an=-Math.PI/2+Math.sin(t*(1.1+rnd(i)*.9)+i*1.9)*1.75,hu=(i*47+t*95)%360,x1=x0+Math.cos(an)*R,y1=y0+Math.sin(an)*R,p=al*(.55+.45*Math.sin(t*9+i*2));[[11,.13],[4.5,.35],[1.5,1]].forEach(q=>{c.strokeStyle=c.createLinearGradient(x0,y0,x1,y1);const g=c.createLinearGradient(x0,y0,x1,y1),hs=q[0]<2?`hsla(${hu},100%,82%,`:`hsla(${hu},100%,56%,`;g.addColorStop(0,hs+p*q[1]+')');g.addColorStop(1,hs+p*q[1]*.35+')');c.strokeStyle=g;c.lineWidth=q[0];c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()})}
  const g=c.createRadialGradient(x0,y0,0,x0,y0,60);g.addColorStop(0,`rgba(255,255,255,${al*.9})`);g.addColorStop(.25,`rgba(190,120,255,${al*.4})`);g.addColorStop(1,'rgba(120,80,255,0)');c.fillStyle=g;c.fillRect(x0-60,y0-60,120,120);c.restore()});
FX('fireworks','Fireworks',5.2,'불꽃|쏘아 올림 → 터짐 → 둥글게 퍼지며 떨어짐|아래에서 빛줄기 상승|연달아 폭발|불씨가 옅어지며 낙하',(t,w,h)=>{
  const c=C();c.save();c.globalCompositeOperation='lighter';[[.0,.3,.3,45],[.45,.72,.24,205],[1,.45,.42,330],[1.5,.2,.2,140],[1.95,.8,.45,275],[2.4,.5,.2,20],[2.75,.3,.42,190]].forEach(([a,fx,fy,hu],j)=>{const u=t-a;if(u<0)return;const X=fx*w,Y=fy*h;
    if(u<.55){const p=1-Math.pow(1-u/.55,2);for(let i=0;i<12;i++){const q=Math.max(0,p-i*.022);c.fillStyle=`hsla(${hu},100%,82%,${.9-i*.075})`;c.beginPath();c.arc(X+Math.sin(q*9+j)*2,lerp(h*1.02,Y,q),2.2-i*.13,0,7);c.fill()}return}
    const v=u-.55,L=1.85;if(v>L)return;const R=w*.36*(1-Math.exp(-v*3.1)),fl=Math.max(0,1-v*7);if(fl){const g=c.createRadialGradient(X,Y,0,X,Y,95);g.addColorStop(0,`rgba(255,255,255,${fl})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(X-95,Y-95,190,190)}
    for(let i=0;i<84;i++){const an=i*2.39996,el=Math.sqrt(1-Math.pow(1-2*(i+.5)/84,2))*(.9+.1*rnd(i)),al=Math.pow(1-v/L,1.35)*(.65+.35*Math.sin(v*34+i));for(let k=0;k<6;k++){const vv=Math.max(0,v-k*.032),r=w*.36*(1-Math.exp(-vv*3.1))*el;c.fillStyle=`hsla(${hu+(i%3)*18},100%,${k?62:84}%,${Math.max(0,al)*(1-k/6)})`;c.beginPath();c.arc(X+Math.cos(an)*r,Y+Math.sin(an)*r+38*vv*vv,2.7-k*.3,0,7);c.fill()}}});c.restore()});
FX('celebration','Celebration',4.2,'금빛 불꽃 가루|오른쪽 위에서 금빛 불꽃이 쏟아짐 → 화면 전체로 퍼짐 → 잦아듦|모서리에서 분사|반짝이며 흩날림|양이 줄며 사라짐',(t,w,h)=>{
  const c=C();c.save();c.globalCompositeOperation='lighter';for(let i=0;i<560;i++){const a=i/560*2.75,u=t-a,life=.8+rnd(i)*.75;if(u<0||u>life)continue;const an=Math.PI*(.56+.46*rnd(i+1))+Math.sin(a*2.3)*.12,sp=(280+rnd(i+2)*560)*h/698,dr=(1-Math.exp(-u*1.9))/1.9,X=w*.97+Math.cos(an)*sp*dr,Y=h*.03+Math.sin(an)*sp*dr+150*u*u,q=1-u/life,e=Math.exp(-u*1.9),vx=Math.cos(an)*sp*e*.03,vy=(Math.sin(an)*sp*e+300*u)*.03;c.strokeStyle=`hsla(${36+rnd(i+4)*14},100%,${62+rnd(i+5)*28}%,${q*(.55+.45*Math.sin(t*38+i))})`;c.lineWidth=1+rnd(i+6)*1.5;c.lineCap='round';c.beginPath();c.moveTo(X,Y);c.lineTo(X-vx,Y-vy);c.stroke()}
  const al=E(t,0,.2)*(1-E(t,2.6,.6)),g=c.createRadialGradient(w,0,0,w,0,170);g.addColorStop(0,`rgba(255,244,205,${al})`);g.addColorStop(.3,`rgba(255,196,80,${al*.4})`);g.addColorStop(1,'rgba(255,170,40,0)');c.fillStyle=g;c.fillRect(w-170,0,170,170);c.restore()});
FX('shooting_star','Shooting Star',2.8,'별똥별과 꼬리|왼쪽 위에서 나타남 → 대각선으로 가로지름 → 빛 가루를 남기고 사라짐|빛이 켜지며 출발|꼬리와 가루가 따라감|화면 밖으로 나가며 옅어짐',(t,w,h)=>{
  const c=C(),ps=q=>[lerp(-.1,1.15,q)*w,h*(.14+.5*q*q+.05*q)],at=u=>{const k=clamp(u/1.35,0,1);return k*k*(1.6-.6*k)};c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<260;i++){const a=i/260*1.35,u=t-a;if(u<0||u>1.2)continue;const [X,Y]=ps(at(a)),q=1-u/1.2;c.fillStyle=`hsla(${[48,200,320][i%3]},100%,84%,${q*(.35+.65*Math.abs(Math.sin(u*19+i)))})`;c.beginPath();c.arc(X+(rnd(i)-.5)*46*u-24*u,Y+(rnd(i+1)-.4)*46*u+34*u*u,(1+rnd(i+2)*1.5)*q,0,7);c.fill()}
  if(t<1.4){for(let i=60;i>=0;i--){const [X,Y]=ps(at(Math.max(0,t-i*.0062)));c.fillStyle=`rgba(255,${240-i},${200-i*2},${.17*(1-i/60)})`;c.beginPath();c.arc(X,Y,8.5*(1-i/64),0,7);c.fill()}const [X,Y]=ps(at(t)),g=c.createRadialGradient(X,Y,0,X,Y,36);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,240,190,.6)');g.addColorStop(1,'rgba(255,220,140,0)');c.fillStyle=g;c.fillRect(X-36,Y-36,72,72);c.translate(X,Y);c.rotate(t*5);c.fillStyle='#fff';c.beginPath();for(let i=0;i<10;i++){const r=i%2?4.6:11;c.lineTo(Math.cos(i*.6283)*r,Math.sin(i*.6283)*r)}c.fill()}c.restore()});

/* ───── C 텍스트 효과: fn(i,글자수,t)→{s,dx,dy,r,a,glow} ───── */
const TX=(id,n,d,sp,fn)=>D(4,13,'text_'+id,'텍스트 효과 · '+n,[fitw('me',100,230),110],d,'파란 말풍선, 글자|'+sp+'|말풍선과 함께 등장|글자별 움직임|원래 글자로 돌아온 뒤 옅어짐',(t,w)=>{
  const s=Array.from(O.me.replace(/\n/g,' ')),z=bub(O.me,900),full=z.w>300?300/z.w:1,y=36,u=t-.45,F=s.map((q,i)=>fn(i,s.length,u)),W=s.map((q,i)=>(tw(s.slice(0,i+1).join(''),17)-tw(s.slice(0,i).join(''),17))),tot=W.reduce((a,b,i)=>a+b*(F[i].s||1),0),ex=id==='explode'?0:Math.max(0,tot-W.reduce((a,b)=>a+b,0));G({s:full,x:w/2,y:55},()=>msg(O.me,1,(w+z.w+ex)/2+4,y,{w:z.w+ex,h:z.h,s:lerp(.6,1,S(t,0,.42,.8)),a:Lin(t,0,.1),body:m=>{
    let c=m.x+(m.w-tot)/2;
    s.forEach((q,i)=>{const f=F[i],k=f.s==null?1:f.s,cw=W[i]*k;G({a:f.a,s:k,r:f.r,x:0,y:-6,dx:c+cw/2+(f.dx||0),dy:y+23.5+(f.dy||0)},()=>{const dr=()=>txt(q,0,0,17,f.w||400,'#fff','center');if(f.glow>.02)shade(9*f.glow,0,'#fff',dr);dr()});c+=cw})}}))});
const bell=(u,a,d)=>u<a||u>a+d?0:Math.sin((u-a)/d*Math.PI)**2;
TX('big','Big',2.6,'글자가 왼쪽부터 차례로 커짐 → 잠시 유지 → 원래 크기',(i,n,u)=>{const k=S(u,i/n*.4,.45,.6)-S(u,1.25+i/n*.3,.45,.85);return{s:1+.38*k,dy:2*k}});
TX('small','Small',2.6,'글자가 차례로 작아짐 → 잠시 유지 → 원래 크기',(i,n,u)=>{const k=S(u,i/n*.4,.45,.8)-S(u,1.25+i/n*.3,.45,.7);return{s:1-.45*k,dy:-1.5*k}});
TX('shake','Shake',2.2,'글자 전체가 좌우로 빠르게 흔들림 → 멈춤',(i,n,u)=>({dx:Math.sin(u*34)*3.4*(E(u,0,.12)-E(u,.75,.35))}));
TX('nod','Nod',2.4,'글자가 끄덕이듯 위아래로 움직임 → 멈춤',(i,n,u)=>({dy:Math.sin(Math.max(0,u-i*.012)*15)*3.6*(E(u,0,.12)-E(u,1,.4))}));
TX('explode','Explode',2.8,'글자가 부풀었다가 사방으로 터짐 → 다시 모임',(i,n,u)=>{const p=E(u,0,.2)*(1-Lin(u,.2,.05)),k=S(u,.22,.55,.95)-S(u,1.15,.5,.8),a=rnd(i+2)*6.28,R=26+rnd(i+5)*40;return{dx:Math.cos(a)*R*k+(i-n/2)*k*3,dy:Math.sin(a)*R*.62*k,r:(rnd(i+7)-.5)*5*k,s:1+.12*p+.25*k*(rnd(i)-.3),a:1-.55*clamp(k,0,1)}});
TX('ripple','Ripple',2.6,'물결이 글자를 왼쪽에서 오른쪽으로 지나감',(i,n,u)=>{const b=bell(u,i/n*.75,.42)+bell(u,.8+i/n*.6,.42);return{dy:-6*b,s:1+.16*b}});
TX('bloom','Bloom',2.6,'글자가 빛을 내며 피어나듯 부풂 → 원래대로',(i,n,u)=>{const b=bell(u,Math.abs(i-n/2)/n*.7,.95);return{s:1+.24*b,glow:b,w:b>.45?600:400}});
TX('jitter','Jitter',2.4,'글자 하나하나가 불규칙하게 잘게 떨림 → 멈춤',(i,n,u)=>{const e=E(u,0,.12)-E(u,1.2,.35),q=Math.floor(Math.max(0,u)*22),f=Math.max(0,u)*22-q,j=k=>lerp(rnd(q*3.1+i*7.7+k)-.5,rnd((q+1)*3.1+i*7.7+k)-.5,f)*e;return{dx:j(1)*3.4,dy:j(2)*4.4,r:j(3)*.3}});

/* ───── C 서식 ───── */
const FMT=(id,n,ico,on)=>D(4,14,'format_'+id,'텍스트 서식 · '+n,[320,130],3.4,'글자, 선택 영역, 서식 막대|글자 선택 → 서식 막대 등장 → 누름 → 글자 모양 전환 → 막대 닫힘|막대가 글자 위에서 확대|서식이 적용된 글자|함께 옅어짐',(t,w)=>{
  const s=O.me,z=Math.min(20,20*270/tw(s,20)),W=tw(s,z),X=(w-W)/2,y=98,k=S(t,.45,.4,.78)-S(t,2.35,.3,1),a=E(t,1.45,.25),se=E(t,.15,.25)*(1-E(t,2.35,.25)),p=P();
  G({a:se},()=>{rr(X-3,y-z,W*E(t,.15,.35)+6,z*1.38,3,'rgba(0,122,255,.24)')});on(t,a,s,X,y,z,W);
  G({s:lerp(.4,1,k),a:k*2,x:w/2,y:66},()=>{glass(w/2-122,14,244,46,23);['B','I','U','S','fx'].forEach((q,i)=>{const cx=w/2-96+i*48,me=i===ico;if(me)cir(cx,37,18*S(t,1.42,.3,.7),p.blue);const c=me&&t>1.48?'#fff':p.ink;if(q==='fx')ic('fx',cx,37,20,c,2);else{txt(q,cx,43.500,18,q==='B'?800:500,c,'center',q==='I');if(q==='U')line([[cx-6,47],[cx+6,47]],c,1.5);if(q==='S')line([[cx-7,37.500],[cx+7,37.500]],c,1.5)}})});touch(w/2-96+ico*48,37,IO(t,1.3,1.6,.2))});
const xf=(b,i)=>(t,a,s,X,y,z,W)=>{G({a:1-a},()=>txt(s,X,y,z,400,P().ink));G({a},()=>txt(s,X+(W-tw(s,z,b,i))/2,y,z,b,P().ink,'left',i))};
FMT('bold','굵게',0,xf(800));FMT('italic','기울임',1,(t,a,s,X,y,z,W)=>{const c=C();c.save();c.translate(X,y);c.transform(1,0,-.2*S(t,1.45,.35,.8),1,0,0);txt(s,0,0,z,400,P().ink);c.restore()});
const ln=d=>(t,a,s,X,y,z,W)=>{txt(s,X,y,z,400,P().ink);const q=E(t,1.45,.35);if(q>0)line([[X,y+d*z],[X+W*q,y+d*z]],P().ink,1.6)};
FMT('underline','밑줄',2,ln(.17));FMT('strikethrough','취소선',3,ln(-.32));
FMT('effect_toggle','효과 적용 전후 (Ripple)',4,(t,a,s,X,y,z)=>{const cs=Array.from(s);cs.forEach((q,i)=>{const b=bell(t-1.6,i/cs.length*.7,.45);txt(q,X+tw(cs.slice(0,i).join(''),z),y-7*b,z,400,P().ink)})});
})();

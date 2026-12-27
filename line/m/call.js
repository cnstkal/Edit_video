/* LINE 통화: 음성·영상. 사용자가 준 실제 화면을 잰 것(흐린 프로필 바탕, 초록 점, 파형, 빨간 X). m/base.js 다음에 불러옴 */
(function(){
const {O,lerp,E,S,T,G,clip,rr,cir,line,tw,touch,press,slot,cover}=K,I=IG,{c01,opt,seg,lb,lp,lu,tl,tm}=I,{V,ico,room,av}=LNM,W='#fff',RD='#ff334b',DM='rgba(255,255,255,.82)';
MM.load({vc0:'../fromm/p/s5.jpg',vc1:'../fromm/p/s4.jpg',vc2:'../fromm/p/n6.jpg',vtv:'../fromm/p/n8.jpg'});
const im=(k,n)=>slot(k,n)||MM.IM[k];
/* 흐린 바탕: 아주 작게 줄였다가 두 번에 나눠 키움(사파리도 됨) */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};let BL;
const blur=(m,x,y,w,h,d)=>lb(()=>{rr(x,y,w,h,0,'#5d6266');if(m){BL=BL||[[60,132],[15,33],[60,132],[60,132]].map(q=>mk(q[0],q[1]));const c=BL.map(q=>q.getContext('2d')),mw=m.videoWidth||m.width,mh=m.videoHeight||m.height,r=Math.min(mw/60,mh/132)*.9;c.forEach(q=>q.imageSmoothingQuality='high');
  c[0].drawImage(m,(mw-60*r)/2,Math.max(0,(mh-132*r)*.4),60*r,132*r,0,0,60,132);c[1].drawImage(BL[0],0,0,15,33);c[2].drawImage(BL[1],0,0,60,132);
  /* 조금씩 옮겨 겹쳐서 네모난 자국을 없앰: 가로 한 번, 세로 한 번 */
  const sp=(q,f,u,v)=>{for(let i=-6;i<=6;i++){q.globalAlpha=1/(i+7);q.drawImage(f,i*u,i*v)}q.globalAlpha=1};sp(c[3],BL[2],1,0);sp(c[2],BL[3],0,1);
  const g=K.c();g.save();g.imageSmoothingQuality='high';g.drawImage(BL[2],7,7,46,118,x,y,w,h);g.restore()}rr(x,y,w,h,0,'rgba(52,54,56,'+(d||.58)+')')});
const mini=(x,y)=>lu(()=>[1,-1].forEach(d=>{line([[x-d*9,y-d*9],[x-d*2,y-d*2]],W,1.7);line([[x-d*7.5,y-d*2],[x-d*2,y-d*2],[x-d*2,y-d*7.5]],W,1.7)}));
const logo=(x,y)=>lu(()=>{const g=K.c();g.save();g.translate(x-24*.62,y-24*.62);g.scale(.62,.62);g.fillStyle='rgba(255,255,255,.42)';g.fill(LG);g.restore();tm('LINE',x,y+1.5,7.5,800,'rgba(70,74,78,.9)')}),LG=new Path2D('M24 5C11.500 5 1.500 13 1.500 22.800c0 8.700 7.800 16 18.300 17.400.7.100 1.700.5 1.900 1.100.2.600.1 1.500.1 2l-.3 1.900c-.1.600-.4 2.300 1.900 1.200s13-7.700 17.700-13.100c3.300-3.600 4.900-7.300 4.900-11.200C46.500 13 36.500 5 24 5z');
/* 단추: 그림 + 작은 글. off 빗금(꺼짐), on 켜짐 */
const bt=(n,x,y,s,o)=>{o=o||{};lu(()=>{G({s:1-.14*(o.p||0),x,y},()=>{if(o.on){cir(x,y,20,W)}const c=o.on?'#333':W;ico(n,x,y,30,c,1);if(o.off){line([[x-11,y-12],[x+12,y+12]],'rgba(60,60,60,.9)',5);line([[x-11,y-12],[x+12,y+12]],W,2.2)}});tm(s,x,y+31,10.5,400,DM)})};
const end=(y,r,p)=>lu(()=>G({s:1-.12*p,x:196.5,y},()=>{cir(196.5,y,r,RD);const d=r*.27;[1,-1].forEach(q=>line([[196.5-d,y-d*q],[196.5+d,y+d*q]],W,r*.17))}));
/* 연결 중 초록 점: 다섯 자리에서 빈자리 하나가 옮겨 다님 */
const dots=(t,y)=>lu(()=>{const e=4-Math.floor(t/.22)%5;for(let i=0;i<5;i++)if(i!==e)cir(196.5+(i-2)*7.3,y,2.7,'#38d67f')});
const WV=[.26,.5,.84,.5,1,.72,.28,.52,.74,.3],wave=(t,y,m)=>lu(()=>WV.forEach((h,i)=>{const k=i/9,v=m?.16:Math.max(.16,h*(.55+.45*Math.sin(t*7.5+i*1.7))*(.75+.25*Math.sin(t*2.3+i*.6))),z=30*v;rr(196.5+(i-4.5)*7.3-1.6,y-z/2,3.2,z,1.6,'rgb('+Math.round(lerp(75,6,k))+','+Math.round(lerp(176,190,k))+','+Math.round(lerp(208,96,k))+')')}));
const clk=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0'),st0=()=>Math.round(+opt('cst')||1),ST={k:'cst',n:'통화 시간 시작 (초)',type:'range',min:1,max:3599,v:1,int:1},SC=seg('lst','보일 장면',[['','연결부터 종료까지'],['w','연결 중만'],['c','통화 중만']]);
/* 장면마다의 때: 연결되는 때 a, 끊는 때 z */
const tm0=(z)=>{const m=opt('lst');return m==='w'?[1e9,1e9]:m==='c'?[-1,1e9]:[1.9,z]};
const leave=(t,z,f)=>{const o=K.ts(E(t,z+.15,.3));if(o>0){K.bc=null;room({})}if(o<1)G({dy:o*852},()=>{K.bc=o<.5?W:null;clip(0,0,393,852,55,f)})};

V(3,'call','음성 통화',7,'흐린 프로필 바탕, 프로필, 초록 점, 파형, 통화 단추|초록 점이 움직이며 연결 → 시간이 올라가고 목소리 파형이 움직임 → 빨간 단추를 누르면 대화방으로|연결 중|대화방',2,t=>{const [a,z]=tm0(5.9),b=opt('lbt'),h=3.5,q=b&&a<1e9&&t>h+.05,on=t>=a,k=on?a<0?1:E(t,a,.3):0;leave(t,z,()=>{blur(im('av2','프로필 3'),0,0,393,852);mini(30,80);logo(364,80);av(2,196.5,232,79);const nm=T('민지');lu(()=>tm(nm,196.5,349,22,600,W));
  if(on){lu(()=>tm(clk(st0()+t-Math.max(0,a)),196.5,376,15,400,W));wave(t,422,b==='s0')}else dots(t,370);
  /* 연결되면 단추 줄이 위로 올라가고 가운데에 영상 단추가 생김 */
  const y=lerp(770,664,k),P=n=>b===n&&a<1e9?press(t,h):0;bt('microphone',60,y,b==='m'&&q?T('마이크 켜기'):T('마이크 끄기'),{off:b==='m'&&q,p:P('m')});if(k>.01)G({a:k},()=>bt('video-camera',196.5,y,T('영상 시작'),{}));bt('speaker-high',333,y,b==='s'&&q?T('스피커 끄기'):T('스피커 켜기'),{on:b==='s'&&q,p:P('s')});end(774,32,press(t,z))});
  if(b&&a<1e9)I.tp(b==='m'?60:333,664,t,h);if(z<1e9)I.tp(196.5,774,t,z)},{opts:[SC,seg('lbt','통화 중에 누를 단추',[['','없음'],['m','마이크 끄기'],['s','스피커 켜기']]),ST]});

/* ── 영상 통화 ── */
const FL=[null,'#2f6bff','#ff8a3d','#ff4fa0','#22b07d','#7a4dff','#ffd23d','#111111','#38c6e8','#c23b2e'],tint=(c,x,y,w,h)=>{if(!c)return;const g=K.c();g.save();g.globalCompositeOperation='soft-light';g.globalAlpha*=.8;g.fillStyle=c;g.fillRect(x,y,w,h);g.restore()};
const cam=(k,n,x,y,w,h,r,c,mir)=>{const m=im(k,n);lp(()=>clip(x,y,w,h,r,()=>{rr(x,y,w,h,0,'#8a9299');if(m){if(mir)G({s:1},()=>{const g=K.c();g.translate(2*x+w,0);g.scale(-1,1);cover(m,x,y,w,h)});else cover(m,x,y,w,h)}tint(c,x,y,w,h)}))};
const ME='내 카메라',YO='상대 카메라';
V(3,'video','영상 통화',8,'상대 화면, 내 작은 화면, 통화 단추, 효과 판, 함께 보기|연결되면 상대가 화면 가득 나오고 내 화면은 왼쪽 위로 → 고른 단추를 누름 → 끊으면 대화방으로|연결 중|대화방',2,t=>{const [a,z]=tm0(6.9),b=opt('vdo'),h=3.3,on=t>=a,q=on&&b&&t>h+.05,k=on?a<0?1:S(t,a,.5,.95):0,P=n=>b===n&&on?press(t,h):0;
  leave(t,z,()=>{lb(()=>rr(0,0,393,852,0,'#000'));
    if(!on){cam('vc0',ME,0,0,393,852,0);lb(()=>rr(0,0,393,852,0,'rgba(30,32,34,.42)'));mini(30,80);logo(364,80);av(2,196.5,232,58);const nm=T('민지');lu(()=>tm(nm,196.5,326,22,600,W));dots(t,347);bt('microphone',60,770,T('마이크 끄기'));bt('video-camera',333,770,T('카메라 끄기'));end(774,32,0);return}
    const w=b==='w'?E(t,h+.1,.45):0,e=b==='e'?E(t,h+.1,.35):0,pk=h+1.25,sel=b==='e'&&t>pk?1:0,fc=sel?FL[1]:null,Y=lerp(0,325,w),sw=e>0,big=sw?['vc0',ME]:['vc1',YO],sm=sw?['vc1',YO]:['vc0',ME];
    cam(big[0],big[1],0,Y,393,852-Y,w>.5?10:0,sw?fc:null);lb(()=>{const g=K.c(),v=g.createLinearGradient(0,640,0,852);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=v;g.fillRect(0,640,393,212);const u=g.createLinearGradient(0,Y,0,Y+110);u.addColorStop(0,'rgba(0,0,0,.3)');u.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=u;g.fillRect(0,Y,393,110)});
    /* 내 화면: 연결될 때 가득 찬 화면에서 왼쪽 위로 작아짐 */
    const py=lerp(62,337,w),X=lerp(0,13,k),y=lerp(0,py,k),pw=lerp(393,105,k),ph=lerp(852,158,k),off=b==='c'&&q,fl=b==='f'&&q;
    if(off){lb(()=>{rr(X,y,pw,ph,7,'#3a3f44')});av(0,X+pw/2,y+ph/2,26)}else if(fl){const u=E(t,h+.05,.4),s=Math.abs(1-2*u);G({x:X+pw/2,y:0},()=>{const g=K.c();g.translate(X+pw/2,0);g.scale(Math.max(.02,s),1);g.translate(-X-pw/2,0);cam(u<.5?'vc0':'vc2',u<.5?ME:'내 카메라 (뒤쪽)',X,y,pw,ph,7)})}else cam(sm[0],sm[1],X,y,pw,ph,7*k);
    const c=1-e;if(c>.01)G({a:c*c01(k)},()=>{const iy=lerp(80,349,w);bt('microphone',45,768,b==='m'&&q?T('마이크 켜기'):T('마이크 끄기'),{off:b==='m'&&q,p:P('m')});bt('video-camera',114,768,off?T('카메라 켜기'):T('카메라 끄기'),{off,p:P('c')});bt('smiley',279,768,T('효과'),{p:P('e')});bt('squares-four',348,768,T('화면 공유'),{p:P('w')});end(776,28,press(t,z));lu(()=>{G({s:1-.14*P('f'),x:322,y:iy},()=>ico('arrows-clockwise',322,iy,24,W));if(w>.5)ico('rows',364,iy,23,W)});if(w<.5)mini(364,iy);if(w<.05)lu(()=>tm(clk(st0()+t-Math.max(0,a)),220,85,14,500,W))});
    if(w>0)G({a:c01(w*2),dy:(1-w)*-325},()=>{lb(()=>rr(0,0,393,325,0,'#000'));lu(()=>{rr(16,72,19,14,4,'#f00');const g=K.c();g.fillStyle=W;g.beginPath();g.moveTo(23,75.5);g.lineTo(29,79);g.lineTo(23,82.5);g.fill();tl(T('함께 보는 영상'),43,84,13.5,400,W);ico('corners-out',282,79,23,W);ico('x',366,79,22,W)});mini(324,79);cam('vtv','함께 볼 영상',0,104,393,221,0)});
    if(e>0)G({dy:(1-e)*330},()=>{lb(()=>{clip(0,530,393,340,16,()=>rr(0,530,393,340,0,'rgba(38,42,48,.72)'))});lu(()=>{line([[186,508],[196.5,514],[207,508]],W,2);['image','smiley','aperture','user-circle'].forEach((n,i)=>{const x=122+i*50;ico(n,x,566,23,i===2?W:'rgba(255,255,255,.55)',i===2&&n!=='aperture');if(i===2)cir(x,584,2,W)})});for(let i=0;i<10;i++){const x=30+i%5*70,y=606+Math.floor(i/5)*74,s=sel?i===1:i===0;if(i===0)lu(()=>{rr(x,y,53,53,11,'rgba(255,255,255,.14)');cir(x+26.5,y+26.5,9,W);cir(x+26.5,y+26.5,7.4,'#4a4f56');line([[x+20.5,y+32.5],[x+32.5,y+20.5]],W,1.6)});else cam('vc0',ME,x,y,53,53,11,FL[i]);if(s)lu(()=>{const g=K.c();g.strokeStyle=W;g.lineWidth=2.4;K.path?K.path(x-1,y-1,55,55,12):g.beginPath();g.stroke();if(i)line([[x+18,y+27],[x+24,y+33],[x+36,y+20]],W,2.4)})}});
  });
  if(on&&b){const p={m:[45,768],c:[114,768],f:[322,80],e:[279,768],w:[348,768]}[b];I.tp(p[0],p[1],t,h);if(b==='e')I.tp(126,632,t,h+1.25)}if(z<1e9){if(b!=='e')I.tp(196.5,776,t,z);else touch(196.5,lerp(540,800,E(t,z-.1,.3)),0)}},{opts:[SC,seg('vdo','통화 중에 할 일',[['','없음'],['m','마이크 끄기'],['c','카메라 끄기'],['f','카메라 앞뒤 바꾸기'],['e','효과 고르기'],['w','함께 보기']]),ST]});
K.MOVE['line-call']=o=>o.cv==='v'?['line-video',{}]:null;
})();

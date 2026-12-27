/* 01~45 기본 형태 · 전화 · 음악 · 타이머 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,rr,cir,txt,tw,ic,touch,press}=K,{mid}=FID,{X,Y,IW,CW,EW,H,W,GY,GR,RD,OR,BL,Z,F,blob,geo,body,isl,swap,neck,pair,eq,ms,sec,IN,OUT,DU,PT,cc,hold,IDLE,M}=DI,PI=Math.PI,cy=Y+H/2;
const empty=(w,h,r)=>blob(X-w/2,Y,w,h,r==null?h/2:r);
const up=(t,a,b)=>S(t,a,.52,.76)-S(t,b,.46,.94);
/* A. 기본 형태 */
const tm0=v=>M.timer({v:t=>v-t,tot:600});
const two=(t,A,b)=>pair(t,A,b,S(t,.75,.6,.72)-S(t,OUT-.05,.5,.92),{c:S(t,.2,.45,.8)-S(t,OUT+.35,.42,.95)});
/* 모양·표시: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,1,'idle','모양·표시',3,'검은 알약 모양|움직이지 않고 그대로 있음|기본 알약|기본 알약',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-idle']){
case 'dynamic-island-expand':{return empty(lerp(IW,CW,S(t,.4,.5,.68)),H);break}
case 'dynamic-island-collapse':{return empty(lerp(CW,IW,S(t,.4,.46,.72)),H);break}
case 'dynamic-island-expand-horizontal':{const a=up(t,.35,2),b=up(t,.47,2.080),l=X-lerp(IW/2,EW/2,a),r=X+lerp(IW/2,EW/2,b);blob(l,Y,r-l,H,H/2);break}
case 'dynamic-island-expand-vertical':{const a=up(t,.35,2.150),b=up(t,.45,2.080);blob(X-lerp(IW,EW,a)/2,Y,lerp(IW,EW,a),lerp(H,160,b),lerp(H/2,46,clamp(b,0,1)));break}
case 'dynamic-island-merge':{return pair(t,M.music(),tm0(272),1-S(t,.6,.6,.8));break}
case 'dynamic-island-split':{return pair(t,M.music(),tm0(272),S(t,.6,.62,.7));break}
case 'dynamic-island-content-appear':{return isl(t,M.music(),S(t,.4,.5,.72));break}
case 'dynamic-island-content-disappear':{return isl(t,M.music(),1-S(t,.5,.46,.86));break}
case 'dynamic-island-two-activities':{return two(t,M.music(),tm0(272));break}
case 'dynamic-island-minimal':{const k=S(t,.25,.6,.7)-S(t,OUT+.05,.5,.92),b=tm0(272),bx=lerp(X+40,X+96,k),w=lerp(30,40,k);neck(X+63,bx-w/2,cy,1);if(k>.02)blob(bx-w/2,Y,w,H,H/2,()=>G({a:clamp(k*2.500-1.200,0,1),s:lerp(.5,1,k),x:bx,y:cy},()=>b.min(bx,cy,t)),OR);empty(IW,H);break}
case 'dynamic-island-activity-switch':{return swap(t,M.music(),tm0(272),S(t,.8,.6,.82),1,0);break}
default:{return empty(IW,H);}}},K.one('jn_dynamic-island-idle',['dynamic-island-idle','dynamic-island-expand','dynamic-island-collapse','dynamic-island-expand-horizontal','dynamic-island-expand-vertical','dynamic-island-merge','dynamic-island-split','dynamic-island-content-appear','dynamic-island-content-disappear','dynamic-island-two-activities','dynamic-island-minimal','dynamic-island-activity-switch'],[{parts:[.5,2.500]},
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 null,
 {parts:PT},
 {parts:PT},
 null]));
K.acts('jn_dynamic-island-idle',[['dynamic-island-idle','기본 대기 상태'],['dynamic-island-expand','넓은 형태로 확장'],['dynamic-island-collapse','작은 알약으로 축소'],['dynamic-island-expand-horizontal','좌우로 확장'],['dynamic-island-expand-vertical','위아래로 확장'],['dynamic-island-merge','두 영역이 하나로 합쳐짐'],['dynamic-island-split','하나의 영역이 둘로 분리'],['dynamic-island-content-appear','콘텐츠가 나타남'],['dynamic-island-content-disappear','콘텐츠가 사라짐'],['dynamic-island-two-activities','두 가지 실시간 활동 동시 표시'],['dynamic-island-minimal','작은 보조 활동 표시'],['dynamic-island-activity-switch','다른 활동으로 전환']],{'dynamic-island-idle':{dur:3,parts:[0.5,2.5],box:[393,232],spec:{"el":"검은 알약 모양","steps":"움직이지 않고 그대로 있음","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-expand':{dur:2.2,parts:null,box:[393,232],spec:{"el":"검은 알약 모양","steps":"양옆이 튀어나가듯 늘어남 → 살짝 넘쳤다가 정착","enter":"기본 알약","hold":"","exit":"넓은 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-collapse':{dur:2.2,parts:null,box:[393,232],spec:{"el":"검은 알약 모양","steps":"양옆이 빠르게 모임 → 살짝 더 작아졌다가 돌아옴","enter":"넓은 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-expand-horizontal':{dur:3,parts:null,box:[393,232],spec:{"el":"검은 알약 모양","steps":"높이는 그대로, 왼쪽과 오른쪽이 차례로 늘어남 → 다시 모임","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-expand-vertical':{dur:3.2,parts:null,box:[393,232],spec:{"el":"검은 알약 모양","steps":"폭이 먼저 열리고 높이가 뒤따라 내려옴 → 모서리가 커지며 정착 → 다시 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-merge':{dur:2.6,parts:null,box:[393,232],spec:{"el":"붙은 표시, 떨어진 원","steps":"오른쪽 원이 끌려옴 → 목이 이어지며 물방울처럼 붙음 → 하나의 넓은 알약","enter":"둘로 나뉜 형태","hold":"","exit":"하나로 합친 형태"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-split':{dur:2.6,parts:null,box:[393,232],spec:{"el":"붙은 표시, 떨어진 원","steps":"오른쪽 끝이 부풀어 나옴 → 목이 가늘어지다 끊어짐 → 원이 살짝 튕기며 자리 잡음","enter":"하나의 넓은 알약","hold":"","exit":"둘로 나뉜 형태"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-content-appear':{dur:2,parts:null,box:[393,232],spec:{"el":"앨범 사진, 소리 막대","steps":"알약이 넓어지면서 안쪽 내용이 작게 시작해 커지며 또렷해짐","enter":"기본 알약","hold":"","exit":"내용이 든 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-content-disappear':{dur:2,parts:null,box:[393,232],spec:{"el":"앨범 사진, 소리 막대","steps":"내용이 작아지며 옅어짐 → 알약이 기본 크기로 모임","enter":"내용이 든 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-two-activities':{dur:5.5,parts:[1.2,4.2],box:[393,232],spec:{"el":"음악(붙은 표시), 타이머(떨어진 원)","steps":"음악 표시 → 타이머가 오른쪽으로 떨어져 나옴 → 함께 유지 → 다시 합쳐지며 기본으로","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-minimal':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"떨어진 원 하나","steps":"알약 옆에서 원이 빠져나옴 → 남은 시간 표시 → 다시 들어감","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-activity-switch':{dur:2.8,parts:null,box:[393,232],spec:{"el":"음악 표시, 타이머 표시","steps":"음악 내용이 작아지며 사라짐 → 알약이 살짝 오므라들었다 펴짐 → 타이머 내용이 커지며 등장","enter":"음악 표시","hold":"","exit":"타이머 표시"},rl:null,ond:null,poster:null,k:[]}});
/* B. 전화 */
const inc=(t,e,o)=>{const a=M.call(Object.assign({inc:1},o)),r=e>.9?Math.sin(t*48)*Math.max(0,Math.sin((t-.8)*PI*1.250))*.5:0;isl(t,a,clamp(e*1.500,0,1.100),e,{dx:r*.8})};
/* 앱 화면이 아일랜드로 들어가거나(1→0) 나옴 */
const app=(t,k,i,a,c)=>{const q=clamp(k,0,1),g=geo(a,c==null?1:c,0),w=lerp(g.w,393,k),h=lerp(H,852,k),y=lerp(Y,0,q),x=X-w/2,r=lerp(H/2,55,q);blob(x,y,w,h,r,()=>{G({a:clamp(1-q*5,0,1)},()=>body(a,g,1,0,t));const s=w/393;G({a:clamp(q*2.500-.25,0,1),s,x:0,y:0,dx:x,dy:y},()=>HM.appscr(i))},a.key)};
/* 통화 2: 한 모션. 고른 동작에 따라 이어 그림 */
hold(2,14,'outgoing-call','통화 2','전화 아이콘, 연결 중 점 세 개|알약이 넓어지며 전화 아이콘 등장 → 점이 차례로 깜빡임 → 접힘|기본 알약|기본 알약',2,t=>{switch((K.O.opt||{})['jn_dynamic-island-outgoing-call']){
case 'dynamic-island-call-active':{return M.call({});break}
case 'dynamic-island-call-timer':{return M.call({txt:t=>ms(sec(T('0:57'))+t)});break}
case 'dynamic-island-facetime-audio':{return M.call({ft:'a'});break}
default:{return M.call({out:1});}}},K.one('jn_dynamic-island-outgoing-call',['dynamic-island-outgoing-call','dynamic-island-call-active','dynamic-island-call-timer','dynamic-island-facetime-audio'],[null,
 null,
 {},
 null]));
K.acts('jn_dynamic-island-outgoing-call',[['dynamic-island-outgoing-call','발신 중'],['dynamic-island-call-active','통화 중 기본 표시'],['dynamic-island-call-timer','통화 시간 카운터'],['dynamic-island-facetime-audio','FaceTime 음성 통화']],{'dynamic-island-outgoing-call':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"전화 아이콘, 연결 중 점 세 개","steps":"알약이 넓어지며 전화 아이콘 등장 → 점이 차례로 깜빡임 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-active':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"전화 아이콘, 통화 시간, 소리 막대","steps":"알약이 넓어지며 통화 표시 등장 → 유지 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-timer':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"통화 시간","steps":"1초마다 숫자가 올라감 (0:57부터 1:02까지 자리 넘어감 포함)","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-facetime-audio':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"전화 아이콘, 통화 시간, 소리 막대","steps":"FaceTime 음성 통화 표시 등장 → 유지 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]}});
/* 통화 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(2,13,'incoming-call','통화 1',DU,'프로필, 이름, 거절·수락 버튼|알약에서 큰 창으로 펼쳐짐 → 울리는 동안 유지 → 접히며 사라짐|기본 알약|기본 알약',2,t=>{switch((K.O.opt||{})['jn_dynamic-island-incoming-call']){
case 'dynamic-island-call-connect':{const p=press(t,.7);if(t<.95)isl(t,M.call({inc:1,pa:p}),1,1);else swap(t,M.call({inc:1}),M.call({t0:1.100,txt:q=>ms(Math.max(0,q-1.100))}),S(t,.95,.55,.8),1,1,1,0);touch(X+EW/2-36,Y+42,IO(t,.5,.85,.2));break}
case 'dynamic-island-call-expand':{isl(t,M.call({}),1,up(t,.85,3.350),{s:1-.04*E(t,.45,.35)*(1-E(t,.85,.15))});touch(X-90,cy,IO(t,.4,.95,.2));break}
case 'dynamic-island-call-other-app':{const k=S(t,.8,.55,.88);if(t>.8)HM.zoom(k,8,X,640,62);isl(t,M.call({}),1,0);break}
case 'dynamic-island-call-end':{const k=E(t,.6,.25),a=M.call({txt:()=>T('3:24')}),b={cw:CW,h:84,key:RD,lead:(x,y)=>{DI.hang(x-1,y,16,RD);txt(L('종료','End'),x+10,y+4.800,13.500,600,RD)}};if(t<1.700)swap(t,a,b,k,1,0);else isl(t,b,1-S(t,1.700,.46,.86));break}
case 'dynamic-island-facetime-video':{return isl(t,M.call({ft:'v'}),cc(t),S(t,.85,.52,.8)-S(t,OUT-.35,.46,.94));break}
case 'dynamic-island-call-mute':{return isl(t,M.call({mute:S(t,.8,.4,.7)-S(t,3,.35,.95)}),1,0);break}
case 'dynamic-island-call-with-activity':{const a=M.call({});a.lead=(x,y)=>ic('call',x-1,y,17,GR);two(t,a,M.music());break}
default:{return inc(t,S(t,.25,.55,.74)-S(t,OUT+.05,.46,.94));}}},K.one('jn_dynamic-island-incoming-call',['dynamic-island-incoming-call','dynamic-island-call-connect','dynamic-island-call-expand','dynamic-island-call-other-app','dynamic-island-call-end','dynamic-island-facetime-video','dynamic-island-call-mute','dynamic-island-call-with-activity'],[{parts:PT},
 null,
 {parts:[1.500,3.300]},
 {box:Z},
 null,
 {parts:[1.500,3.800]},
 {parts:[1.300,2.900]},
 {parts:PT}]));
K.acts('jn_dynamic-island-incoming-call',[['dynamic-island-incoming-call','전화 수신'],['dynamic-island-call-connect','통화 연결'],['dynamic-island-call-expand','통화 중 확장'],['dynamic-island-call-other-app','통화 중 다른 앱 사용'],['dynamic-island-call-end','통화 종료'],['dynamic-island-facetime-video','FaceTime 영상 통화'],['dynamic-island-call-mute','통화 중 마이크 음소거'],['dynamic-island-call-with-activity','통화와 다른 활동 함께 표시']],{'dynamic-island-incoming-call':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"프로필, 이름, 거절·수락 버튼","steps":"알약에서 큰 창으로 펼쳐짐 → 울리는 동안 유지 → 접히며 사라짐","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-connect':{dur:3.4,parts:null,box:[393,232],spec:{"el":"프로필, 이름, 버튼, 통화 시간","steps":"수락을 누름 → 큰 창이 작은 표시로 모임 → 통화 시간과 소리 막대 등장","enter":"전화 수신 창","hold":"","exit":"통화 중 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-expand':{dur:4.6,parts:[1.5,3.3],box:[393,232],spec:{"el":"프로필, 이름, 통화 시간, 스피커·종료 버튼","steps":"작은 통화 표시를 길게 누름 → 큰 창으로 펼쳐짐 → 다시 접힘","enter":"통화 중 표시","hold":"","exit":"통화 중 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-other-app':{dur:3.6,parts:null,box:[393,852],spec:{"el":"앱 화면, 통화 중 표시","steps":"다른 앱을 여는 동안 통화 표시는 위에 그대로 남음 (앱 화면이 아래에서 올라옴)","enter":"통화 중 표시","hold":"","exit":"앱 화면과 통화 중 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-end':{dur:3,parts:null,box:[393,232],spec:{"el":"통화 시간, 전화 아이콘","steps":"종료 → 초록 표시가 빨강으로 바뀜 → 내용이 사라지며 기본 알약으로 모임","enter":"통화 중 표시","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-facetime-video':{dur:5.3,parts:[1.5,3.8],box:[393,232],spec:{"el":"카메라 아이콘, 프로필, 이름, 조절 버튼","steps":"작은 영상 통화 표시 → 조절 버튼이 있는 큰 창으로 펼쳐짐 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-mute':{dur:4.4,parts:[1.3,2.9],box:[393,232],spec:{"el":"통화 시간, 소리 막대, 꺼진 마이크","steps":"소리 막대가 작아지며 빨간 꺼진 마이크로 바뀜 → 다시 소리 막대로","enter":"통화 중 표시","hold":"","exit":"통화 중 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-with-activity':{dur:5.5,parts:[1.2,4.2],box:[393,232],spec:{"el":"통화(붙은 표시), 음악(떨어진 원)","steps":"통화 표시 → 음악이 오른쪽 원으로 떨어져 나옴 → 유지 → 합쳐지며 기본으로","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]}});
/* C. 음악 */
hold(3,25,'music-playing','음악 재생 중 기본 표시','앨범 사진, 소리 막대|알약이 넓어지며 앨범 사진과 소리 막대 등장 → 막대가 계속 움직임 → 접힘|기본 알약|기본 알약',2,()=>M.music());
/* 음악·오디오: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,26,'album-art','음악·오디오',3.200,'앨범 사진|작은 앨범 사진이 큰 창의 앨범 사진 자리로 커지며 이동 → 다시 작아짐|작은 음악 표시|작은 음악 표시',2,t=>{switch((K.O.opt||{})['jn_dynamic-island-album-art']){
case 'dynamic-island-music-resume':{return isl(t,M.music({on:E(t,.7,.4)}),1,0);break}
case 'dynamic-island-music-paused':{return isl(t,M.music({on:1-E(t,.9,.35)}),1,0);break}
case 'dynamic-island-music-progress':{return isl(t,M.music({p:lerp(.18,.82,E(t,.4,3.200))}),1,1);break}
case 'dynamic-island-music-next-track':{const q=S(t,.95,.5,.86);swap(t,M.music({pn:press(t,.75),p:.86}),M.music({n:1,p:.004+.004*Math.max(0,t-1),pn:press(t,.75)}),q,1,1);touch(X+66,Y+154,IO(t,.5,.9,.2));break}
case 'dynamic-island-music-expanded':{return isl(t,M.music(),1,S(t,.3,.55,.76)-S(t,OUT+.05,.48,.92));break}
case 'dynamic-island-music-waveform':{const a=M.music();isl(t,{cw:CW,h:84,key:a.key,trail:a.trail},1,0);break}
case 'dynamic-island-music-background':{return app(t,1-.12*E(t,.35,.35)-.88*S(t,.7,.55,.84),3,M.music());break}
case 'dynamic-island-podcast-playing':{return isl(t,M.music({kind:'pod'}),1,S(t,.3,.55,.76)-S(t,OUT+.05,.48,.92));break}
case 'dynamic-island-audiobook-playing':{return isl(t,M.music({kind:'book'}),1,S(t,.3,.55,.76)-S(t,OUT+.05,.48,.92));break}
default:{const a=M.music();isl(t,{h:a.h,r:a.r,key:a.key,L:a.L,lead:a.lead},1,up(t,.5,2.050));}}},K.one('jn_dynamic-island-album-art',['dynamic-island-album-art','dynamic-island-music-resume','dynamic-island-music-paused','dynamic-island-music-progress','dynamic-island-music-next-track','dynamic-island-music-expanded','dynamic-island-music-waveform','dynamic-island-music-background','dynamic-island-podcast-playing','dynamic-island-audiobook-playing'],[null,
 null,
 null,
 null,
 null,
 {parts:PT},
 {parts:[.5,3.500]},
 {box:Z,poster:.3},
 {parts:PT},
 {parts:PT}]));
K.acts('jn_dynamic-island-album-art',[['dynamic-island-album-art','앨범 사진 표시'],['dynamic-island-music-resume','음악 재생 시작'],['dynamic-island-music-paused','음악 일시정지'],['dynamic-island-music-progress','재생 진행 표시'],['dynamic-island-music-next-track','다음 곡으로 변경'],['dynamic-island-music-expanded','음악 확장 화면'],['dynamic-island-music-waveform','소리 막대 움직임'],['dynamic-island-music-background','음악 앱을 닫아도 계속 재생'],['dynamic-island-podcast-playing','팟캐스트 재생'],['dynamic-island-audiobook-playing','오디오북 재생']],{'dynamic-island-album-art':{dur:3.2,parts:null,box:[393,232],spec:{"el":"앨범 사진","steps":"작은 앨범 사진이 큰 창의 앨범 사진 자리로 커지며 이동 → 다시 작아짐","enter":"작은 음악 표시","hold":"","exit":"작은 음악 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-resume':{dur:2.8,parts:null,box:[393,232],spec:{"el":"앨범 사진, 소리 막대","steps":"멈춘 점들이 막대로 자라나 움직이기 시작","enter":"멈춘 상태","hold":"","exit":"재생 중"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-paused':{dur:2.8,parts:null,box:[393,232],spec:{"el":"앨범 사진, 소리 막대","steps":"움직이던 막대가 줄어들어 점으로 멈춤","enter":"재생 중","hold":"","exit":"멈춘 상태"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-progress':{dur:4,parts:null,box:[393,232],spec:{"el":"진행 막대, 지난 시간, 남은 시간","steps":"막대가 차오르고 양쪽 시간이 함께 바뀜 (빠르게 보여줌)","enter":"재생 초반","hold":"","exit":"재생 후반"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-next-track':{dur:3.4,parts:null,box:[393,232],spec:{"el":"앨범 사진, 곡 제목, 다음 버튼","steps":"다음 버튼을 누름 → 앨범 사진과 제목이 바뀜 → 진행 막대가 처음으로","enter":"첫 번째 곡","hold":"","exit":"다음 곡"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-expanded':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"앨범 사진, 제목, 가수, 진행 막대, 재생 버튼","steps":"작은 음악 표시가 큰 창으로 펼쳐짐 → 재생 유지 → 접힘","enter":"작은 음악 표시","hold":"","exit":"작은 음악 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-waveform':{dur:4,parts:[0.5,3.5],box:[393,232],spec:{"el":"소리 막대","steps":"막대 다섯 개가 서로 다른 박자로 오르내림 (1초마다 이어짐)","enter":"재생 중","hold":"","exit":"재생 중"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-music-background':{dur:3.2,parts:null,box:[393,852],spec:{"el":"앱 화면, 음악 표시","steps":"음악 앱 화면이 위로 작아지며 아일랜드 안으로 들어감 → 작은 음악 표시로 남음","enter":"음악 앱 화면","hold":"","exit":"작은 음악 표시"},rl:null,ond:null,poster:0.3,k:[]},
'dynamic-island-podcast-playing':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"표지, 제목, 15초 뒤로·30초 앞으로 버튼","steps":"작은 표시 → 큰 창으로 펼쳐짐 → 접힘","enter":"작은 표시","hold":"","exit":"작은 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-audiobook-playing':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"책 표지, 제목, 장 이름, 15초 뒤로·30초 앞으로 버튼","steps":"작은 표시 → 큰 창으로 펼쳐짐 → 접힘","enter":"작은 표시","hold":"","exit":"작은 표시"},rl:null,ond:null,poster:null,k:[]}});
/* D. 타이머 */
const V=()=>sec(T('4:59'));
/* 타이머·스톱워치 1: 한 모션. 고른 동작에 따라 이어 그림 */
hold(4,36,'timer','타이머·스톱워치 1','타이머 아이콘, 남은 시간|알약이 넓어지며 주황색 시간 등장 → 줄어듦 → 접힘|기본 알약|기본 알약',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-timer']){
case 'dynamic-island-timer-countdown':{return M.timer({v:t=>sec(T('1:02'))-t,tot:180});break}
default:{return M.timer({v:t=>V()-t});}}},K.one('jn_dynamic-island-timer',['dynamic-island-timer','dynamic-island-timer-countdown'],[null,
 null]));
K.acts('jn_dynamic-island-timer',[['dynamic-island-timer','타이머 실행 중'],['dynamic-island-timer-countdown','남은 시간 카운트다운']],{'dynamic-island-timer':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"타이머 아이콘, 남은 시간","steps":"알약이 넓어지며 주황색 시간 등장 → 줄어듦 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-timer-countdown':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"남은 시간","steps":"1:02에서 0:57까지 1초씩 줄어듦 (자리 넘어감 포함)","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]}});
const ex=(t,o,e)=>isl(t,M.timer(o),1,e==null?1:e);
const cw=o=>M.watch(o);
/* 타이머·스톱워치 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(4,38,'timer-progress','타이머·스톱워치 2',5,'떨어진 원의 진행 고리, 남은 시간|고리가 한 바퀴에서 조금씩 줄어듦 (빠르게 보여줌)|가득 찬 고리|거의 빈 고리',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-timer-progress']){
case 'dynamic-island-timer-pause':{ex(t,{v:q=>V()-Math.min(q,1.200),on:1-E(t,1.200,.25),pr:press(t,1.150)});touch(X-EW/2+40,Y+42,IO(t,.95,1.300,.2));break}
case 'dynamic-island-timer-resume':{ex(t,{v:q=>V()-1.200-Math.max(0,q-1.200),on:E(t,1.200,.25),pr:press(t,1.150)});touch(X-EW/2+40,Y+42,IO(t,.95,1.300,.2));break}
case 'dynamic-island-timer-end':{return isl(t,M.timer({v:q=>Math.max(0,1.200-q),bl:q=>q<1.300?1:.35+.65*Math.pow(Math.cos((q-1.300)*PI*1.500),2)}),1-S(t,3.850,.45,.92),S(t,1.200,.52,.72)-S(t,3.500,.46,.94));break}
case 'dynamic-island-stopwatch':{return isl(t,cw({v:q=>q}),cc(t),0);break}
case 'dynamic-island-stopwatch-count':{return isl(t,cw({v:q=>sec(T('0:57'))+q}),1,1);break}
case 'dynamic-island-stopwatch-lap':{const n=t<1.400?1:2;isl(t,cw({v:q=>42+q,pl:press(t,1.300),lap:q=>[n,n<2?42+q:q-1.400,n<2?1-E(q,1.200,.2):E(q,1.400,.25)]}),1,1);touch(X-EW/2+102,Y+48,IO(t,1.100,1.450,.2));break}
case 'dynamic-island-stopwatch-pause':{isl(t,cw({v:q=>8+Math.min(q,1.300),on:1-E(t,1.300,.25),pr:press(t,1.250)}),1,1);touch(X-EW/2+42,Y+42,IO(t,1.050,1.400,.2));break}
default:{return pair(t,M.music(),M.timer({v:()=>lerp(60,4,E(t,.4,4.200)),tot:60}),1);}}},K.one('jn_dynamic-island-timer-progress',['dynamic-island-timer-progress','dynamic-island-timer-pause','dynamic-island-timer-resume','dynamic-island-timer-end','dynamic-island-stopwatch','dynamic-island-stopwatch-count','dynamic-island-stopwatch-lap','dynamic-island-stopwatch-pause'],[null,
 null,
 null,
 null,
 {parts:PT},
 {parts:[.5,3.500]},
 null,
 null]));
K.acts('jn_dynamic-island-timer-progress',[['dynamic-island-timer-progress','타이머 진행 상태'],['dynamic-island-timer-pause','타이머 일시정지'],['dynamic-island-timer-resume','타이머 재시작'],['dynamic-island-timer-end','타이머 종료'],['dynamic-island-stopwatch','스톱워치 실행'],['dynamic-island-stopwatch-count','스톱워치 시간 증가'],['dynamic-island-stopwatch-lap','스톱워치 랩'],['dynamic-island-stopwatch-pause','스톱워치 일시정지']],{'dynamic-island-timer-progress':{dur:5,parts:null,box:[393,232],spec:{"el":"떨어진 원의 진행 고리, 남은 시간","steps":"고리가 한 바퀴에서 조금씩 줄어듦 (빠르게 보여줌)","enter":"가득 찬 고리","hold":"","exit":"거의 빈 고리"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-timer-pause':{dur:3.2,parts:null,box:[393,232],spec:{"el":"일시정지 버튼, 취소 버튼, 남은 시간","steps":"일시정지를 누름 → 재생 모양으로 바뀌고 시간이 멈춤","enter":"흐르는 시간","hold":"","exit":"멈춘 시간"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-timer-resume':{dur:3.2,parts:null,box:[393,232],spec:{"el":"재생 버튼, 취소 버튼, 남은 시간","steps":"재생을 누름 → 일시정지 모양으로 바뀌고 시간이 다시 줄어듦","enter":"멈춘 시간","hold":"","exit":"흐르는 시간"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-timer-end':{dur:4.6,parts:null,box:[393,232],spec:{"el":"남은 시간, 종료 알림 창","steps":"0:00이 됨 → 큰 창으로 펼쳐지며 시간이 깜빡임 → 접힘","enter":"작은 타이머 표시","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-stopwatch':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"스톱워치 아이콘, 지난 시간","steps":"알약이 넓어지며 스톱워치 시간 등장 → 늘어남 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-stopwatch-count':{dur:4.5,parts:[0.5,3.5],box:[393,232],spec:{"el":"지난 시간(100분의 1초까지)","steps":"큰 창에서 숫자가 빠르게 올라감","enter":"흐르는 시간","hold":"","exit":"흐르는 시간"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-stopwatch-lap':{dur:4.2,parts:null,box:[393,232],spec:{"el":"랩 버튼, 전체 시간, 랩 시간","steps":"랩을 누름 → 이전 랩이 사라지고 새 랩이 0초부터 시작","enter":"랩 1","hold":"","exit":"랩 2"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-stopwatch-pause':{dur:3.2,parts:null,box:[393,232],spec:{"el":"일시정지 버튼, 지난 시간","steps":"일시정지를 누름 → 숫자가 멈추고 재생 모양으로 바뀜","enter":"흐르는 시간","hold":"","exit":"멈춘 시간"},rl:null,ond:null,poster:null,k:[]}});
DI.up=up;DI.app=app;DI.two=two;DI.tm0=tm0;DI.inc=inc;DI.empty=empty;
})();

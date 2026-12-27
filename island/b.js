/* 46~82 지도 · 실시간 현황 · 녹음과 시스템 · 상호작용 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,rr,cir,txt,tw,ic,touch,press}=K,{mid,auth}=FID,{X,Y,IW,CW,EW,H,W,GY,GR,RD,OR,BL,Z,F,blob,geo,body,isl,swap,pair,neck,ms,sec,IN,OUT,DU,PT,cc,hold,M,up,app,two,tm0,inc,empty}=DI,PI=Math.PI,cy=Y+H/2;
/* 거리: n번째로 정한 값들 사이를 숫자로 이어 줌 */
const mt=(a,b,t,s,d)=>{const f=q=>{const m=String(q).match(/^([\d.]+)(.*)$/);return m?[+m[1],m[2]]:[0,'']},p=f(a),q=f(b),v=lerp(p[0],q[0],clamp((t-s)/d,0,1));return(q[0]%1||p[0]%1?v.toFixed(1):Math.round(v/10)*10)+q[1]};
const big=(t,a,e0)=>isl(t,a,1,S(t,.3,.55,.76)-S(t,OUT+.05,.48,.92));
/* E. 지도 */
/* 길 안내: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,46,'maps-start','길 안내',4.200,'방향 화살표, 거리, 길 이름, 도착 정보|기본 알약 → 큰 안내 창으로 펼쳐짐 → 작은 안내 표시로 모임|기본 알약|작은 길 안내 표시',2,t=>{switch((K.O.opt||{})['jn_dynamic-island-maps-start']){
case 'dynamic-island-maps':{return swap(t,M.maps({d:0,m:()=>T('350m')}),M.maps({d:1,m:()=>T('120m')}),S(t,1.200,.55,.84),1,0);break}
case 'dynamic-island-maps-turn':{return swap(t,M.maps({d:-1,m:()=>T('80m')}),M.maps({d:1,m:()=>T('120m')}),S(t,2.200,.55,.86),1,1);break}
case 'dynamic-island-maps-straight':{return big(t,M.maps({d:0,m:()=>T('350m')}));break}
case 'dynamic-island-maps-arriving':{return big(t,M.maps({arr:1,m:()=>T('50m')}));break}
case 'dynamic-island-maps-eta':{return big(t,M.maps({d:1}));break}
case 'dynamic-island-maps-progress':{return isl(t,M.maps({d:1,p:E(t,.5,4),m:()=>mt(T('350m'),T('20m'),t,.5,4)}),1,1);break}
case 'dynamic-island-maps-end':{return isl(t,M.maps({arr:1,big:()=>L('도착했습니다','You have arrived'),m:()=>T('0m')}),1-S(t,2.500,.46,.92),1-S(t,2.150,.5,.9));break}
case 'dynamic-island-maps-background':{return app(t,1-.12*E(t,.35,.35)-.88*S(t,.7,.55,.84),4,M.maps({d:1}));break}
default:{return isl(t,M.maps({d:0,m:()=>T('350m')}),S(t,.25,.5,.76),S(t,.35,.55,.76)-S(t,2.900,.48,.9));}}},K.one('jn_dynamic-island-maps-start',['dynamic-island-maps-start','dynamic-island-maps','dynamic-island-maps-turn','dynamic-island-maps-straight','dynamic-island-maps-arriving','dynamic-island-maps-eta','dynamic-island-maps-progress','dynamic-island-maps-end','dynamic-island-maps-background'],[null,
 null,
 null,
 {parts:PT},
 {parts:PT},
 {parts:PT},
 null,
 null,
 {box:Z,poster:.3}]));
K.acts('jn_dynamic-island-maps-start',[['dynamic-island-maps-start','길 안내 시작'],['dynamic-island-maps','다음 방향 안내'],['dynamic-island-maps-turn','좌회전·우회전 안내'],['dynamic-island-maps-straight','직진 안내'],['dynamic-island-maps-arriving','목적지 도착 임박'],['dynamic-island-maps-eta','이동 시간과 거리'],['dynamic-island-maps-progress','길 안내 진행 상태'],['dynamic-island-maps-end','길 안내 종료'],['dynamic-island-maps-background','지도 앱을 닫아도 안내 유지']],{'dynamic-island-maps-start':{dur:4.2,parts:null,box:[393,232],spec:{"el":"방향 화살표, 거리, 길 이름, 도착 정보","steps":"기본 알약 → 큰 안내 창으로 펼쳐짐 → 작은 안내 표시로 모임","enter":"기본 알약","hold":"","exit":"작은 길 안내 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps':{dur:4,parts:null,box:[393,232],spec:{"el":"방향 화살표, 남은 거리","steps":"직진 안내 → 화살표가 바뀌며 우회전 안내와 새 거리 등장","enter":"직진 안내","hold":"","exit":"우회전 안내"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-turn':{dur:5.2,parts:null,box:[393,232],spec:{"el":"방향 화살표, 거리, 길 이름","steps":"좌회전 안내 → 화살표가 뒤집히며 우회전 안내로 바뀜","enter":"좌회전 안내","hold":"","exit":"우회전 안내"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-straight':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"직진 화살표, 거리, 길 이름","steps":"작은 직진 표시 → 큰 안내 창으로 펼쳐짐 → 접힘","enter":"작은 직진 표시","hold":"","exit":"작은 직진 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-arriving':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"깃발, 도착 안내 글","steps":"작은 안내 표시 → 도착 안내 창으로 펼쳐짐 → 접힘","enter":"작은 안내 표시","hold":"","exit":"작은 안내 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-eta':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"도착 시각, 남은 시간, 남은 거리","steps":"큰 안내 창이 펼쳐지며 아래 줄에 도착 정보 등장 → 접힘","enter":"작은 안내 표시","hold":"","exit":"작은 안내 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-progress':{dur:5,parts:null,box:[393,232],spec:{"el":"방향 화살표, 줄어드는 거리, 진행 막대","steps":"거리가 줄어드는 만큼 진행 막대가 차오름","enter":"먼 거리","hold":"","exit":"가까운 거리"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-end':{dur:3.8,parts:null,box:[393,232],spec:{"el":"도착 안내 글","steps":"도착 글 표시 → 창이 접힘 → 기본 알약으로 돌아감","enter":"도착 안내 창","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-maps-background':{dur:3.2,parts:null,box:[393,852],spec:{"el":"앱 화면, 길 안내 표시","steps":"지도 앱 화면이 위로 작아지며 아일랜드 안으로 들어감 → 작은 안내 표시로 남음","enter":"지도 앱 화면","hold":"","exit":"작은 길 안내 표시"},rl:null,ond:null,poster:0.3,k:[]}});
/* F. 실시간 현황 */
const mn=n=>n+L('분','m'),food=(q,m)=>M.food({q:typeof q==='function'?q:()=>q,m:m||(()=>mn(25))}),FQ=.45;
hold(6,55,'live-activity','실시간 현황 시작','배달 아이콘, 남은 시간|알약이 넓어지며 앱의 현황 등장 → 유지 → 접힘|기본 알약|기본 알약',1,()=>food(FQ));
const step=t=>lerp(lerp(0,1/3,S(t,.7,.55,.86)),2/3,S(t,2,.55,.86));
const sp=(t0,b)=>M.sport({s:t=>[T('2'),t<t0?T('1'):T('2')],ck:t=>[b?b(t):"72'",L('후반전','2nd Half')]});
/* 세 활동: 가운데 붙은 표시 + 양옆 떨어진 원. 문서: iPhone 18 Pro는 최대 세 개 */
const tri=(t,A,b,c,k,j,c0)=>{const q=clamp(j,0,1),lx=lerp(X-78,X-129,j),lw=lerp(30,40,j);if(j>.02){blob(lx-lw/2,Y,lw,H,H/2,()=>G({a:clamp(j*2.500-1.200,0,1),s:lerp(.5,1,j),x:lx,y:cy},()=>c.min(lx,cy,t)),c.key)}neck(lx+lw/2,X-96,cy,1);pair(t,A,b,k,{c:c0})};
/* 실시간 현황: 한 모션. 고른 동작에 따라 이어 그림 */
F(6,56,'live-activity-expand','실시간 현황',2.600,'배달 아이콘, 상태, 진행 막대|길게 누름 → 아이콘이 이어서 커지며 큰 창으로 펼쳐짐|작은 표시|확장 창',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-live-activity-expand']){
case 'dynamic-island-live-activity-collapse':{const g=.07*E(t,.35,.35);isl(t,food(FQ),1,t<.7?1-g:lerp(.93,0,S(t,.7,.5,.86)));touch(X,lerp(Y+130,Y+40,E(t,.35,.4)),IO(t,.25,.75,.15));break}
case 'dynamic-island-live-activity-update':{return isl(t,food(step,q=>mn(q<.9?35:q<2.200?25:12)),1,1);break}
case 'dynamic-island-sports-score':{const a=sp(1.600),k=S(t,1.600,.45,.5)-S(t,1.600,.45,1);isl(t,a,cc(t+.0),0,{s:1+.12*k});break}
case 'dynamic-island-sports-status':{return isl(t,sp(-1,q=>ms(72*60+14+q)),1,S(t,.3,.55,.76)-S(t,3.950,.48,.92));break}
case 'dynamic-island-delivery':{return isl(t,food(q=>lerp(2/3,1,S(q,2.200,.7,.9)),q=>q<2.300?mn(12):L('도착','Here')),1,S(t,.3,.55,.76)-S(t,OUT+1.050,.48,.92));break}
case 'dynamic-island-ride':{return isl(t,M.taxi({q:q=>.15+.85*E(q,1.200,3.200),m:q=>q<2?mn(3):q<2.900?mn(2):q<4.200?mn(1):L('도착','Here')}),1,S(t,.3,.55,.76)-S(t,OUT+1.050,.48,.92));break}
case 'dynamic-island-flight':{return isl(t,M.fly({q:q=>.08+.8*E(q,1.100,3.600),m:q=>q<3?L('1시간 20분','1h 20m'):L('40분','40m')}),1,S(t,.3,.55,.76)-S(t,OUT+1.050,.48,.92));break}
case 'dynamic-island-live-activity-end':{return isl(t,food(q=>lerp(2/3,1,S(q,.4,.55,.9)),()=>L('도착','Here')),1-S(t,2.350,.46,.92),1-S(t,2,.5,.9));break}
case 'dynamic-island-multiple-activities':{return tri(t,M.music(),tm0(272),food(FQ),S(t,.75,.6,.72)-S(t,4.900,.5,.92),S(t,1.500,.6,.72)-S(t,4.700,.5,.92),S(t,.2,.45,.8)-S(t,5.250,.42,.95));break}
default:{isl(t,food(FQ),1,S(t,.85,.55,.76),{s:1-.04*E(t,.45,.35)*(1-E(t,.85,.15))});touch(X-90,cy,IO(t,.4,.95,.2));}}},K.one('jn_dynamic-island-live-activity-expand',['dynamic-island-live-activity-expand','dynamic-island-live-activity-collapse','dynamic-island-live-activity-update','dynamic-island-sports-score','dynamic-island-sports-status','dynamic-island-delivery','dynamic-island-ride','dynamic-island-flight','dynamic-island-live-activity-end','dynamic-island-multiple-activities'],[null,
 null,
 null,
 null,
 {parts:[1.200,3.900]},
 {parts:[1.200,5.200]},
 {parts:[1.200,5.200]},
 {parts:[1.200,5.200]},
 null,
 {parts:[2.300,4.600]}]));
K.acts('jn_dynamic-island-live-activity-expand',[['dynamic-island-live-activity-expand','실시간 현황 확장'],['dynamic-island-live-activity-collapse','실시간 현황 축소'],['dynamic-island-live-activity-update','실시간 현황 진행 업데이트'],['dynamic-island-sports-score','스포츠 경기 실시간 점수'],['dynamic-island-sports-status','경기 시간과 상태'],['dynamic-island-delivery','배달 진행 상황'],['dynamic-island-ride','차량 호출 진행 상황'],['dynamic-island-flight','항공편 진행 상황'],['dynamic-island-live-activity-end','실시간 현황 종료'],['dynamic-island-multiple-activities','여러 실시간 현황 동시 표시']],{'dynamic-island-live-activity-expand':{dur:2.6,parts:null,box:[393,232],spec:{"el":"배달 아이콘, 상태, 진행 막대","steps":"길게 누름 → 아이콘이 이어서 커지며 큰 창으로 펼쳐짐","enter":"작은 표시","hold":"","exit":"확장 창"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-live-activity-collapse':{dur:2.4,parts:null,box:[393,232],spec:{"el":"배달 아이콘, 상태, 진행 막대","steps":"위로 쓸어올림 → 큰 창이 작은 표시로 모임","enter":"확장 창","hold":"","exit":"작은 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-live-activity-update':{dur:4.2,parts:null,box:[393,232],spec:{"el":"상태 글, 단계 아이콘, 진행 막대","steps":"막대가 다음 단계까지 차오르고 아이콘 색과 글이 바뀜 (두 번)","enter":"주문 확인","hold":"","exit":"배달 중"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-sports-score':{dur:4.6,parts:null,box:[393,232],spec:{"el":"두 팀 표시, 점수","steps":"한 팀이 득점 → 점수가 튀어오르며 바뀜","enter":"2 : 1","hold":"","exit":"2 : 2"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-sports-status':{dur:5,parts:[1.2,3.9],box:[393,232],spec:{"el":"두 팀 이름, 점수, 경기 시간, 전·후반 표시","steps":"작은 표시가 펼쳐짐 → 경기 시간이 흐름 → 접힘","enter":"작은 점수 표시","hold":"","exit":"작은 점수 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-delivery':{dur:6.3,parts:[1.2,5.2],box:[393,232],spec:{"el":"배달 상태, 단계 아이콘, 남은 시간","steps":"펼쳐짐 → 배달 중에서 도착까지 막대가 차오름 → 접힘","enter":"작은 표시","hold":"","exit":"작은 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-ride':{dur:6.3,parts:[1.2,5.2],box:[393,232],spec:{"el":"차량, 이동 막대, 도착 시간","steps":"펼쳐짐 → 차가 도착 지점까지 움직이며 시간이 줄어듦 → 접힘","enter":"작은 표시","hold":"","exit":"작은 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-flight':{dur:6.3,parts:[1.2,5.2],box:[393,232],spec:{"el":"출발지, 도착지, 비행기, 탑승 정보","steps":"펼쳐짐 → 비행기가 점선을 따라 이동 → 접힘","enter":"작은 표시","hold":"","exit":"작은 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-live-activity-end':{dur:3.6,parts:null,box:[393,232],spec:{"el":"완료 상태, 진행 막대","steps":"마지막 단계가 채워짐 → 창이 접힘 → 기본 알약으로 사라짐","enter":"확장 창","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-multiple-activities':{dur:6,parts:[2.3,4.6],box:[393,232],spec:{"el":"음악, 타이머, 배달 (세 개)","steps":"음악 표시 → 타이머가 오른쪽으로 떨어져 나옴 → 배달이 왼쪽으로 떨어져 나옴 → 차례로 합쳐짐","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]}});
/* G. 녹음·시스템 */
/* 녹음·전송·결제 1: 한 모션. 고른 동작에 따라 이어 그림 */
hold(7,66,'voice-memo','녹음·전송·결제 1','빨간 파형, 녹음 시간|알약이 넓어지며 빨간 파형과 시간 등장 → 녹음 유지 → 접힘|기본 알약|기본 알약',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-voice-memo']){
case 'dynamic-island-screen-recording':{return M.scr();break}
default:{return M.memo();}}},K.one('jn_dynamic-island-voice-memo',['dynamic-island-voice-memo','dynamic-island-screen-recording'],[null,
 null]));
K.acts('jn_dynamic-island-voice-memo',[['dynamic-island-voice-memo','음성 메모 녹음 중'],['dynamic-island-screen-recording','화면 녹화 중']],{'dynamic-island-voice-memo':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"빨간 파형, 녹음 시간","steps":"알약이 넓어지며 빨간 파형과 시간 등장 → 녹음 유지 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-screen-recording':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"녹화 점, 녹화 시간","steps":"알약이 넓어지며 녹화 표시 등장 → 유지 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]}});
/* 결제: 얼굴 확인 → 체크 */
const pay=(t,res)=>{const k=S(t,.3,.55,.74)-S(t,3.300,.46,.94),w=lerp(IW,162,k),h=lerp(H,162,k);blob(X-w/2,Y,w,h,lerp(H/2,46,clamp(k,0,1)),()=>G({a:clamp(k*1.800-.8,0,1),s:lerp(.4,1,k),x:X,y:Y+h/2},()=>{auth(t,X,Y+h/2+6-(1-clamp(k,0,1))*6,70,GR,1.050,1.900,'ok')}))};
/* 녹음·전송·결제 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(7,67,'recording-timer','녹음·전송·결제 2',DU,'녹음 시간|시간만 1초씩 올라감|기본 알약|기본 알약',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-recording-timer']){
case 'dynamic-island-recording-waveform':{return big(t,M.memo());break}
case 'dynamic-island-screen-recording-end':{isl(Math.min(t,1.300),M.scr({pr:press(t,1.200)}),1-S(t,1.950,.46,.92),1-S(t,1.500,.5,.9));touch(X+EW/2-59,Y+42,IO(t,.95,1.350,.2));break}
case 'dynamic-island-airdrop':{return isl(t,M.drop({q:q=>.04+.82*E(q,.8,3.900)}),1,S(t,.3,.55,.76)-S(t,OUT+.75,.48,.92));break}
case 'dynamic-island-airdrop-complete':{return isl(t,M.drop({q:q=>lerp(.84,1,E(q,.3,.6)),done:q=>S(q,1,.45,.6)}),1-S(t,3,.46,.92),1-S(t,2.650,.5,.9));break}
case 'dynamic-island-apple-pay':{return pay(t);break}
default:{const a=M.memo();isl(t,{cw:CW,h:84,key:RD,trail:(x,y,k,q)=>txt(ms(sec(T('0:57'))+q),x+1,y+5.200,15,600,RD,'right')},cc(t),0);}}},K.one('jn_dynamic-island-recording-timer',['dynamic-island-recording-timer','dynamic-island-recording-waveform','dynamic-island-screen-recording-end','dynamic-island-airdrop','dynamic-island-airdrop-complete','dynamic-island-apple-pay'],[{parts:PT},
 {parts:PT},
 null,
 {parts:[1.200,4.900]},
 null,
 {parts:[1.050,3.250]}]));
K.acts('jn_dynamic-island-recording-timer',[['dynamic-island-recording-timer','녹음 시간 카운터'],['dynamic-island-recording-waveform','녹음 파형'],['dynamic-island-screen-recording-end','화면 녹화 종료'],['dynamic-island-airdrop','AirDrop 전송 진행'],['dynamic-island-airdrop-complete','AirDrop 전송 완료'],['dynamic-island-apple-pay','결제 인증 (Apple Pay)']],{'dynamic-island-recording-timer':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"녹음 시간","steps":"시간만 1초씩 올라감","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-recording-waveform':{dur:5.3,parts:[1.2,4.2],box:[393,232],spec:{"el":"파형, 녹음 제목, 시간, 정지 버튼","steps":"작은 파형이 큰 창의 파형으로 넓어짐 → 소리에 따라 흘러감 → 접힘","enter":"작은 녹음 표시","hold":"","exit":"작은 녹음 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-screen-recording-end':{dur:3.6,parts:null,box:[393,232],spec:{"el":"녹화 점, 시간, 중단 버튼","steps":"확장 창에서 중단을 누름 → 창이 접히며 기본 알약으로 사라짐","enter":"녹화 확장 창","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-airdrop':{dur:6,parts:[1.2,4.9],box:[393,232],spec:{"el":"보내는 사진, 받는 사람, 진행 고리","steps":"작은 AirDrop 표시 → 펼쳐짐 → 고리가 차오름 → 접힘","enter":"작은 AirDrop 표시","hold":"","exit":"작은 AirDrop 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-airdrop-complete':{dur:4.2,parts:null,box:[393,232],spec:{"el":"보내는 사진, 진행 고리, 체크 표시","steps":"고리가 끝까지 참 → 체크로 바뀌며 튀어오름 → 접히며 기본 알약으로","enter":"거의 다 찬 고리","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-apple-pay':{dur:4.2,parts:[1.05,3.25],box:[393,232],spec:{"el":"얼굴 인식 그림, 확인 고리, 체크","steps":"알약이 네모로 커짐 → 얼굴 확인 → 체크 → 접힘","enter":"기본 알약","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]}});
/* 9. 별도 분류 */
F(9,73,'file-transfer','파일 전송 진행 (참고용)',DU+.700,'문서 그림, 파일 이름, 진행 고리|작은 표시 → 펼쳐짐 → 고리가 차오름 → 완료 체크 → 접힘|작은 표시|작은 표시',4,t=>isl(t,M.drop({file:1,q:q=>.04+.96*E(q,.8,2.600),done:q=>S(q,3.500,.45,.6)}),1,S(t,.3,.55,.76)-S(t,OUT+.75,.48,.92)));
/* H. 상호작용 */
/* 조작: 한 모션. 고른 동작에 따라 이어 그림 */
F(8,75,'tap-to-app','조작',2.600,'음악 표시, 앱 화면|작은 표시를 누름 → 아일랜드가 아래로 커지며 앱 화면이 됨|작은 음악 표시|음악 앱 화면',1,t=>{switch((K.O.opt||{})['jn_dynamic-island-tap-to-app']){
case 'dynamic-island-long-press-expand':{isl(t,M.music(),1,S(t,.95,.55,.72),{s:1-.05*E(t,.4,.5)*(1-E(t,.95,.12))});touch(X-80,cy,IO(t,.35,1.050,.2));break}
case 'dynamic-island-swipe-collapse':{const g=.07*E(t,.35,.35);isl(t,M.music(),1,t<.7?1-g:lerp(.93,0,S(t,.7,.52,.84)));touch(X,lerp(Y+170,Y+50,E(t,.35,.4)),IO(t,.25,.75,.15));break}
case 'dynamic-island-expanded-switch':{swap(t,M.music(),food(FQ),S(t,1,.55,.84),1,1);touch(lerp(X+110,X-90,E(t,.7,.4)),Y+120,IO(t,.6,1.150,.15));break}
case 'dynamic-island-activity-dismiss':{return isl(t,food(FQ),1-S(t,.6,.5,.7));break}
case 'dynamic-island-priority-switch':{const A=M.music(),b=tm0(272);if(t<1.250)pair(t,A,b,1-S(t,.5,.5,.9));else if(t<1.750)swap(t,A,b,S(t,1.250,.4,.95),1,0);else pair(t,b,A,S(t,1.750,.6,.72));touch(X+96,cy,IO(t,.25,.55,.2));break}
case 'dynamic-island-call-interrupt':{const c=M.call({inc:1,pd:press(t,3.500)}),A=M.music();if(t<3.700)swap(t,A,c,S(t,.8,.55,.78),1,0,1,1);else swap(t,c,A,S(t,3.700,.52,.84),1,1,1,0);touch(X+EW/2-92,Y+42,IO(t,3.250,3.650,.2));break}
default:{app(t,S(t,.75,.52,.88),3,M.music());touch(X-80,cy,IO(t,.35,.7,.2));}}},K.one('jn_dynamic-island-tap-to-app',['dynamic-island-tap-to-app','dynamic-island-long-press-expand','dynamic-island-swipe-collapse','dynamic-island-expanded-switch','dynamic-island-activity-dismiss','dynamic-island-priority-switch','dynamic-island-call-interrupt'],[{box:Z},
 null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_dynamic-island-tap-to-app',[['dynamic-island-tap-to-app','탭해서 앱으로 이동'],['dynamic-island-long-press-expand','길게 눌러 확장'],['dynamic-island-swipe-collapse','확장 화면에서 축소'],['dynamic-island-expanded-switch','확장 상태에서 활동 전환'],['dynamic-island-activity-dismiss','활동 사라짐'],['dynamic-island-priority-switch','표시 우선순위 전환'],['dynamic-island-call-interrupt','전화가 와서 활동이 바뀜']],{'dynamic-island-tap-to-app':{dur:2.6,parts:null,box:[393,852],spec:{"el":"음악 표시, 앱 화면","steps":"작은 표시를 누름 → 아일랜드가 아래로 커지며 앱 화면이 됨","enter":"작은 음악 표시","hold":"","exit":"음악 앱 화면"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-long-press-expand':{dur:2.8,parts:null,box:[393,232],spec:{"el":"음악 표시, 확장 창","steps":"길게 누르는 동안 살짝 눌림 → 큰 창으로 튀어나오듯 펼쳐짐","enter":"작은 음악 표시","hold":"","exit":"음악 확장 창"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-swipe-collapse':{dur:2.4,parts:null,box:[393,232],spec:{"el":"음악 확장 창, 작은 표시","steps":"위로 쓸어올림 → 창이 손가락을 따라 조금 줄다가 작은 표시로 모임","enter":"음악 확장 창","hold":"","exit":"작은 음악 표시"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-expanded-switch':{dur:3.2,parts:null,box:[393,232],spec:{"el":"음악 확장 창, 배달 확장 창","steps":"옆으로 쓸어넘김 → 음악 내용이 사라지고 창 높이가 바뀌며 배달 내용 등장","enter":"음악 확장 창","hold":"","exit":"배달 확장 창"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-activity-dismiss':{dur:2.2,parts:null,box:[393,232],spec:{"el":"배달 표시","steps":"내용이 안쪽으로 모이며 옅어짐 → 알약이 줄어들며 한 번 오므라들었다 돌아옴","enter":"작은 배달 표시","hold":"","exit":"기본 알약"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-priority-switch':{dur:3.6,parts:null,box:[393,232],spec:{"el":"음악, 타이머","steps":"두 활동이 서로 자리를 바꿈: 떨어진 원이 합쳐짐 → 가운데 내용이 바뀜 → 다른 활동이 원으로 떨어져 나옴","enter":"음악이 가운데","hold":"","exit":"타이머가 가운데"},rl:null,ond:null,poster:null,k:[]},
'dynamic-island-call-interrupt':{dur:5.2,parts:null,box:[393,232],spec:{"el":"음악 표시, 전화 수신 창","steps":"음악 표시 → 전화가 오면 큰 수신 창으로 바뀜 → 거절하면 음악 표시로 돌아옴","enter":"작은 음악 표시","hold":"","exit":"작은 음악 표시"},rl:null,ond:null,poster:null,k:[]}});
F(8,82,'return-to-app','아일랜드에서 앱으로 복귀',4.400,'앱 화면, 음악 표시|앱 화면이 아일랜드로 들어감 → 표시를 누름 → 쓰던 앱 화면이 다시 펼쳐짐|앱 화면|앱 화면',1,t=>{app(t,t<2.500?1-S(t,.4,.55,.86):S(t,2.500,.52,.88),3,M.music());touch(X-80,cy,IO(t,2.100,2.450,.2))},{box:Z,poster:.5});
K.clips.sort((a,b)=>a.f-b.f||a.no-b.no);
})();

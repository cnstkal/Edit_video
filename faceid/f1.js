/* 1·2차: 잠금 해제 · 인증 · 설정 · 스캔 · 아이콘 · 암호 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,rnd,P,L,G,clip,rr,cir,line,grad,shade,glass,txt,tw,ic,touch,press}=K,{F,B,GR,RD,PI,C,mid,lines,shake,check,glyph,rings,auth,lock,lockscr,island,scan,cam,wear,dots,pad,cnt,sw,list,pill,alert,panel}=FID;
const W='#fff',D={ond:1},DO={ond:1,own:1};
/* 잠금 화면이 위로 밀려 사라짐 */
const lift=(t,a,fn)=>{const k=E(t,a,.55);G({dy:-150*k*k-60*k,a:1-E(t,a+.15,.38)},fn)};
/* ── 01 잠금 해제 ── */
F(1,2,'faceid_unlock_success','Face ID 인증 성공',[300,230],2.4,'자물쇠, 날짜, 시계|0.0 잠김 → 0.4 인증 → 0.9 자물쇠 열림 → 1.2 잠시 유지 → 1.6 위로 밀려 사라짐|잠긴 자물쇠와 시계|위로 사라짐','1',t=>lift(t,1.6,()=>lockscr(S(t,.9,.38,.72))),DO);
const HOME=[['#34c759','call'],['#0a84ff','camera'],['#ff9f0a','photo'],['#5e5ce6','note'],['#ff2d55','heart'],['#30b0c7','clock'],['#8e8e93','search'],['#ffcc00','bell'],['#af52de','mic'],['#ff3b30','pinloc'],['#00c7be','link'],['#a2845e','doc']];
/* Face ID 인증 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(1,1,'faceid_auth_start','Face ID 인증 1',[150,120],1.5,'자물쇠 아이콘|화면이 켜지며 자물쇠가 나타남 → 잠긴 채로 살짝 커졌다 돌아오며 인증 시작|아무것도 없음|잠긴 자물쇠','1',t=>{switch((K.O.opt||{})['jn_faceid_auth_start']){
case 'faceid_unlock':{lift(t,1.25,()=>lockscr(S(t,.6,.38,.72)));HOME.forEach((h,i)=>{const c=i%4,r=Math.floor(i/4),x=42+c*72,y=72+r*92,k=S(t,1.5+.02*(Math.abs(c-1.5)+Math.abs(r-1)),.55,.82);G({a:k*1.4,s:lerp(1.9,1,k),x:150,y:165},()=>{rr(x-30,y-30,60,60,15,h[0]);ic(h[1],x,y,30,W,2)})});break}
case 'faceid_auth_failed':{const k=E(t,1.35,.35),q=S(t,1.5,.45,.85);G({a:1-k,s:1-.06*k,x:150,y:110},()=>lockscr(0,{sh:shake(t,.6)}));G({a:q,dy:(1-q)*30},()=>{lock(150,70,34,0,W);mid(L('암호 입력','Enter Passcode'),150,130,20,500,W);dots(150,172,0)});break}
default:{const k=S(t,0,.5,.8),p=Math.sin(PI*Lin(t,.7,.5));G({a:E(t,0,.3),s:lerp(.8,1,k)+.07*p,x:75,y:60},()=>lock(75,60,64,0,W));}}},K.one('jn_faceid_auth_start',['faceid_auth_start','faceid_unlock','faceid_auth_failed'],[D,
 D,
 D]));
K.acts('jn_faceid_auth_start',[['faceid_auth_start','Face ID 인증 시작'],['faceid_unlock','Face ID 잠금 해제'],['faceid_auth_failed','Face ID 인증 실패']],{'faceid_auth_start':{dur:1.5,parts:null,box:[150,120],spec:{"el":"자물쇠 아이콘","steps":"화면이 켜지며 자물쇠가 나타남 → 잠긴 채로 살짝 커졌다 돌아오며 인증 시작","enter":"아무것도 없음","hold":"","exit":"잠긴 자물쇠"},rl:null,ond:1,poster:null,k:[]},
'faceid_unlock':{dur:2.8,parts:null,box:[300,330],spec:{"el":"자물쇠, 시계, 앱 아이콘 묶음","steps":"잠금 화면 표시 → 자물쇠 열림 → 위로 이동 → 앱 아이콘이 앞에서 모여들며 등장","enter":"잠긴 자물쇠와 시계","hold":"","exit":"앱 아이콘 묶음"},rl:null,ond:1,poster:null,k:[]},
'faceid_auth_failed':{dur:2.8,parts:null,box:[300,250],spec:{"el":"자물쇠, 시계, 암호 입력 안내, 입력 점","steps":"인증 → 자물쇠가 잠긴 채 좌우로 흔들림 → 시계가 물러나고 암호 입력 안내 등장","enter":"잠긴 자물쇠와 시계","hold":"","exit":"암호 입력 안내"},rl:null,ond:1,poster:null,k:[]}});
[['','성공',1],['_failed','실패',0]].forEach(v=>F(1,5,'faceid_retry'+v[0],'Face ID 재시도 ('+v[1]+')',[150,120],v[2]?2.9:2.7,'자물쇠|첫 실패로 흔들림 → 살짝 커지며 다시 시도 → '+(v[2]?'자물쇠 열림':'다시 흔들림')+'|잠긴 자물쇠|'+(v[2]?'열린 자물쇠':'잠긴 자물쇠'),'1',t=>{const p=Math.sin(PI*Lin(t,1.15,.5));G({s:1+.08*p,x:75,y:60,dx:shake(t,.25)+(v[2]?0:shake(t,1.8))},()=>lock(75,60,64,v[2]?S(t,1.8,.38,.72):0,W))},D));
/* ── 02 인증 ── */
const isl=(res,end,cl)=>t=>island(t,S(t,0,.5,.8)-S(t,cl,.42,.9),90,14,(x,y)=>auth(t,x,y,74,GR,.55,end,res));
F(2,2,'faceid_auth_success','인증 창 성공 (Dynamic Island형)',[180,180],3,'검은 인증 창, 얼굴 아이콘, 체크|위쪽 알약 모양이 정사각형으로 커짐 → 얼굴 아이콘 → 원이 돌며 인식 → 체크 → 알약으로 접힘|작은 알약 모양|작은 알약 모양','',isl('ok',1.35,2.3));
[['success','성공','ok'],['failed','실패','fail']].forEach(v=>F(2,6,'faceid_waiting_'+v[0],'Face ID 인증 대기 → '+v[1],[180,180],4.2,'검은 인증 창, 얼굴 아이콘, 도는 원|창 등장 → 원이 계속 도는 대기 상태 → '+v[1]+'|작은 알약 모양|작은 알약 모양','',isl(v[2],2.5,3.5)));
F(2,7,'faceid_auth_cancel','Face ID 인증 취소',[180,180],2.1,'검은 인증 창, 얼굴 아이콘|창 등장 → 인식 중 → 결과 없이 접힘|작은 알약 모양|작은 알약 모양','',isl(null,9,1.45));
/* Face ID 인증 3: 한 모션. 고른 동작에 따라 이어 그림 */
F(2,2,'faceid_auth_success_classic','Face ID 인증 3',[180,180],2.6,'회색 인증 창, 얼굴 아이콘, 체크|가운데 창이 나타남 → 원이 돌며 인식 → 체크 → 옅어짐|아무것도 없음|체크 표시','',t=>{switch((K.O.opt||{})['jn_faceid_auth_success_classic']){
case 'faceid_success_feedback':{const k=S(t,.42,.34,.45);G({s:t<.42?1:lerp(.86,1,k)+.1*Math.exp(-(t-.42)*9)*Math.sin((t-.42)*22),x:90,y:90},()=>{G({a:1-E(t,.3,.2)},()=>rings(90,90,120,GR,t+.4));G({a:E(t,.3,.2)},()=>{cir(90,90,54,null,GR,6.6);check(90,90,120,E(t,.4,.28),GR,8.4)})});break}
default:{const k=S(t,0,.42,.82);G({a:k*1.5,s:lerp(1.15,1,k),x:90,y:90},()=>{rr(15,15,150,150,28,O.dark?'rgba(58,58,62,.96)':'rgba(236,236,240,.96)');auth(t,90,78,76,O.dark?'#fff':'#55555b',.45,1.3,'ok');mid(K.T('Face ID'),90,150,15,600,O.dark?'#fff':'#55555b')});}}},K.one('jn_faceid_auth_success_classic',['faceid_auth_success_classic','faceid_success_feedback'],[null,
 null]));
K.acts('jn_faceid_auth_success_classic',[['faceid_auth_success_classic','인증 창 성공 (이전 iOS형)'],['faceid_success_feedback','인증 성공 피드백 (햅틱 시점)']],{'faceid_auth_success_classic':{dur:2.6,parts:null,box:[180,180],spec:{"el":"회색 인증 창, 얼굴 아이콘, 체크","steps":"가운데 창이 나타남 → 원이 돌며 인식 → 체크 → 옅어짐","enter":"아무것도 없음","hold":"","exit":"체크 표시"},rl:null,ond:null,poster:null,k:[]},
'faceid_success_feedback':{dur:1.7,parts:null,box:[180,180],spec:{"el":"원, 체크 표시","steps":"체크가 그려지는 순간 살짝 커졌다 제자리로 정착","enter":"도는 원","hold":"","exit":"체크 표시"},rl:null,ond:null,poster:null,k:[]}});
F(2,21,'faceid_reauth_popup','인증 재요청 팝업',[310,260],3.4,'안내 창, 다시 시도·암호 입력·취소 버튼|창 등장 → 취소 누름 → 창이 작아지며 사라짐|아무것도 없음|아무것도 없음','5',(t,w)=>{const a=alert(t,S(t,0,.42,.82)-S(t,2.35,.3,1),15,16,280,L('얼굴이 인식되지 않음','Face Not Recognized'),L('다시 시도하십시오.','Try Again'),[L('Face ID 다시 시도','Try Face ID Again'),L('암호 입력','Enter Passcode'),L('취소','Cancel')],2,IO(t,1.9,2.25,.2));touch(155,a.by(2),IO(t,1.85,2.2,.2))},{own:1});
/* ── 04 얼굴 스캔 ── */
const HD=p=>({hx:Math.sin(p*2*PI),hy:-Math.cos(p*2*PI)}),cy=138,R=92;
F(4,10,'faceid_position_guide','얼굴 위치 안내',[320,340],3.4,'둥근 사각 틀, 원형 틀, 얼굴, 안내 문구|틀 등장 → 얼굴이 들어와 가운데로 → 사각 틀이 원으로 바뀜 → 안내 문구 전환|빈 틀|원형 틀 안의 얼굴','1',(t,w)=>{const x=w/2,k=S(t,0,.5,.85),i=S(t,.7,.8,.85),c=S(t,1.75,.55,.82),r=lerp(20,R,c);G({a:k*1.5,s:lerp(.9,1,k),x,y:cy},()=>{clip(x-R,cy-R,2*R,2*R,lerp(42,R,c),()=>{cam(x,cy,R*1.42,{a:1,dx:(1-i)*150,dy:(1-i)*46})});G({a:1-c*1.5},()=>glyphFrame(x,cy,R+8));scan(x,cy,R,0,{al:c})});
  G({a:E(t,.3,.3)*(1-E(t,1.75,.2))},()=>lines(L('프레임 안에 얼굴을 맞추십시오.','Position your face within the frame.'),x,282,280,18,600));G({a:E(t,1.95,.3)},()=>lines(L('원을 그리듯 머리를 천천히 움직이십시오.','Move your head slowly to complete the circle.'),x,282,280,18,600,null,25))});
const glyphFrame=(x,y,r)=>{const g=C();g.save();g.strokeStyle=P().ink;g.lineWidth=3.6;g.lineCap='round';g.translate(x,y);for(let i=0;i<4;i++){g.rotate(PI/2);g.beginPath();g.moveTo(-r,-r+66);g.lineTo(-r,-r+46);g.quadraticCurveTo(-r,-r,-r+46,-r);g.lineTo(-r+66,-r);g.stroke()}g.restore()};
const PR=(t,a,d)=>{const k=Lin(t,a,d);return clamp(k+.022*Math.sin(k*19)*Math.sin(k*PI),0,1)};
/* 스캔 한 번: 얼굴 + 진행 원 + (완료 시) 초록 원과 체크 */
const scanRun=(t,x,y,r,a,d,o)=>{const p=PR(t,a,d),e=t>=a+d,h=HD(p),q=Math.min(E(t,a-.3,.4),1-E(t,a+d,.35)),ok=E(t,a+d+.02,.3);G({s:1+.03*Math.sin(PI*Lin(t,a+d,.35)),x,y},()=>{cam(x,y,r,Object.assign({hx:h.hx*q,hy:h.hy*q},o));scan(x,y,r,e?1.1:p,{ok})})};
/* 완료 화면: a 시각에 원이 완성됨 */
const doneScr=(t,w,a,s,b,pt,o)=>{const x=w/2,p=lerp(.86,1.1,Lin(t,a,.45)),k=E(t,a+.6,.35),v=S(t,a+1.1,.45,.82);G({a:1-k},()=>{cam(x,cy,R,Object.assign({hx:-.5*(1-Lin(t,a,.45))},o));});G({a:k},()=>{cir(x,cy,R,O.dark?'#1c1c1e':'#eefaf1');check(x,cy,150,E(t,a+.7,.4),GR,11)});scan(x,cy,R,p,{ok:k});G({a:E(t,a+.8,.3)},()=>lines(s,x,290,280,20,700,null,27));G({a:v,dy:(1-v)*30},()=>pill(b,24,372,w-48,50,B,'#fff',press(t,pt)));touch(x,397,IO(t,pt-.15,pt+.12,.2))};
/* Face ID 설정 1: 한 모션. 고른 동작에 따라 이어 그림 */
F(4,11,'faceid_scan_start','Face ID 설정 1',[320,320],2.6,'원형 틀, 눈금, 얼굴|눈금이 원을 따라 나타남 → 고개를 움직이자 눈금이 초록으로 채워지기 시작|눈금 없는 원|1/4쯤 채워진 원','1',(t,w)=>{switch((K.O.opt||{})['jn_faceid_scan_start']){
case 'faceid_scan_progress':{return scanRun(t,w/2,160,108,.3,4.4);break}
case 'faceid_scan_complete':{return doneScr(t,w,0,L('첫 번째 Face ID 스캔을 완료했습니다.','First Face ID scan complete.'),L('계속','Continue'),2.7);break}
case 'faceid_second_scan':{const k=S(t,0,.5,.85);G({a:k*1.4,s:lerp(.92,1,k),x:w/2,y:cy},()=>scanRun(t,w/2,cy,R,.9,3.8));G({a:E(t,.2,.3)*(1-E(t,4.8,.25))},()=>lines(L('원을 그리듯 머리를 다시 한번 천천히 움직이십시오.','Move your head slowly to complete the circle again.'),w/2,290,280,18,600,null,25));break}
default:{const p=PR(t,.9,5.6);G({a:E(t,0,.25)},()=>{const h=HD(p),q=E(t,.6,.4);cam(w/2,160,108,{hx:h.hx*q,hy:h.hy*q});scan(w/2,160,108,p,{al:Lin(t,.1,.6)})});}}},K.one('jn_faceid_scan_start',['faceid_scan_start','faceid_scan_progress','faceid_scan_complete','faceid_second_scan'],[null,
 null,
 null,
 null]));
K.acts('jn_faceid_scan_start',[['faceid_scan_start','얼굴 스캔 시작'],['faceid_scan_progress','첫 번째 얼굴 스캔 (진행)'],['faceid_scan_complete','첫 번째 스캔 완료'],['faceid_second_scan','두 번째 얼굴 스캔']],{'faceid_scan_start':{dur:2.6,parts:null,box:[320,320],spec:{"el":"원형 틀, 눈금, 얼굴","steps":"눈금이 원을 따라 나타남 → 고개를 움직이자 눈금이 초록으로 채워지기 시작","enter":"눈금 없는 원","hold":"","exit":"1/4쯤 채워진 원"},rl:null,ond:null,poster:null,k:[]},
'faceid_scan_progress':{dur:5.4,parts:null,box:[320,320],spec:{"el":"원형 틀, 눈금, 얼굴","steps":"고개가 원을 그리며 돌고 지나간 방향의 눈금이 초록으로 길어짐 → 한 바퀴 완성","enter":"빈 눈금 원","hold":"","exit":"초록으로 채워진 원"},rl:null,ond:null,poster:null,k:[]},
'faceid_scan_complete':{dur:3.4,parts:null,box:[320,440],spec:{"el":"초록 원, 체크, 완료 문구, 계속 버튼","steps":"마지막 눈금이 채워짐 → 얼굴이 옅어지고 체크 등장 → 계속 버튼 → 누름","enter":"거의 채워진 원","hold":"","exit":"계속 버튼이 눌린 상태"},rl:null,ond:null,poster:null,k:[]},
'faceid_second_scan':{dur:5.6,parts:null,box:[320,360],spec:{"el":"안내 문구, 원형 틀, 눈금, 얼굴","steps":"두 번째 안내 → 고개를 다시 원으로 → 눈금이 채워짐 → 완성","enter":"빈 눈금 원","hold":"","exit":"초록으로 채워진 원"},rl:null,ond:null,poster:null,k:[]}});
/* ── 03 설정 ── */
const SET=()=>[[L('Face ID 설정','Set Up Face ID'),'',B]];
const setPanel=(t,rows,o)=>{panel(10,10,310,(o&&o.h)||330);mid(L('Face ID 및 암호','Face ID & Passcode'),165,46,17,600);rows()};
const USE=()=>[L('iPhone 잠금 해제','iPhone Unlock'),L('iTunes 및 App Store','iTunes & App Store'),L('지갑 및 Apple Pay','Wallet & Apple Pay'),L('암호 자동 완성','Password AutoFill')];
/* 메뉴 줄 → 스캔 2번 → 완료 : 대체 외모·안경에 사용 */
const enroll=(row,done,o)=>(t,w)=>{const x=w/2,a=S(t,.6,.5,.88),e=E(t,3.3,.3),f=E(t,3.55,.3),z=E(t,6.25,.35);G({a:1-a*1.5,dx:-60*a},()=>list(10,150,w-20,[[row(),'>',B]],{sel:0,ks:IO(t,.3,.65,.2)}));touch(120,176,IO(t,.2,.5,.2));
  if(t>.6)G({a:Math.min(a*2,1-z),s:lerp(.9,1,a),x,y:cy},()=>{if(t<3.45)G({a:1-e},()=>scanRun(t,x,cy,R,1.1,1.9,o));else G({a:f},()=>scanRun(t,x,cy,R,4,1.9,o));mid(t<3.45?L('첫 번째 스캔','First Scan'):L('두 번째 스캔','Second Scan'),x,286,19,600)});
  if(t>6.2)G({a:z},()=>{const k=S(t,6.3,.45,.65);G({s:lerp(.7,1,k),x,y:cy},()=>{cir(x,cy,58,GR);check(x,cy,100,E(t,6.4,.35),'#fff',9)});lines(done(),x,250,280,20,700)})};
F(3,15,'faceid_alternate_appearance','대체 외모 설정',[320,310],7.8,'대체 외모 설정 항목, 원형 틀, 눈금, 얼굴, 완료 표시|항목 선택 → 첫 번째 스캔 → 두 번째 스캔 → 등록 완료|대체 외모 설정 항목|등록 완료 표시','2',enroll(()=>L('대체 외모 설정','Set Up an Alternate Appearance'),()=>L('대체 외모가 추가되었습니다.','Alternate appearance added.'),{hair:'#8a5a34'}));
/* Face ID 설정 2: 한 모션. 고른 동작에 따라 이어 그림 */
F(3,8,'faceid_settings_open','Face ID 설정 2',[330,350],4.6,'설정 항목, 암호 입력 점, Face ID 설정 버튼|Face ID 및 암호 선택 → 암호 6자리 확인 → 설정 화면이 옆에서 들어옴|설정 항목 한 줄|Face ID 설정 버튼이 보이는 화면','1,2',(t,w)=>{switch((K.O.opt||{})['jn_faceid_settings_open']){
case 'faceid_setup_start':{const k=S(t,.6,.55,.86),x=w/2;G({a:1-k*1.5,s:1-.05*k,x,y:235},()=>list(10,209,300,SET(),{sel:0,ks:IO(t,.25,.6,.2)}));touch(120,235,IO(t,.15,.45,.2));
  if(t>.6)G({dy:(1-k)*300,a:k*2},()=>{const u=Lin(t,1,2),h=HD(u);scan(x,cy+14,84,u,{});const q=O.dark?'#8e8e93':'#b4b4b8',X=x+h.hx*Math.sin(u*PI)*.3,Y=cy+14+h.hy*Math.sin(u*PI)*.3;cir(X,Y,40,null,q,4);glyph(X,Y,70,q,{noc:1,lx:h.hx*Math.sin(u*PI)*.4,ly:h.hy*Math.sin(u*PI)*.4});mid(L('Face ID 설정 방법','How to Set Up Face ID'),x,302,22,700);lines(L('우선 얼굴을 카메라 프레임에 맞추십시오. 그다음 머리로 원을 그리듯이 움직여서 얼굴의 모든 각도가 보이도록 합니다.','First, position your face in the camera frame. Then move your head in a circle.'),x,332,262,15,400,P().sub);pill(L('시작하기','Get Started'),20,444,w-40,50,B,'#fff',press(t,3.35))});touch(x,469,IO(t,3.2,3.5,.2));break}
case 'faceid_setup_complete':{const b=S(t,3,.55,.88);G({dy:b*380,a:1-b*1.3},()=>doneScr(t,w,0,L('이제 Face ID가 설정되었습니다.','Face ID is now set up.'),L('완료','Done'),2.6));if(t>3)G({a:b,s:lerp(.94,1,b),x:165,y:200},()=>setPanel(t,()=>{list(26,70,278,USE().map((s,i)=>[s,{sw:S(t,3.25+i*.07,.4,.85)}]));list(26,292,278,[[L('Face ID 재설정','Reset Face ID'),'',RD]])},{h:360}));break}
case 'faceid_accessibility_options':{const x=w/2,a=E(t,1,.35),k=S(t,3,.45,.7);cam(x,cy,R,{});scan(x,cy,R,t>2.6?1.1*Lin(t,2.4,.45):0,{al:1});G({a:1-a},()=>{lines(L('원을 그리듯 머리를 천천히 움직이십시오.','Move your head slowly to complete the circle.'),x,290,270,18,600,null,25);G({a:1-.6*IO(t,.55,.95,.15)},()=>mid(L('손쉬운 사용 옵션','Accessibility Options'),x,402,17,500,B))});touch(x,396,IO(t,.45,.8,.2));
  G({a:a*(1-E(t,2.9,.25))},()=>lines(L('머리를 움직이지 않고 Face ID를 설정합니다.','Set up Face ID without moving your head.'),x,290,270,18,600,null,25));G({a:E(t,2.95,.25)},()=>{G({s:lerp(.7,1,k),x,y:cy},()=>{cir(x,cy,R,O.dark?'#1c1c1e':'#eefaf1');check(x,cy,150,E(t,3.05,.35),GR,11)});lines(L('이제 Face ID가 설정되었습니다.','Face ID is now set up.'),x,290,280,20,700);pill(L('완료','Done'),24,372,w-48,50,B,'#fff')});break}
case 'faceid_reset':{const r=E(t,2.7,.3);setPanel(t,()=>{list(26,62,278,USE().map((s,i)=>[s,{sw:1-S(t,2.55+i*.06,.4,.85)}]));list(26,282,278,[['','']],{sel:0,ks:IO(t,.45,.85,.2)});G({a:1-r},()=>txt(L('Face ID 재설정','Reset Face ID'),44,314,16.5,400,RD));G({a:r},()=>txt(L('Face ID 설정','Set Up Face ID'),44,314,16.5,400,B))});touch(110,302,IO(t,.35,.7,.2));const k=S(t,.95,.42,.82)-S(t,2.35,.3,1);if(k>.01)G({a:.2*clamp(k,0,1)},()=>rr(10,10,310,330,34,'#000'));const a=alert(t,k,30,96,270,L('Face ID 재설정','Reset Face ID'),L('등록된 얼굴이 삭제됩니다.','Your enrolled face will be removed.'),[L('재설정','Reset'),L('취소','Cancel')],0,IO(t,1.9,2.25,.2));touch(165,a.by(0),IO(t,1.8,2.1,.2));break}
default:{const a=S(t,.75,.5,.9),b=S(t,2.9,.5,.9);G({dx:-90*a,a:1-a*1.2},()=>list(10,148,310,[[L('Face ID 및 암호','Face ID & Passcode'),'>']],{sel:0,ks:IO(t,.35,.75,.2)}));touch(165,174,IO(t,.25,.6,.2));
  if(t>.7)G({dx:(1-a)*200-90*b,a:Math.min(a*2,1-b*1.2)},()=>{panel(10,70,310,210);mid(L('암호 입력','Enter Passcode'),165,130,20,600);const n=Math.floor(clamp((t-1.4)/.2,0,6));for(let i=0;i<6;i++)cir(165+(i-2.5)*30,186,7.5,i<n?P().ink:null,P().ink,1.4)});
  if(t>2.9)G({dx:(1-b)*220,a:b*2},()=>setPanel(t,()=>{list(26,62,278,USE().map(s=>[s,{sw:0}]));list(26,282,278,SET());}));}}},K.one('jn_faceid_settings_open',['faceid_settings_open','faceid_setup_start','faceid_setup_complete','faceid_accessibility_options','faceid_reset'],[null,
 null,
 null,
 null,
 null]));
K.acts('jn_faceid_settings_open',[['faceid_settings_open','Face ID 설정 화면 진입'],['faceid_setup_start','Face ID 설정 시작'],['faceid_setup_complete','Face ID 설정 완료'],['faceid_accessibility_options','손쉬운 사용 옵션'],['faceid_reset','Face ID 재설정']],{'faceid_settings_open':{dur:4.6,parts:null,box:[330,350],spec:{"el":"설정 항목, 암호 입력 점, Face ID 설정 버튼","steps":"Face ID 및 암호 선택 → 암호 6자리 확인 → 설정 화면이 옆에서 들어옴","enter":"설정 항목 한 줄","hold":"","exit":"Face ID 설정 버튼이 보이는 화면"},rl:null,ond:null,poster:null,k:[]},
'faceid_setup_start':{dur:3.8,parts:null,box:[320,510],spec:{"el":"Face ID 설정 버튼, 회색 원 안의 웃는 얼굴과 원형 눈금, 안내, 시작하기 버튼","steps":"설정 버튼 누름 → 안내 화면 등장 → 원형 눈금이 돌아가며 채워지는 예시 → 시작하기 누름","enter":"Face ID 설정 버튼","hold":"","exit":"시작하기 버튼이 눌린 상태"},rl:null,ond:null,poster:null,k:[]},
'faceid_setup_complete':{dur:4.6,parts:null,box:[330,440],spec:{"el":"완료 표시, 완료 문구, 완료 버튼, 설정 목록","steps":"체크 등장 → 완료 누름 → 설정 화면으로 복귀","enter":"거의 채워진 원","hold":"","exit":"스위치가 켜진 설정 목록"},rl:null,ond:null,poster:null,k:[]},
'faceid_accessibility_options':{dur:5,parts:null,box:[320,440],spec:{"el":"원형 틀, 손쉬운 사용 옵션 버튼, 안내, 완료 표시","steps":"옵션 선택 → 움직임 없는 방식 안내 → 정면 얼굴 한 번 확인 → 완료","enter":"스캔 화면","hold":"","exit":"완료 표시"},rl:null,ond:null,poster:null,k:[]},
'faceid_reset':{dur:4.4,parts:null,box:[330,350],spec:{"el":"설정 목록, 스위치, Face ID 재설정, 확인 창","steps":"재설정 선택 → 확인 → 스위치가 모두 꺼지고 재설정이 Face ID 설정으로 바뀜","enter":"스위치가 켜진 목록","hold":"","exit":"Face ID 설정 버튼"},rl:null,ond:null,poster:null,k:[]}});
/* 스위치: 켜기·끄기 각각 */
window.FID.tog=(f,no,id,name,ko,en,src)=>[1,0].forEach(on=>F(f,no,id+(on?'_on':'_off'),name+(on?' 켜기':' 끄기'),[330,76],1.5,'설정 항목 한 줄, 스위치|누름 → 손잡이가 커지며 '+(on?'오른쪽으로 이동, 초록으로 바뀜':'왼쪽으로 이동, 회색으로 바뀜')+'|'+(on?'꺼짐':'켜짐')+'|'+(on?'켜짐':'꺼짐'),src,(t,w)=>{const k=S(t,.5,.42,.86);list(6,12,w-12,[[L(ko,en),{sw:on?k:1-k,pr:IO(t,.28,.66,.22)}]]);touch(w-54,38,IO(t,.2,.55,.2))}));
const tog=FID.tog;[['unlock','iPhone 잠금 해제','iPhone Unlock'],['itunes_appstore','iTunes 및 App Store','iTunes & App Store'],['wallet_applepay','지갑 및 Apple Pay','Wallet & Apple Pay'],['autofill','암호 자동 완성','Password AutoFill'],['other_apps','기타 앱','Other Apps']].forEach(q=>tog(3,27,'faceid_toggle_'+q[0],'스위치: '+q[1],q[1],q[2],'1,2'));
/* ── 05 아이콘 ── */
const IB=[160,160],ink=()=>P().ink;
const LK=(t,k,o)=>G(Object.assign({x:80,y:80},o),()=>lock(80,80,110,k,ink()));
/* 아이콘·자물쇠: 한 모션. 고른 동작에 따라 이어 그림 */
F(5,17,'faceid_icon_default','아이콘·자물쇠',IB,1.4,'얼굴 아이콘|작은 크기에서 커지며 등장|아무것도 없음|얼굴 아이콘','',t=>{switch((K.O.opt||{})['jn_faceid_icon_default']){
case 'faceid_icon_waiting':{return glyph(80,80,110,ink(),{br:.55*(1-Math.cos(t*2*PI/1.3)),bl:Math.sin(PI*Lin(t,1.1,.2))});break}
case 'faceid_icon_scanning':{return auth(t,80,80,116,ink(),.35,9,null);break}
case 'faceid_icon_success':{return auth(t+.6,80,80,116,ink(),0,1.1,'ok',GR);break}
case 'faceid_icon_failed':{return auth(t+.6,80,80,116,ink(),0,1.1,'fail');break}
case 'faceid_lock_open':{return LK(t,S(t,.25,.4,.68));break}
case 'faceid_lock_close':{return LK(t,1-S(t,.25,.38,.8),{s:1-.05*Math.sin(PI*Lin(t,.42,.24))});break}
case 'faceid_lock_transition':{return LK(t,S(t,1,.4,.68)-S(t,2.3,.38,.85),{s:1+.06*Math.sin(PI*Lin(t,.4,.5))});break}
default:{const k=S(t,0,.45,.7);G({a:k*2,s:lerp(.6,1,k),x:80,y:80},()=>glyph(80,80,110,ink(),{br:(1-k)*-2}));}}},K.one('jn_faceid_icon_default',['faceid_icon_default','faceid_icon_waiting','faceid_icon_scanning','faceid_icon_success','faceid_icon_failed','faceid_lock_open','faceid_lock_close','faceid_lock_transition'],[null,
 null,
 null,
 null,
 null,
 null,
 null,
 null]));
K.acts('jn_faceid_icon_default',[['faceid_icon_default','얼굴 아이콘: 기본'],['faceid_icon_waiting','얼굴 아이콘: 대기'],['faceid_icon_scanning','얼굴 아이콘: 인증 중'],['faceid_icon_success','얼굴 아이콘: 완료'],['faceid_icon_failed','얼굴 아이콘: 실패'],['faceid_lock_open','자물쇠 열림'],['faceid_lock_close','자물쇠 잠김'],['faceid_lock_transition','자물쇠 전체 전환']],{'faceid_icon_default':{dur:1.4,parts:null,box:[160,160],spec:{"el":"얼굴 아이콘","steps":"작은 크기에서 커지며 등장","enter":"아무것도 없음","hold":"","exit":"얼굴 아이콘"},rl:null,ond:null,poster:null,k:[]},
'faceid_icon_waiting':{dur:2.6,parts:null,box:[160,160],spec:{"el":"얼굴 아이콘","steps":"모서리가 천천히 벌어졌다 모이고 눈을 깜빡임","enter":"얼굴 아이콘","hold":"","exit":"얼굴 아이콘"},rl:null,ond:null,poster:null,k:[]},
'faceid_icon_scanning':{dur:2.4,parts:null,box:[160,160],spec:{"el":"얼굴 아이콘, 도는 원","steps":"얼굴이 원으로 바뀌며 계속 돎","enter":"얼굴 아이콘","hold":"","exit":"도는 원"},rl:null,ond:null,poster:null,k:[]},
'faceid_icon_success':{dur:1.9,parts:null,box:[160,160],spec:{"el":"도는 원, 체크","steps":"원이 멈추고 체크가 그려짐","enter":"도는 원","hold":"","exit":"체크 표시"},rl:null,ond:null,poster:null,k:[]},
'faceid_icon_failed':{dur:1.9,parts:null,box:[160,160],spec:{"el":"도는 원, 얼굴 아이콘","steps":"원이 얼굴로 돌아오며 좌우로 흔들림","enter":"도는 원","hold":"","exit":"얼굴 아이콘"},rl:null,ond:null,poster:null,k:[]},
'faceid_lock_open':{dur:1.3,parts:null,box:[160,160],spec:{"el":"자물쇠","steps":"고리가 들리며 옆으로 돌아 열림","enter":"잠긴 자물쇠","hold":"","exit":"열린 자물쇠"},rl:null,ond:null,poster:null,k:[]},
'faceid_lock_close':{dur:1.3,parts:null,box:[160,160],spec:{"el":"자물쇠","steps":"고리가 돌아와 내려앉으며 잠김","enter":"열린 자물쇠","hold":"","exit":"잠긴 자물쇠"},rl:null,ond:null,poster:null,k:[]},
'faceid_lock_transition':{dur:3.4,parts:null,box:[160,160],spec:{"el":"자물쇠","steps":"잠김 → 인증 중 살짝 커짐 → 열림 → 다시 잠김","enter":"잠긴 자물쇠","hold":"","exit":"잠긴 자물쇠"},rl:null,ond:null,poster:null,k:[]}});
/* ── 06 암호 ── */
const KB=[320,520],hit=(s,a,g)=>s.split('').map((c,i)=>[+c,a+i*g]),PW=160;
const ti=(s,a,y)=>G({a},()=>mid(s,PW,y||40,20,500,'#fff'));
const H1=hit('258036',.8,.24);
const H2=hit('147852',.3,.19);
F(6,24,'passcode_success','암호 입력 성공',KB,2.7,'입력 점, 숫자 키패드, 자물쇠|올바른 암호 입력 → 자물쇠 열림 → 전체가 위로 사라짐|비어 있는 암호 입력 화면|위로 사라짐','',t=>{const e=1.42;lift(t,2,()=>{G({a:1-E(t,e,.2)},()=>ti(L('암호 입력','Enter Passcode'),1));G({a:E(t,e,.2)},()=>lock(PW,32,34,S(t,e+.12,.38,.72),'#fff'));dots(PW,84,cnt(t,H2));pad(t,PW,176,null,H2)})},DO);
/* 암호 입력: 한 모션. 고른 동작에 따라 이어 그림 */
F(6,20,'faceid_passcode_transition','암호 입력',KB,2.8,'자물쇠, 암호 입력 문구, 입력 점, 숫자 키패드|자물쇠 흔들림 → 위로 올라가며 옅어짐 → 문구와 점 → 키패드가 위쪽 줄부터 등장|잠긴 자물쇠|비어 있는 암호 입력 화면','1',t=>{switch((K.O.opt||{})['jn_faceid_passcode_transition']){
case 'passcode_keypad':{const k=S(t,0,.45,.85);ti(L('암호 입력','Enter Passcode'),k);G({a:k},()=>dots(PW,84,cnt(t,H1)));pad(t,PW,176,0,H1);break}
case 'passcode_error':{const e=1.42;ti(L('암호 입력','Enter Passcode'),1-IO(t,e+.1,9,.2));ti(L('다시 시도하십시오.','Try Again'),E(t,e+.1,.25));dots(PW,84,t<e+.45?cnt(t,H2):0,shake(t,e,15));pad(t,PW,176,null,H2);break}
case 'faceid_unavailable_passcode':{const k=S(t,.7,.5,.88);G({a:1-k*1.4,dy:-90*k},()=>lock(PW,200,64,0,'#fff'));G({a:k,dy:(1-k)*40},()=>{ti(L('암호 입력','Enter Passcode'),1,26);G({a:E(t,1.1,.3)},()=>lines(L('Face ID를 활성화하려면 암호가 필요합니다','Your passcode is required to enable Face ID'),PW,52,310,14,400,'rgba(255,255,255,.75)'));dots(PW,90,0)});if(t>.7)pad(t,PW,176,.8,[]);break}
default:{const k=S(t,.95,.5,.88);G({a:1-k*1.4,dy:-90*k,dx:shake(t,.25)},()=>lock(PW,200,64,0,'#fff'));G({a:k,dy:(1-k)*40},()=>{ti(L('Face ID 또는 암호 입력','Enter Passcode or Use Face ID'),1);dots(PW,84,0)});if(t>.95)pad(t,PW,176,1.05,[]);}}},K.one('jn_faceid_passcode_transition',['faceid_passcode_transition','passcode_keypad','passcode_error','faceid_unavailable_passcode'],[D,
 D,
 D,
 D]));
K.acts('jn_faceid_passcode_transition',[['faceid_passcode_transition','인증 실패 시 암호 전환'],['passcode_keypad','암호 입력 키패드'],['passcode_error','암호 입력 오류'],['faceid_unavailable_passcode','Face ID 사용 불가 → 암호']],{'faceid_passcode_transition':{dur:2.8,parts:null,box:[320,520],spec:{"el":"자물쇠, 암호 입력 문구, 입력 점, 숫자 키패드","steps":"자물쇠 흔들림 → 위로 올라가며 옅어짐 → 문구와 점 → 키패드가 위쪽 줄부터 등장","enter":"잠긴 자물쇠","hold":"","exit":"비어 있는 암호 입력 화면"},rl:null,ond:1,poster:null,k:[]},
'passcode_keypad':{dur:3.1,parts:null,box:[320,520],spec:{"el":"암호 입력 문구, 입력 점, 숫자 키패드","steps":"키패드 등장 → 숫자를 누를 때마다 버튼이 밝아지고 점이 채워짐 → 입력 완료","enter":"아무것도 없음","hold":"","exit":"점 6개가 채워짐"},rl:null,ond:1,poster:null,k:[]},
'passcode_error':{dur:3,parts:null,box:[320,520],spec:{"el":"입력 점, 숫자 키패드","steps":"잘못된 암호 입력 → 점이 좌우로 흔들림 → 점이 비워짐 → 다시 입력 가능","enter":"비어 있는 암호 입력 화면","hold":"","exit":"비어 있는 암호 입력 화면"},rl:null,ond:1,poster:null,k:[]},
'faceid_unavailable_passcode':{dur:3.2,parts:null,box:[320,520],spec:{"el":"자물쇠, 안내 문구, 입력 점, 키패드","steps":"잠긴 자물쇠 → 암호 입력 화면으로 전환 → Face ID를 켜려면 암호가 필요하다는 안내","enter":"잠긴 자물쇠","hold":"","exit":"안내가 있는 암호 입력 화면"},rl:null,ond:1,poster:null,k:[]}});
})();

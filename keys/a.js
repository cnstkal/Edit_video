/* 1~64 키보드 기본 · 한글 · 영어/숫자 · 키 입력 · 추천 · 이모지 */
(function(){
const {O,clamp,lerp,E,Lin,S,IO,L,T,G,clip,rr,cir,line,txt,tw,ic,touch,press,avatar}=K,{mid,sw}=FID,{ink,sub,plate}=PH,{F,KH,EH,Z,on,lay,strokes,comp,keys,at,ty,rt,kb,emo,ex,ey,gr,emj,EM,fld,caret,blink,phone,stat,p2,B,W,KE}=KY,ly={ly:1},V=()=>!lay();
const X=[393,KH+14],Y0=14,XF=[393,KH+68],YF=66,XE=[393,EH+14],SC=516,Q=(a,b,o)=>Object.assign({parts:[a,b]},o);
const box=(h,fn)=>clip(-14,-14,421,h+14.500,0,fn),up=(k,h)=>(1-k)*(h||KH+20);
const HI=()=>T('안녕하세요'),EN=()=>T('Hello there');
/* 입력창 + 키보드. 키보드 레이어만 고르면 입력창은 빠짐 */
const ft=(t,s,o,fo)=>{if(V())fld(8,8,377,s,Object.assign({car:1,ph:L('메시지','Message')},fo));kb(YF,Object.assign({},o))};
const tp=(t,ks,a,r,len,o,fo)=>{const q=ty(t,a,ks,rt(ks,r,len));ft(t,q.s,Object.assign({hits:q.h,sh:q.sh},o,o&&o.fsug?{sug:o.fsug(q.s,q)}:0),Object.assign({car:q.done?blink(t,q.end):1},fo));return q};
const sg=(s,a,b)=>s?['“'+s+'”',a||'',b||'']:['','',''];
/* ── 01 기본 ── */
F(1,1,'keyboard-appear','키보드 등장',X,1.600,'키보드 전체|화면 아래에서 부드럽게 올라와 멈춤|아무것도 없음|키보드',2,t=>box(X[1],()=>G({dy:up(S(t,.15,.5,1))},()=>kb(Y0,{}))),ly);
F(1,2,'keyboard-dismiss','키보드 퇴장',X,1.300,'키보드 전체|아래로 내려가 화면 밖으로 사라짐|키보드|아무것도 없음',2,t=>box(X[1],()=>{const k=S(t,.35,.46,1);if(k<.995)G({dy:up(1-k)},()=>kb(Y0,{}))}),{ly:1,own:1});
F(1,3,'keyboard-slide-up','키보드가 위로 올라옴 (입력창과 함께)',XF,1.800,'입력창, 키보드|입력창이 키보드 위에 붙은 채 함께 올라옴|아래에 있는 입력창|입력창과 키보드',2,t=>box(XF[1],()=>{const k=S(t,.3,.5,1);if(V())G({dy:(1-k)*(KH-22)},()=>fld(8,8,377,'',{ph:L('메시지','Message'),cur:k>.5?1:0}));G({dy:up(k,KH-14)},()=>kb(YF,{}))}),ly);
F(1,4,'keyboard-slide-down','키보드가 아래로 내려감 (입력창과 함께)',XF,1.700,'입력창, 키보드|키보드가 내려가고 입력창도 따라 내려와 아래에 남음|입력창과 키보드|아래에 있는 입력창',2,t=>box(XF[1],()=>{const k=1-S(t,.4,.46,1);if(V())G({dy:(1-k)*(KH-22)},()=>fld(8,8,377,'',{ph:L('메시지','Message'),cur:k>.5?1:0}));G({dy:up(k,KH-14)},()=>kb(YF,{}))}),ly);
F(1,5,'keyboard-hold','키보드 표시 상태 유지',X,3,'키보드 전체|움직이지 않고 그대로 있음|키보드|키보드',1,t=>kb(Y0,{}),ly);
/* 휴대폰 안의 예시 화면 */
const form=(t,o)=>phone(()=>{stat();const c=O.dark?'#1c1c1e':W;G({dy:-(o.sc||0)},()=>{txt(L('새로운 연락처','New Contact'),22,118,30,700,ink());o.rows.forEach((r,i)=>fld(16,(o.y0||146)+i*58,361,r[0],{ph:r[1],car:o.foc===i?blink(t,o.ft||0):0,cur:o.foc===i?1:0,r:16,h:48}))});G({dy:up(o.k==null?1:o.k)},()=>kb(SC,o.kb||{}))});
const RWS=()=>[[N1(),L('이름','Name')],['',L('전화번호','Phone')],['',L('이메일','Email')]],N1=()=>L('민지','Minji');
F(1,6,'keyboard-field-focus','입력창을 누르면 키보드 등장',Z,2.600,'화면, 입력창 세 개, 키보드|첫 입력창을 누름 → 커서가 나타나고 키보드가 올라옴|키보드가 없는 화면|키보드가 올라온 화면',2,t=>{form(t,{rows:[['',L('이름','Name')]].concat(RWS().slice(1)),foc:t>.85?0:-1,ft:.85,k:S(t,.9,.5,1)});touch(150,170,IO(t,.5,.9,.15))});
F(1,7,'keyboard-field-switch','다른 입력창으로 전환',Z,2.600,'화면, 입력창 세 개, 키보드|두 번째 입력창을 누름 → 키보드는 그대로 있고 커서만 옮겨 감|첫 입력창이 선택됨|두 번째 입력창이 선택됨',2,t=>{form(t,{rows:RWS(),foc:t>1.050?1:0,ft:t>1.050?1.050:0});touch(150,228,IO(t,.7,1.100,.15))});
const chat=(t,o)=>phone(()=>{const m=[[0,L('오늘 저녁에 볼래?','Dinner tonight?')],[1,L('좋아! 어디서?','Sure! Where?')],[0,L('역 앞 식당 어때?','The place by the station?')],[1,L('거기 맛있지','Love that place')],[0,L('7시에 예약할게','I’ll book for 7')],[1,L('고마워!','Thank you!')],[0,L('이따 보자','See you then')],[1,L('응 이따 봐','See you!')]];clip(0,0,393,o.b,0,()=>m.forEach((q,i)=>{const w=tw(q[1],17)+30,y=o.b-62-(m.length-i)*50+(o.sc||0);rr(q[0]?377-w:16,y,w,40,20,q[0]?B:O.dark?'#26262a':W);txt(q[1],(q[0]?377-w:16)+15,y+26,17,400,q[0]?W:ink())}));stat();fld(12,o.b-52,369,'',{ph:L('메시지','Message'),car:o.k>.5?blink(t,0):0});G({dy:up(o.k)},()=>kb(SC,{}))});
F(1,8,'keyboard-scroll','키보드가 열린 상태에서 화면 스크롤',Z,3,'대화 화면, 입력창, 키보드|손가락으로 대화를 아래로 끌면 이전 대화가 내려옴 → 놓으면 조금 더 가다 멈춤. 키보드는 그대로|키보드가 열린 대화|이전 대화가 보이는 화면',2,t=>{const g=E(t,.6,.8),k=g*110+60*S(t,1.350,.6,1);chat(t,{b:SC,k:1,sc:k});touch(210,250+g*110,IO(t,.4,1.450,.15))});
F(1,9,'keyboard-field-adjust','키보드에 맞춰 입력창 위치가 올라감',Z,2.400,'대화 화면, 입력창, 키보드|아래 입력창을 누름 → 키보드가 올라오며 입력창과 대화가 같이 밀려 올라감|키보드가 없는 대화|키보드 위에 붙은 입력창',2,t=>{const k=S(t,.9,.5,1);chat(t,{b:lerp(824,SC,k),k});touch(150,798,IO(t,.5,.9,.15))});
F(1,10,'keyboard-screen-change','키보드가 열린 상태에서 다른 화면으로 이동',Z,2.600,'첫 화면, 다음 화면, 키보드|다음 화면이 오른쪽에서 밀려 들어오고 키보드는 이전 화면과 함께 왼쪽으로 나감|키보드가 열린 화면|키보드가 없는 다음 화면',2,t=>phone(()=>{const k=S(t,.8,.55,1);G({dx:-k*393},()=>{G({dx:k*270},()=>form(t,{rows:RWS(),foc:0,k:0}));G({},()=>kb(SC,{}))});if(k>0)G({dx:(1-k)*393},()=>{rr(0,-2,397,856,0,O.dark?'#101012':W);stat();line([[28,78],[20,86],[28,94]],B,2.800);avatar(0,196.500,190,48,Array.from(N1())[0]||'');mid(N1(),196.500,276,28,700,ink());mid(L('연락처를 저장했습니다','Contact saved'),196.500,304,16,400,sub())})}));
/* ── 02 한글 ── */
const ko={l:'ko'};
F(2,11,'keyboard-korean','한글 자판 기본 상태',X,3,'두벌식 한글 자판, 추천 단어 줄, 지구본, 받아쓰기 버튼|기본 모습을 유지|한글 자판|한글 자판',1,t=>kb(Y0,ko),ly);
const one=(no,id,nm,ks,el)=>F(2,no,id,nm,X,.6+ks().length*.7,`한글 자판, ${el}|키를 차례로 누르면 글자가 커진 미리보기가 떴다가 사라짐|한글 자판|한글 자판`,2,t=>{const q=ty(t,.35,ks(),1.430);kb(Y0,{l:'ko',hits:q.h,sh:q.sh})},ly);
one(12,'keyboard-korean-consonant','자음 버튼 누르기',()=>strokes(T('ㄱㄴㅁㅅㅎ')),'자음 미리보기');one(13,'keyboard-korean-vowel','모음 버튼 누르기',()=>strokes(T('ㅏㅓㅗㅜㅣ')),'모음 미리보기');
const tk=(no,id,nm,s,r,len,st,o)=>F(2,no,id,nm,XF,len+1.300,st+'|빈 입력창|글이 입력된 입력창',2,t=>tp(t,strokes(s()),.5,r,len,Object.assign({l:'ko'},o)),ly);
tk(14,'keyboard-korean-compose','한글 음절 조합',()=>T('한글'),2,3.200,'입력창, 한글 자판|자음과 모음을 누를 때마다 ㅎ → 하 → 한처럼 글자가 합쳐짐');
tk(15,'keyboard-korean-batchim','받침 입력',()=>T('읽어'),1.700,3.200,'입력창, 한글 자판|이 → 일 → 읽처럼 받침이 하나씩 붙음 → 다음 모음이 오면 받침이 옮겨 감');
tk(16,'keyboard-korean-tense','된소리 입력',()=>T('오빠'),1.700,2.600,'입력창, 한글 자판, Shift|Shift를 누르면 자판이 ㅃㅉㄸㄲㅆ로 바뀜 → 된소리를 누름 → 원래 자판으로 돌아옴');
F(2,17,'keyboard-korean-double','쌍자음 자판과 쌍자음 입력',X,4.600,'한글 자판, 쌍자음 키|Shift를 누름 → 윗줄이 쌍자음과 ㅒㅖ로 바뀜 → 쌍자음을 차례로 누름|한글 자판|한글 자판',2,t=>{const q=ty(t,1.300,Array.from('ㅃㅉㄸㄲㅆ'),1.800),h={};Object.keys(q.h).forEach(k=>{if(k!=='shift')h[k]=q.h[k]});h.shift=Math.max(IO(t,.6,.75,.08),0)>.5?1:0;kb(Y0,{l:'ko',sh:t>.7&&t<4?1:0,hits:h})},ly);
F(2,18,'keyboard-korean-delete','한글 글자 삭제',XF,3.400,'입력창, 한글 자판, 지우기 키|지우기를 누를 때마다 마지막에 합쳐진 자음·모음부터 한 개씩 지워짐|글이 입력된 입력창|빈 입력창',2,t=>{const s=strokes(T('한글')),d=s.map(()=>'\b'),q=ty(t,.6,d,rt(d,2.600,2.300));ft(t,comp(s.concat(d.slice(0,q.n))),{l:'ko',hits:q.h})},ly);
tk(19,'keyboard-korean-typing','한글 연속 입력',()=>T('오늘 저녁에 시간 돼?'),7,4.600,'입력창, 한글 자판|실제로 치는 빠르기로 글이 이어서 입력됨');
F(2,20,'keyboard-korean-suggestion','한글 입력 중 추천 단어 표시',XF,3.400,'입력창, 한글 자판, 추천 단어 세 칸|글을 칠 때마다 위쪽 추천 단어가 바뀜|빈 입력창|추천 단어가 표시됨',2,t=>tp(t,strokes(T('감사')),.5,2.400,2,{l:'ko',fsug:(s,q)=>q.n<2?['','','']:q.n<5?sg(s,T('감기'),T('감정')):sg(s,T('감사합니다'),T('감사해요'))}),ly);
/* 추천을 골라 넣기 */
const pick=(t,a,s0,s1,sug,i,o,fo)=>{const d=t>=a,h=IO(t,a-.12,a+.2,.1);ft(t,d?s1+' ':s0,Object.assign({sug:d?['','','']:sug,sk:1,hl:i,hk:clamp(h,0,1)},o),Object.assign({car:blink(t,a)},fo));touch([65.500,196,327][i],YF+26,IO(t,a-.35,a+.050,.15))};
F(2,21,'keyboard-korean-autocomplete','한글 자동 완성',XF,3,'입력창, 추천 단어|치던 글자 위의 추천 단어를 누름 → 단어가 완성되고 띄어쓰기가 붙음|치던 글자|완성된 단어',2,t=>pick(t,1.500,T('감사'),T('감사합니다'),sg(T('감사'),T('감사합니다'),T('감사해요')),1,ko),ly);
/* 자동 수정: 띄어쓰기를 누르면 바뀌고 잠깐 밑줄 */
const fix=(t,a,s0,s1,o,al)=>{const d=t>=a,k=S(t,a,.35,.9),h=t>=a&&t<a+.13?1:t>=a+.13?1-clamp((t-a-.13)/.08,0,1):0;ft(t,d?s1+' ':s0,Object.assign({hits:{space:h},sug:d?['','','']:['“'+s0+'”',s1,''],hl:1,hk:d?1-Lin(t,a,.15):1},o),{ul:d?[0,Array.from(s1).length]:null,ua:d?clamp(k,0,1)*(1-E(t,a+(al||1.500),.4)):0,car:blink(t,a)});touch(196,YF+214+21,IO(t,a-.3,a+.1,.15))};
F(2,22,'keyboard-korean-autocorrect','한글 자동 수정',XF,3.600,'입력창, 추천 단어, 밑줄|틀린 단어를 치고 스페이스를 누름 → 맞는 단어로 바뀌고 잠깐 파란 밑줄이 생김|틀린 단어|고쳐진 단어',2,t=>fix(t,1.200,T('안뇽하세요'),HI(),ko),ly);
tk(23,'keyboard-korean-space','한글 입력 중 스페이스바',()=>T('잘 자'),2,2.800,'입력창, 한글 자판, 스페이스바|단어를 치고 스페이스바를 누르면 키 색이 바뀌고 한 칸이 띄어짐');
/* 여러 줄 입력칸 */
const area=(t,s,c,o)=>{if(V())PH.ink&&G({},()=>{const l=s.split('\n');rr(8,8,377,78,22,O.dark?'#1f1f22':W);l.forEach((q,i)=>txt(q,26,38+i*28,18,400,ink()));caret(26+tw(l[l.length-1],18)+1.500,20+(l.length-1)*28,23,c)});kb(100,o)};
const ret=(f,no,id,nm,a,b,l)=>F(f,no,id,nm,[393,KH+102],3.600,'두 줄 입력칸, 자판, 줄바꿈 키|첫 줄을 친 뒤 줄바꿈 키를 누름 → 커서가 다음 줄로 내려가고 이어서 입력됨|첫 줄|두 줄',2,t=>{const s0=a(),ks=['\n'].concat(strokes(b())),q=ty(t,.7,ks,rt(ks,3.500,2.200));area(t,s0+q.s,q.done?blink(t,q.end):1,{l,hits:q.h,sh:q.sh})},ly);
ret(2,24,'keyboard-korean-return','한글 입력 중 줄바꿈',()=>T('첫째 줄'),()=>T('둘째 줄'),'ko');
/* ── 03 영어·숫자 ── */
const st=(no,id,nm,o,el)=>F(3,no,id,nm,X,3,el+'|기본 모습을 유지|자판|자판',1,t=>kb(Y0,typeof o==='function'?o(t):o),ly);
st(25,'keyboard-english','영문 소문자 키보드',{l:'en'},'영문 소문자 자판');st(26,'keyboard-english-uppercase','영문 대문자 키보드',{l:'en',sh:1},'영문 대문자 자판, 채워진 Shift');
const hit=(t,a,d)=>{const u=t-a;return u<0?0:u<(d||.13)?1:1-clamp((u-(d||.13))/.08,0,1)},tc=(k,l,y,on2)=>{const q=at(l,k);if(q)touch(q.x+q.w/2,y+q.y+KE/2,on2)};
F(3,27,'keyboard-shift','Shift 활성화',X,2,'영문 자판, Shift 키|Shift를 누름 → 화살표가 채워지고 글자가 모두 대문자로 바뀜|소문자 자판|대문자 자판',1,t=>{kb(Y0,{l:'en',sh:t>.85?1:0,hits:{shift:hit(t,.8)}});tc('shift','en',Y0,IO(t,.5,.9,.15))},ly);
F(3,28,'keyboard-shift-off','Shift 비활성화',X,2,'영문 자판, Shift 키|Shift를 다시 누름 → 화살표가 비고 글자가 소문자로 돌아옴|대문자 자판|소문자 자판',1,t=>{kb(Y0,{l:'en',sh:t>.85?0:1,hits:{shift:hit(t,.8)}});tc('shift','en',Y0,IO(t,.5,.9,.15))},ly);
st(29,'keyboard-numeric','숫자 키보드',{l:'num'},'숫자와 기호 자판');st(30,'keyboard-symbols','특수문자 키보드',{l:'sym'},'특수문자 자판');
F(3,31,'keyboard-number-symbol-switch','숫자와 특수문자 페이지 전환',X,3.400,'숫자 자판, 특수문자 자판|#+=을 누름 → 특수문자로 바뀜 → 123을 누름 → 숫자로 돌아옴|숫자 자판|숫자 자판',1,t=>{kb(Y0,{l:t>.95&&t<2.350?'sym':'num',hits:{alt:Math.max(hit(t,.9),hit(t,2.300))}});tc('alt','num',Y0,IO(t,.6,1,.15)+IO(t,2,2.400,.15))},ly);
/* 일반 자판 ↔ 이모지: 높이가 바뀌며 서로 겹쳐 바뀜 */
const sw2=(k,y,A,b)=>{const q=clamp(k,0,1),d=EH-KH;G({dy:(1-q)*d},()=>{if(q<1)G({a:1-q},()=>kb(y,A));if(q>0)G({a:q},()=>emo(y,b||{}))})};
F(3,32,'keyboard-emoji-switch','이모지 키보드로 전환',XE,2.200,'한글 자판, 이모지 키보드|이모지 키를 누름 → 자판이 이모지 키보드로 바뀌며 조금 높아짐|한글 자판|이모지 키보드',2,t=>box(XE[1],()=>{sw2(S(t,.9,.32,1),Y0,{hits:{emoji:hit(t,.8)}});tc('emoji','ko',Y0+54,IO(t,.5,.95,.15))}),ly);
F(3,33,'keyboard-language-switch','언어 전환 버튼',X,3.600,'지구본 버튼, 한글 자판, 영문 자판|왼쪽 아래 지구본을 누름 → 영문 자판으로 바뀜 → 다시 누름 → 한글 자판|한글 자판|한글 자판',2,t=>{kb(Y0,{l:t>1&&t<2.500?'en':'ko'});if(on('e'))G({a:Math.max(hit(t,.9),hit(t,2.400))},()=>cir(42.600,Y0+294.500,21,'rgba(120,120,128,.28)'));touch(42.600,Y0+294.500,IO(t,.6,1,.15)+IO(t,2.100,2.500,.15))},ly);
F(3,34,'keyboard-layout-change','키보드 전환 시 레이아웃 변화',XE,7,'한글·영문·숫자·특수문자·이모지 자판|다섯 자판이 차례로 바뀜|한글 자판|이모지 키보드',3,t=>box(XE[1],()=>{const i=Math.min(4,Math.floor(t/1.400));sw2(i>3?S(t,5.600,.32,1):0,Y0,{l:['ko','en','num','sym','sym'][i]})}),ly);
/* ── 04 키 입력 ── */
const ltr=()=>O.lang==='en'?T('g'):T('ㅎ'),k1=()=>{const c=strokes(ltr())[0]||' ';return at(O.lang==='en'?'en':'ko',c)?c:O.lang==='en'?'g':'ㅎ'},lg=()=>O.lang==='en'?'en':'ko';
/* 키 하나만 크게 */
const KB1=[110,130],solo=(k,o)=>{const q={k:k1(),x:38.750,w:32.500,y:0,ch:1};o=o||{};if(on('k')||lay()==='b')G({},()=>{shade2(()=>rr(q.x,74,q.w,KE,8.600,O.dark?'#6a6a6f':W));mid(q.k,q.x+q.w/2,74+KE/2+8,/[a-z]/.test(q.k)?25.500:22.500,400,ink())});if(on('e')&&k>0){G({s:o.s,x:55,y:74+KE},()=>KY.balloon(q,74,k))}},shade2=f=>K.shade(4,1,'rgba(0,0,0,.18)',f);
F(4,35,'keyboard-keypress','일반 키를 누르는 효과',X,2.200,'자판, 눌린 키, 글자 미리보기|키를 누르면 위로 큰 글자가 떴다가 손을 떼면 사라짐|자판|자판',2,t=>{const k=k1();kb(Y0,{hits:{[k]:hit(t,.8,.35)}});tc(k,lg(),Y0,IO(t,.55,1.200,.12))},ly);
F(4,36,'keyboard-key-preview','키를 누를 때 확대되는 문자 미리보기',KB1,1.800,'키 하나, 커진 글자|키 위로 글자 미리보기가 바로 나타나 유지되다가 사라짐|키|키',2,t=>solo(hit(t,.4,.8)),Q(.55,1.250,ly));
/* 길게 누르면 나오는 관련 글자 (설명서 그림: e 키) */
const VR=()=>gr(T('ëéeèêěẽēėę')).slice(0,10);
F(4,37,'keyboard-key-popup','키를 길게 누를 때 나타나는 팝업',X,3.400,'영문 자판, 관련 글자 팝업|e를 길게 누름 → 관련 글자 줄이 펼쳐짐 → 손가락을 옆으로 밀어 고름 → 떼면 닫힘|영문 자판|영문 자판',1,t=>{const h=IO(t,.95,2.700,.22,1),c=VR();kb(Y0,{l:'en',hits:{e:t<1?hit(t,.5,.5):0}});if(on('e')&&h>.01)G({a:clamp(h*2,0,1),s:lerp(.85,1,h),x:100,y:Y0+50},()=>{if(t>.95&&t<2.750){const q=at('en','e');rr(q.x,Y0+q.y,q.w,KE,8.600,O.dark?'#8e8e93':'#c3c5cc');mid('e',q.x+q.w/2,Y0+q.y+28.500,25.500,400,ink())}shade2(()=>rr(5,Y0-14,383,62,22,O.dark?'#6a6a6f':W));const i=t<1.700?2:1;c.forEach((s,j)=>{const x=5+383*(j+.5)/c.length;if(j===Math.min(i,c.length-1))rr(x-17,Y0-7,34,47,8,O.dark?'#8e8e93':'#d3d4d9');mid(s,x,Y0+24,24,400,ink())})});touch(lerp(101,62,E(t,1.500,.3)),Y0+lerp(72,60,E(t,1.500,.3)),IO(t,.4,2.700,.15))},ly);
F(4,38,'keyboard-key-release','키를 놓을 때 원래대로 돌아옴',KB1,1.400,'키 하나, 커진 글자|커져 있던 글자가 짧게 옅어지며 사라짐|눌린 키|키',2,t=>solo(t<.5?1:1-clamp((t-.5)/.1,0,1)),ly);
F(4,39,'keyboard-continuous-typing','연속 키 입력',X,4,'자판, 글자 미리보기|키를 빠르게 이어 누름. 앞 글자가 사라지기 전에 다음 글자가 뜸|자판|자판',2,t=>{const ks=strokes(L('안녕하세요 반가워요','hello nice to meet you')),q=ty(t,.4,ks,rt(ks,7,3));kb(Y0,{hits:q.h,sh:q.sh})},ly);
F(4,40,'keyboard-backspace','백스페이스 입력',XF,2.800,'입력창, 자판, 지우기 키|지우기를 한 번씩 누를 때마다 글자가 하나씩 지워짐|글이 있는 입력창|글자가 줄어든 입력창',2,t=>{const s=L('내일 봐요!!!','See you!!!'),n=[.6,1.150,1.700].filter(a=>t>=a).length;ft(t,comp(Array.from(s).concat(Array(n).fill('\b'))),{hits:{del:Math.max(hit(t,.6),hit(t,1.150),hit(t,1.700))}})},ly);
F(4,41,'keyboard-backspace-hold','백스페이스 길게 누르기',XF,3.600,'입력창, 자판, 지우기 키|누르고 있으면 글자가 빠르게 지워지다가 단어 단위로 지워짐|글이 있는 입력창|빈 입력창',2,t=>{const s=L('이따 저녁에 역 앞에서 만나자','Meet me by the station'),a=Array.from(s),n=t<.5?0:t<.95?1:Math.floor(1+(t-.95)*9);let r=a.slice(0,Math.max(0,a.length-Math.min(n,8))).join('');if(t>1.800)r=r.split(' ').slice(0,Math.max(0,r.split(' ').length-Math.floor((t-1.800)/.28))).join(' ');ft(t,r,{hits:{del:t>.5&&t<3?1:hit(t,2.900)}});tc('del',lg(),YF,IO(t,.3,3,.15))},ly);
const kp=(no,id,nm,k,st2,fn)=>F(4,no,id,nm,X,2.200,'자판, '+st2,2,t=>{const h=hit(t,.8,.25);kb(Y0,Object.assign({hits:{[k]:h}},fn&&fn(t)));tc(k,lg(),Y0,IO(t,.55,1.100,.15))},ly);
kp(42,'keyboard-space','스페이스바 입력','space','스페이스바|스페이스바가 눌리며 색이 어두워졌다 돌아옴|자판|자판');kp(43,'keyboard-return','Return 버튼 입력','ret','줄바꿈 키|줄바꿈 키가 눌리며 색이 어두워졌다 돌아옴|자판|자판');
F(4,44,'keyboard-shift-press','Shift 버튼 입력 (한 번 · 두 번)',X,4.400,'영문 자판, Shift 키|한 번 누름 → 대문자 → 다시 누름 → 두 번 빠르게 누름 → 화살표 아래에 줄이 생기며 대문자 고정|소문자 자판|대문자가 고정된 자판',1,t=>{kb(Y0,{l:'en',sh:t<.7?0:t<1.700?1:t<2.700?0:t<2.900?1:2,hits:{shift:Math.max(hit(t,.65),hit(t,1.650),hit(t,2.650,.09),hit(t,2.860,.09))}});tc('shift','en',Y0,IO(t,.4,.8,.12)+IO(t,1.400,1.800,.12)+IO(t,2.500,3,.12))},ly);
kp(45,'keyboard-emoji-press','이모지 버튼 입력','emoji','이모지 키|이모지 키가 눌리며 색이 어두워졌다 돌아옴|자판|자판');
F(4,46,'keyboard-press-feedback','키 입력 피드백 (진동은 화면에 안 보임)',X,2.600,'자판, 눌린 키|iOS의 키 진동에는 화면 효과가 없음. 실제로 보이는 키 미리보기만 담음|자판|자판',2,t=>{const q=ty(t,.5,strokes(L('네','ok')),1.700);kb(Y0,{hits:q.h})},ly);
/* ── 05 추천 ── */
const SU=()=>[L('나는','I'),L('오늘','The'),L('그래','I’m')],S2=()=>[L('저녁에','is'),L('날씨가','was'),L('시간','morning')];
F(5,47,'keyboard-suggestion','키보드 위 추천 단어 표시',X,2.400,'추천 단어 세 칸, 자판|빈 줄에 추천 단어 세 개가 부드럽게 나타남|추천이 없는 자판|추천이 표시된 자판',1,t=>kb(Y0,{sug:SU(),sk:E(t,.5,.3)}),ly);
F(5,48,'keyboard-suggestion-change','추천 단어 변경',X,2.800,'추천 단어 세 칸, 자판|추천 단어 세 개가 다른 단어로 바뀜|첫 번째 추천|두 번째 추천',2,t=>{const a=1-Lin(t,1.100,.1),b=Lin(t,1.200,.12);kb(Y0,{sug:t<1.200?SU():S2(),sk:t<1.200?a:b})},ly);
F(5,49,'keyboard-suggestion-select','추천 단어 선택',XF,3.200,'입력창, 추천 단어 세 칸|추천 단어를 누름 → 둥근 배경이 생기며 입력창에 단어가 들어감|빈 입력창|단어가 들어간 입력창',1,t=>pick(t,1.300,'',SU()[1],SU(),1),ly);
const W4=()=>[L('내이','tomorow'),L('내일','tomorrow'),L('감사','congra'),L('감사합니다','congratulations'),L('감사해요','congrats')];
F(5,50,'keyboard-autocomplete','자동 완성 결과 입력 (회색 이어쓰기)',XF,3.200,'입력창, 회색으로 이어진 글자, 스페이스바|치던 단어 뒤에 나머지가 회색으로 보임 → 스페이스를 누름 → 진한 글자로 확정됨|치던 글자와 회색 글자|완성된 단어',1,t=>{const w=W4(),a=1.600,d=t>=a,g=w[3].startsWith(w[2])?w[3].slice(w[2].length):'';ft(t,d?w[3]+' ':w[2],{hits:{space:hit(t,a)},sug:d?['','','']:['“'+w[2]+'”',w[3],w[4]]},{gh:d?'':g,car:blink(t,a)});tc('space',lg(),YF,IO(t,a-.3,a+.1,.15))},ly);
F(5,51,'keyboard-autocorrect-suggest','자동 수정 제안',XF,2.800,'입력창, 추천 단어, 강조된 수정안|틀린 단어를 치면 가운데 수정안에 둥근 배경이 생김|틀린 단어|수정안이 강조됨',1,t=>{const w=W4();ft(t,w[0],{sug:['“'+w[0]+'”',w[1],''],sk:E(t,.4,.2),hl:1,hk:clamp(S(t,.7,.3,.9),0,1)},{car:blink(t,0)})},ly);
F(5,52,'keyboard-autocorrect','자동 수정 적용',XF,3.800,'입력창, 추천 단어, 파란 밑줄|스페이스를 누름 → 맞는 단어로 바뀜 → 잠깐 밑줄이 보였다 사라짐|틀린 단어|고쳐진 단어',1,t=>{const w=W4();fix(t,1.200,w[0],w[1])},ly);
F(5,53,'keyboard-autocorrect-undo','자동 수정 취소',[393,KH+124],4.200,'밑줄 그어진 단어, 되돌리기 메뉴|밑줄 그어진 단어를 누름 → 원래 단어가 되돌리기 표시와 함께 메뉴로 나타남 → 누름 → 원래 단어로 돌아옴|고쳐진 단어|원래 단어',1,t=>{const w=W4(),d=t>2.600,m=IO(t,1.200,2.600,.35,.85),n=tw(w[1],17);if(V()){fld(8,64,377,d?w[0]+' ':w[1]+' ',{ul:d?null:[0,Array.from(w[1]).length],car:blink(t,2.600)});G({a:clamp(m*2,0,1),s:lerp(.6,1,m),x:25+n/2,y:58},()=>{const bw=tw(w[0],15.500,500)+62;plate(12,10,bw,43.500,21.700,{op:1,fn:()=>{if(t>2.300)rr(15,13,bw-6,37.500,18.700,'rgba(120,120,128,.26)');ic('reply',34,31.500,18,ink(),2.100);txt(w[0],50,37.200,15.500,500,ink())}})})}kb(122,{});touch(25+n/2,88,IO(t,.8,1.250,.15));touch(50,33,IO(t,2.250,2.650,.15))},ly);
F(5,54,'keyboard-sentence-suggestion','문장 추천 표시 (회색 이어쓰기)',XF,3.400,'입력창, 회색으로 이어진 문장|치던 글 뒤에 이어질 말이 회색으로 부드럽게 나타남|치던 글|이어질 말이 보이는 입력창',1,t=>{const s=L('이따','Let me know'),g=L(' 저녁에 만나자',' if you need anything');if(V()){fld(8,8,377,s,{car:1,cur:1});G({a:E(t,.9,.3)},()=>clip(20,8,350,44,0,()=>txt(g,25+tw(s,17)+3,36,17,400,'#a3a3aa')))}kb(YF,{sug:sg(s.split(' ').pop(),L('이따가','knew'),L('있다','known'))})},ly);
F(5,55,'keyboard-context-suggestion','입력 문맥에 따른 추천 변화',XF,4.400,'입력창, 추천 단어|단어를 이어서 고를 때마다 다음에 올 말로 추천이 바뀜|빈 입력창|이어진 문장',2,t=>{const a=SU(),b=S2(),c=[L('좋다','cold'),L('춥다','nice'),L('어때','busy')],n=(t>1.200)+(t>2.600),s=['',a[1]+' ',a[1]+' '+b[1]+' '][n],h=IO(t,1.080,1.250,.08)+IO(t,2.480,2.650,.08);ft(t,s,{sug:[a,b,c][n],sk:n?Lin(t,n>1?2.700:1.300,.15):1,hl:1,hk:t>1.250&&t<2.400||t>2.660?0:clamp(h,0,1)},{car:blink(t,n>1?2.600:1.200)});touch(196,YF+26,IO(t,.9,1.250,.12)+IO(t,2.300,2.650,.12))},ly);
F(5,56,'keyboard-dictation-button','받아쓰기 버튼 표시',X,3,'자판 오른쪽 아래 마이크 버튼|버튼이 살짝 커지며 강조됨|자판|자판',3,t=>{const k=IO(t,.7,2,.4,.7);kb(Y0,{});if(on('e'))G({a:clamp(k,0,1),s:lerp(.7,1,k),x:349.600,y:Y0+294.500},()=>{cir(349.600,Y0+294.500,25,null,B,2.500)})},ly);
/* ── 06 이모지 ── */
const eh=(t,a)=>clamp(S(t,a,.2,.7)-S(t,a+.2,.25,1),0,1.2);
F(6,57,'keyboard-emoji-appear','이모지 키보드 등장',XE,1.700,'이모지 키보드|화면 아래에서 올라옴|아무것도 없음|이모지 키보드',2,t=>box(XE[1],()=>G({dy:up(S(t,.15,.5,1),EH+20)},()=>emo(Y0,{c:1}))),ly);
F(6,58,'keyboard-emoji-category','이모지 카테고리 전환',XE,5.400,'이모지 키보드, 아래 분류 아이콘|분류 아이콘을 누를 때마다 그 묶음으로 바뀜|스마일|깃발',1,t=>{const i=Math.min(5,Math.floor(Math.max(0,t-.3)/.85)),c=[1,2,3,4,6,8];emo(Y0,{c:c[i]});const n=.3+(i+1)*.85;if(i<5)touch(68.400+c[i+1]*31.950,Y0+294,IO(t,n-.3,n+.050,.12))},ly);
F(6,59,'keyboard-emoji-search','이모지 검색창',XF,3.400,'이모지 검색창, 일반 자판|검색창을 누른 모습. 커서가 깜박이고 검색어가 입력됨|빈 검색창|검색어가 입력된 검색창',2,t=>{const ks=strokes(L('하트','heart')),q=ty(t,.8,ks,rt(ks,3.200,1.800));if(V()){fld(8,8,377,q.s,{px:44,ph:L('이모지 검색','Search Emoji'),car:q.done?blink(t,q.end):1});ic('search',32,30,18,'#8b8b91',2.300)}kb(YF,{hits:q.h,nosug:0})},ly);
const HR='❤️🧡💛💚💙💜🩷🩵🤍🖤🤎💕💞💓💗💖💘💝💟❣️💔❤️‍🔥';
F(6,60,'keyboard-emoji-search-result','이모지 검색 결과',XE,2.800,'검색어, 검색된 이모지|검색어에 맞는 이모지가 차례로 나타남|이모지 목록|검색 결과',2,t=>{const r=gr(T(HR)),k=t<.7?0:Math.ceil((t-.7)*40);emo(Y0,t<.7?{c:1,q:L('하트','heart')}:{c:0,q:L('하트','heart'),res:r.slice(0,Math.max(1,k)).join('')})},ly);
F(6,61,'keyboard-emoji-select','이모지 선택',[393,EH+68],3.600,'입력창, 이모지 키보드|이모지를 누르면 살짝 커지며 입력창에 들어감|빈 입력창|이모지가 들어간 입력창',2,t=>{const h=[[.7,0,1],[1.500,2,0],[2.300,4,2]],l=gr(EM[1]),n=h.filter(q=>t>=q[0]),c=h.find(q=>t<q[0]+.6)||h[2];if(V())fld(8,8,377,n.map(q=>l[q[1]*4+q[2]]).join(''),{ph:L('메시지','Message'),car:1});emo(YF,{c:1,hit:[c[1],c[2]],hk:eh(t,c[0]-.050)});h.forEach(q=>touch(ex(q[1]),YF+ey(q[2]),IO(t,q[0]-.3,q[0]+.1,.12)))},ly);
F(6,62,'keyboard-emoji-recent','최근 사용 이모지',XE,3.200,'시계 아이콘, 최근 이모지|시계 아이콘을 누름 → 최근에 쓴 이모지가 나타남|스마일 묶음|최근 이모지',1,t=>{emo(Y0,{c:t<1?1:0});touch(68.400,Y0+294,IO(t,.65,1.050,.15))},ly);
F(6,63,'keyboard-emoji-frequent','자주 사용하는 이모지 목록',XE,3.400,'자주 쓰는 이모지, 다음 묶음|자주 쓰는 이모지를 왼쪽으로 밀면 다음 묶음으로 넘어감|자주 쓰는 이모지|스마일 묶음',1,t=>{const g=E(t,1,.45);emo(Y0,{c:g*.6+.4*S(t,1.350,.45,1)});touch(300-g*190,Y0+170,IO(t,.8,1.450,.12))},ly);
F(6,64,'keyboard-emoji-back','이모지 키보드에서 일반 키보드로 복귀',XE,2.200,'이모지 키보드, 한글 버튼, 한글 자판|왼쪽 아래 한글을 누름 → 한글 자판으로 바뀌며 조금 낮아짐|이모지 키보드|한글 자판',1,t=>box(XE[1],()=>{sw2(1-S(t,.9,.32,1),Y0,{},{c:1});touch(26,Y0+294,IO(t,.5,.95,.15))}),ly);
KY.hit=hit;KY.ft=ft;KY.tc=tc;KY.ko=ko;KY.box=box;
})();

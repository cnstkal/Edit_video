/* 03 스타·멤버십 · 04 메시지·알림 */
(function(){
const{E,S,G,O,T,rr,cir,tw,wrap,lerp,clip}=K,I=IG,{c01,lb,lu,lp,tl,tm,ty,kb,KT,seg,opt}=I,F=K.F,P=SPMO,{V,ic,anon,av,cn,bg,rt,cut,cur,sh,btn,chip,hd,tabs,qcard,prof,home,W,RED,BK,GY,LN,BG,DK,PK}=P;
const dim=k=>{if(k>0)lb(()=>rr(-2,-2,397,860,0,'rgba(0,0,0,'+.45*c01(k)+')'))},sheet=(k,h,fn)=>G({dy:(1-k)*h},()=>{lu(()=>rr(0,852-h,393,h+40,22,W));fn(852-h)});
const dlg=(k,ti,bd,a,b,p)=>{if(k<=0)return;dim(k);G({a:c01(k*2),s:lerp(1.12,1,k),x:196.5,y:426},()=>{lu(()=>rr(46,350,301,162,16,W));tm(ti,196.5,388,16,800,BK);tm(bd,196.5,416,12.5,400,GY);if(b){btn(62,444,130,b,{f:BG,c:BK,s:LN});btn(201,444,130,a,{p})}else btn(62,444,269,a,{p})})};
V(3,'gift','스타 선물하기',6,'선물하기 단추, 스타 판, 후원 메시지, 완료 창|선물하기를 누르고 수량을 골라 보내면 완료 창이 나옴|프로필|선물을 보냈어요',2,t=>{
  const a=.6,b=1.8,c=3.6,k=S(t,a+.05,.42,1)*(1-E(t,c+.1,.25)),sel=t>b?3:2,msg=T('늘 응원해요!'),s=msg.slice(0,Math.floor(c01((t-b-.5)/.8)*msg.length)),N=[1,5,10,30,50,100];
  prof({p:[0,K.press(t,a-.13)]});tabs(0);dim(k);
  if(k>0)sheet(k,510,y=>{tl(F('몽몽님에게 선물하기'),18,y+38,16,800,BK);tl(F('보유 스타'),18,y+70,13,400,GY);tl('⭐ 45',80,y+70,13,700,BK);rt(F('충전하기'),375,y+70,13,600,'#3b9cf0');N.forEach((n,i)=>{const X=18+(i%3)*121,Y=y+86+Math.floor(i/3)*54;lu(()=>rr(X,Y,115,46,11,i===sel?PK:BG,i===sel?RED:null,1.5));tm('⭐ '+n,X+57.5,Y+28,14,700,i===sel?RED:BK)});
    tl(F('후원 메시지'),18,y+218,12,400,GY);lu(()=>rr(18,y+228,357,44,11,BG));tl(s||F('응원의 말을 남겨 주세요'),32,y+255,14,400,s?BK:'#b4b4ba');btn(18,y+296,357,F('⭐ '+N[sel]+'스타 선물하기'),{h:50,p:K.press(t,c-.13)})});
  dlg(S(t,c+.35,.35,1),F('선물을 보냈어요'),F('⭐ 30스타가 몽몽님에게 전달됐어요.'),F('확인'));
  I.tp(280,367,t,a);I.tp(75,852-510+163,t,b);I.tp(196,852-510+321,t,c)});
V(3,'member','멤버십 가입하기',7,'멤버십 가입 단추, 멤버십 소개, 확인 창, 잠긴 답변|가입을 확인하면 잠겨 있던 전용 답변이 열림|잠긴 답변|열린 답변',2,t=>{
  const a=.9,b=2.3,c=3.7,d=4.4,on=t>b+.1,ask=S(t,a+.05,.35,1)*(1-E(t,b+.05,.2)),done=S(t,b+.3,.35,1)*(1-E(t,c+.05,.2)),pg=S(t,d,.45,1);
  if(pg<1){prof({cr:'mong',tab:3,nobody:1,mem:on,p:[0,0,K.press(t,a-.13)]});sh(16,572,361,188);tl('MEMBERSHIP',34,602,11,800,RED);tl(T('몽몽 멤버십'),34,626,17,800,BK);tl(F('⭐ 30 / 30일'),34,654,15,700,BK);[F('멤버십 전용 게시물·답변 열람'),F('프라이빗 메시지 보내기'),F('닉네임 옆 멤버십 배지')].forEach((s,i)=>{ic('check',41,682+i*26,15,RED,0,2.6);tl(s,56,687+i*26,13,400,BK)});tabs(0)}
  dlg(ask,F('멤버십에 가입할까요?'),F('30일마다 ⭐ 30스타가 사용돼요. (가상 결제)'),F('가입하기'),F('취소'),K.press(t,b-.13));dlg(done,F('멤버십에 가입했어요'),F('전용 콘텐츠와 프라이빗 메시지가 열렸어요.'),F('확인'));
  if(pg>0)G(K.go(pg,393),()=>{bg();hd(F('답변'));qcard(116,{q:'다음 작업 비하인드도 보여 주세요!',a:'멤버분들께만 살짝! 겨울 시리즈 러프 다섯 장 그리는 중이에요.',lock:1,open:E(t,d+.8,.4)});tabs(0)});
  I.tp(196,415,t,a);I.tp(266,467,t,b);I.tp(196,467,t,c)});
const noti=[['ask','몽몽님이 내 질문에 답변했어요','키링 지금 샘플 뽑는 중이에요.','방금'],['pen','하루웹툰님의 새 게시물','마감 끝! 토스트로 스스로를 칭찬하는 아침.','6시간 전'],['mail','몽몽님의 새 메시지','이번 주 신청 그림도 기대해 줘요','8시간 전'],['crown','몽몽 멤버십 가입 완료','30일 동안 전용 콘텐츠를 볼 수 있어요.','1일 전']];
V(4,'noti','답변 알림 눌러 보기',5,'알림 목록, 답변 화면|새 알림이 위에서 들어오고, 누르면 답변으로 이동|알림 목록|답변 카드',2,t=>{
  const a=2,go=S(t,a+.05,.42,1),n=S(t,.6,.45,1);
  if(go<1)G(K.bk(go,110),()=>{bg();tl(F('알림'),16,86,20,800,BK);rt(F('모두 읽음'),377,84,14,400,BK);let x=16;[F('전체'),F('질문·답변'),F('소식'),F('후원·멤버십'),F('메시지')].forEach((s,i)=>{x+=chip(s,x,108,!i)+6});
    noti.forEach((q,i)=>{const Y=154+(i?(i-1)*78+78*c01(n):0),k=i?1:c01(n);G({a:k,dx:i?0:(1-k)*60},()=>{if(!i)lu(()=>rr(0,Y,393,78,0,K.press(t,a-.13)>.3?'#f9dfe3':PK));sh(16,Y+20,36,36,18);ic(q[0],34,Y+38,18,RED);tl(T(q[1]),64,Y+29,13.5,700,BK);tl(T(q[2]),64,Y+49,12.5,400,GY);tl(T(q[3]),64,Y+67,11,400,GY);lu(()=>rr(0,Y+77,393,1,0,LN))})});tabs(3,0,t>.6?1:0)});
  if(go>0)G(K.go(go,393),()=>{bg();hd(F('답변'));qcard(116,{q:'다음 굿즈에 강아지 키링도 나올까요?',a:'키링 지금 샘플 뽑는 중이에요. 다음 달에 공개할게요 🐶',star:20,lk:c01((t-3.6)/.35)})});
  I.tp(196,193,t,a)});
/* 프라이빗 메시지: 공용 채팅 모션 */
const R=K.talk.row,SAY=s=>String(s==null?'':s),HM=m=>{m=(m%1440+1440)%1440;const h=Math.floor(m/60);return T(h<12?'오전':'오후')+' '+(h%12||12)+':'+String(m%60).padStart(2,'0')},
 DM=()=>[{day:T('2026년 12월 28일')},{f:1,x:T('멤버십 가입 고마워요! 여기서 편하게 이야기해요 🐶'),tm:T('오후 8:01')},{me:1,f:1,x:T('우와 답장 주시는 거예요? 영광이에요'),tm:T('오후 8:03')}],
 L=s=>s.split('\n').reduce((a,l)=>a.concat(wrap(l,226,15,400)),[]),hOf=m=>m.day?40:m.dots?36:m.p!=null&&m.dr?m.h:m.v?m.h:m.d?40:m.e?80:L(m.x||'').length*21+18+(m.q?22:0);
const room=o=>{bg();const b=o.b,m=o.m||[],pos=[];let y=b;for(let i=m.length-1;i>=0;i--){const q=m[i],h=hOf(q),k=c01(q.k==null?1:q.k);y-=h*k;pos[i]=y;y-=(q.f?14:6)*k}
  clip(0,104,393,Math.max(0,b+6-104),0,()=>m.forEach((q,i)=>{const Y=pos[i],h=hOf(q),k=q.k==null?1:q.k;if(Y>b+20||Y+h<80)return;if(q.day){tm(q.day,196.5,Y+24,11.5,400,GY);return}
    G({a:c01(k*2),dy:(1-c01(k))*14},()=>{if(!q.me&&q.f)av('mong',27,Y+15,14);let w=0,X=0;
      if(q.dots){lu(()=>rr(48,Y,58,36,17,BG,LN,1));[0,1,2].forEach(j=>cir(64+j*13,Y+18-3*Math.max(0,Math.sin(o.t*8-j)),3.4,'#b9b9bf'));return}
      if(q.dr){w=q.w;X=q.me?377-w:48;q.dr(X,Y,w,q.h,o.t)}else if(q.e){w=72;X=q.me?377-w:48;tm(q.e,X+36,Y+58,56,400,BK)}else if(q.d){w=150;X=q.me?377-w:48;lu(()=>{rr(X,Y,w,40,18,q.me?RED:BG);cir(X+22,Y+20,11,q.me?W:RED);rr(X+40,Y+19,66,2,1,q.me?'rgba(255,255,255,.5)':LN);rr(X+40,Y+19,66*(q.u||0),2,1,q.me?W:RED)});tl(q.d+'"',X+116,Y+25,12,400,q.me?W:BK)}
      else{const l=L(q.x),qt=q.q?cut(q.q,200,12):'';w=Math.max(...l.map(s=>tw(s,15,400)),qt?tw(qt,12,400):0)+28;X=q.me?377-w:48;lu(()=>rr(X,Y,w,h,17,q.me?RED:BG,q.me?null:LN,1));if(qt)tl(qt,X+14,Y+22,12,400,q.me?'rgba(255,255,255,.75)':GY);l.forEach((s,j)=>tl(s,X+14,Y+24+j*21+(qt?22:0),15,400,q.me?W:BK))}
      if(q.tm)q.me?rt(q.tm,X-7,Y+h-3,10.5,400,GY):tl(q.tm,X+w+7,Y+h-3,10.5,400,GY)})}));
  const last=m[m.length-1];if(last&&last.me&&o.left===0&&last.age>1)rt(F('읽음'),370-tw(last.tm||'',10.5,400)-(last.w||L(last.x||'').reduce((a,s)=>Math.max(a,tw(s,15,400)),0)+28),pos[m.length-1]+hOf(last)-3,10.5,700,RED);
  lu(()=>rr(0,0,393,104,0,W));ic('back',26,78,24,BK,0,2);av('mong',66,78,17);tl(cn('mong'),92,76,15,700,BK);tl('@mong',92,93,11.5,400,GY);ic('more',366,78,22,BK,0,3);
  const iy=b+14;lu(()=>{rr(0,iy-8,393,862-iy,0,W);rr(12,iy,369,44,22,null,LN,1)});ic('image',36,iy+22,22,BK);const s=o.s||'';tl(s?cut(s,270,15):F('메시지 입력'),58,iy+27,15,400,s?BK:'#b4b4ba');if(s&&o.kb)cur(58+Math.min(270,tw(s,15,400)),iy+27,o.t);G({s:1-.15*(o.ps||0),x:356,y:iy+22},()=>ic('send',356,iy+22,22,s?RED:'#f4b3bb'));return pos};
const list=p=>{bg();hd(F('프라이빗 메시지'));sh(16,116,361,78);if(p>0)lu(()=>rr(16,116,361,78,14,'rgba(0,0,0,'+.05*p+')'));av('mong',54,155,24);tl(cn('mong'),90,150,14,700,BK);tl(T('그럼요~ 이번 주 신청 그림도 기대해 줘요'),90,172,12.5,400,GY);lu(()=>cir(357,155,9,RED));tm('1',357,159,10,700,W);tabs(4)};
K.talk(V,4,'dm','프라이빗 메시지','말풍선, 사진, 입력칸, 키보드, 읽음|정한 순서대로 하나씩 오고 감. 내 글은 치고 보내며 새 말풍선은 입력칸 바로 위에 붙음|대화방|나눈 대화',2,{you:'크리에이터',DM,room,list,B:780,up:58,sx:356,sy:32,ly:156,tm:'20:05',time:HM,tre:/^(오전|오후) \d/,say:SAY,def:()=>[R('s1','a','x','이번 주 신청 그림 주제 정했어요?'),R('s2','me','x','눈 오는 날 산책하는 강아지요!'),R('s3','a','x','좋아요, 바로 스케치 들어갈게요 ✏️'),R('s4','me','x','완성되면 꼭 보여 주세요 🙂')],hit:I.tp,pr:(t,a)=>K.press(t,a-.13),hint:'누가 무엇을 보낼지 더하고, 순서를 바꾸고, 지울 수 있어요.'});
})();

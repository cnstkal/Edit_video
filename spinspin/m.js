/* 스핀스핀 모션 도구(SPMO)와 01 홈·프로필. 직접 써보기와 같은 모습(393 폭). 단추 글은 K.F(고정), 내용 글은 T(고칠 수 있음) */
(function(){
const{E,S,G,O,T,rr,cir,line,tw,wrap,lerp,clip}=K,I=IG,{c01,lb,lu,lt,tl,tm}=I,F=K.F,W='#fff',RED='#e73a4e',BK='#17171a',GY='#8a8a90',LN='#eeeef0',BG='#f8f8f8',DK='#323232',PK='#fdeef0',BL='#3b9cf0';
K.FOLD=['','01_Home_Profile','02_Question_Answer','03_Star_Membership','04_Message_Noti'];
MM.load({'sp-mong':'../commu/img/k67.jpg','sp-mbg':'../pinterest/p/x6.jpg','sp-haru':'../fromm/p/a5.jpg','sp-hbg':'../pinterest/p/x5.jpg','sp-byul':'../fromm/p/a3.jpg','sp-bbg':'../pinterest/p/x9.jpg','sp-a1':'../fromm/p/n8.jpg','sp-a2':'../fromm/p/n9.jpg'});
const V=(f,id,n,d,sp,rl,fn,o)=>I.V(f,'sp-'+id,n,d,sp,rl,t=>{K.bc=W;const k=fn(t);I.bar(typeof k==='string'?k:'#111')},o||{});
const PP={},pth=d=>PP[d]||(PP[d]=new Path2D(d)),ic=(n,x,y,z,c,fill,w)=>lu(()=>{const g=K.c(),p=pth(SPP.I[n]);g.save();g.translate(x-z/2,y-z/2);g.scale(z/24,z/24);g.strokeStyle=c||BK;g.lineWidth=w||1.8;g.lineCap=g.lineJoin='round';if(fill){g.fillStyle=c||BK;g.fill(p)}g.stroke(p);g.restore()});
const cut=(s,w,z,m)=>{s=String(s);if(tw(s,z,m||400)<=w)return s;const a=Array.from(s);while(a.length&&tw(a.join('')+'…',z,m||400)>w)a.pop();return a.join('')+'…'};
const logo=(x,y,z,c)=>lu(()=>{const g=K.c();g.save();g.translate(x,y-z*.86);g.scale(z/32,z/32);g.strokeStyle=c||RED;g.lineWidth=4.2;g.lineCap=g.lineJoin='round';g.stroke(pth(SPP.MARK));g.restore();K.quiet(()=>tl('pin spin',x+z*.94,y,z,900,c||RED))});
const anon=(x,y,z)=>lu(()=>{cir(x,y,z/2,'#ececef');const g=K.c(),q=z*.68;g.save();g.translate(x-q/2,y-q/2);g.scale(q/24,q/24);g.fillStyle='#b9b9bf';g.fill(pth(SPP.ANON));g.restore()});
const CR={mong:['sp-mong',0,'몽몽','mong'],haru:['sp-haru',1,'하루웹툰','haru_toon'],byul:['sp-byul',4,'별하나','hoshi_byul']},cn=k=>T(CR[k][2]),av=(k,x,y,r)=>MM.av(CR[k][0],CR[k][1],x,y,r);
const bg=c=>lb(()=>rr(-2,-2,397,860,0,c||W)),rt=(s,x,y,z,w,c)=>tl(s,x-tw(s,z,w),y,z,w,c),typ=(s,t,a,d)=>s.slice(0,Math.floor(c01((t-a)/d)*s.length)),cur=(x,y,t)=>{if(t*2%1<.6)lu(()=>rr(x+1,y-15,1.6,19,0,RED))};
const sh=(x,y,w,h,r,f)=>lb(()=>K.shade(16,3,'rgba(0,0,0,.08)',()=>rr(x,y,w,h,r||14,f||W)));
const btn=(x,y,w,s,o)=>{o=o||{};const h=o.h||46,f=o.f||RED,c=o.c||W,z=o.z||15;G({s:1-.05*(o.p||0),x:x+w/2,y:y+h/2},()=>{lu(()=>rr(x,y,w,h,o.r||11,f,o.s||null,1));const q=tw(s,z,700)+(o.ic?26:0),X=x+(w-q)/2;if(o.ic)ic(o.ic,X+9,y+h/2,19,c);tl(s,X+(o.ic?26:0),y+h/2+z*.36,z,700,c)})};
const chip=(s,x,y,on,z)=>{const w=tw(s,z||13,600)+26;lu(()=>rr(x,y,w,32,16,on?DK:BG));tl(s,x+13,y+21,z||13,600,on?W:BK);return w};
const tag=(s,x,y,red)=>{const w=tw(s,10.5,600)+14;lu(()=>rr(x,y,w,18,9,red?PK:BG));tl(s,x+7,y+13,10.5,600,red?RED:GY);return w};
const star=(n,x,y)=>{const s='⭐ '+n,w=tw(s,12.5,700)+18;lu(()=>rr(x-w,y,w,26,13,BG));tl(s,x-w+9,y+18,12.5,700,BK)};
const lines=(s,x,y,w,z,wt,c,lh,max)=>{const l=wrap(s,w,z,wt||400).slice(0,max||9);l.forEach((q,i)=>tl(q,x,y+i*(lh||z*1.5),z,wt||400,c||BK));return l.length};
const hd=(s,o)=>{o=o||{};lu(()=>rr(0,0,393,104,0,W));if(o.l)tl(o.l,16,84,15.5,400,BK);else ic('back',26,78,24,BK,0,2);tl(s,o.l?196.5-tw(s,17,700)/2:52,85,17,700,BK);if(o.r)rt(o.r,377,84,15.5,700,o.rc||RED)};
const tabs=(on,ps,n)=>lu(()=>{rr(0,769,393,85,0,W);rr(0,769,393,1,0,LN);[['home','홈'],['search','탐색'],['ask','질문'],['bell','알림'],['user','마이']].forEach(([k,s],i)=>{const x=39.3+i*78.6,c=i===on?RED:GY;G({s:1-.12*((ps||[])[i]||0),x,y:800},()=>{ic(k,x,792,24,c,0,i===on?2.4:1.7);tm(F(s),x,818,10.5,i===on?700:400,c)});if(i===3&&n){cir(x+11,783,8,RED);tm(String(n),x+11,787,10,700,W)}})});
/* 질문·답변 카드. o: who 질문함 표시, star, ans(0 대기~1 답변), lock, lk 좋아요, img */
const qcard=(y,o)=>{const k=o.cr||'mong',ql=wrap(T(o.q),329,15,400),al=o.a!=null?wrap(T(o.a),300,14,400):[],an=c01(o.ans==null?(o.a!=null?1:0):o.ans),top=o.who===0?0:40,qh=top+44+ql.length*22+22,ah=o.lock?116:56+al.length*21+(o.img?150:0),h=qh+lerp(46,ah,an)+48;
  if(y>860||y+h<0)return h;sh(16,y,361,h);if(top){av(k,44,y+26,11);tl(cn(k),62,y+31,12.5,700,BK);tl(F('의 질문함'),62+tw(cn(k),12.5,700),y+31,12.5,400,GY);lu(()=>rr(32,y+44,329,1,0,LN))}
  const Y=y+top;anon(47,Y+31,28);tl(F('익명'),68,Y+36,13,700,BK);tag(F('익명 질문'),98,Y+22);if(o.star)star(o.star,361,Y+18);ql.forEach((s,i)=>tl(s,32,Y+66+i*22,15,400,BK));tl(T(o.when||'2시간 전 질문'),32,Y+44+ql.length*22+16,11.5,400,GY);
  const A=y+qh;if(an<1)G({a:1-an},()=>{lu(()=>{rr(32,A,329,36,11,BG);cir(48,A+18,3.5,'#f5a524')});tl(F('답변 대기 중이에요'),59,A+23,13,400,GY)});
  if(an>0)G({a:an,dy:(1-an)*14},()=>{lu(()=>rr(32,A,329,ah-10,11,null,LN,1));av(k,58,A+26,13);tl(cn(k),78,A+31,13,700,BK);rt(F('방금 답변'),347,A+30,11.5,400,GY);
   if(o.lock){const u=o.open||0;if(u<1)G({a:1-u},()=>{ic('lock',196,A+55,22,GY);tm(F('멤버십 전용 답변'),196,A+90,13,700,BK)});if(u>0)G({a:u},()=>al.forEach((s,i)=>tl(s,46,A+62+i*21,14,400,BK)))}else{al.forEach((s,i)=>tl(s,46,A+62+i*21,14,400,BK));if(o.img)MM.pic('sp-a1',3,46,A+50+al.length*21,301,138,10)}});
  const by=y+h-24,lk=o.lk||0;G({s:1+.25*Math.sin(Math.PI*c01(lk)),x:42,y:by},()=>ic('heart',42,by,19,lk>.4?RED:GY,lk>.4));tl(((o.n||128)+(lk>.4?1:0)).toLocaleString(),56,by+4.5,12.5,400,lk>.4?RED:GY);ic('cmt',106,by,19,GY);tl('12',120,by+4.5,12.5,400,GY);ic('share',158,by,19,GY);ic('more',351,by,20,GY,0,3);return h};
/* 홈. o: y 스크롤, ap 등장, pr 누른 크리에이터 */
const home=o=>{o=o||{};const y=-(o.y||0),ap=o.ap||(()=>1),g=(i,fn)=>{const a=ap(i);G({a:c01(a),dy:(1-a)*18},fn)};bg();
  g(0,()=>{lb(()=>rr(0,104+y,393,170,0,PK));K.quiet(()=>tm('💗',196.5,160+y,38,400,BK));tm(F('너 내 친구가 돼라!'),196.5,200+y,19,800,BK);tm(F('내 팔로워와 가까워지기 프로젝트'),196.5,228+y,13,400,GY);tm(F('지금 스핀스핀 리퀘박스를 만들어보세요.'),196.5,248+y,13,400,GY)});
  g(1,()=>{tl(F('관심 크리에이터 업데이트'),16,310+y,16,700,BK);['mong','byul','haru'].forEach((k,i)=>{const x=52+i*82;G({s:1-.1*(o.pr&&i===0?o.pr:0),x,y:360+y},()=>{lu(()=>cir(x,356+y,32,null,RED,2));av(k,x,356+y,28);tm(cn(k),x,406+y,11.5,400,BK)})})});
  g(2,()=>{tl(F('인기 크리에이터'),16,448+y,16,700,BK);rt(F('모두보기'),377,448+y,13,400,BL);sh(16,462+y,361,222);[['haru','매주 수·토 연재 중','팔로워 30,211'],['byul','밤 10시에 켜지는 버추얼 방송','팔로워 18,761'],['mong','궁금한거 편하게 질문하세요.','팔로워 12,841']].forEach(([k,a,b],i)=>{const Y=462+y+i*74;tl(String(i+1),32,Y+43,16,700,BK);av(k,72,Y+37,22);tl(cn(k),104,Y+28,14,700,BK);tl(T(a),104,Y+47,12,400,GY);tl(T(b),104,Y+63,11,400,GY);btn(300,Y+23,63,F('팔로우'),{h:28,r:14,z:12});if(i)lu(()=>rr(32,Y,329,1,0,LN))})});
  g(3,()=>{tl(F('새로 올라온 답변'),16,726+y,16,700,BK);const h=qcard(742+y,{q:'그림 그릴 때 듣는 노래가 있나요?',a:'요즘은 잔잔한 피아노를 틀어 놔요. 가사가 있으면 따라 부르게 돼서요 ㅋㅋ'});qcard(742+y+h+12,{cr:'haru',q:'작가님 이번 화 엔딩 진짜 뭐예요ㅠㅠ',a:'스포는 못 해요... 다만 휴지 준비는 안 하셔도 돼요 😌',n:512})});
  lu(()=>rr(0,0,393,104,0,W));logo(14,86,22);ic('search',322,78,23,BK);ic('mail',362,78,23,BK)};
/* 프로필. o: p 누른 단추 [질문, 선물, 가입], tab, y */
const prof=o=>{o=o||{};const k=o.cr||'mong',p=o.p||[],y=-(o.y||0);bg();MM.pic(CR[k][0]==='sp-mong'?'sp-mbg':'sp-hbg',2,0,y,393,230);lb(()=>rr(0,y,393,110,0,'rgba(0,0,0,.28)'));
  sh(16,170+y,361,o.mem?330:300,18);lu(()=>cir(196.5,172+y,49,W));av(k,196.5,172+y,46);
  tm(T(CR[k][2]+'의 질문함!'),196.5,252+y,18,800,BK);const c=T('일러스트'),s=F('에서 스핀중!'),X=196.5-(tw(c,12.5,700)+tw(s,12.5,400))/2;tl(c,X,274+y,12.5,700,RED);tl(s,X+tw(c,12.5,700),274+y,12.5,400,GY);
  tm(T('하얀 강아지랑 같이 그림 그리는 몽몽이에요.'),196.5,300+y,13,400,GY);tm(T('팔로워 12,841 · 답변 4 · 게시물 3'),196.5,326+y,12,400,GY);
  btn(32,344+y,161,F('질문하기'),{ic:'ask',p:p[0]});btn(200,344+y,161,F('선물하기'),{ic:'gift',f:BG,c:BK,s:LN,p:p[1]});
  const fw=o.follow||0;btn(32,398+y,105,fw>.5?F('팔로잉'):F('팔로우'),{h:34,z:13,f:fw>.5?BG:DK,c:fw>.5?GY:W,p:p[3]});btn(144,398+y,105,o.mem?F('구독 관리'):F('멤버십 가입'),{h:34,z:13,f:BG,c:BK,s:LN,p:p[2]});btn(256,398+y,105,F('메시지'),{h:34,z:13,f:BG,c:BK,s:LN});
  let x=78;[F('보드'),F('답변'),F('포스트'),F('멤버십')].forEach((s,i)=>{x+=chip(s,x,(o.mem?516:486)+y,i===(o.tab||0))+4});
  if(!o.nobody){const Y=(o.mem?566:536)+y;tl(F('답변된 스타 요청'),16,Y+10,15,700,BK);rt(F('모두 보기'),377,Y+10,13,400,BL);[0,1].forEach(i=>{const X=16+i*272;sh(X,Y+26,260,136);anon(X+28,Y+52,24);tl(F('익명'),X+46,Y+57,13,700,BK);star(i?5:20,X+246,Y+39);tl(T(i?'작업 시간은 하루에 어느 정도예요?':'다음 굿즈에 키링도 나올까요?'),X+16,Y+92,13.5,400,BK);lu(()=>rr(X+14,Y+108,232,38,9,null,LN,1));av(k,X+34,Y+127,11);tl(T(i?'보통 5시간 정도요.':'스타 감사합니다!!!'),X+52,Y+132,13,400,BK)})}
  if(y<-120){const k=c01((-y-120)/40);G({a:k},()=>{lu(()=>{rr(0,0,393,104,0,W);rr(0,104,393,1,0,LN)});ic('back',26,78,24,BK,0,2);tl(cn(o.cr||'mong'),52,85,17,700,BK)})}
  ic('back',26,78+y,24,W,0,2.2);tm(cn(k),196.5,76+y,15,700,W);tm('@'+CR[k][3],196.5,93+y,12,400,'rgba(255,255,255,.85)');lu(()=>cir(365,78+y,16,'rgba(0,0,0,.45)'));ic('share',365,77+y,17,W);return W};
V(1,'home','홈 열기',4,'로고, 안내 칸, 관심 크리에이터, 인기 크리에이터, 새 답변|위에서부터 차례로 올라옴|빈 화면|홈',2,t=>{home({ap:i=>K.en(S,t,.2,i*.14,.55,1)});tabs(0,0,2)});
V(1,'scroll','홈 내려 보기',6,'홈 글 목록|손가락으로 밀면 답변 카드가 이어서 올라옴|첫 화면|아래 답변',2,t=>{const p=K.roll(t,E(t,.8,.9)+E(t,2.4,.9)+E(t,4,.9),1.3,3);home({y:p*190});tabs(0,0,2);[.8,2.4,4].forEach(a=>{const q=c01((t-a)/.5);if(q>0&&q<1)K.touch(300,lerp(640,380,q),1)})});
V(1,'profile','크리에이터 프로필 열기',3.4,'관심 크리에이터, 프로필 화면|동그란 사진을 누르면 프로필이 들어옴|홈|크리에이터 프로필',2,t=>{const a=.9,k=S(t,a+.05,.42,1);if(k<1)G(K.bk(k,110),()=>{home({pr:K.press(t,a-.13)});tabs(0,0,2)});if(k>0)G(K.go(k,393),()=>{prof();tabs(0)});I.tp(52,356,t,a)});
V(1,'follow','팔로우하고 둘러보기',5,'프로필, 팔로우 단추, 스타 요청|팔로우를 누른 뒤 아래로 밀어 답변을 봄|팔로우 전|팔로잉',2,t=>{const a=.9,y=E(t,2.2,1)*260;prof({follow:c01((t-a)/.2),p:[0,0,0,K.press(t,a-.13)],y});tabs(0);I.tp(84,415,t,a)});
window.SPMO={V,ic,anon,av,cn,bg,rt,typ,cut,cur,sh,btn,chip,tag,star,lines,hd,tabs,qcard,home,prof,logo,W,RED,BK,GY,LN,BG,DK,PK};
})();

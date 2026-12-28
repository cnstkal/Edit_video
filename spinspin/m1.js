/* 02 질문·답변 */
(function(){
const{E,S,G,O,T,rr,cir,tw,wrap,lerp,clip}=K,I=IG,{c01,lu,tl,tm}=I,F=K.F,P=SPMO,{V,ic,anon,av,cn,bg,rt,typ,cut,cur,sh,btn,chip,hd,tabs,qcard,prof,W,RED,BK,GY,LN,BG,DK,PK}=P;
const Q='다음 굿즈에 강아지 키링도 나올까요?',AN='키링 지금 샘플 뽑는 중이에요. 다음 달에 공개할게요 🐶';
const sw=(x,y,k)=>lu(()=>{rr(x,y,44,26,13,k>.5?RED:LN);cir(x+13+18*k,y+13,11,W)});
const form=o=>{bg();hd(F('질문 남기기'),{l:F('취소'),r:F('보내기'),rc:o.s?RED:'#f4b3bb'});av('mong',36,134,20);tl(T('몽몽의 질문함!'),66,130,14,700,BK);tl(F('익명으로 보내요. 크리에이터에게도 누구인지 안 보여요.'),66,150,11.5,400,GY);
  sh(16,170,361,170);const l=o.s?wrap(o.s,329,16,400):[];if(!l.length){tl(F('궁금한 것을 편하게 적어 주세요'),32,204,16,400,'#b4b4ba')}l.forEach((s,i)=>tl(s,32,204+i*24,16,400,BK));if(o.cur)cur(32+(l.length?tw(l[l.length-1],16,400):0),204+Math.max(0,l.length-1)*24,o.t);rt((o.s||'').length+'/500',361,328,11,400,GY);
  sh(16,352,361,64);tl(F('익명 질문'),32,381,14,700,BK);tl(F('닉네임과 프로필을 숨겨요'),32,400,11.5,400,GY);sw(317,371,1);
  if(o.kb<.5){sh(16,428,361,100);tl(F('스타 요청'),32,456,14,700,BK);rt(F('보유 ⭐ 30'),361,456,12,400,GY);let x=32;[F('없음'),'⭐ 5','⭐ 10','⭐ 20','⭐ 50'].forEach((s,i)=>{x+=chip(s,x,476,i===(o.star||0))+6})}};
V(2,'ask','익명 질문 보내기',7.4,'질문하기 단추, 입력칸, 키보드, 스타 요청, 보낸 화면|프로필에서 질문하기를 누르고 글을 쳐서 보내면 완료 화면이 나옴|프로필|질문을 보냈어요',2,t=>{
  const a=.6,b=1.3,d=3.2,st=4.2,send=5,q=T(Q),in_=S(t,a+.05,.45,1),done=c01((t-send-.1)/.3),kb=E(t,b-.3,.3)-E(t,d+.3,.3),s=typ(q,t,b,d-b);
  if(in_<1){prof({p:[K.press(t,a-.13)]});tabs(0)}
  if(in_>0&&done<1)G(K.go(in_,852,'dy'),()=>{form({s,t,cur:t<send,kb,star:t>st?1:0});I.kb(kb)});
  if(done>0)G({a:done},()=>{bg();const k=S(t,send+.15,.5,.6);G({s:k,x:196.5,y:170},()=>{lu(()=>cir(196.5,170,40,RED));ic('check',196.5,171,40,W,0,3.2)});tm(F('질문을 보냈어요'),196.5,250,21,800,BK);tm(F('답변하면 알림으로 알려 드릴게요.'),196.5,276,13,400,GY);const h=qcard(304,{q:Q,star:5,n:0,when:'방금 질문'});btn(16,324+h,361,F('보낸 질문 확인하기'),{h:48})});
  I.tp(112,367,t,a);I.tp(72,492,t,st);I.tp(360,79,t,send)});
const answer=o=>{bg();hd(F('답변 남기기'),{l:F('취소'),r:F('등록'),rc:o.s?RED:'#f4b3bb'});lu(()=>rr(16,112,361,46,11,BG));anon(40,135,24);tl(cut(T(Q),270,13),60,140,13,400,GY);
  let x=16;[F('그냥'),F('그림'),F('글')].forEach((s,i)=>{x+=chip(s,x,172,i===(o.tab||0))+6});let y=218;
  if(o.tab===1){const k=o.img||0;sh(16,y,361,200);if(k<1){tm(F('이미지 올리기'),196.5,y+84,13,600,GY);lu(()=>cir(196.5,y+122,22,PK));ic('image',196.5,y+122,22,RED)}if(k>0)G({a:k,s:lerp(.92,1,k),x:196.5,y:y+100},()=>MM.pic('sp-a2',3,16,y,361,200,14));y+=214}
  sh(16,y,361,120);const l=o.s?wrap(o.s,329,15,400):[];if(!l.length)tl(F('답변을 적어 주세요'),32,y+32,15,400,'#b4b4ba');l.forEach((s,i)=>tl(s,32,y+32+i*23,15,400,BK));if(o.cur)cur(32+(l.length?tw(l[l.length-1],15,400):0),y+32+Math.max(0,l.length-1)*23,o.t)};
const inbox=o=>{bg();hd(F('받은 질문'));chip(F('답변 대기 1'),16,112,1);chip(F('답변 완료 5'),120,112,0);const h=qcard(158,{q:Q,who:0,star:20,n:0});btn(276,158+h-106,70,F('답변하기'),{h:30,z:12.5,p:o.p});tabs(2,0,1)};
V(2,'answer','답변 남기기',7.6,'받은 질문, 답변 화면, 그림, 입력칸, 키보드, 답변 카드|크리에이터가 답변하기를 눌러 그림과 글을 넣고 등록하면 카드가 답변 완료로 바뀜|답변 대기|답변 완료',2,t=>{
  const a=.6,g=1.4,pick=1.9,b=2.6,d=4.6,go=5.3,in_=S(t,a+.05,.45,1),done=S(t,go+.05,.45,1),kb=E(t,b-.3,.3)-E(t,d+.25,.3),s=typ(T(AN),t,b,d-b),tab=t>g?1:0;
  if(in_<1)inbox({p:K.press(t,a-.13)});
  if(in_>0&&done<1)G(K.go(in_,852,'dy'),()=>{answer({tab,img:c01((t-pick)/.3),s,t,cur:t>b-.3&&t<go});I.kb(kb)});
  if(done>0)G(K.go(done,393),()=>{bg();hd(F('답변'));qcard(116,{q:Q,a:AN,img:1,star:20,ans:E(t,go+.35,.4),lk:c01((t-go-1.2)/.35)})});
  I.tp(311,158+110,t,a);I.tp(90,188,t,g);I.tp(196,340,t,pick);I.tp(360,79,t,go)});
V(2,'card','답변 카드 좋아요·댓글',5,'답변 카드, 하트, 댓글 입력|하트를 누른 뒤 댓글을 달면 아래에 붙음|답변 카드|좋아요와 새 댓글',2,t=>{
  const a=.7,b=1.5,c=3.2,s=T('저도 키링 기다리고 있었어요!'),kb=E(t,b-.3,.3)-E(t,c+.2,.3),n=S(t,c+.15,.45,1);bg();hd(F('답변'));const h=qcard(116-90*kb,{q:Q,a:AN,star:20,lk:c01((t-a)/.35)}),y=116-90*kb+h+30;
  tl(F('댓글'),16,y,14,700,BK);[['콩콩이','키링 나오면 무조건 삽니다']].forEach(([u,x])=>{anon(30,y+30,28);tl(T(u),52,y+27,12.5,700,BK);tl(T(x),52,y+47,13.5,400,BK)});if(n>0)G({a:c01(n),dy:(1-n)*14},()=>{anon(30,y+90,28);tl(F('익명'),52,y+87,12.5,700,BK);tl(s,52,y+107,13.5,400,BK)});
  const iy=K.kby(lerp(780,IG.KT-54,kb),316),v=t<c?typ(s,t,b,1.4):'';lu(()=>{rr(0,iy-6,393,56,0,W);rr(16,iy,361,42,21,null,LN,1)});tl(v||F('댓글을 남겨 주세요'),32,iy+26,14,400,v?BK:'#b4b4ba');if(v&&t<c)cur(32+tw(v,14,400),iy+26,t);ic('send',352,iy+21,20,v?RED:'#f4b3bb');I.kb(kb);
  lu(()=>rr(0,0,393,104,0,W));hd(F('답변'));I.tp(42,116+h-24,t,a);I.tp(180,800,t,b-.3);I.tp(352,IG.KT-33,t,c)});
})();

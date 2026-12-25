/* 07 교체용 부품 (바탕 없이 하나씩) */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,wrap,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,GY,TX,SB,OR,PL,V,F,bg,hom,hit,pr,seq,AP,tr,up,push,over,q,ib,mark,word,app,por,av,ph,vid,AR,MY,btn,pill,title,top,nav,day,toast,cur,splash,arow,list,LS,crow,chats,DM,szh,bub,voice,room,vbar,pp,prof,TK,tcard,shop,mytk,done,AL,alarms}=FO,D=(p,o)=>Object.assign({parts:p},o);
F('logo','fromm 글자',[260,110],2.200,'fromm 글자|하나씩 올라옴',t=>word(130,55,52,opt('c')==='w'?W:PK,i=>S(t,.2+i*.07,.42,.62)),D([.9,1.800],{opts:[seg('c','색',[['','분홍'],['w','흰색']])]}));
F('icon','앱 아이콘',[170,170],2,'앱 아이콘|톡 튀어나옴',t=>{const k=S(t,.2,.5,.6);if(k>0)G({s:k,x:85,y:85},()=>app(85,85,124))},D([.7,1.600]));
F('bubble','말풍선',[300,100],2,'말풍선|톡 튀어나옴',t=>{const me=opt('m')!=='o',k=S(t,.25,.42,.68);if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:me?288:12,y:me?72:26},()=>bub(me?{me:1,x:T('항상 곁에서 응원할게~'),f:1}:{x:T('오늘도 와 줘서 고마워~'),f:1},me?288:12,28))},D([.7,1.600],{opts:[seg('m','누구',[['','내 말풍선'],['o','아티 말풍선']])]}));
F('voice','음성 말풍선',[240,80],4,'재생 단추, 소리 막대|막대가 차오름',t=>{const k=S(t,.2,.42,.68);if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:14,y:17},()=>voice({d:6,f:1,u:c01((t-.9)/2.600)},14,17))},D([.8,3.600]));
F('day','함께한 날',[220,90],2.600,'하트, 숫자|숫자가 올라가고 하트가 뜀',t=>{const n=parseInt(String(AR()[0][3]).replace(/\D/g,''))||52,u=1-Math.pow(1-c01((t-.2)/1.100),3);day(110,62,46,{n:'+'+Math.round(n*u),k:1+.35*Math.max(0,Math.sin(c01((t-1.300)/.35)*Math.PI)),c:opt('c')==='d'?TX:W})},D([1.300,2.200],{opts:[seg('c','글자색',[['','흰색'],['d','진회색']])]}));
F('heart','떠오르는 하트',[200,260],3,'하트 여러 개|아래에서 떠오르며 사라짐',t=>K.quiet(()=>{for(let i=0;i<9;i++){const u=(t-.1-i*.17)/1.500;if(u>0&&u<1)G({a:Math.min(1,u*5)*(1-u*u),r:Math.sin(i*2+u*4)*.25,x:100,y:130},()=>q('heart',100+Math.sin(i*2.300)*48+Math.sin(u*6+i)*9,235-u*190,18+i%3*9,[PK,'#ffb3c0',OR][i%3]))}}),D([1.200,1.600]));
F('badge','안 읽은 숫자',[70,70],1.600,'빨간 숫자|톡 튀어나옴',t=>{const k=S(t,.2,.35,.5);if(k>0)G({s:k,x:35,y:35},()=>{cir(35,35,20,PK);tm(T('3'),35,43,23,700,W)})},D([.6,1.200]));
F('nav','아래 탭 막대',[393,86],2.200,'탭 세 개|아래에서 올라옴',t=>G({dy:-766+(1-S(t,.2,.45,1))*95},()=>nav(0,{n:3})),D([.8,1.800]));
F('ticket','이용권 카드',[393,90],2.400,'카드, 체크, 값|테두리와 체크가 켜짐',t=>{const k=S(t,.15,.45,1);G({a:c01(k),dy:(1-k)*20},()=>tcard(4,11,S(t,.8,.32,.6)))},D([.7,1.900]));
F('btn','1:1 대화하기 단추',[393,80],1.800,'분홍 단추|올라왔다가 눌림',t=>{const k=S(t,.15,.45,.9);G({a:c01(k),dy:(1-k)*24},()=>btn(20,12,353,56,T('1:1 대화하기'),{p:pr(t,1.200)}))},D([.6,1.400]));
F('friend','아티 줄',[393,80],2,'얼굴, 이름, 한마디, 함께한 날|옆에서 밀려 들어옴',t=>{const k=S(t,.2,.5,.95);G({a:c01(k),dx:(1-k)*60},()=>{lb(()=>rr(8,4,377,72,20,W));arow(0,40)})},D([.7,1.600]));
})();

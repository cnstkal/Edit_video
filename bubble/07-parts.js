/* 07 교체용 부품 (바탕 없이 하나씩) */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
const CLR=seg('c','색',[['','검정'],['w','흰색'],['p','보라']]),cc=()=>opt('c')==='w'?W:opt('c')==='p'?PU:'#000';
F('logo','로고 글자',[340,110],2.200,'글자 로고|왼쪽부터 써지듯 나타남',t=>opt('m')==='b'?logo('bub',170,55,66,cc(),E(t,.2,.8)):logo('the',170,55,52,cc(),E(t,.2,.9)),D([1.100,1.800],{opts:[seg('m','글자',[['','the bubble'],['b','bubble']]),CLR]}));
F('icon','앱 아이콘',[170,170],2,'앱 아이콘|톡 튀어나옴',t=>{const k=S(t,.2,.5,.6);if(k>0)G({s:k,x:85,y:85},()=>app(85,85,124))},D([.7,1.600]));
F('bubble','말풍선',[300,100],2,'말풍선|톡 튀어나옴',t=>{const me=opt('m')!=='o',k=S(t,.25,.42,.68);if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:me?288:12,y:me?72:26},()=>bub(me?{me:1,x:T('빨리 보고싶어요~')}:{x:SAY(T('{n}~ 뭐하고 있어?')),f:1},me?288:12,28))},D([.7,1.600],{opts:[seg('m','누구',[['','내 말풍선'],['o','아티스트 말풍선']])]}));
F('voice','음성 말풍선',[240,80],4,'재생 단추, 소리 막대|막대가 차오름',t=>{const k=S(t,.2,.42,.68);if(k>0)G({a:c01(k*1.600),s:.7+.3*k,x:14,y:16},()=>voice({d:7,f:1,u:c01((t-.9)/2.600)},14,16))},D([.8,3.600]));
F('day','bubble 하트 막대',[260,70],2.400,'bubble 글자, 하트, 숫자|하트가 두 번 뜀',t=>dbar(130,35,AR()[0][2],{z:1.500,c:opt('c')==='w'?W:'#000',k:1+.35*Math.max(0,Math.sin(c01((t-.6)/.35)*Math.PI))+.2*Math.max(0,Math.sin(c01((t-.95)/.3)*Math.PI))}),D([.5,1.600],{opts:[seg('c','글자색',[['','검정'],['w','흰색']])]}));
F('hearts','색색 하트',[393,500],4,'떨어지는 하트|위에서 흔들리며 떨어짐',t=>K.quiet(()=>{for(let i=0;i<20;i++){const u=(t-i*.11)/2.200;if(u>0&&u<1)G({a:Math.min(1,(1-u)*4),r:Math.sin(u*7+i)*.4,x:(i*67+25)%393,y:u*520-10},()=>q('heart',(i*67+25)%393+Math.sin(u*6+i)*10,u*520-10,14+i%3*6,HC[i%4]))}}),D([1.500,2.200]));
F('badge','ARTIST 표시',[80,40],1.600,'그라데이션 표시|톡 튀어나옴',t=>{const k=S(t,.2,.4,.6);if(k>0)G({s:k*1.400,x:40,y:20},()=>bdg(17,23.500))},D([.6,1.200]));
F('trans','번역 단추',[60,60],1.800,'번역 단추|눌리면 보라색으로 바뀜',t=>G({s:1.900,x:30,y:30},()=>trb(30,30,t>.8,pr(t,.8))),D([.6,1.200]));
F('sticker','이모티콘',[140,140],2.200,'큰 이모티콘|튀어나와 흔들림',t=>{const k=S(t,.2,.42,.6);if(k>0)G({s:k,x:70,y:70},()=>stick('💌',22,14,Math.max(0,t-.2)))},D([.6,1.700]));
F('ticket','이용권 카드',[393,94],2.400,'카드, 체크, 값|테두리와 체크가 켜짐',t=>{const k=S(t,.15,.45,1);G({a:c01(k),dy:(1-k)*20},()=>tk(1,11,S(t,.8,.32,.6)))},D([.7,1.900]));
F('artist','아티스트 줄',[393,100],2,'얼굴, 이름, 함께한 날, 메시지|옆에서 밀려 들어옴',t=>{const k=S(t,.2,.5,.95),e=LS()[0];G({a:c01(k),dx:(1-k)*60},()=>{lb(()=>rr(6,4,381,92,20,W));row(0,50,{s:e[1],tm:e[2],n:e[3]})})},D([.7,1.600]));
})();

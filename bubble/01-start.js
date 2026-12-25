/* 01 로고, 메인 진입, 아티스트 목록, 프로필 고르기 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
V(1,'logo','bubble 로고 등장',3,'보라에서 노랑으로 가는 바탕, 앱 아이콘, the bubble 글자|아이콘이 톡 튀어나오고 글자가 왼쪽부터 써지듯 나타남|바탕|로고',3,t=>splash(t,.25),D([1.300,2.500]));
V(1,'enter','메인 화면 진입',3,'시작 화면, 메인 목록|시작 화면이 걷히고 아티스트가 차례로 올라옴|시작 화면|메인 화면',2,t=>{const k=E(t,.6,.45);if(k>0)list({ap:seq(t,.75,.06)});if(k<1)G({a:1-k,s:1+.06*k,x:196.500,y:412},()=>splash(9,0))},D([1.800,2.600]));
V(1,'list','아티스트 목록 등장',2.600,'아티스트 사진, ARTIST 표시, 이름, 함께한 날, 최근 메시지|한 줄씩 아래에서 올라옴|흰 화면|가득 찬 목록',2,t=>list({ap:seq(t,.25,.07)}),D([1.300,2.200]));
V(1,'profile','아티스트 프로필 선택',2.800,'둥근 사진, 배경 사진, 이름, 함께한 날|사진을 누르면 프로필이 아래에서 올라오고 글이 차례로 나타남 (닫을 때는 아래로)|메인 목록|프로필',2,t=>{const x=opt('dir')==='x',a=.6,k=x?1-S(t,a,.42,1):S(t,a,.45,1);up(k,()=>list({}),()=>prof({ap:x?null:seq(t,a+.2,.07)}));K.bc=k>.93?W:null;x?hit(30,80,t,a):hit(51,195,t,a)},D([1.500,2.400],{opts:[DIR('열기','닫기')]}));
})();

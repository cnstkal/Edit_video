/* 05 구독권 화면, 고르기, 아티스트 고르기, 구독 완료 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
V(5,'open','구독권 화면 전환',2.600,'그룹 이용권 카드, 값, 아래 단추|화면이 옆에서 들어오고 카드가 차례로 올라옴|메인 목록|이용권 화면',2,t=>{const a=.6;push(S(t,a,.42,1),()=>list({pt:{1:pr(t,a)}}),()=>shop({ap:seq(t,a+.12,.06)}));hit(322,81,t,a)},D([1.300,2.200]));
V(5,'pick','구독권 선택',2.800,'이용권 카드 테두리, 체크|누른 카드로 보라 테두리와 체크가 옮겨 감|1인권|2인권',2,t=>{const a=.8;shop({on:{0:1-E(t,a,.15),1:S(t,a,.32,.65)},p:pr(t,2)});hit(200,339,t,a);hit(196.500,784,t,2)},D([.7,1.700]));
V(5,'artist','아티스트 지정',3.200,'아티스트 카드, 체크, 고른 인원|한 명씩 누르면 체크가 켜지고 다 고르면 아래 단추가 보라색이 됨|빈 선택|2명 선택',2,t=>{pick({on:{0:S(t,.7,.32,.65),1:S(t,1.500,.32,.65)},p:pr(t,2.500)});hit(200,190,t,.7);hit(200,279,t,1.500);hit(196.500,784,t,2.500)},D([.6,2.200]));
V(5,'done','구독 완료 효과',3.400,'아티스트 사진, 색색 하트, 오늘부터 1일 글|사진이 튀어 오르고 하트가 사방으로 퍼지며 글이 올라옴|흰 화면|완료 화면',3,t=>done(t,.4),D([1.700,2.900]));
})();

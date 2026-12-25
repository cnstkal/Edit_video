/* 04 기념일 화면, 함께한 날 숫자 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,grad,tw,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{q,av,ph,vid,por,hit,pr,seq,AP,tr,up,push,ib,toast,cur,pp,hom}=FO,{W,PU,TX,SB,LV,V,F,logo,app,ht,ring,bdg,dbar,AR,MY,SAY,head,bg,btn,bub,voice,stick,trb,splash,row,LS,list,DM,room,vbar,ann,prof,tk,shop,pick,done,alarms,bgp,HC}=BU,D=(p,o)=>Object.assign({parts:p},o);
V(4,'anniversary','기념일 화면 등장',3.600,'HAPPY bubble ANNIVERSARY 글자, 두 사람 사진, D+숫자, 떨어지는 하트|대화방이 어두워지고 글자가 차례로 튀어나온 뒤 두 사진이 양옆에서 모이고 색색 하트가 떨어짐|대화방|기념일 화면',1,t=>{room({});ann(t,.4,{})},D([1.800,3]));
V(4,'close','기념일 화면 닫기',2.200,'닫기 단추, 기념일 화면|닫기를 누르면 화면이 옅어지며 대화방이 보임|기념일 화면|대화방',2,t=>{const a=.7,k=E(t,a,.3);room({});if(k<1)G({a:1-k},()=>ann(t+3,0,{st:1,a:1,px:pr(t,a)}));K.bc=k>.5?null:W;hit(32,81,t,a)},D([.6,1.300]));
V(4,'count','함께한 날 숫자 올라가기',3,'bubble 글자, 하트, 숫자|숫자가 하루 오르며 하트가 두 번 뜀|어제까지의 날|오늘의 날',2,t=>{const n=parseInt(AR()[0][2])||100,b=.9,h=1+.4*Math.max(0,Math.sin(c01((t-b)/.35)*Math.PI))+.2*Math.max(0,Math.sin(c01((t-b-.35)/.3)*Math.PI));room({d:String(t<b?n-1:n),hk:h})},D([.8,1.800]));
})();

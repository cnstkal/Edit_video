/* 09 음원 상세, 미리 듣기, 음원 고르기, 즐겨찾기 */
(function(){
const {O,lerp,E,S,IO,T,G,clip,rr,cir,line,grad,shade,tw,wrap,press,touch,roll}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{W,PK,CY,SB,F2,SH,V,F,bg,hit,pr,seq,AP,tr,up,push,q,ib,logo,vid,av,us,vd,RX,RY,NH,disc,scene,pp,LV,live,head,NX,nav,btn,top,sheet,toast,tst,cur,spin,cell,HB,CM,cm,cin,cms,shr,sbox,srch,tabs,fol,res,prof,IB,irow,inbox,DM,room,TOOL,ED,pill,cam,edit,post,SN,srow,snds,spage}=TO,D=(p,o)=>Object.assign({parts:p},o),feed=(t,o)=>{o=o||{};scene(o.i||0,t,o);head(1,{a:o.ha});nav(o.at||0,o.nav)},over=(k,A,B)=>{const u=c01(k);if(u<1)A();if(u>0)G({a:u},B)};
V(9,'open','음원 화면 열기',2.800,'앨범, 곡 이름, 영상 격자, 사운드 사용 단추|앨범을 누르면 화면이 들어오고 정보와 격자가 차례로 나타남|피드|음원 화면',2,t=>{const a=.6;push(S(t,a,.42,1),()=>feed(t),()=>spage(t,{ap:seq(t,a+.12,.05)}));hit(RX,RY[5],t,a)},D([1.600,2.400]));
V(9,'play','음원 미리 듣기',3.600,'재생 단추, 소리 막대|누르면 정지 모양으로 바뀌고 막대가 움직임|멈춤|재생 중',2,t=>{const a=.7;spage(t,{pl:t>a?c01((t-a)/.15):0});hit(72,166,t,a)},D([.6,2.900]));
V(9,'save','음원 즐겨찾기',2.400,'즐겨찾기 단추|누르면 책갈피가 노랗게 튀고 글이 바뀜|빈 책갈피|노란 책갈피',2,t=>{const a=.7;spage(t,{sv:S(t,a,.34,.5),ps:pr(t,a)});hit(80,252,t,a)},D([.6,1.600]));
V(9,'pick','사운드 고르기',4,'사운드 판, 음원 줄, 위쪽 사운드 이름|판이 올라오고 들어 본 뒤 체크를 누르면 닫히며 위 단추에 곡 이름이 들어감|편집 화면|사운드가 들어간 편집 화면',2,t=>{const a=.5,b=1.500,c=2.700;edit(t,{snd:t>c+.15?T('오름 바람'):null,pd:pr(t,a)});snds(S(t,a,.42,1)*(1-E(t,c+.1,.32)),{ap:seq(t,a+.12,.05),t,r:{1:{pl:t>b?1:0,p:pr(t,c)}}});hit(196.500,78,t,a);hit(44,508,t,b);hit(350,508,t,c)},D([1.200,3.300]));
})();

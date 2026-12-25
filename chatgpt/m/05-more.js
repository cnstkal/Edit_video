/* 05 프로젝트, GPT 탐색, 플러그인 */
(function(){
const {lerp,E,S,IO,T,G,clip,rr,cir,tw,touch,shade}=K,{c01,opt,lb,lp,lt,lu,seg,cut,ty,kb,DIR,KT,tl,tm}=IG,{hit,pr,seq,AP,push,over}=FO,{V,toast,PJ,projs,proj,mkp,gpts,gdet,plugs}=GM,D=(p,o)=>Object.assign({parts:p},o);
V(5,'projects','프로젝트 목록',2.400,'잠긴 채팅, 프로젝트 줄|줄이 차례로 올라옴|빈 화면|프로젝트 목록',3,t=>projs({ap:seq(t,.25,.07)}),D([1,1.900]));
V(5,'create','프로젝트 만들기',6.200,'이름 칸, 아이콘, 만들기 단추|판에서 이름을 쓰고 아이콘을 고르면 목록 맨 위에 새 프로젝트가 생김|프로젝트 목록|새 프로젝트',3,t=>{const a=.5,s=T('제주 여행'),y=ty(t,1.300,s,8),b=y.end+.6,c=b+.8,k=S(t,a,.45,.95)*(1-S(t,c+.1,.4,1)),ic=t>b?'plane':'fol',n=S(t,c+.3,.45,.8),L=PJ();if(n>.01)L.unshift([s,T('채팅 0 · 파일 0'),'plane','#6a5af0']);projs({pr:pr(t,a),L,ap:n>.01?i=>i===1?n:1:null});mkp(k,{s:y.s,ic,cu:t<b?t:null,p:pr(t,c)});hit(355,82,t,a);hit(284,374+236,t,b);hit(196,374+412,t,c)},D([.4,5.200]));
V(5,'open','프로젝트 들어가기',2.800,'프로젝트 줄, 상세 화면|누르면 상세가 옆에서 밀려 들어옴 (나갈 때는 반대로)|프로젝트 목록|프로젝트 상세',2,t=>{const x=opt('dir')==='x',a=.7,k=x?1-S(t,a,.42,1):S(t,a,.42,1);push(k,()=>projs({pi:0,p:x?0:pr(t,a)}),()=>proj({pb:x?pr(t,a):0}));x?hit(38,82,t,a):hit(190,206,t,a)},D([.6,1.800],{opts:[DIR('들어가기','나가기')]}));
V(5,'source','채팅·소스 탭 바꾸기',2.600,'탭, 채팅 줄, 파일 줄|알약이 옮겨 가고 내용이 옆으로 밀림|채팅|소스',2,t=>{const a=.7;proj({tab:S(t,a,.42,1)});hit(115,319,t,a)},D([.6,1.600]));
V(5,'gpts','GPT 탐색 등장',2.400,'검색칸, 추천 카드|카드가 하나씩 올라옴|빈 화면|GPT 탐색',3,t=>gpts({ap:seq(t,.25,.07)}),D([1.100,1.900]));
V(5,'gpt','GPT 상세 열기',3,'추천 카드, 상세 판|카드를 누르면 설명과 시작 단추가 있는 판이 올라옴|GPT 탐색|GPT 상세',2,t=>{const a=.7;gpts({pi:0,p:pr(t,a)});gdet(S(t,a+.05,.45,.95),{});hit(105,297,t,a)},D([.6,2.100]));
V(5,'plugin','플러그인 설치',2.800,'플러그인 줄, 설치 단추|설치를 누르면 단추가 설치됨으로 바뀜|설치 전|설치됨',2,t=>{const a=.8,o=c01((t-a-.1)/.05);plugs({on:o,p:pr(t,a),pop:Math.max(0,1-Math.abs((t-a-.2)/.15))});toast(IO(t,a+.2,2.650,.22),T('설치했어요'));hit(347,315,t,a)},D([.7,2.100]));
})();

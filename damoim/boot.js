/* 다모임 시작: 주소 → 페이지, 바탕 화면 */
(function(){
const X=IE,D=DMD,Z=DM,{P}=X,{U,IS,S}=Z;
const T={school:1,club:1,style:1,open:1,chat:1,mobile:1,mall:1,shopping:1,cash:1,search:1,find:1,friend:1,note:1,me:1,game:1,movie:1,star:1,event:1,msn:1,help:1,login:1,join:1,idpw:1};
const www=u=>!u.p[0]?P.home2(u):T[u.p[0]]?P[u.p[0]](u):null;
const go=u=>()=>XP.go(u),dm='<g transform="scale(.42)">'+DML.I.horse+'</g>';
XP.start({name:'다모임',years:D.Y,cur:()=>X.S.y,pick:k=>{X.S.y=k;X.S.t0=Date.now();X.save();MSG.logout();XP.open();X.go(U());if(X.S.in)MSG.login()},bar:'연습용 · 실제 인터넷에 접속하지 않음',icons:[['pc','내 컴퓨터',()=>X.alert('Microsoft Windows XP Home Edition\n1024 x 768 · 연습용 컴퓨터입니다.\n\n다모임을 보려면 Internet Explorer를 여세요.','내 컴퓨터')],['ie','Internet<br>Explorer',()=>XP.open()],[dm,'다모임',go(U())],['<g transform="scale(.42)">'+DML.I.msn+'</g>','다모임<br>메신저',()=>X.A.msn()],['bin','휴지통',()=>X.alert('휴지통이 비어 있습니다.','휴지통')],['mine','지뢰찾기',()=>XP.game('mine')]],menu:[[dm,'다모임',go(U())],[dm,'내 I.Style',()=>XP.go(IS(S().me.id))]],user:()=>S().me.n,ie:{key:'edit-video-damoim',def:Z.def,home:U(),mail:U('note'),search:U('search?q='),skin:'xp',year:2004,cls:'dm0',about:'다모임 연습용 페이지',pages:{'damoim.net':www,'istyle.damoim.net':Z.style}}});
if(S().in&&S().y>3&&S().ms.on)MSG.show();
})();

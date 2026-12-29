/* 옛 네이버 시작: 메일 붙이기, 주소 → 페이지, 바탕 화면 */
(function(){
const X=IE,D=OND,Z=ON,{P,F,esc}=X,{U,S,y}=Z;
const mail=IEK.mail({n:'네이버 메일',base:'http://mail.naver.com',vol:'100MB',head:()=>Z.head({n:'메일',h:'mail',c:'#3a8a1c'}),foot:Z.foot,login:()=>Z.need(X.here()),c:'nv'});
const M={mail,www:P.home};for(const k of ['nid','help','kin','cafe','blog','news','jr','dic','shopping','photo','dir','opendic','boom','search'])M[k]=P[k];M[100]=P.enc;M.entertain=P.ent;
const pages=new Proxy({'naver.com':P.home},{get:(t,h)=>{if(typeof h!=='string')return;if(t[h])return t[h];const m=/^(\w+)\.naver\.com$/.exec(h);if(m&&M[m[1]])return M[m[1]];if(/\.example$/.test(h))return Z.site}});
IEK.onMail=m=>{const f=()=>{XP.open();X.go(U('mail')+'read?id='+m.id)};XP.note(`<b>네이버 메일</b><p>${esc(IEK.nm(m.fr))}님의 새 편지<br>${esc(Z.cut(m.s,18))}</p>`,f);XP.task()};
const go=u=>()=>XP.go(u),hat=NVL.H.replace('<g>','<g transform="scale(.48)">');
XP.start({name:'옛 네이버',years:Object.fromEntries([3,4,5].map(k=>[k,D.Y[k]])),cur:()=>X.S.y,pick:k=>{X.S.y=k;X.S.t0=Date.now();X.save();XP.open();X.go(U('www'))},bar:'연습용 · 실제 인터넷에 접속하지 않음',icons:[['pc','내 컴퓨터',()=>X.alert('Microsoft Windows XP Home Edition\n1024 x 768 · 연습용 컴퓨터입니다.\n\n네이버를 보려면 Internet Explorer를 여세요.','내 컴퓨터')],['ie','Internet<br>Explorer',()=>XP.open()],[hat,'네이버',go(U('www'))],['bin','휴지통',()=>X.alert('휴지통이 비어 있습니다.','휴지통')],['mine','지뢰찾기',()=>XP.game('mine')]],menu:[[hat,'네이버',go(U('www'))],[hat,'네이버 메일',go(U('mail'))],[hat,'지식iN',go(U('kin'))]],user:()=>S().me.n,ie:{key:'edit-video-naverold',def:Z.def,home:U('www'),mail:U('mail'),search:U('search')+'search.naver?query=',skin:'xp',year:2004,pages,cls:'nv',about:'2003~2005년 네이버를 다시 만든 연습용 브라우저입니다.\n글·사람·기사·상품은 모두 지어낸 것이고, 실제 인터넷에는 접속하지 않습니다.'}});Z.wall();
})();

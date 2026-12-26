/* 배민 직접 써보기 시작 */
FRC.go=function(X,R,S,A){
const B={},P=k=>X.pm[k]='img/'+k+'.webp';X.pm={};BMD.S.forEach(s=>{P(s.id);s.rp.forEach(P);s.m.forEach(m=>P(m.im))});BMD.M.forEach(s=>s.m.forEach(m=>P(m.im)));
BMC(X,R,S,A,B);BMH(X,R,S,A,B);BMS(X,R,S,A,B);BMO(X,R,S,A,B);BMM(X,R,S,A,B);BMG2(X,R,S,A,B);BMY(X,R,S,A,B);
X.app({nm:'배달의민족',f:'baemin',sp:'<b class="k-lg">배달의민족</b>',sim:'가게·메뉴·리뷰는 샘플이고 결제와 배달은 데모예요. 실제 배달의민족과 이어져 있지 않아요.',tabs:[['home','house','홈'],['mart','shopping-bag','장보기·쇼핑'],['like','heart','찜'],['od','receipt','주문내역'],['my','smiley','마이배민']],root:{home:B.home,mart:B.martv,like:B.like,od:B.ods,my:B.my},bd:k=>k==='od'?S.od.filter(o=>!o.cx&&o.st<B.end(o)).length||'':'',wh:t=>t==='home',open:v=>{S.tab=v;R.root()},
tools:()=>[['주문 한 단계 진행',()=>{const o=S.od.find(o=>!o.cx&&o.st<B.end(o));if(!o)return R.toast('진행 중인 주문이 없어요');B.adv(o)}],['쿠폰 도착 알림',()=>B.ev('cp')],['할인 알림',()=>B.ev('dc')],['찜한 가게 알림',()=>B.ev('jj')]],start:()=>{const m=location.hash.match(/#s=(s\d+)/);if(m&&BMD.by[m[1]])setTimeout(()=>A.sh(m[1]),400)}});
setInterval(B.tick,500);
};

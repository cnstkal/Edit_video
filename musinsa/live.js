/* 무신사 직접 써보기 시작 */
FRC.go=function(X,R,S,A){
const{ic}=X,{$,$$,keep}=R,B={};X.pm={};MS.P.forEach(p=>{p.v.forEach(v=>X.pm[v[2]]='img/'+v[2]+'.webp');p.rp.forEach(r=>X.pm[r]='img/'+r+'.webp');if(S.stk[p.id])Object.assign(p.st,S.stk[p.id])});MS.SN.forEach(s=>X.pm[s.p]='img/'+s.p+'.webp');
MSC(X,R,S,A,B);MSH(X,R,S,A,B);MSR(X,R,S,A,B);MSN(X,R,S,A,B);MSI(X,R,S,A,B);MSO(X,R,S,A,B);MSM(X,R,S,A,B);
X.app({nm:'무신사',f:'musinsa',sp:'<b class="m-lg">MUSINSA</b>',sim:'상품·브랜드·가격은 샘플이고 결제와 배송은 데모예요. 실제 무신사와 이어져 있지 않아요.',tabs:[['home','house','추천'],['rank','crown-simple','랭킹'],['snap','camera','스냅'],['like','heart','좋아요'],['my','user','마이']],root:{home:B.home,rank:B.rankv,snap:B.snaps,like:B.likes,my:B.my},open:v=>{S.tab=v;R.root()},
tools:()=>[['배송 한 단계 진행',()=>{const o=S.od.find(o=>!o.cx&&o.s<3);if(!o)return R.toast('진행 중인 주문이 없어요');B.adv(o)}],['관심 상품 할인 알림',()=>B.ev('dc')],['재입고 알림',()=>B.ev('rs')],['브랜드 신상품 알림',()=>B.ev('br')],['쿠폰 도착',()=>B.ev('cp')],['라이브 시작 알림',()=>B.ev('lv')]],start:()=>{const m=location.hash.match(/#p=(p\d+)/),s=location.hash.match(/#snap=(\w+)/);if(m)setTimeout(()=>A.pd(m[1]),400);if(s)setTimeout(()=>A.sn(s[1]),400)}});
setInterval(B.tick,1e4);B.tick();
};

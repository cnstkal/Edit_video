/* 저장과 기능. 자료(data/)는 바꾸지 않고 내가 바꾼 것만 S에 둔다 */
(function(){
const CD=['새상품','거의 새것','사용감 적음','사용감 있음'],CDX=['입지 않았거나 택이 있는 상품','한두 번 착용, 흠 없음','착용감은 있지만 큰 흠 없음','얼룩·까짐·색 빠짐이 있음'];
const h=s=>{let v=7;for(const c of s)v=(v*31+c.charCodeAt(0))>>>0;return v},T0=Date.now();
FF.CD=CD;FF.CDX=CDX;
const LN={아우터:['총장','어깨','가슴','소매'],상의:['총장','어깨','가슴','소매'],하의:['총장','허리','허벅지','밑단'],원피스:['총장','어깨','가슴','허리'],가방:['가로','세로','폭','끈 길이'],신발:['발 길이','발볼','굽'],모자:['둘레','챙','깊이'],안경:['렌즈 너비','다리 길이'],카메라:['가로','세로','두께'],액세서리:['길이','너비'],소품:['가로','세로','높이']},LV={아우터:[70,46,55,61],상의:[68,45,53,58],하의:[102,39,30,20],원피스:[108,37,44,36],가방:[34,25,11,52],신발:[27,9.5,3],모자:[57,7,12],안경:[5.2,14.5],카메라:[13,8.5,5],액세서리:[42,1.2],소품:[22,16,14]};
FF.IT=FF.RAW.trim().split('\n').map((l,n)=>{const[k,b,t,c,g,z,cd,cl,mt,st,pr,or,s,d]=l.split('|'),v=h(k);const i={id:k,b,t,c,g,z,cd:+cd,cl,mt,st:st.split(','),pr:pr*1000,or:or?or*1000:0,s,d,li:8+v%240,vw:60+(v>>>3)%1900,at:T0-(1+(v>>>5)%700)*36e5,sh:pr>=300||v%3===0?0:[3000,3500,4000][v%3],fee:v%2?'b':'s',cm:v%4};
i.ph=[{s:k},{s:k,z:1.9,x:50,y:28},{s:k,z:2.2,x:42,y:68}];if(k==='outer16')i.ph.splice(1,0,{s:'outer29'});if(k==='outer6')i.ph.splice(1,0,{s:'outer48'});
if(k[0]==='w'&&k!=='w3')i.at=T0-(v%30+1)*24e5;i.ms=LN[c].map((n2,j)=>[n2,Math.round(LV[c][j]*(.94+((v>>>(j*3))%13)/100)*2)/2]);return i});
/* 인기: 옷과 가방이 먼저 보이도록 */
['outer39','w7','bag7','outer82','top44','shoe55','outer26','cam1','w4','pants68','dress6','shoe33'].forEach((k,n)=>{const i=FF.IT.find(x=>x.id===k);i.li+=420-n*28;i.vw+=4200-n*210});
const BY={};FF.IT.forEach(i=>BY[i.id]=i);
const SOLD=['top26','cam4','outer43','bag51','shoe33','dress24','hat13','etc50','pants50','acc41','top5','outer37','cam29'];
const KEY='edit-video-fruits',H=36e5,DEF=()=>({v:1,me:{n:'fruit_me',d:'빈티지와 오래된 물건을 좋아합니다.',p:'',z:['M','30','265','OS'],ar:'서울 마포구'},like:['outer39','cam1','bag7','top44','w7'],seen:['outer82','shoe55','cam14','dress6','top26'],fo:['s1','p2','s7'],fb:['Levi\'s','Polo Sport'],cart:['shoe3','hat26'],rq:['바버','폴로 스포츠','필름 카메라'],sold:SOLD.slice(),rsv:['bag28'],my:[],ed:{},ol:['o3'],oc:{},op:[],taste:[],mz:0,
ads:[{id:'a1',n:'김후루',t:'010-0000-0000',a:'서울 마포구 샘플로 12',b:'3층 301호',m:'문 앞에 놓아 주세요'},{id:'a2',n:'김후루(회사)',t:'010-0000-0000',a:'서울 중구 견본길 45',b:'8층',m:'경비실에 맡겨 주세요'}],ad:'a1',pay:'card',nt:{chat:1,nego:1,like:1,fol:1,key:1,ev:0},kw:[{q:'Levi\'s',z:'31',m:100000}],
or:[{id:'F2612A01',i:'cam4',pr:270000,sh:0,fee:0,ad:'a1',pay:'card',t:T0-96*H,cf:T0-20*H,rv:0},{id:'F2612A02',i:'top5',pr:46000,sh:3500,fee:0,ad:'a1',pay:'easy',t:T0-50*H}],
deal:{},dr:null,
ch:[{id:'r1',s:'s1',i:'outer39',m:[{f:1,x:'패치 재킷 어깨 실측 알려 주실 수 있나요?',t:T0-5*H,r:1},{f:0,x:'안녕하세요! 어깨 47cm예요. 가죽이라 조금 늘어나 있어요.',t:T0-4.8*H},{f:1,x:'감사합니다. 고민해 보고 연락드릴게요.',t:T0-4.7*H,r:1},{f:0,x:'네, 이번 주말까지는 네고도 괜찮습니다 :)',t:T0-1.2*H}],un:1},{id:'r2',s:'p1',i:'top5',m:[{f:1,x:'셔츠 구매했습니다!',t:T0-50*H,r:1},{f:0,x:'감사합니다. 오늘 포장해서 내일 보내 드릴게요.',t:T0-49*H}],un:0}],
al:[{id:'n1',k:'nego',x:'낡은서랍 빈티지 님이 새 메시지를 보냈습니다.',go:['room','r1'],p:'outer39',t:T0-1.2*H},{id:'n2',k:'like',x:'좋아요한 상품의 가격이 내려갔습니다. Contax T2 샴페인 골드 890,000원',go:['item','cam1'],p:'cam1',t:T0-7*H},{id:'n3',k:'fol',x:'온도빈티지 님이 새 상품 4개를 올렸습니다.',go:['seller','s7'],p:'b8',t:T0-19*H,r:1},{id:'n4',k:'key',x:'키워드 알림: Levi\'s · 31',go:['item','pants32'],p:'pants32',t:T0-30*H,r:1}]});
let S;try{const o=JSON.parse(localStorage.getItem(KEY)||'null');S=Object.assign(DEF(),o||{})}catch(_){S=DEF()}
let v=0;const L=new Set(),ping=()=>{v++;L.forEach(f=>f())};let bad=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));bad=0;return 1}catch(_){if(!bad){bad=1;setTimeout(()=>FF.say('저장 공간이 부족해요','사진이 많아 브라우저에 더 저장할 수 없습니다. 올린 상품이나 사진을 줄여 주세요.'))}return 0}};
FF.S=()=>S;FF.set=f=>{f(S);save();ping()};FF.ping=ping;FF.reset=()=>{S=DEF();save();ping()};
FF.useS=()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>v);return S};
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{S=JSON.parse(e.newValue);ping()}catch(_){}}});
const id=FF.id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
FF.won=n=>Math.round(n).toLocaleString('ko-KR')+'원';FF.k=n=>n>=1e4?(n/1e4).toFixed(1).replace('.0','')+'만':n.toLocaleString('ko-KR');
FF.ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'방금':m<60?Math.floor(m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':m<43200?Math.floor(m/1440)+'일 전':Math.floor(m/43200)+'달 전'};
FF.hm=t=>{const d=new Date(t),q=d.getHours();return(q<12?'오전 ':'오후 ')+(q%12||12)+':'+String(d.getMinutes()).padStart(2,'0')};FF.day=t=>{const d=new Date(t);return`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`};
FF.src=s=>/^(data|blob)/.test(s)?s:`img/${s}.jpg`;
/* 상품: 내가 올린 것 + 자료 */
FF.item=i=>S.my.find(x=>x.id===i)||BY[i];
FF.items=()=>S.my.filter(x=>!x.hide).concat(FF.IT);FF.isSold=i=>S.sold.includes(i);FF.isRsv=i=>S.rsv.includes(i);
FF.seller=i=>i==='me'?{id:'me',k:'user',n:S.me.n,p:S.me.p,d:S.me.d,dg:50,fo:12,sd:S.my.filter(x=>FF.isSold(x.id)).length,ar:S.me.ar,me:1}:FF.SELL.find(s=>s.id===i);
FF.ofs=s=>FF.items().filter(i=>i.s===s).sort((a,b)=>b.at-a.at);
FF.off=i=>i.or>i.pr?Math.round((1-i.pr/i.or)*100):0;
FF.liked=i=>S.like.includes(i);FF.likeN=i=>i.li+(FF.liked(i.id)?1:0);
const tog=(k,x)=>FF.set(s=>{s[k]=s[k].includes(x)?s[k].filter(y=>y!==x):[x].concat(s[k])});
FF.like=i=>tog('like',i);FF.fol=i=>tog('fo',i);FF.fbr=b=>tog('fb',b);FF.olike=i=>tog('ol',i);
FF.see=i=>{if(S.seen[0]!==i)FF.set(s=>{s.seen=[i].concat(s.seen.filter(x=>x!==i)).slice(0,30)})};
FF.toCart=i=>{const it=FF.item(i);if(FF.isSold(i))return FF.say('판매가 끝났어요','이미 거래가 끝난 상품입니다.');if(it.s==='me')return FF.say('내 상품이에요','내가 올린 상품은 담을 수 없습니다.');if(S.cart.includes(i))return FF.go('cart');FF.set(s=>{s.cart=[i].concat(s.cart)})};
FF.price=i=>S.deal[i.id]||i.pr;FF.RATE=.035;FF.fee=i=>i.fee==='b'?Math.round(FF.price(i)*FF.RATE/10)*10:0;
FF.note=(k,x,go,p)=>FF.set(s=>{s.al=[{id:id(),k,x,go,p,t:Date.now()}].concat(s.al).slice(0,40)});
/* 브랜드 */
FF.brands=()=>{const m={};FF.items().forEach(i=>{const b=m[i.b]=m[i.b]||{n:i.b,c:0,li:0,p:i.ph[0].s};b.c++;b.li+=i.li});return Object.values(m).map(b=>(b.fo=b.li*37+h(b.n)%900,b)).sort((a,b)=>b.fo-a.fo)};
FF.KO={'Levi\'s':'리바이스','Polo Ralph Lauren':'폴로 랄프 로렌','Polo Sport':'폴로 스포츠','Nike':'나이키','adidas':'아디다스','Arc\'teryx':'아크테릭스','The North Face':'노스페이스','Vans':'반스','Alden':'알든','Contax':'콘탁스','Polaroid':'폴라로이드','Lewis Leathers':'루이스 레더','Fjällräven':'피엘라벤','Longchamp':'롱샴','Celine':'셀린느','Cartier':'까르띠에','TAG Heuer':'태그호이어','Coach':'코치','Sorel':'소렐','UGG':'어그','Jordan':'조던','Casio':'카시오','maharishi':'마하리시','Braun':'브라운','Canon':'캐논','Military':'밀리터리','Handmade':'핸드메이드','빈티지':'브랜드 없는 빈티지','Konica':'코니카','Uniqlo':'유니클로','Merrell':'머렐','Cole Haan':'콜한','Voigtländer':'보이그랜더','Praktica':'프락티카','Bialetti':'비알레띠','Coca-Cola':'코카콜라','Oxxford':'옥스포드','Elgin':'엘진','tokidoki':'토키도키','i love ugly.':'아이 러브 어글리','John Baker\'s':'존 베이커스'};
/* 찾기 */
FF.inCat=(i,c)=>c==='여성 의류'?i.g!=='M'&&/아우터|상의|하의|원피스/.test(i.c):c==='남성 의류'?i.g!=='W'&&/아우터|상의|하의/.test(i.c):c==='젠더리스'?i.g==='U':c==='패션 소품'?/파우치|팔찌|머플러|벨트|스트랩/.test(i.t):c==='빈티지 카메라'?i.c==='카메라':c==='기타 빈티지'?i.c==='소품':i.c===c;
FF.styN=k=>(FF.STY.find(s=>s[0]===k)||[])[1];
FF.match=(i,q)=>{const t=[i.b,FF.KO[i.b],i.t,i.c,i.cl,i.mt,(FF.seller(i.s)||{}).n].concat(i.st.map(FF.styN)).join(' ').toLowerCase();return q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>t.includes(w)||t.replace(/\s/g,'').includes(w))};
FF.find=f=>{let l=FF.items();if(f.q)l=l.filter(i=>FF.match(i,f.q));if(f.b)l=l.filter(i=>i.b===f.b);if(f.cat)l=l.filter(i=>FF.inCat(i,f.cat));if(f.cs&&f.cs.length)l=l.filter(i=>f.cs.some(c=>FF.inCat(i,c)));if(f.sty&&f.sty.length)l=l.filter(i=>f.sty.some(s=>i.st.includes(s)));if(f.g)l=l.filter(i=>i.g===f.g||i.g==='U');if(f.cd&&f.cd.length)l=l.filter(i=>f.cd.includes(i.cd));if(f.z&&f.z.length)l=l.filter(i=>f.z.includes(i.z));if(f.cl&&f.cl.length)l=l.filter(i=>f.cl.some(c=>i.cl.includes(c)));if(f.lo)l=l.filter(i=>i.pr>=f.lo);if(f.hi)l=l.filter(i=>i.pr<=f.hi);if(f.ns)l=l.filter(i=>!FF.isSold(i.id));if(f.mz)l=l.filter(i=>FF.fits(i));if(f.ids)l=l.filter(i=>f.ids.includes(i.id));
const so={tr:(a,b)=>b.li*2+b.vw/20-a.li*2-a.vw/20,nw:(a,b)=>b.at-a.at,lo:(a,b)=>a.pr-b.pr,hi:(a,b)=>b.pr-a.pr,li:(a,b)=>b.li-a.li}[f.so||'tr'];return l.sort(so)};
FF.SO=[['tr','트렌드순'],['nw','최신순'],['li','좋아요순'],['lo','낮은 가격순'],['hi','높은 가격순']];
FF.fits=i=>S.me.z.includes(i.z);
/* 취향: 좋아요·본 상품·고른 스타일에서 점수 */
FF.forMe=n=>{const w={},b={};S.taste.forEach(k=>w[k]=(w[k]||0)+5);S.like.map(FF.item).filter(Boolean).forEach(i=>{i.st.forEach(s=>w[s]=(w[s]||0)+2);b[i.b]=(b[i.b]||0)+1});S.seen.slice(0,10).map(FF.item).filter(Boolean).forEach(i=>i.st.forEach(s=>w[s]=(w[s]||0)+1));const sc=i=>i.st.reduce((a,s)=>a+(w[s]||0),0)/i.st.length+(i.b!=='빈티지'&&b[i.b]?4:0)+(h(i.id)%50)/50;return FF.items().filter(i=>i.s!=='me'&&!FF.isSold(i.id)&&!S.like.includes(i.id)).sort((a,b2)=>sc(b2)-sc(a)).slice(0,n)};
FF.simi=(i,n)=>FF.items().filter(x=>x.id!==i.id&&x.c===i.c&&!FF.isSold(x.id)).sort((a,b)=>b.st.filter(s=>i.st.includes(s)).length+(b.b===i.b?2:0)-a.st.filter(s=>i.st.includes(s)).length-(a.b===i.b?2:0)).slice(0,n);
/* 주문 단계: 시험하기 쉽게 시간이 빨리 간다(결제 뒤 20초마다 한 단계) */
FF.OS=['결제 완료','상품 준비 중','배송 중','배송 완료','구매 확정'];
FF.stage=o=>o.cx?-1:o.rf?-2:o.cf?4:Math.min(3,Math.floor((Date.now()-o.t)/2e4));
FF.stN=o=>o.cx?'주문 취소':o.rf?'환불 접수':FF.OS[FF.stage(o)];
FF.buy=(ids,o)=>{const made=ids.map((i,n)=>{const it=FF.item(i);return{id:'F'+(Date.now()+n).toString(36).toUpperCase(),i,pr:FF.price(it),sh:it.sh,fee:FF.fee(it),ad:o.ad,pay:o.pay,t:Date.now()}});FF.set(s=>{s.or=made.concat(s.or);s.sold=ids.concat(s.sold);s.cart=s.cart.filter(x=>!ids.includes(x))});made.forEach(m=>FF.note('nego','결제가 끝났습니다. 대금은 구매 확정까지 후루츠가 보관합니다(데모).',['order',m.id],m.i));return made};
FF.cancel=(oid,k)=>FF.set(s=>{const o=s.or.find(x=>x.id===oid);o[k||'cx']=Date.now();if(k!=='cf')s.sold=s.sold.filter(x=>x!==o.i)});
})();

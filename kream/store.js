/* 저장, 시세, 호가. 자료(data/)는 바꾸지 않고 내가 바꾼 것과 새 거래만 S에 둔다 */
(function(){
const hs=KR.hash=s=>{let v=7;for(const c of String(s))v=(v*31+c.charCodeAt(0))>>>0;v^=v>>>13;return Math.imul(v,2654435761)>>>0};
const rnd=s=>{let a=hs(s);return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};KR.rnd=rnd;
const H=36e5,D=24*H,KEY='edit-video-kream',lines=s=>s.trim().split('\n').map(l=>l.split('|'));
KR.CAT={sn:'스니커즈',cl:'의류',bg:'가방',wl:'지갑',ac:'액세서리',wt:'시계',jw:'주얼리',cd:'트레이딩 카드',lg:'레고',fg:'피규어',fd:'팬덤 굿즈',et:'테크'};
const id=KR.id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const DEF=()=>{const t=Date.now();return{v:1,t0:t,tk:t,me:{n:'kream_me',nm:'김크림',d:'신발과 시계를 모읍니다.',p:'',h:'172',w:'64',f:'265',c:'M',em:'me@kream.example',ph:'010-0000-0000'},
px:{},tr:{},eat:{},bd:[],or:[],vt:[],sv:['aj4','n12','pk2'],svz:{aj4:'270',n12:'265'},seen:['cmp','ont','tnf'],bs:[],fb:['Nike','New Balance'],fu:['seul','hoo'],lk:['p3'],sp:['p5'],cm:{},my:[],nt:{},myu:[],us:[],en:{},al2:{},hq:['조던 4','뉴발란스 1225'],
ad:[{id:'a1',n:'김크림',t:'010-0000-0000',z:'04000',a:'서울 마포구 샘플로 12',b:'3층 301호',d:1},{id:'a2',n:'김크림(회사)',t:'010-0000-0000',z:'04500',a:'서울 중구 견본길 45',b:'8층',d:0}],
cd:[{id:'c1',n:'샘플카드',l:'0000',d:1},{id:'c2',n:'연습은행 계좌',l:'0000',d:0}],bk:{n:'연습은행',l:'000-0000-0000',h:'김크림'},
pt:[{t:t-40*D,x:'가입 축하 포인트',a:5000},{t:t-9*D,x:'스타일 챌린지 참여',a:1000}],cp:[{id:'k1',n:'배송비 무료 쿠폰',k:'ship',a:3000,e:t+30*D},{id:'k2',n:'빠른배송 할인 쿠폰',k:'fast',a:2000,e:t+20*D},{id:'k3',n:'5,000원 할인 쿠폰',k:'won',a:5000,m:100000,e:t+14*D}],
rv:[],lv:1,set:{ins:'auto',spd:'n',mk:1,al:{trade:1,ship:1,rel:1,price:1,style:1,brand:1}},
al:[{id:'n2',k:'brand',x:'New Balance 새 상품이 들어왔습니다. 뉴발란스 1225 실버 블루',go:['item','n12'],p:'n12',t:t-5*H},{id:'n1',k:'price',x:'관심 상품 조던 4 레트로 OG 브레드의 최근 거래가가 올랐습니다.',go:['item','aj4'],p:'aj4',t:t-26*H,r:1}]}};
let S;const load=x=>Object.assign(DEF(),x||{});try{S=load(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(_){S=DEF()}
let v=0;const L=new Set(),ping=KR.ping=()=>{v++;L.forEach(f=>f())};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
KR.S=()=>S;KR.set=f=>{f(S);save();ping()};KR.reset=()=>{S=DEF();HC={};save();dates();ping()};
KR.useS=()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>v);return S};
/* 상품 */
const SZ={sn:p=>/UGG/.test(p.b)?['230','240','250','260']:['230','235','240','245','250','255','260','265','270','275','280','285','290','300'],cl:()=>['XS','S','M','L','XL','XXL'],jw:p=>p.id==='chr'?['11호','13호','15호','17호','19호']:['ONE SIZE']};
KR.P=lines(KR.RAW).map(a=>{const[i,b,e,k,c,no,col,dt,rel,px,vol,f,mat]=a;return{id:i,b,e,k,c,no,col,dt,rel:rel*1000,px:px*1000,vol:+vol,f:f||'',mat}});
const BY={};KR.P.forEach(p=>{p.sz=(SZ[p.c]||(()=>['ONE SIZE']))(p);p.sv0=300+hs(p.id)%9000+Math.round(p.vol*1.7);BY[p.id]=p});
KR.U=lines(KR.URAW).map(a=>{const[i,b,k,c,g,pr,nw,kit,wear,s,col,y]=a;return BY[i]={id:i,u:1,b,k,e:'',c,g,pr:pr*1000,nw:nw*1000,kit,wear,s,col,y,sz:['ONE SIZE'],f:'',sv0:40+hs(i)%900}});
/* 발매 예정 상품의 날짜는 처음 연 날을 기준으로 옮긴다 */
const dates=()=>{KR.REL=lines(KR.DROP).map(a=>{const[p,m,o,c,w,ch]=a;return{p,m,o:S.t0+o*H,c:S.t0+c*H,w:+w?S.t0+w*H:0,ch}});KR.P.forEach(p=>{p.at=p.vol?Math.min(new Date(p.dt+'T10:00:00').getTime(),S.t0-3*D):(r=>r?r.m==='응모'||/단독/.test(r.m)?r.w:r.o:S.t0+9*D)(KR.REL.find(r=>r.p===p.id))})};dates();
KR.p=i=>BY[i]||S.myu.find(x=>x.id===i);KR.has=(p,x)=>p.f.includes(x);KR.soon=p=>!p.u&&p.at>Date.now();
KR.won=n=>Math.round(n).toLocaleString('ko-KR')+'원';KR.k=n=>n>=1e4?(n/1e4).toFixed(1).replace('.0','')+'만':n.toLocaleString('ko-KR');
const z2=n=>String(n).padStart(2,'0');KR.day=t=>{const d=new Date(t);return`${String(d.getFullYear()).slice(2)}/${z2(d.getMonth()+1)}/${z2(d.getDate())}`};KR.md=t=>{const d=new Date(t);return`${d.getMonth()+1}월 ${d.getDate()}일`};KR.dh=t=>{const d=new Date(t);return`${d.getMonth()+1}/${d.getDate()} ${z2(d.getHours())}:${z2(d.getMinutes())}`};KR.wd=t=>'일월화수목금토'[new Date(t).getDay()];
KR.ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'방금 전':m<60?Math.floor(m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':m<43200?Math.floor(m/1440)+'일 전':KR.day(t)};
KR.src=(i,r)=>/^(data|blob)/.test(i)?i:i[0]==='o'&&/^o\d+$/.test(i)?`../fruits/img/${i}.jpg`:/^s\d+$/.test(i)||r?`img/${i}${r?'_r':''}.jpg`:`img/${i}.webp`;
/* 시세: 지난 거래는 상품마다 정해진 난수로 만들고, 새 거래(S.tr)를 뒤에 잇는다 */
const rd=n=>Math.max(1000,Math.round(n/1000)*1000);
const base=KR.base=p=>S.px[p.id]||p.px;
const sf=(p,z)=>p.sz.length<2?1:.986+(hs(p.id+z)%29)/1000;
const sp=KR.sp=(p,z)=>rd(base(p)*sf(p,z));
let HC={};
const hist=KR.hist=p=>{if(HC[p.id])return HC[p.id];const r=rnd(p.id),e=S.t0-20*6e4,s=Math.max(p.at,e-3*365*D),n=p.vol?Math.min(420,60+Math.round(p.vol/40)):0,o=[],st=(p.rel||p.px*.8)*(.96+r()*.3),am=.05+r()*.07;let w=0;const ph=r()*6,q=2+r()*4;
for(let i=0;i<n;i++){const u=(i+1)/n,k=1-Math.pow(1-u,1.6);w=w*.93+(r()-.5)*am*.7;const tr=st+(p.px-st)*(1-Math.pow(1-u,2.2)),z=p.sz[Math.min(p.sz.length-1,Math.floor((r()+r())/2*p.sz.length))],b=tr*(1+(w+Math.sin(u*q*3+ph)*am*(1-u))*(1-Math.pow(u,9)*.85));o.push([Math.round(s+(e-s)*k),rd(b*(1+(sf(p,z)-1)*.5)),z])}
return HC[p.id]=o};
KR.trades=(p,z)=>{const l=hist(p).concat(S.tr[p.id]||[]);return z?l.filter(x=>x[2]===z):l};
KR.last=(p,z)=>{const l=KR.trades(p,z);return l.length?l[l.length-1]:null};
KR.chg=(p,z)=>{const l=KR.trades(p,z);if(l.length<2)return{d:0,r:0};const a=l[l.length-1][1],b=l[l.length-2][1];return{d:a-b,r:(a-b)/b*100}};
/* 7일 동안의 변화: 랭킹과 급상승에 쓴다 */
KR.wk=p=>{if(!p.vol)return 0;const l=KR.trades(p),n=l.length;const a=l.slice(-6).reduce((s,x)=>s+x[1],0)/Math.min(6,n),b=l.slice(-26,-10);const m=b.reduce((s,x)=>s+x[1],0)/(b.length||1);return b.length?(a-m)/m*100:0};
KR.vol=p=>p.vol+(S.tr[p.id]||[]).length*(1+Math.round(p.vol/900));
KR.savN=p=>p.sv0+(S.svn&&S.svn[p.id]||0)+(S.sv.includes(p.id)?1:0);
/* 호가: 사이즈 기준가에서 위아래 다섯 칸. 내 입찰은 mine 으로 섞는다 */
KR.asks=(p,z)=>{const b=sp(p,z),o=[];if(KR.soon(p))return o;for(let i=0,c=b;i<5;i++){c=Math.max(c+1000,rd(b*(1.012+i*(.014+(hs(p.id+z+i)%9)/1000))));o.push({pr:c,q:1+hs(z+p.id+'a'+i)%4})}return o};
KR.bids=(p,z)=>{const b=sp(p,z),o=[];if(KR.soon(p))return o;for(let i=0,c=b;i<5;i++){c=Math.min(c-1000,rd(b*(.972-i*(.016+(hs(p.id+z+'b'+i)%9)/1000))));if(c<1000)break;o.push({pr:c,q:1+hs(z+p.id+'q'+i)%5})}return o};
KR.ask=(p,z)=>{const a=KR.asks(p,z)[0];return a?a.pr:0};KR.bid=(p,z)=>{const a=KR.bids(p,z)[0];return a?a.pr:0};
KR.fast=(p,z)=>KR.has(p,'f')&&!KR.soon(p)&&(p.sz.length<2||hs(p.id+z+'f')%10<7)?rd(KR.ask(p,z)*(1.01+(hs(z+p.id)%25)/1000)):0;
KR.lowAsk=p=>KR.soon(p)?0:Math.min(...p.sz.map(z=>KR.ask(p,z)));KR.hiBid=p=>KR.soon(p)?0:Math.max(...p.sz.map(z=>KR.bid(p,z)));
KR.price=p=>p.u?p.pr:KR.soon(p)?p.rel:KR.lowAsk(p);
const trade=KR.trade=(p,z,pr,me,t)=>{const l=S.tr[p.id]=S.tr[p.id]||[];l.push([t||Date.now(),pr,z,me?1:0]);if(l.length>80)l.splice(0,l.length-80);const b=base(p),f=pr/sf(p,z);S.px[p.id]=Math.round(b+(f-b)*(me?.6:.45))};
/* 가상 시장: 거래량이 많은 상품일수록 자주 팔린다. 처음 시세에서 너무 멀어지지 않게 조금씩 당긴다 */
const live=()=>KR.P.filter(p=>p.vol&&!KR.soon(p));
const one=KR.one=(p,t)=>{const z=p.sz[Math.floor((Math.random()+Math.random())/2*p.sz.length)],b=base(p),g=(p.px-b)/p.px,up=Math.random()<.5+g*1.6+((hs(p.id)%7)-3)*.012;const j=1+(Math.random()-.5)*.012;trade(p,z,rd((up?KR.ask(p,z):KR.bid(p,z))*j),0,t)};
KR.pickP=()=>{const l=live(),w=l.map(p=>Math.sqrt(p.vol));let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<l.length;i++)if((r-=w[i])<0)return l[i];return l[0]};
const mkt=(n,a,b)=>{for(let i=0;i<n;i++)one(KR.pickP(),a+(b-a)*(i+1)/n)};
KR.note=(k,x,go,p,g)=>{if(g&&S.set.al[g]===0)return;S.al=[{id:id(),k,x,go,p,t:Date.now()}].concat(S.al).slice(0,60)};
/* 한 박자: 시장 거래, 입찰 체결, 검수·배송, 응모 발표 */
KR.HK=[];let busy=0;
const beat=KR.beat=n=>{if(busy)return;busy=1;const now=Date.now();if(S.set.mk)mkt(n||1+(Math.random()<.4),n?S.tk:now,now);S.tk=now;KR.HK.forEach(f=>f(now));busy=0;save();ping()};
KR.start=()=>{const g=Date.now()-S.tk;if(g>6e4)beat(Math.min(60,Math.round(g/6e4)));setInterval(()=>{if(!document.hidden)beat()},5e3)};
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{S=load(JSON.parse(e.newValue));dates();ping()}catch(_){}}});
/* 목록·찾기 */
KR.BR=lines(KR.BRAW).map(a=>{const[b,k,d,y,f,e,c]=a;return{b,k,d,y,f:f*1000,e:!!e,c}});KR.br=b=>KR.BR.find(x=>x.b===b)||{b,k:b,d:'',y:'',f:900+hs(b)%9000,c:''};
KR.ofB=b=>KR.P.filter(p=>p.b===b);
KR.ali={'조던':'jordan','나이키':'nike','뉴발':'new balance','포켓몬':'pokemon','레고':'lego','크롬하츠':'chrome hearts','덩크':'dunk','슈프림':'supreme','지샥':'g-shock','응봉':'응원봉'};
KR.hit=(p,q)=>{const t=[p.b,KR.br(p.b).k,p.e,p.k,p.no,p.col,KR.CAT[p.c]].join(' ').toLowerCase(),f=t.replace(/[\s-]/g,'');return q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>t.includes(w)||f.includes(w.replace(/-/g,''))||(KR.ali[w]&&t.includes(KR.ali[w])))};
KR.PB=[['10만 원 이하',0,1e5],['10만 원 - 30만 원',1e5,3e5],['30만 원 - 50만 원',3e5,5e5],['50만 원 - 100만 원',5e5,1e6],['100만 원 이상',1e6,1e12]];
KR.SO=[['pop','인기순'],['vol','거래량순'],['new','최신 발매순'],['sav','관심 많은순'],['up','상승률순'],['low','즉시 구매가 낮은순'],['hi','즉시 구매가 높은순'],['prm','프리미엄 많은순']];
const LUX=/Louis|Chanel|Dior|Rolex|Cartier|Omega|Hermes|Tudor/;
KR.find=f=>{let l=f.u?KR.U.concat(S.myu.filter(x=>x.st==='sale')).filter(x=>!S.us.includes(x.id)):KR.P.slice();if(f.st==='used')l=KR.U.filter(x=>!S.us.includes(x.id));if(f.st==='all')l=l.concat(KR.U.filter(x=>!S.us.includes(x.id)));
if(f.c==='lux')l=l.filter(p=>KR.has(p,'L')||LUX.test(p.b));else if(f.c)l=l.filter(p=>p.c===f.c);if(f.q)l=l.filter(p=>KR.hit(p,f.q));if(f.b&&f.b.length)l=l.filter(p=>f.b.includes(p.b));if(f.col&&f.col.length)l=l.filter(p=>f.col.includes(p.col));if(f.z&&f.z.length)l=l.filter(p=>p.sz.some(z=>f.z.includes(z)));if(f.y&&f.y.length)l=l.filter(p=>f.y.includes(p.u?p.y:p.dt.slice(0,4)));if(f.pr!=null)l=l.filter(p=>{const v=KR.price(p),r=KR.PB[f.pr];return v>=r[1]&&v<r[2]});if(f.fast)l=l.filter(p=>KR.has(p,'f'));if(f.up)l=l.filter(p=>p.u||(!KR.soon(p)&&KR.price(p)<p.rel));if(f.rel)l=l.filter(p=>!KR.soon(p));
const s={pop:p=>pop(p),vol:p=>p.u?0:KR.vol(p),new:p=>p.u?0:p.at,sav:KR.savN,up:p=>p.u?0:KR.wk(p),low:p=>-KR.price(p),hi:KR.price,prm:p=>p.u||!p.rel?0:KR.price(p)-p.rel}[f.so||'pop'];return l.map(p=>[s(p),p]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])};
const pop=KR.pop=p=>p.u?KR.savN(p)*.6:KR.savN(p)*.5+KR.vol(p)+(S.tr[p.id]||[]).length*260+(KR.has(p,'n')?2500:0);
KR.tog=(k,x)=>KR.set(s=>{s[k]=s[k].includes(x)?s[k].filter(y=>y!==x):[x].concat(s[k])});
KR.see=i=>{if(S.seen[0]!==i)KR.set(s=>{s.seen=[i].concat(s.seen.filter(x=>x!==i)).slice(0,30)})};
KR.forMe=n=>{const w={},c={};S.sv.concat(S.seen).map(KR.p).filter(Boolean).forEach(p=>{w[p.b]=(w[p.b]||0)+2;c[p.c]=(c[p.c]||0)+1});S.fb.forEach(b=>w[b]=(w[b]||0)+3);return live().map(p=>[(w[p.b]||0)+(c[p.c]||0)*.8+(hs(p.id+'m')%50)/12,p]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])};
/* 스타일 */
KR.USE=lines(KR.USR).map(a=>{const[i,n,d,f,h,w,ft,c]=a;return{id:i,n,d,f:+f,h,w,ft,c}});KR.usr=i=>i==='me'?{id:'me',n:S.me.n,d:S.me.d,f:3,h:S.me.h,w:S.me.w,ft:S.me.f,c:S.me.c,p:S.me.p}:KR.USE.find(u=>u.id===i);
const PO=lines(KR.POST).map(a=>{const[i,u,im,x,tg,l,h]=a;return{id:i,u,im:im.split(','),x,tg:tg?tg.split(',').map(y=>{const[p,a1,b,z]=y.split(':');return{p,x:+a1,y:+b,z}}):[],l:+l,h:+h}});
KR.posts=()=>S.my.concat(PO.map(p=>Object.assign({t:S.t0-p.h*H},p)));KR.post=i=>KR.posts().find(p=>p.id===i);KR.lkN=p=>p.l+(S.lk.includes(p.id)?1:0);
const CB=lines(KR.CMT).map((a,i)=>({id:'b'+i,p:a[0],u:a[1],x:a[2]}));KR.cms=p=>CB.filter(c=>c.p===p.id).map((c,i)=>Object.assign({t:p.t+(i+1)*17*6e4},c)).concat(S.cm[p.id]||[]);
KR.withP=i=>KR.posts().filter(p=>p.tg.some(t=>t.p===i));
})();

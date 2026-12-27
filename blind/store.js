/* 저장과 기능. 샘플 자료는 그대로 두고 내가 바꾼 것만 S에 둔다. 회사 인증 정보(A)는 글·댓글(S)과 다른 칸에 따로 둔다 */
(function(){
const H=36e5,T0=BL.T0,h=BL.h,KEY='edit-video-blind',KA='edit-video-blind-auth';
/* 익명 닉네임 */
const N1='모르는,졸린,느긋한,성실한,배고픈,조용한,수줍은,용감한,반가운,낯선,따뜻한,엉뚱한,씩씩한,소심한,느린,동그란,말없는,다정한,새침한,얼떨결에,주말만,칼퇴한,월요일의,점심먹은,구름위의'.split(','),N2='개산책,고라니,붕어빵,수달,감자칩,물개,연필심,모니터,라떼,선인장,두루미,고구마,종이컵,북극곰,우산,메모지,펭귄,귤껍질,다람쥐,달력,너구리,식빵,돌고래,슬리퍼,호두과자,오리배'.split(',');
const nk=BL.nk=s=>{const v=h(s);return N1[v%N1.length]+N2[(v>>>8)%N2.length]};
/* 글 만들기 */
const seed=[];let cur=null,ci=0;
(BL.R1+'\n'+BL.R2).split('\n').forEach(l=>{const m=l.match(/^(--?) (\S+) (.*)$/);
if(m){const op=m[2]==='@',id=cur.id+'c'+(++ci);if(m[1]==='-')cur.pr=id;const p=cur.cs,last=p[p.length-1],q=op?{co:cur.co,n:cur.n}:null;let co=op?cur.co:m[2],n=q?q.n:nk(id);if(!op&&m[1]==='--'){const w=p.filter(x=>x.id===cur.pr)[0];if(w&&w.co===co)n=w.n}
p.push({id,p:m[1]==='--'?cur.pr:'',co,n,x:m[3],lk:m[1]==='--'?h(id)%19:3+h(id)%(12+Math.min(150,cur.lk/9|0)),t:Math.min(T0-6e4*(1+ci),cur.t+cur.gap*(p.length+1))});return}
const[b,co,t,x,hr,vw,lk,im,tg]=l.split('|'),id='p'+(seed.length+1);ci=0;cur={id,b,co,n:nk(id),t:T0-hr*H,tt:t,x:x.replace(/\//g,'\n'),vw:+vw,lk:+lk,im:im?[im]:[],tg:tg?tg.split(','):[],cs:[],gap:hr*H/12};seed.push(cur)});
BL.seed=seed;
/* 처음 상태 */
const DEF=()=>({v:1,on:0,nk:[nk('나1'),nk('나2'),nk('나3')],ni:0,fc:['samsung','toss','hyundai'],ft:['move','dev','money'],lk:['p4','p15','p39'],sc:['p4','p32','p38'],my:[],ed:{},dl:[],cm:[],cd:[],cx:{},cl:[],hd:[],js:['j1'],rv:[],vt:{},vw:{},rq:['연봉 협상','경력기술서'],dr:null,bar:'u',sim:1,
al:[{id:'a1',k:'c',t:T0-1.4*H,x:'관심 토픽 IT·개발에 새 인기글이 올라왔습니다.',s:'신입 때 운영 서버에서 실수한 썰 풀어 주세요',to:['p','p15']},{id:'a2',k:'f',t:T0-5*H,x:'팔로우한 삼성전자에 새 글이 있습니다.',s:'삼성전자 다니는 분들, 셔틀 타면 자나요 책 읽나요',to:['p','p41']},{id:'a3',k:'s',t:T0-26*H,x:'스크랩한 글에 새 댓글이 달렸습니다.',s:'경력기술서, 한 일 말고 \'달라진 것\'을 쓰세요',to:['p','p38'],r:1},{id:'a4',k:'f',t:T0-49*H,x:'팔로우한 토스의 새 채용 공고가 있습니다.',s:'서버 개발자(결제)',to:['job','j15'],r:1}]});
const get=(k,d)=>{try{return Object.assign(d,JSON.parse(localStorage.getItem(k)||'{}'))}catch(_){return d}};
let S=get(KEY,DEF()),A=get(KA,{co:'',at:0}),v=0,bad=0;const L=new Set(),ping=()=>{v++;L.forEach(f=>f())};
const put=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o));bad=0;return 1}catch(_){if(!bad){bad=1;setTimeout(()=>BL.say('저장 공간이 부족합니다','사진이 많아 브라우저에 더 저장할 수 없습니다. 올린 사진을 줄여 주세요.'))}return 0}};
BL.S=()=>S;BL.A0=()=>A;BL.set=f=>{f(S);const r=put(KEY,S);ping();return r};BL.auth=co=>{A={co,at:co?Date.now():0};put(KA,A);ping()};BL.reset=()=>{S=DEF();S.on=1;put(KEY,S);ping()};
BL.useS=()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>v);return S};
addEventListener('storage',e=>{if(!e.key||e.key===KEY)S=get(KEY,DEF());else if(e.key===KA)A=get(KA,{co:'',at:0});else return;ping()});
const id=BL.id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* 읽기 */
const tg=(k,x)=>BL.set(s=>{const i=s[k].indexOf(x);i<0?s[k].unshift(x):s[k].splice(i,1)});BL.tg=tg;BL.has=(k,x)=>S[k].includes(x);
BL.bd=b=>{const[k,c]=b.split(':');return c?{k:b,co:c,in:k==='in',n:k==='in'?BL.C[c].n+' 라운지':BL.C[c].n+' Q&A'}:{k:b,n:BL.T[b].n,tp:1}};
BL.can=p=>p.b.slice(0,3)!=='in:'||p.b.slice(3)===A.co;
const mk=p=>{const e=S.ed[p.id];return e?{...p,...e}:p};
BL.all=()=>S.my.map(p=>({...p,me:1})).concat(seed).filter(p=>!S.dl.includes(p.id)&&!S.hd.includes(p.id)).map(mk);
BL.list=()=>BL.all().filter(BL.can);BL.one=i=>BL.all().find(p=>p.id===i);
BL.cms=p=>(p.cs||[]).concat(S.cm.filter(c=>c.pid===p.id)).filter(c=>!S.cd.includes(c.id)).map(c=>S.cx[c.id]?{...c,x:S.cx[c.id],e:1}:c);
BL.nc=p=>BL.cms(p).length;BL.nl=p=>p.lk+(S.lk.includes(p.id)?1:0);BL.nv=p=>p.vw+(S.vw[p.id]||0);
BL.hot=p=>(BL.nl(p)*3+BL.nc(p)*20+BL.nv(p)/60)/Math.pow((Date.now()-p.t)/H+8,1.15);
BL.byHot=l=>l.slice().sort((a,b)=>BL.hot(b)-BL.hot(a));BL.byNew=l=>l.slice().sort((a,b)=>b.t-a.t);
BL.rec=()=>{const w=p=>(S.ft.includes(p.b)?2.2:1)*(p.b.includes(':')?(S.fc.includes(p.b.slice(3))||p.b.slice(3)===A.co?2.4:.7):1)*BL.hot(p);return BL.list().sort((a,b)=>w(b)-w(a))};
BL.coPosts=k=>BL.list().filter(p=>p.b==='in:'+k||p.b==='qa:'+k||p.co===k||p.tg.includes(k));
BL.find=q=>{const t=q.toLowerCase().split(/\s+/).filter(Boolean);return BL.list().map(p=>{const a=p.tt.toLowerCase(),b=(p.x+' '+BL.bd(p.b).n+' '+(p.co?BL.C[p.co].n:'')).toLowerCase();return[p,t.reduce((s,w)=>s+(a.includes(w)?3:b.includes(w)?1:0),0),t.every(w=>a.includes(w)||b.includes(w))]}).filter(x=>x[2]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
BL.KW=['연봉 협상','경력기술서','첫 월급','면접','회의','신입','점심','산책','고양이'];
/* 쓰기 */
BL.post=o=>{const p={id:'m'+id(),b:o.b,co:o.hide?'':A.co,hc:o.hide?1:0,n:o.n,t:Date.now(),tt:o.tt,x:o.x,im:o.im,tg:[],vw:1,lk:0};const ok=BL.set(s=>{s.my.unshift(p);s.dr=null});if(!ok){BL.set(s=>{s.my.shift()});return''}sim(p);return p.id};
BL.edit=(i,o)=>BL.set(s=>{const m=s.my.find(p=>p.id===i);if(m)Object.assign(m,o,{e:1})});
BL.del=i=>BL.set(s=>{s.my=s.my.filter(p=>p.id!==i);s.cm=s.cm.filter(c=>c.pid!==i);s.lk=s.lk.filter(x=>x!==i);s.sc=s.sc.filter(x=>x!==i);s.al=s.al.filter(a=>!(a.to[0]==='p'&&a.to[1]===i))});
BL.cmt=(p,x,o)=>{const c={id:'k'+id(),pid:p.id,p:o.p||'',co:o.hide?'':A.co,hc:o.hide?1:0,n:o.n,x,lk:0,t:Date.now(),me:1};BL.set(s=>{s.cm.push(c)});return c.id};
BL.cdel=c=>BL.set(s=>{s.cm=s.cm.filter(x=>x.id!==c.id&&x.p!==c.id)});
/* 내 글에 붙는 샘플 반응 */
const RP=['공감합니다. 저희 회사도 비슷해요','오늘 제가 하려던 말이에요','글 잘 읽었습니다. 다음 이야기도 궁금하네요','저도 같은 고민 중이라 댓글 지켜보겠습니다','힘내세요. 퇴근이 가까워지고 있습니다'];
const al=(s,o)=>{s.al.unshift({id:id(),t:Date.now(),...o});s.al.length=Math.min(60,s.al.length)};
const sim=p=>{if(!S.sim)return;const own=p.b.slice(0,3)==='in:'?p.b.slice(3):'',l=BL.CO.filter(c=>c.k!==A.co),v=h(p.id),live=()=>S.sim&&S.my.some(x=>x.id===p.id);
setTimeout(()=>live()&&BL.set(s=>{const m=s.my.find(x=>x.id===p.id);m.lk+=1+v%3;m.vw+=14+v%20;al(s,{k:'l',x:'내 글을 좋아하는 사람이 생겼습니다.',s:m.tt,to:['p',p.id]})}),7000);
setTimeout(()=>live()&&BL.set(s=>{const m=s.my.find(x=>x.id===p.id),i='s'+id();m.vw+=30+v%40;s.cm.push({id:i,pid:p.id,p:'',co:own||l[v%l.length].k,n:nk(i),x:RP[v%RP.length],lk:0,t:Date.now(),sp:1});al(s,{k:'c',x:'내 글에 새 댓글이 달렸습니다.',s:RP[v%RP.length],to:['p',p.id]})}),12000)};
/* 숫자와 시각 */
BL.n=x=>x.toLocaleString('ko-KR');BL.k=x=>x>=1e6?(x/1e6).toFixed(1).replace('.0','')+'M':x>=1e4?(x/1e3).toFixed(0)+'K':BL.n(x);BL.man=x=>x>=1e4?(x/1e4).toFixed(x%1e4<500?0:1).replace('.0','')+'만':BL.n(x);BL.won=m=>m>=1e4?Math.floor(m/1e4)+'억 '+(m%1e4?BL.n(m%1e4)+'만':''):BL.n(m)+'만';
BL.ago=t=>{const m=(Date.now()-t)/6e4;if(m<1)return'방금';if(m<60)return Math.floor(m)+'분';if(m<1440)return Math.floor(m/60)+'시간';if(m<10080)return Math.floor(m/1440)+'일';const d=new Date(t);return`${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`};
BL.src=s=>/^(data|blob)/.test(s)?s:`img/${s}.jpg`;
BL.photo=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,1000/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
})();

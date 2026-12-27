/* 저장과 기능. 자료(data/)는 바꾸지 않고, 내가 바꾼 것만 S에 둔다. 화면은 qoo·ins·daum.js */
(function(){
const KEY='edit-video-commu',H=36e5,h=s=>{let v=7;for(const c of s)v=(v*31+c.charCodeAt(0))>>>0;return v};
const DEF=()=>({v:1,t0:Date.now(),in:1,me:'구경꾼',ps:[],del:[],up:{},sc:[],cm:{},cdel:[],cup:[],fav:{qoo:['square','talk'],ins:['portal']},join:{},cf:{},vw:{},seen:[],n:{per:15},mk:[],fv:['c:banchan','c:film','b:film/g','c:cat','t:t1','c:bag','t:t3','b:cat/d'],rc:[],bell:['film/g','cat/d','bag/t'],al:0,dr:[],vv:{},fz:0});
let S;try{S=Object.assign(DEF(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){S=DEF()}
let v=0;const L=new Set(),ping=()=>{v++;C=null;L.forEach(f=>f())};let bad=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return 1}catch(_){return 0}};if(!localStorage.getItem(KEY))save();
CM.S=()=>S;CM.set=f=>{const b=JSON.stringify(S);f(S);if(!save()){S=JSON.parse(b);save();CM.say('저장 공간이 부족해요','사진이 많아 브라우저에 더 저장할 수 없습니다. 사진을 줄여서 다시 등록해 주세요.');ping();return false}ping();return true};
CM.reset=()=>{S=DEF();save();ping()};CM.useS=()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>v);return S};
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{S=JSON.parse(e.newValue);ping()}catch(_){}}});
const id=CM.id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
/* 게시판. [번호, 이름, 말머리들, 익명(1 언제나 처음 켬), 묶음] */
CM.BD={qoo:[['square','스퀘어',['이슈','유머','정보','기사/뉴스','팁/유용/추천'],1,'메인'],['beauty','뷰티',['잡담','질문','후기'],1,'메인'],['talk','일상토크',['잡담','질문'],1,'메인'],['ent','연예',['잡담','기사'],1,'메인'],['ktalk','케이돌토크',['잡담','질문'],1,'메인'],['drama','드라마·영화',['잡담','후기','추천'],1,'메인'],['baseball','야구방',['잡담','질문'],1,'독방'],['cook','요리방',['후기','질문'],1,'독방'],['plant','식물방',['잡담','질문'],1,'독방'],['knit','뜨개방',['잡담','후기'],1,'독방'],['notice','공지사항',[],0,'안내']],
ins:[['portal','인티포털',['이슈·소식','유머·감동','정보·기타'],0],['issue','이슈',['이슈'],0],['daily','일상',['잡담','고민','질문'],1],['ent','연예',['아이돌','배우','드영배','예능'],1],['anon','익명',['잡담','고민'],1],['fanfic','팬픽',['단편','연재','잡담'],0],['beauty','뷰티',['후기','정보','질문'],0],['market','장터',['판매','구매','나눔'],0],['notice','공지사항',[],0]]};
CM.bd=(s,b)=>CM.BD[s].find(x=>x[0]===b);
/* 카페: 자료 + 내가 바꾼 이름·소개·게시판 */
const rec=()=>CM.CAFE.concat(S.mk);CM.cafes=()=>rec().filter(c=>c[5]!=='테이블').map(c=>CM.cafe(c[0]));CM.tables=()=>rec().filter(c=>c[5]==='테이블').map(c=>CM.cafe(c[0]));
CM.cafe=k=>{const c=rec().find(x=>x[0]===k);if(!c)return;const o=S.cf[k]||{},j=S.join[k];return{k,n:o.n||c[1],d:o.d||c[2],p:o.p||c[3],m:c[4]+((j==null?c[8]:j)?1:0)-c[8],g:o.g||c[5],tb:c[5]==='테이블',mk:S.mk.includes(c),cl:o.cl||c[6],own:c[7],on:!!(j==null?c[8]:j),lv:c[9],bs:o.bs||c[10],vi:900+h(k)%5200}};
CM.join=(k,on)=>CM.set(s=>{s.join[k]=on?1:0});
/* 글쓴이 이름 */
const NK={ins:['보리차','늦잠왕','노란우산','종이비행기','겨울귤','담요속','새벽라디오','모과청','파란컵','단추','호두파이','비온뒤','느린걸음','구름빵','연두'],daum:['산들바람','작은냄비','토요일오후','느티나무','커피두잔','해질녘','밤톨이','돌담길','초록대문','두부한모','먼산','골목끝집','까치밥','물수제비','오래된책']};
const pick=(s,k)=>NK[s][k%NK[s].length];
/* 글자 자료 → 글 */
const POST={};let R=null;
const build=()=>{R=[];['qoo','ins','daum'].forEach(s=>CM.RAW[s].trim().split('\n').forEach((l,n)=>{const[b0,ct,t,x,p,o,c,p2]=l.split('|'),k=h(s+t),[cf,b]=s==='daum'?b0.split('/'):[0,b0],nt=o==='n',hot=o==='h',an=s==='qoo'?!nt:s==='ins'&&/daily|ent|anon/.test(b),
at=S.t0-(nt?(3+k%24)*24*H:(.3+(k%4600)/60*1)*H),vn=/^v@/.test(p)&&p.slice(2),im=!vn&&(p||p2)?[p||p2]:[],own=cf&&CM.CAFE.find(y=>y[0]===cf)[7],w=nt?(cf?own:'운영자'):an?'':cf?pick('daum',k):pick('ins',k);
const q={id:s[0]+n.toString(36)+(k%1296).toString(36),s,cf,b,ct,t,vd:vn?[{u:`../tiktok/v/v${vn}.mp4`,po:`../../tiktok/v/v${vn}`}]:[],vt:s==='daum'&&CM.POLL[t]||null,x:x.replace(/¶/g,'\n'),im,w,an,nt,hot,at,vw:nt?20000+k%90000:hot?(s==='daum'?1800:9000)+k%(s==='daum'?7000:42000):90+k%1900,up:nt?k%30:hot?40+k%360:k%14,dn:hot?k%9:k%3};
const ps=[];let last=[];q.cm=(c||'').split(';;').map(z=>z.trim()).filter(Boolean).map((z,i)=>{const d=(z.match(/^>*/)[0]).length,y=z.slice(d),e=h(t+y+i),me=d===1&&(cf||/market|fanfic|issue|portal/.test(b)&&s==='ins')||0;let wn=an?'':cf?pick('daum',e):pick('ins',e);if(!an&&!me&&wn===w)wn=pick(cf?'daum':'ins',e+1);const a=Math.min(Date.now()-6e4,at+(i+1)*(4+e%50)*6e4);
const cc={id:q.id+'c'+i,x:y,w:me?w:wn,an,op:!!me,at:a,up:hot?e%60:e%5,par:d?last[d-1]:null,d,key:me?'op':e%997};last[d]=cc.id;last.length=d+1;return cc});R.push(q)}))};
const num=q=>{/* 익인 번호: 처음 쓴 순서 */const m={};let n=0;q.cm.slice().sort((a,b)=>a.at-b.at).forEach(c=>{if(!c.an||c.op)return;if(!m[c.key])m[c.key]=++n;c.no=m[c.key]})};
let C=null;const all=()=>{if(C)return C;if(!R)build();const del=new Set(S.del),cd=new Set(S.cdel),ed={};S.ps.forEach(p=>ed[p.id]=p);
C=R.filter(q=>!ed[q.id]).concat(S.ps).filter(q=>!del.has(q.id)).map(q=>{const mine=q.me,my=S.cm[q.id]||[],u=S.up[q.id]||0,base=(q.cm||[]).concat(my);
const cm=base.map(c=>Object.assign({},c,{del:cd.has(c.id),up:(c.up||0)+(S.cup.includes(c.id)?1:0)})),kid=new Set(cm.filter(c=>!c.del).map(c=>c.par));for(let i=0;i<4;i++)cm.forEach(c=>{if(kid.has(c.id))kid.add(c.par)});
const z=Object.assign({dn:0},q,{cm:cm.filter(c=>!c.del||kid.has(c.id)),up:q.up+(u===1?1:0),dn:(q.dn||0)+(u===-1?1:0),vw:q.vw+(S.vw[q.id]||0)});if(z.up>=30)z.hot=true;z.cn=z.cm.filter(c=>!c.del).length;num(z);return z});C.forEach(q=>POST[q.id]=q);return C};
CM.post=i=>all().find(q=>q.id===i);
CM.list=f=>{let l=all().filter(q=>q.s===f.s);if(f.cf)l=l.filter(q=>q.cf===f.cf);if(f.b)l=l.filter(q=>q.b===f.b);if(f.ct)l=l.filter(q=>q.ct===f.ct);if(f.hot)l=l.filter(q=>q.hot&&!q.nt);if(f.no)l=l.filter(q=>!q.cn&&!q.nt);
if(f.q){const q=f.q.toLowerCase().replace(/\s/g,''),w=x=>(x||'').toLowerCase().replace(/\s/g,'').includes(q);l=l.filter(p=>f.t==='x'?w(p.x):f.t==='w'?w(CM.who(p)):f.t==='t'?w(p.t):w(p.t)||w(p.x))}
return l.sort((a,b)=>b.at-a.at)};
CM.notice=(s,cf)=>all().filter(q=>q.s===s&&(!cf||q.cf===cf)&&(q.nt||q.b==='n'||q.b==='notice')).sort((a,b)=>b.at-a.at);
CM.best=(s,n,cf)=>CM.list({s,cf,hot:1}).sort((a,b)=>b.up*20+b.vw/50+b.cn*30-a.up*20-a.vw/50-a.cn*30).slice(0,n);
/* 이름: 서비스마다 다르게 */
CM.who=p=>p.an?(p.s==='qoo'?'무명의 더쿠':p.s==='ins'?'익인':'익명'):p.w;
CM.cwho=(c,p)=>p.s==='qoo'?(c.an?'무명의 더쿠':c.w)+(c.op?' = 원덬':''):c.an?(p.s==='ins'?(c.op?'글쓴이':'익인'+c.no):c.op?'익명(글쓴이)':'익명'+c.no):c.w;
/* 하기 */
CM.need=f=>{if(!S.in)return CM.open('login',f);f()};
CM.see=i=>{if(!sessionStorage.getItem('s'+i)){sessionStorage.setItem('s'+i,1);CM.set(s=>{s.vw[i]=(s.vw[i]||0)+1;s.seen=[i].concat(s.seen.filter(x=>x!==i)).slice(0,30)})}};
CM.vote=(i,n)=>CM.need(()=>CM.set(s=>{if(s.up[i]===n)delete s.up[i];else s.up[i]=n}));
CM.scrap=i=>CM.need(()=>CM.set(s=>{s.sc=s.sc.includes(i)?s.sc.filter(x=>x!==i):[i].concat(s.sc)}));
CM.fav=(s,b)=>CM.set(o=>{const f=o.fav[s];o.fav[s]=f.includes(b)?f.filter(x=>x!==b):f.concat(b)});
CM.save=(p,old)=>{const q=old?Object.assign({},(S.ps.find(x=>x.id===old.id)||old),p,{ed:Date.now()}):Object.assign({id:'m'+id(),me:1,w:S.me,at:Date.now(),vw:0,up:0,dn:0,cm:[]},p);q.w=S.me;return CM.set(s=>{s.ps=[q].concat(s.ps.filter(x=>x.id!==q.id))})&&q.id};
CM.del=i=>CM.set(s=>{s.ps=s.ps.filter(x=>x.id!==i);s.del.push(i);s.sc=s.sc.filter(x=>x!==i);delete s.cm[i]});
CM.cadd=(p,x,par,an)=>{const pc=par&&p.cm.find(c=>c.id===par);return CM.set(s=>{(s.cm[p.id]=s.cm[p.id]||[]).push({id:'c'+id(),x,w:s.me,me:1,an:!!an,op:!!p.me,at:Date.now(),up:0,par:par||null,d:pc?pc.d+1:0,key:'me'})})};
CM.cdel=c=>CM.set(s=>{s.cdel.push(c.id)});
CM.cup=c=>CM.need(()=>CM.set(s=>{s.cup=s.cup.includes(c.id)?s.cup.filter(x=>x!==c.id):s.cup.concat(c.id)}));
/* 댓글을 나무 순서로: 맨 윗단만 정렬하고 대댓글은 그 아래 등록순 */
CM.tree=(p,so)=>{const k={};p.cm.forEach(c=>(k[c.par||'']=k[c.par||'']||[]).push(c));Object.values(k).forEach(l=>l.sort((a,b)=>a.at-b.at));const top=(k['']||[]).slice();if(so==='nw')top.reverse();if(so==='up')top.sort((a,b)=>b.up-a.up);const o=[],go=(c,d)=>{o.push(Object.assign(c,{lv:Math.min(d,4)}));(k[c.id]||[]).forEach(x=>go(x,d+1))};top.forEach(c=>go(c,0));return o};
CM.mine=()=>{const o=[];all().forEach(p=>p.cm.forEach(c=>c.me&&!c.del&&o.push([p,c])));return{ps:all().filter(p=>p.me),cs:o.sort((a,b)=>b[1].at-a[1].at),sc:S.sc.map(CM.post).filter(Boolean)}};
/* 시각 */
const z2=n=>String(n).padStart(2,'0');
CM.day=(t,y)=>{const d=new Date(t);return`${y===2?z2(d.getFullYear()%100):d.getFullYear()}.${z2(d.getMonth()+1)}.${z2(d.getDate())}`};CM.hm=t=>{const d=new Date(t);return z2(d.getHours())+':'+z2(d.getMinutes())};
CM.when=(t,f)=>new Date(t).toDateString()===new Date().toDateString()?CM.hm(t):f==='md'?CM.day(t).slice(5):CM.day(t,2);
CM.ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'방금':m<60?Math.floor(m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':m<43200?Math.floor(m/1440)+'일 전':CM.day(t)};
CM.isNew=t=>Date.now()-t<24*H;CM.n=x=>x.toLocaleString('ko-KR');CM.src=s=>/^(data|blob)/.test(s)?s:`img/${s}.jpg`;
/* 사진 줄이기: 저장 칸에 들어가게 긴 쪽 1000 */
CM.shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,1000/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
})();

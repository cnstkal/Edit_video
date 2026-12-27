/* 저장(S)·화면 상태(U)·다시 그리기. 저장 칸 edit-video-iphone, 큰 사진과 동영상은 IndexedDB edit-video-iphone-f */
(function(){
const{useState,useEffect,useRef}=React,html=htm.bind(React.createElement),KEY=window.IPKEY||'edit-video-iphone',D=IPD.def();
let s0=null;try{s0=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
const S=s0&&s0.v===1?{...D,...s0,set:{...D.set,...s0.set}}:D;S.set.torch=0;
const U={app:'',run:[],lock:1,sw:0,cc:0,nc:0,sp:0,ed:0,page:0,fo:'',ban:null,kb:0,call:null,al:null,mn:null,off:0,hud:0,gal:0,lcu:0,sheet:null,ph:{}};
/* 듣는 갈래: 'ui' 화면 상태, 'sys' 설정, 'home' 홈 화면, 앱 이름. 빈칸이면 모두 */
const L=new Set(),fire=c=>L.forEach(l=>{if(!c||!l.c||l.c.includes(c))l.f()});let tm=0;
const save=()=>{clearTimeout(tm);tm=setTimeout(flush,250)},flush=()=>{clearTimeout(tm);tm=0;if(IP.dead)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
addEventListener('pagehide',()=>tm&&flush());document.addEventListener('visibilitychange',()=>document.hidden&&tm&&flush());
const IP=window.IP={S,U,html,KEY,D,APP:{},V:{},flush,
set:(f,c)=>{f(S);save();fire(c)},u:(o,c='ui')=>{Object.assign(U,o);fire(c)},fire,
use:c=>{const[,f]=useState(0);useEffect(()=>{const l={c:c?c.split(','):null,f:()=>f(x=>x+1)};L.add(l);return()=>L.delete(l)},[c])},
tick:ms=>{const[,f]=useState(0);useEffect(()=>{if(!ms)return;const i=setInterval(()=>{if(!document.hidden)f(x=>x+1)},ms);return()=>clearInterval(i)},[ms])},
id:p=>p+Date.now().toString(36)+Math.floor(Math.random()*1e3),
/* 날짜 글 */
p2:n=>String(n).padStart(2,'0'),hm:t=>{const d=new Date(t),h=d.getHours();return S.set.h24?IP.p2(h)+':'+IP.p2(d.getMinutes()):(h%12||12)+':'+IP.p2(d.getMinutes())},ap:t=>S.set.h24?IP.hm(t):(new Date(t).getHours()<12?'오전 ':'오후 ')+IP.hm(t),
dk:t=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()},WD:'일월화수목금토',md:t=>{const d=new Date(t);return(d.getMonth()+1)+'월 '+d.getDate()+'일'},mdw:t=>IP.md(t)+' '+'일월화수목금토'[new Date(t).getDay()]+'요일',
ago:t=>{const k=IP.dk(t),n=Date.now();return k===IP.dk(n)?IP.ap(t):k===IP.dk(n-864e5)?'어제':n-t<6*864e5&&t<n?'일월화수목금토'[new Date(t).getDay()]+'요일':IP.md(t)},ago2:t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'지금':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':IP.ago(t)},
mmss:s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600);return(h?h+':':'')+(h?IP.p2(Math.floor(s/60)%60):Math.floor(s/60))+':'+IP.p2(s%60)},
ct:id=>S.ct.find(c=>c.id===id)||{id,n:id||'알 수 없음',t:'',c:'#8e8e93'}};
/* 사진·동영상 파일 */
let db;const open=()=>db||(db=new Promise((r,j)=>{const q=indexedDB.open(KEY+'-f',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})),tx=(m,f)=>open().then(d=>new Promise((r,j)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>r(q.result);t.onerror=()=>j(t.error)}));
const UR={};IP.db={put:(k,b)=>tx('readwrite',s=>s.put(b,k)),del:k=>{if(UR[k])URL.revokeObjectURL(UR[k]);delete UR[k];return tx('readwrite',s=>s.delete(k))},url:async k=>UR[k]||(UR[k]=URL.createObjectURL(await tx('readonly',s=>s.get(k)))),clear:()=>tx('readwrite',s=>s.clear())};
/* src 가 db:열쇠 이면 저장해 둔 파일 */
IP.src=k=>UR[k]||'';IP.useSrc=k=>{const isdb=/^db:/.test(k||''),[u,f]=useState(isdb?UR[k.slice(3)]||'':k);useEffect(()=>{let on=1;if(isdb)IP.db.url(k.slice(3)).then(x=>on&&f(x)).catch(()=>{});else f(k);return()=>{on=0}},[k]);return u};
IP.Pic=({s,...p})=>{const u=IP.useSrc(s);return u?html`<img src=${u} alt='' draggable='false' ...${p}/>`:html`<span ...${p}/>`};
/* 소리: 사용자가 준 파일만 */
const AC={};IP.snd=(n,v=1)=>{if(!S.set.snd||!S.set.ring)return;const a=AC[n]||(AC[n]=new Audio('../audio/files/'+n+'.mp3'));a.currentTime=0;a.volume=Math.min(1,S.set.vol*v);a.play().catch(()=>{})};IP.snx=n=>AC[n]&&AC[n].pause();
})();

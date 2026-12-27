/* 저장, 화면 상태, 파일 다루기, 실행 취소, 알림, 소리 */
(function(){
const OS=window.OS,KEY='edit-video-desk',{useState,useEffect}=React;OS.html=htm.bind(React.createElement);
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}const D0=OS.DEF();S=S&&S.v===1?Object.assign(D0,S,{set:Object.assign(D0.set,S.set)}):D0;OS.S=S;
const L=new Set();let tm;const put=()=>{clearTimeout(tm);tm=0;try{localStorage.setItem(KEY,JSON.stringify(OS.S))}catch(e){if(!OS.full){OS.full=1;OS.say('저장 공간이 가득 찼습니다','큰 사진을 휴지통에 넣고 비우면 다시 저장됩니다.')}}};
const emit=()=>L.forEach(f=>f());OS.emit=emit;
OS.set=f=>{f(OS.S);emit();if(!tm)tm=setTimeout(put,200)};addEventListener('pagehide',()=>tm&&put());addEventListener('visibilitychange',()=>document.hidden&&tm&&put());
OS.use=()=>{const[,f]=useState(0);useEffect(()=>{const g=()=>f(n=>n+1);L.add(g);return()=>L.delete(g)},[]);return OS.S};
/* 저장하지 않는 화면 상태 */
OS.U={menu:null,cc:0,nc:0,sp:0,ctx:null,mc:0,sw:null,dlg:null,ban:[],ql:null,as:0,pw:S.on?'':'boot',clip:null,ren:null,help:0};OS.u=o=>{Object.assign(OS.U,o);emit()};
OS.reset=()=>{localStorage.removeItem(KEY);OS.S=OS.DEF();OS.S.on=1;Object.assign(OS.U,{menu:null,cc:0,nc:0,sp:0,ctx:null,mc:0,ban:[],ql:null,clip:null,ren:null,pw:''});undo.length=0;emit();put()};
let n=0;OS.id=()=>'i'+Date.now().toString(36)+(n++).toString(36);
/* 창 물음 */
OS.say=(t,x)=>OS.u({dlg:{t,x}});OS.ask=(t,x,ok,f,o)=>OS.u({dlg:{t,x,ok,f,...o}});
/* 파일 */
const fs=()=>OS.S.fs,undo=[];
OS.kids=p=>p==='apps'?OS.apps().map(a=>({id:'app:'+a,k:'app',n:OS.APP[a][0],a,t:0,sz:0,p})):p==='recent'?OS.S.rec.map(i=>fs()[i]).filter(f=>f&&!OS.inT(f)):p.startsWith('tag:')?Object.values(fs()).filter(f=>f.tag===p.slice(4)&&!OS.inT(f)):Object.values(fs()).filter(f=>f.p===p);
OS.file=i=>String(i).startsWith('app:')?{id:i,k:'app',a:i.slice(4),n:OS.APP[i.slice(4)][0]}:fs()[i];
OS.pn=p=>p==='apps'?'응용 프로그램':p==='recent'?'최근 항목':p.startsWith('tag:')?p.slice(4):(fs()[p]||{}).n||'';
OS.path=i=>{const r=[];for(let f=fs()[i];f;f=fs()[f.p])r.unshift(f);return r};OS.inT=f=>{for(;f;f=fs()[f.p])if(f.id==='trash'||f.p==='trash')return true;return false};
OS.apps=()=>Object.keys(OS.APP).filter(a=>a!=='trash'&&(!OS.APP[a][6]||OS.S.own.includes(a)));
const FIX=['home','desk','docs','down','pics','songs','cloud','trash'];OS.fixd=i=>FIX.includes(i)||String(i).startsWith('app:');
const uniq=(p,n,me)=>{const has=x=>OS.kids(p).some(f=>f.n===x&&f.id!==me);if(!has(n))return n;const m=n.match(/^(.*?)( \d+)?(\.[^.]+)?$/);for(let i=2;;i++){const x=m[1]+' '+i+(m[3]||'');if(!has(x))return x}};
const snap=l=>{undo.push([l,Object.fromEntries(Object.entries(fs()).map(([k,v])=>[k,{...v}]))]);if(undo.length>30)undo.shift()};
OS.undo=()=>{const u=undo.pop();if(u)OS.set(S=>{S.fs=u[1]});return!!u};OS.undoN=()=>undo.length?undo[undo.length-1][0]:'';
OS.mk=(p,k,n,o)=>{const id=OS.id();snap('만들기');OS.set(S=>{S.fs[id]=Object.assign({id,p,k,n:uniq(p,n),t:Date.now(),sz:k==='dir'?0:k==='txt'?((o||{}).c||'').length*3:120000},o)});return id};
OS.ren=(i,n)=>{n=n.trim().replace(/\//g,'-');const f=fs()[i];if(!n||!f||n===f.n)return;snap('이름 바꾸기');OS.set(()=>{f.n=uniq(f.p,n,i)})};
const under=(i,p)=>{for(let f=fs()[p];f;f=fs()[f.p])if(f.id===i)return true;return false};
OS.mv=(ids,p)=>{ids=ids.filter(i=>!OS.fixd(i)&&fs()[i]&&fs()[i].p!==p&&!under(i,p));if(!ids.length)return 0;snap(p==='trash'?'휴지통으로 옮기기':'옮기기');OS.set(()=>ids.forEach(i=>{const f=fs()[i];if(p==='trash')f.ox=f.p;else delete f.ox;f.n=uniq(p,f.n,i);f.p=p;delete f.dx;delete f.dy}));if(p==='trash')OS.beep('drop');return ids.length};
const dup=(i,p,S)=>{const f=S.fs[i],id=OS.id(),ch=OS.kids(i);S.fs[id]={...f,id,p,n:uniq(p,f.n),t:Date.now()};delete S.fs[id].dx;delete S.fs[id].dy;ch.forEach(c=>dup(c.id,id,S));return id};
OS.cp=(ids,p)=>{ids=ids.filter(i=>!OS.fixd(i)&&fs()[i]&&!under(i,p));if(!ids.length)return[];snap('복사');let r;OS.set(S=>{r=ids.map(i=>dup(i,p,S))});return r};
OS.back=ids=>{snap('되돌려 놓기');OS.set(()=>ids.forEach(i=>{const f=fs()[i];if(!f)return;const o=fs()[f.ox]&&!OS.inT(fs()[f.ox])?f.ox:'desk';f.n=uniq(o,f.n,i);f.p=o;delete f.ox}))};
const kill=(i,S)=>{OS.kids(i).forEach(c=>kill(c.id,S));delete S.fs[i]};
OS.purge=ids=>{undo.length=0;OS.set(S=>ids.forEach(i=>kill(i,S)));OS.beep('drop')};
OS.empty=()=>{const l=OS.kids('trash');if(l.length)OS.ask('휴지통을 비울까요?',`항목 ${l.length}개가 완전히 지워지며 되돌릴 수 없습니다.`,'비우기',()=>OS.purge(l.map(f=>f.id)),{red:1})};
OS.size=f=>{const z=f.k==='dir'?OS.kids(f.id).reduce((a,c)=>a+OS.sz(c),0):f.sz;return f.k==='app'?'':z>=1e6?(z/1e6).toFixed(1)+'MB':z>=1e3?Math.round(z/1e3)+'KB':z+'바이트'};OS.sz=f=>f.k==='dir'?OS.kids(f.id).reduce((a,c)=>a+OS.sz(c),0):f.sz||0;
OS.KN={dir:'폴더',txt:'텍스트 문서',img:'사진',aud:'음악',vid:'동영상',web:'웹 바로가기',dat:'압축 파일',app:'응용 프로그램'};
/* 날짜 */
OS.dt=t=>new Date(t).toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric'})+' '+OS.hm(t);OS.hm=t=>new Date(t).toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit',hour12:!OS.S.set.h24});OS.ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'지금':m<60?Math.floor(m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전'};
/* 알림: 집중 모드거나 앱 알림을 끄면 배너는 뜨지 않음 */
OS.note=(a,t,x,o)=>{const S=OS.S;if(S.set.nt[a]===0)return;const q={id:OS.id(),a,t,x,at:Date.now(),...o};OS.set(S=>{S.nots.unshift(q);S.nots=S.nots.slice(0,30)});if(S.set.focus&&!(o&&o.hard))return;OS.u({ban:[q,...OS.U.ban].slice(0,3)});OS.beep('note');setTimeout(()=>OS.unban(q.id),6000)};
OS.unban=i=>{if(OS.U.ban.some(b=>b.id===i))OS.u({ban:OS.U.ban.filter(b=>b.id!==i)})};
/* 소리는 사용자가 준 파일만 쓴다(새로 만들지 않음) */
const SF={note:'iphone-text-ding',shot:'iphone-screenshot'};OS.beep=k=>{const s=OS.S.set;if(!SF[k]||!s.snd||s.mute||!s.vol||!OS.touched)return;const a=new Audio('../audio/files/'+SF[k]+'.mp3');a.volume=s.vol/100;a.play().catch(()=>{})};
addEventListener('pointerdown',()=>{OS.touched=1},{once:true});
OS.err=(t,x)=>{OS.beep('err');OS.say(t,x);};
OS.ph=()=>OS.PIC.concat(Object.values(fs()).filter(f=>f.k==='img'&&f.mine&&!OS.inT(f)).map(f=>({id:f.id,src:f.src,n:f.n,al:'가져옴',t:f.t})));
})();

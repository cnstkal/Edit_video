/* 저장과 기능. 자료(data/)는 바꾸지 않고, 내가 바꾼 것만 여기 S에 둔다. 모바일과 PC가 같은 칸을 쓴다 */
(function(){
const KEY='edit-video-afreeca',DEF=()=>({me:{id:'myid01',n:'구경꾼'},fav:['tank_dori','bapdoduk','goyangs','gitar_un','footlab','carhyung'],fan:{bapdoduk:120,goyangs:30},sub:['bapdoduk'],rc:[{l:'l16',t:Date.now()-36e5},{l:'l14',t:Date.now()-9e6},{l:'l25',t:Date.now()-9e7}],bal:3000,stk:20,quick:0,qitem:1,hist:[{b:'bapdoduk',c:120,x:'맛있게 드세요!',t:Date.now()-26e7},{b:'goyangs',c:30,x:'',t:Date.now()-5e8}],up:{},vl:{},vsave:[],don:{bapdoduk:120,goyangs:30},memo:[{id:'m1',w:'bapdoduk',x:'별풍선 정말 고마워요! 내일은 떡볶이 갑니다 ㅎㅎ',t:Date.now()-72e5,r:0},{id:'m2',w:'goyangs',x:'팬클럽 가입 감사합니다. 고양이도 고맙대요.',t:Date.now()-26e7,r:1}],al:[{id:'a1',l:'l16',x:'밥도둑 님이 방송을 시작했습니다.',t:Date.now()-28e5,r:0},{id:'a2',l:'l14',x:'고양이스 님이 방송을 시작했습니다.',t:Date.now()-24e6,r:0}],posts:{},pcm:{},pl:{},vcm:{},hide:[],find:['먹방','당구'],my:{d:'',ban:'',nt:''},set:{nav:'tab',view:'grid',fs:14,op:70,cw:34,ch:100,dim:1,ad:1,auto:1,id:1,al:1}});
let S;try{S=Object.assign(DEF(),JSON.parse(localStorage.getItem(KEY)||'{}'));S.set=Object.assign(DEF().set,S.set)}catch(_){S=DEF()}
let v=0;const L=new Set(),ping=()=>{v++;L.forEach(f=>f())},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
AF.S=()=>S;AF.set=f=>{f(S);save();ping()};AF.ping=ping;AF.reset=()=>{S=DEF();save();ping()};
AF.useS=()=>{React.useSyncExternalStore(f=>(L.add(f),()=>L.delete(f)),()=>v);return S};
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{S=JSON.parse(e.newValue);ping()}catch(_){}}});
/* 창(모달) */
AF.M=[];AF.open=(k,a)=>{AF.M=AF.M.concat([{k,a,i:Math.random()}]);ping()};AF.close=n=>{AF.M=n==='all'?[]:AF.M.slice(0,-1);ping()};
AF.say=(t,x)=>AF.open('say',{t,x});AF.ask=(t,x,f,ok)=>AF.open('ask',{t,x,f,ok});
AF.login=f=>{if(S.me)return f?f():1;AF.open('login',f);return 0};
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);AF.id=id;
AF.num=n=>Math.round(n).toLocaleString('ko-KR');
AF.ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'방금':m<60?Math.floor(m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전'};
AF.day=t=>{const d=new Date(t),p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`};
AF.dur=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60,p=n=>String(n).padStart(2,'0');return(h?h+':'+p(m):m)+':'+p(s%60)};
/* 내 방송은 이 창에서만 살아 있음 */
AF.mine=null;AF.who=i=>AF.bj(i)||(S.me&&i===S.me.id?{id:i,n:S.me.n,c:'talk',d:S.my.d||'아직 소개가 없습니다.',fav:0,fan:0,sub:0,g:'',since:AF.day(Date.now()).slice(0,10),time:'정해지지 않음',p:'',me:1}:{id:i,n:i,c:'etc',d:'',fav:0,fan:0,sub:0,g:'',since:'',time:'',p:''});
AF.lives=()=>(AF.mine?[AF.mine]:[]).concat(AF.LV);AF.live=i=>AF.lives().find(l=>l.id===i);AF.onAir=b=>AF.lives().find(l=>l.b===b);
AF.pic=p=>p?/^(data|blob)/.test(p)?p:`img/${p}.jpg`:'';AF.up=p=>p?`img/u-${p}.jpg`:'';
AF.isFav=b=>S.fav.includes(b);AF.favN=b=>AF.who(b).fav+(AF.isFav(b)?1:0);
AF.fav=b=>AF.login(()=>{const on=AF.isFav(b);if(on)AF.ask('즐겨찾기 해제',`${AF.who(b).n} 님을 즐겨찾기에서 뺄까요?`,()=>AF.set(s=>{s.fav=s.fav.filter(x=>x!==b)}),'해제');else AF.set(s=>{s.fav=[b].concat(s.fav)})});
AF.seen=l=>AF.set(s=>{s.rc=[{l,t:Date.now()}].concat(s.rc.filter(x=>x.l!==l)).slice(0,30);s.al.forEach(a=>{if(a.l===l)a.r=1})});
/* 별풍선 순위: 처음 순위 + 내가 보낸 것 */
AF.rank=b=>{const r=AF.bj(b)?AF.rank0(b):[],m=S.don[b];return(m&&S.me?r.concat([{u:S.me.id,n:S.me.n,c:m,me:1}]):r).sort((a,c)=>c.c-a.c)};
AF.unread=()=>S.memo.filter(m=>!m.r&&!m.o).length;AF.unal=()=>S.al.filter(a=>!a.r).length;
AF.sendMemo=(w,x)=>{AF.set(s=>{s.memo=[{id:id(),w,x,t:Date.now(),r:1,o:1}].concat(s.memo)});if(AF.bj(w))setTimeout(()=>AF.set(s=>{s.memo=[{id:id(),w,x:'쪽지 잘 받았어요. 방송에서 봬요!',t:Date.now(),r:0}].concat(s.memo)}),6000)};
AF.quickOn=()=>S.quick>Date.now();
AF.useQuick=()=>S.qitem<1?AF.open('shop','quick'):AF.ask('퀵뷰 사용','퀵뷰 7일권을 쓸까요? 방송에 들어갈 때 광고 없이 바로 볼 수 있습니다.',()=>AF.set(s=>{s.qitem--;s.quick=Math.max(Date.now(),s.quick)+7*864e5}),'사용');
AF.copy=t=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>AF.say('주소 복사','주소를 복사했습니다.'),()=>AF.say('주소 복사',t))};
AF.boards=[['no','공지사항'],['fr','자유게시판'],['art','팬아트'],['ph','사진 게시판']];
})();

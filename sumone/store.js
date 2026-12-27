/* 썸원 저장 값과 규칙. 두 사람(0·1)이 한 칸을 같이 쓰고, 창을 두 개 열면 바로 맞춰진다 */
(function(){
const A=SOA,D=SOD,M=864e5;
const def=()=>({v:1,cp:null,off:0,q:[],pet:null,col:[],vis:-1,st:0,own:[],wear:{},rm:{bg:'green',it:{}},nt:[],set:[{q:1,a:1,p:1,d:1},{q:1,a:1,p:1,d:1}],qt:[21,0],inq:[],lg:[],day:{},df:[{},{}],an:[]});
const X=window.SO=RX({key:'edit-video-sumone',two:1,def,tabs:[['home','홈','home'],['rec','질문 기록','book'],['pet','반려몽','pet'],['shop','상점','shop'],['duo','커플','duo']],ic:(n,on)=>X.html`<${X.Ic} n=${n} s=${27} w=${on?1.9:1.5} on=${on}/>`,gate:()=>{const c=X.S.cp;return !c?(X.me?X.Join:X.Hello):!c.lk?(X.me?X.Join:X.Wait):!X.S.pet?X.Name:null},cls:()=>'',dot:k=>k==='home'&&X.unans()?true:0,over:()=>X.html`<${X.Watch}/>`,up:/^(write|grow)$/,panel:()=>X.html`<${X.Panel}/>`});
const S=()=>X.S;X.nm=u=>S().cp&&S().cp.u[u]?S().cp.u[u].nm:'상대방';X.ot=()=>1-X.me;
X.days=()=>X.gap(S().cp.since,X.dk())+1;X.last=()=>S().q[S().q.length-1];X.both=q=>!!(q&&q.a[0]&&q.a[1]);X.unans=()=>{const q=X.last();return q&&!q.a[X.me]};X.txt=q=>D.by[q.id].x;
/* 알림: u 받는 사람, k 종류(설정에서 끌 수 있음), f 누르면 가는 곳 */
const note=(s,u,k,t,x,f)=>{if(!s.set[u][k])return;s.nt.unshift({i:X.id(),u,k,t,x,f:f||null,at:X.now()});if(s.nt.length>80)s.nt.length=80};
const earn=(s,n,w)=>{s.st+=n;s.lg.unshift({n,w,t:X.now()});if(s.lg.length>120)s.lg.length=120};
const today=s=>{const d=X.dk();if(s.day.d!==d)s.day={d,ck:[0,0],pt:0,fd:0,pl:0};return s.day};
/* 질문: 썸원타임이 지나면 하나. 아직 안 나온 것부터 차례대로 */
const nextQ=s=>{const n=s.q.length,sd=s.cp.sd||0,used={};s.q.forEach(q=>used[q.id]=(used[q.id]||0)+1);const mn=Math.min(...D.ORD.map(i=>used[i]||0));for(let i=0;i<126;i++){const id=D.ORD[(n+sd+i)%126];if((used[id]||0)===mn)return id}return D.ORD[0]};
const addQ=(s,d)=>{const id=nextQ(s);s.q.push({n:s.q.length+1,id,d,at:X.now(),a:[null,null],r:[null,null],cm:[],fv:[0,0]});[0,1].forEach(u=>note(s,u,'q','오늘의 질문이 도착했어요',D.by[id].x,['q',s.q.length]))};
X.due=()=>{const n=new Date(X.now()),[h,m]=S().qt;return n.getHours()*60+n.getMinutes()>=h*60+m?X.dk():X.add(X.dk(),-1)};
X.left=()=>{const n=new Date(X.now()),d=new Date(n);d.setHours(S().qt[0],S().qt[1],0,0);if(d<=n)d.setDate(d.getDate()+1);const m=Math.ceil((d-n)/6e4);return m>=60?Math.floor(m/60)+'시간 '+(m%60?m%60+'분':''):m+'분'};
/* 기념일 */
X.anv=()=>{const s=S(),c=s.cp.since,n=X.dk(),o=[];for(let i=1;i<=40;i++)o.push({k:X.add(c,i*100-1),n:i*100+'일'});for(let y=1;y<=15;y++){const[a,b,d]=c.split('-');o.push({k:(+a+y)+'-'+b+'-'+d,n:y+'주년',y:1})}s.an.forEach(a=>{const[,b,d]=a.d.split('-');let k=a.d;if(a.r){const Y=n.slice(0,4);k=Y+'-'+b+'-'+d;if(k<n)k=(+Y+1)+'-'+b+'-'+d}o.push({k,n:a.n,i:a.i,me:1})});return o.sort((p,q)=>p.k<q.k?-1:1).map(q=>Object.assign(q,{g:X.gap(n,q.k)}))};
const chk=()=>{const s=S();if(!s.cp||!s.cp.lk||!s.pet)return;const l=X.last(),du=X.due(),nq=!l||l.d<du,d=X.dk(),ck=s.day.d!==d||!s.day.ck[X.me],na=s.anD!==d;if(!nq&&!ck&&!na)return;X.set(s=>{const l=s.q[s.q.length-1];if(!l||l.d<du)addQ(s,l?du:d);const y=today(s);if(!y.ck[X.me]){y.ck[X.me]=1;earn(s,3,'오늘도 만나러 왔어요')}if(s.anD!==d){s.anD=d;X.anv().filter(a=>a.g===0).forEach(a=>{earn(s,30,a.n+' 축하 선물');[0,1].forEach(u=>note(s,u,'d','오늘은 '+a.n+'!','조약돌 30개를 선물로 받았어요',['anv']))});X.anv().filter(a=>a.g===7).forEach(a=>[0,1].forEach(u=>note(s,u,'d',a.n+'까지 7일 남았어요','둘만의 계획을 세워 볼까요?',['anv'])))}})};X.chk=chk;
/* 성장 */
const lvOf=x=>{let l=0;D.ST.forEach((q,i)=>{if(x>=q[1])l=i});return l};X.lvOf=lvOf;
const grow=(s,n)=>{const p=s.pet,b=p.st;p.xp+=n;const l=lvOf(p.xp);if(l>b){p.st=l;if(l>=3&&!p.sp){const c=[0,0,0,0,0,0,0];s.q.forEach(q=>{if(q.n>=(p.q0||1))q.a.forEach(a=>{if(a)c[D.by[q.id].c]+=10+Math.min(40,a.x.length/4)})});const have=s.col.map(q=>q.sp);let o=c.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(v=>v[1]);p.sp=A.SPK[o.find(i=>!have.includes(A.SPK[i]))??o[0]]}p.log.push({d:X.dk(),st:l,x:['','껍데기에 금이 갔어요','껍데기를 깨고 태어났어요',p.sp?A.SP[p.sp].n+' 몽이라는 걸 알게 됐어요':'','다 자랐어요'][l]});p.ev=(p.ev||0)+1;[0,1].forEach(u=>note(s,u,'p',p.nm+'에게 변화가 생겼어요',p.log[p.log.length-1].x,['tab','home']))}};
X.answer=(n,x)=>X.set(s=>{const q=s.q[n-1],me=X.me,o=1-me,first=!q.a[me];q.a[me]={x,t:first?X.now():q.a[me].t,e:first?0:1};delete s.df[me][n];if(!first)return 0;grow(s,10);earn(s,10,'#'+n+' 질문에 답변');if(q.a[o]){grow(s,15);earn(s,5,'#'+n+' 두 사람 모두 답변');q.dn=X.now();note(s,o,'a',X.nm(me)+'님도 답변했어요','이제 서로의 답을 볼 수 있어요',['q',n]);return 2}note(s,o,'a',X.nm(me)+'님이 먼저 답변했어요','답을 쓰면 볼 수 있어요. 어떤 이야기일까요?',['q',n]);return 1});
X.react=(n,k)=>X.set(s=>{const q=s.q[n-1],o=1-X.me;q.r[X.me]=q.r[X.me]===k?null:k;if(q.r[X.me])note(s,o,'a',X.nm(X.me)+'님이 내 답변에 반응했어요',A.RX.find(r=>r[0]===k)[1],['q',n])});
X.cmt=(n,x)=>X.set(s=>{s.q[n-1].cm.push({i:X.id(),u:X.me,x,t:X.now()});note(s,1-X.me,'a',X.nm(X.me)+'님의 댓글',x,['q',n])});
X.fav=n=>X.set(s=>{const f=s.q[n-1].fv;f[X.me]=f[X.me]?0:1});
X.poke=()=>{const s=S(),q=X.last(),o=1-X.me;X.set(s=>{note(s,o,'p',X.nm(X.me)+'님이 콕 찔렀어요',q&&!q.a[o]?'우리 이제 답변해 볼까?':'지금 네 생각 하는 중!',['tab','home']);s.pk={u:X.me,t:X.now()};grow(s,0)})};
/* 돌보기. la 는 상대방 폰에도 같은 동작을 보이게 함 */
X.full0=()=>{const p=S().pet;return Math.max(0,Math.min(100,p.fu-(X.now()-p.ft)/36e5*3))};
X.act=(a,fd)=>{let r='';X.set(s=>{const p=s.pet,y=today(s);if(a==='love'){if(y.pt<5){y.pt++;grow(s,1);r='+1'}}else if(a==='play'){if(y.pl<3){y.pl++;grow(s,2);r='+2'}}else if(a==='eat'){const f=D.FD.find(q=>q[0]===fd);s.st-=f[2];s.lg.unshift({n:-f[2],w:f[1],t:X.now()});p.fu=Math.min(100,X.full0()+f[3]);p.ft=X.now();if(y.fd<3){y.fd++;grow(s,2);r='+2'}}p.sl=a==='sleep'?X.now():0;p.la={a,fd,u:X.me,t:Date.now()}});return r};
/* 상점 */
X.it=k=>A.W[k]||A.R[k]||A.BG[k];X.kind=k=>A.W[k]?'w':A.R[k]?'r':'b';X.has=k=>S().own.includes(k)||k==='green';X.used=k=>{const s=S(),i=X.it(k),t=X.kind(k);return t==='w'?s.wear[i.s]===k:t==='r'?s.rm.it[i.s]===k:s.rm.bg===k};
X.buy=k=>X.set(s=>{const i=X.it(k);if(s.st<i.c||s.own.includes(k))return;s.st-=i.c;s.own.push(k);s.lg.unshift({n:-i.c,w:i.n,k,t:X.now()});note(s,1-X.me,'p',X.nm(X.me)+'님이 새 물건을 들였어요',i.n,['tab','pet'])});
X.put=k=>X.set(s=>{const i=X.it(k),t=X.kind(k);if(t==='b')s.rm.bg=s.rm.bg===k?'green':k;else{const o=t==='w'?s.wear:s.rm.it;if(o[i.s]===k)delete o[i.s];else o[i.s]=k}});
X.newEgg=nm=>X.set(s=>{const p=s.pet;s.col.push({sp:p.sp,nm:p.nm,b:p.b,e:X.dk(),log:p.log});s.vis=s.col.length-1;s.pet={nm,xp:0,st:0,b:X.dk(),fu:80,ft:X.now(),log:[{d:X.dk(),st:0,x:'새 알이 찾아왔어요'}],q0:s.q.length+1,ev:0,sn:[0,0]}});
X.name=nm=>X.set(s=>{s.pet={nm,xp:0,st:0,b:X.dk(),fu:80,ft:X.now(),log:[{d:X.dk(),st:0,x:'처음 만났어요'}],q0:1,ev:0,sn:[0,0]};s.st=30});
X.code=()=>Array.from({length:8},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');
/* 샘플 커플: 1년 넘게 쓴 상태 */
X.sample=()=>X.set(s=>{Object.assign(s,def());const n=X.now(),T=X.dk();s.cp={code:X.code(),lk:1,on:X.add(T,-381),since:X.add(T,-487),sd:0,u:[{nm:'김하루',im:'',bd:'1999-05-12'},{nm:'이바다',im:'',bd:'1998-11-03'}]};
 D.SM.forEach((r,i)=>{let d=X.add(T,-r[0]);if(r[0]===365){const[a,b,c]=T.split('-');d=X.dk(new Date(a-1,b-1,c).getTime())}const t=X.kd(d).getTime()+21*36e5;s.q.push({n:i+1,id:r[1],d,at:t,a:[{x:r[2],t:t+12e5,e:0},{x:r[3],t:t+45e5,e:0}],r:[r[4],r[5]],cm:i===19?[{i:'c1',u:1,x:'그 벤치 사진 보여 줘',t:t+6e6},{i:'c2',u:0,x:'내일 같이 앉으러 가자',t:t+61e5}]:[],fv:[r[6]||0,r[6]||0],dn:t+45e5})});s.q[s.q.length-1].d=X.add(X.due(),-1);
 s.pet={nm:'몽글이',xp:352,st:4,sp:'bunny',b:X.add(T,-381),fu:62,ft:n,log:[{d:X.add(T,-381),st:0,x:'처음 만났어요'},{d:X.add(T,-372),st:1,x:'껍데기에 금이 갔어요'},{d:X.add(T,-366),st:2,x:'껍데기를 깨고 태어났어요'},{d:X.add(T,-330),st:3,x:'달콩 몽이라는 걸 알게 됐어요'},{d:X.add(T,-182),st:4,x:'다 자랐어요'}],q0:1,ev:0,sn:[0,0]};s.st=200;s.own=['scarf','ribbon','cozy','frame','rugh','sofa','bulbs','round'];s.wear={hat:'ribbon'};s.rm={bg:'green',it:{fr:'sofa',rug:'rugh'}};s.lg=[{n:10,w:'#20 질문에 답변',t:n-M}];s.an=[{i:'a1',n:'하루 생일',d:'1999-05-12',r:1},{i:'a2',n:'바다 생일',d:'1998-11-03',r:1}]});
X.link=nm=>X.set(s=>{const c=s.cp;c.u[1]={nm,im:'',bd:''};c.lk=1;c.on=X.dk();c.sd=Math.random()*126|0});
/* 상대방 대신 답하기(연습) */
const FK=['음… 이건 만나서 천천히 말해 주고 싶은데, 그래도 하나만 고르면 너랑 같이 있던 평범한 저녁이야.','바로 떠오른 건 너였어. 이유는 길어서 내일 산책하면서 말해 줄게.','나는 한참 고민했어. 결론은 맛있는 거 먹으면서 다시 생각하기!','작년이랑 답이 조금 달라졌어. 요즘은 조용한 순간이 더 좋더라.','비밀인데 너한테만 말할게. 사실 나도 똑같은 생각을 했어.','질문 보자마자 웃었어. 네가 뭐라고 쓸지 알 것 같아서.'];
X.fake=()=>{const q=X.last(),o=1-X.me;if(!q||q.a[o])return;const m=X.me;X.me=o;try{X.answer(q.n,FK[q.id%FK.length])}finally{X.me=m;X.hit()}};
X.nextDay=()=>{X.set(s=>{s.off=(s.off||0)+M;const n=new Date(X.now());if(n.getHours()*60+n.getMinutes()<s.qt[0]*60+s.qt[1]){n.setHours(s.qt[0],s.qt[1],5);s.off=n.getTime()-Date.now()}});chk()};
X.boost=()=>X.set(s=>{const p=s.pet,n=D.ST[p.st+1];if(n)grow(s,n[1]-p.xp)});
X.dbg=()=>[['상대방이 답변하기',X.fake,()=>{const q=X.last();return S().pet&&q&&!q.a[1-X.me]}],['하루 넘기기 (새 질문 도착)',X.nextDay,()=>S().pet],['다음 단계로 키우기',X.boost,()=>S().pet&&S().pet.st<4],['조약돌 100개 받기',()=>X.set(s=>earn(s,100,'연습용 조약돌')),()=>S().pet],['샘플 커플로 채우기',()=>{X.E=[];X.sample()},()=>1],['처음부터 다시',()=>X.ask('처음부터 다시 할까요?','두 사람의 답변과 반려몽이 모두 지워져요.','지우기',X.reset,1),()=>1]];
})();

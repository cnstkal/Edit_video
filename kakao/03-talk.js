/* 03 채팅하기: 대화에 넣을 것을 한 줄씩 더하고 순서를 바꾸면 그대로 연출이 되는 한 모션. 화면은 03-talk-ui.js 가 만듦. 말풍선·날짜·읽음·키보드 모션으로 다시 쪼개지 않기(사용자 요청)
   줄 = {id, k 종류, w 0 나 1~9 상대, x 글, q 인용, st 1 처음부터 보임, tm 시각, r1 0 숫자 1 없음, …}. O.opt.talk 에 저장, 사진 칸은 tk_<id>, tk_<id>_1 … */
(function(){
const {O,lerp,E,S,IO,L,T,G,clip,rr,cir,shade,txt,tw,press,touch,cover,slot}=K,A=KK,I=IG,{W,KT,c01,opt,lb,lp,lu,seg,V,push,ty,kb,tp,tl}=I,{ink}=PH,{YL,ki,ib,nm,av,chat,card,sb,CD,CY0,CH,chats,TK,GK,LN}=A,last=()=>K.clips[K.clips.length-1];
/* [종류, 이름, 묶음] */
const KN=[['x','메시지','말'],['q','답장','말'],['m','@이름 부르기','말'],['p','사진','보내기'],['v','동영상','보내기'],['d','음성','보내기'],['f','파일','보내기'],['vo','투표','보내기'],['map','위치','보내기'],['con','연락처','보내기'],['cal','일정','보내기'],['day','날짜','구분·안내'],['nw','여기까지 읽음','구분·안내'],['in','들어옴·초대','구분·안내'],['out','나감','구분·안내'],['sys','안내 글','구분·안내'],['rd','읽음 (1 사라짐)','움직임'],['ku','키보드 올리기','움직임'],['kd','키보드 내리기','움직임'],['wt','잠깐 쉬기','움직임']],
 GR=()=>opt('rg')==='g',ed=s=>O.edit[s]!=null?O.edit[s]:s,isT=r=>r.k==='x'||r.k==='q'||r.k==='m',isM=r=>/^(x|q|m|p|v|d|f|vo|map|con|cal)$/.test(r.k),R=(id,k,w,x,o)=>Object.assign({id,k,w},x!=null?{x:ed(x)}:{},o);
/* 처음 대화. L 을 쓰면 수정 탭에 같은 글 칸이 또 생기므로 L2 로 */
const L2=(a,b)=>O.lang==='en'?b:a,DD=()=>L2('2026년 12월 24일 목요일','Thursday, December 24, 2026'),def=(g=GR())=>(g?[R('g0','day',0,DD(),{st:1}),R('g1','x',1,L2('이번 주말에 다들 뭐 해?','Any plans this weekend?'),{st:1}),R('g2','x',2,L2('나는 토요일에 시간 돼','I’m free on Saturday'),{st:1}),R('g3','x',2,L2('캠핑 갈 사람?','Anyone for camping?')),R('g4','x',0,L2('나 갈래!','I’m in!')),R('g5','x',3,L2('저도 갈게요','Me too')),R('g6','rd',0)]:[R('t0','day',0,DD(),{st:1}),R('t1','x',1,L2('오늘 저녁에 시간 돼?','Are you free tonight?'),{st:1}),R('t2','x',1,L2('역 앞에 새로 생긴 파스타집 가자','Let’s try the new pasta place'),{st:1}),R('t3','x',0,L2('좋아! 몇 시에 볼까?','Sure! What time?'),{st:1}),R('t4','x',1,L2('7시 어때?','How about 7?')),R('t5','x',0,L2('좋아 7시에 봐!','Great, see you at 7!')),R('t6','rd',0),R('t7','x',1,L2('이따 봐~','See you~'))]);
const rows=()=>Array.isArray((O.opt||{}).talk)?O.opt.talk:def(),who=r=>r.w?(GR()?r.w:1):0;
/* 알림에서 시작할 때 알림에 뜨는 줄: 내가 말하기 전에 상대가 처음 새로 보내는 것. 없으면 이미 보이는 상대의 마지막 것 */
function noti(l){let last=null;for(const r of l){if(!isM(r)||isT(r)&&!String(r.x||'').trim())continue;if(r.st){if(r.w)last=r}else{return r.w?r:last}}return last}
/* ── 시간표 ── */
const mem={},GAP={'':1,f:.6,s:1.700},mm=v=>{v=String(v).split(':');return v[0]*60+ +v[1]};
function plan(){const A0=rows(),key=JSON.stringify([A0,GR(),opt('tst'),opt('tty'),opt('tgp'),opt('ttm'),opt('rn'),O.lang]);if(mem.k===key)return mem.v;
 const g=GAP[opt('tgp')]||1,typ=opt('tty')!=='x',Q=A0.filter(r=>!isT(r)||String(r.x||'').trim()),X=[],U=[],nr=opt('tst')==='n'?noti(Q):null;let t=opt('tst')==='n'?2.600:opt('tst')==='l'?1.700:.6,up=0,hold=0,clk=mm(opt('ttm','')||'18:10'),pw=null,n=GR()?Math.round(+opt('rn')||4):2;const t0=t,N=[[-9,n]],qt={0:'',1:''};
 const key_=(a,v,tapd)=>U.push([a,v,tapd]);
 Q.forEach((r,i)=>{const e={r,w:who(r)},me=isM(r)&&!e.w,nx=Q.slice(i+1).find(z=>z.k!=='rd'&&z.k!=='wt');X.push(e);if(r.tm)clk=mm(r.tm);else if(isM(r)&&pw!=null&&pw!==e.w)clk++;if(isM(r))pw=e.w;e.clk=clk%1440;if(r.k==='q')e.q=String(r.q||'').trim()||qt[e.w?0:1];if(isT(r))qt[e.w?1:0]=(r.k==='m'?'@'+nm(+r.to||2)+' ':'')+r.x;
  if(r.st||r===nr){e.at=-9}else if(r.k==='ku'){if(!up){key_(t,1,1);up=1;t+=.6*g}hold=1}else if(r.k==='kd'){if(up){key_(t,-1,1);up=0;t+=.6*g}hold=0}else if(r.k==='wt')t+=+r.d||1;else if(r.k==='rd'){e.at=t;t+=.7*g}
  else if(me&&isT(r)&&typ){if(r.k==='q'){e.sw=t;t+=.55}if(!up){key_(t,1,r.k!=='q');up=1;t+=.5}if(r.k==='m'){e.a0=t;e.pk=t+.95;t+=1.200}const z=KY.strokes(r.x).length;e.rt=Math.min(15,Math.max(9,z/3.200));e.ty=t;e.send=ty(0,t,r.x,e.rt).end+.35;e.at=e.send+.03;t=e.at+.75*g;if(!hold&&!(nx&&isT(nx)&&!who(nx)&&!nx.st)){key_(e.at+.5,-1);up=0;t=e.at+Math.max(.95,1.100*g)}}
  else{e.at=t;const a=Q[i+1];if(r.k==='d'&&r.go!==0){e.play=t+.8;e.pe=e.play+Math.min(3,Math.max(1,(+r.d||6)*.45));t=e.pe+.3}else if(r.k==='vo'&&r.go!==0){e.t1=t+1;e.t2=t+1.900;t+=2.500}else if(r.k==='cal'&&r.go!==0){e.t1=t+1;t+=1.700}else if((r.k==='f'||r.k==='p'||r.k==='v')&&me){t+=1.700}else t+=(a&&isM(a)&&isM(r)&&who(a)===e.w?.85:1.100)*g}
  if(r.k==='in'||r.k==='out'){n=Math.max(1,n+(r.k==='in'?1:-1)*Math.max(1,String(r.x||'').split(/[,，]/).filter(s=>s.trim()).length));N.push([e.at,n])}});
 /* 읽음 숫자: [시각, 남은 사람] */
 const cn=v=>N.reduce((s,q)=>v>=q[0]?q[1]:s,N[0][1]);X.forEach((e,i)=>{if(!isM(e.r)||e.w)return;let left=e.r.r1===0?0:Math.max(1,cn(e.at)-1);const ev=[[-9,left]],sn={};X.slice(i+1).forEach(z=>{if(!left)return;if(z.r.k==='rd')while(left)ev.push([z.at+(ev.length-1)*.22,--left]);else if(isM(z.r)&&z.w&&!sn[z.w]){sn[z.w]=1;ev.push([Math.max(-9,z.at-.35),--left])}});e.rd=ev});
 const L1=X.filter(e=>e.at>0),z=Math.max(t0+.8,t-.4);mem.k=key;return mem.v={X,U,N,cn,nr,dur:z+.9,parts:[t0,z],t0:L1.length?Math.min(...L1.map(e=>e.at)):t0}}
/* ── 내용 ── */
const clkS=c=>{const h=Math.floor(c/60),m=String(c%60).padStart(2,'0'),z=h%12||12;return K.F((h<12?'오전 ':'오후 ')+z+':'+m,z+':'+m+(h<12?' AM':' PM'))},ids=r=>[...Array(r.k==='p'?Math.max(1,Math.min(10,+r.n||1)):1)].map((_,i)=>'tk_'+r.id+(i?'_'+i:'')),DP=[5,0,3,7,2,1,8,4,6,0];
function pics(r,up,t){const l=ids(r),im=l.map((k,i)=>slot(k,r.k==='v'?'동영상':'사진'+(l.length>1?' '+(i+1):''))),v=r.k==='v',h0=[...String(r.id)].reduce((s,c)=>s+c.charCodeAt(0),0),one=(i,x,y,w,h)=>lp(()=>im[i]?cover(im[i],x,y,w,h):K.quiet(()=>v?I.movie(0,x,y,w,h,0,t):K.pic(DP[(i+(r.id.length>2?h0:0))%10],x,y,w,h,0)));let w,h,cells;
 if(l.length===1){w=v?190:210;h=v?250:270;if(im[0]){const q=im[0].width/im[0].height;w=q>1?236:210;h=Math.max(110,Math.min(290,w/q));if(w/h<q*.98||w/h>q*1.020)w=Math.max(120,Math.min(236,h*q))}cells=[[0,0,w,h]]}else{const n=l.length,c=n===2||n===4?2:3,s=(236-(c-1)*3)/c,Rn=Math.ceil(n/c);w=236;h=Rn*s+(Rn-1)*3;cells=l.map((_,i)=>[i%c*(s+3),Math.floor(i/c)*(s+3),s,s])}
 return{w,h,nb:1,f:(x,y)=>{clip(x,y,w,h,16,()=>cells.forEach((q,i)=>one(i,x+q[0],y+q[1],q[2],q[3])));if(up<1)A.ringp(x+w/2,y+h/2,18,up);else if(v){A.play(x+w/2,y+h/2,22);const s=K.F(r.len||'0:12',r.len||'0:12'),b=tw(s,12,500)+18;lu(()=>rr(x+10,y+h-30,b,21,10.500,'rgba(20,20,22,.55)'));I.tm(s,x+10+b/2,y+h-15,12,500,W)}}}}
const list=s=>String(s||'').split(/[,，]/).map(z=>z.trim()).filter(Boolean),sir=l=>l.map(z=>K.F(z+'님',z)).join(', ');
const S1=(t,a,d,z)=>opt('tap')==='c'?(t>=a?1:0):S(t,a,d||.42,z||1);
function msg(e,t){const r=e.r,me=!e.w,m={me:me?1:0,u:e.w||1,tm:clkS(e.clk)},u=t-e.at,up=me&&e.at>0?E(t,e.at+.3,1.100):1;if(e.rd){let i=0;while(e.rd[i+1]&&t>=e.rd[i+1][0])i++;const q=e.rd[i];m.n=q[1]||1;m.rd=up<1?0:q[1]?1:e.rd.length>1?1-E(t,q[0],.12):0}
 if(isT(r)){m.s=r.x;if(r.k==='m'){m.at='@'+nm(+r.to||2);m.s=m.at+' '+r.x}if(r.k==='q')m.rp=[me?nm(e.qw||1):nm(0),e.q||' '];return m}m.s='';
 m.c=r.k==='p'||r.k==='v'?pics(r,up,t):r.k==='f'?CD.file({n:r.x,sz:r.sz,up:r.er&&up<1?Math.min(up,.62):up,fail:r.er&&up>=1}):r.k==='d'?CD.vo(e.play?c01((t-e.play)/(e.pe-e.play)):0,0,+r.d||6):r.k==='vo'?CD.vote({ti:r.x,l:list(r.l).map((s,i)=>[s,i?1:2]),k:E(t,e.at+.3,.5),on:e.t1?E(t,e.t1,.15):0,dn:e.t2?E(t,e.t2,.12):0}):r.k==='map'?CD.map({n:r.x}):r.k==='con'?CD.con({n:r.x}):CD.cal({ti:r.x,d:r.dt,p:r.pl,on:e.t1?E(t,e.t1,.15):0});if(r.k==='f'&&r.er&&up>=1&&me){m.fail=1;m.tm=' ';m.rd=0}return m}
function draw(t){const P=plan(),X=P.X,l=[],map=[];let up=0,s='',ps=0,on=0,sk=0,yk=null,bar=null,men=null;P.U.forEach(q=>{up+=q[1]*S(t,q[0],q[1]>0?.42:.38,1);if(t>q[0])on=q[1]>0?1:0});
 X.forEach((e,i)=>{const r=e.r;if(r.k==='q'&&!e.w){const p=X.slice(0,i).reverse().find(z=>isT(z.r)&&z.w);if(p){e.qw=p.w;e.of=p}}
  if(e.ty!=null){const a=e.a0!=null?e.a0:e.ty;if(t>=a&&t<e.send){yk=ty(t,e.ty,r.x,e.rt);s=yk.s;if(e.a0!=null){const n='@'+nm(+r.to||2);s=t<e.pk?'@':n+' '+s;if(t<a+.2)yk={h:{'@':1}}}}sk=Math.max(sk,E(t,a+.05,.12)-E(t,e.send,.12));ps=Math.max(ps,press(t,e.send-.13));if(e.a0!=null)men=[S(t,e.a0+.15,.36,1)-S(t,e.pk,.25,1),+r.to||2,press(t,e.pk-.13)]&&t>=e.a0&&t<e.pk+.4?[S(t,e.a0+.15,.36,1)-S(t,e.pk,.25,1),+r.to||2,press(t,e.pk-.13)]:men;if(e.sw!=null&&t>e.sw&&t<e.send+.3)bar=[c01(S(t,e.sw+.45,.4,1)-E(t,e.send,.15)),e]}
  if(e.at==null||t<e.at)return;const k=e.at<0?1:S1(t,e.at);if(r.k==='rd')return;const o={};if(r.k==='day')l.push([{day:K.F(r.x,r.x)},k]);else if(r.k==='nw')l.push([{nw:1},k]);else if(r.k==='sys')l.push([{sys:K.F(r.x,r.x)},k]);else if(r.k==='in'||r.k==='out'){const n=list(r.x),h=nm(e.w||0);l.push([{sys:r.k==='out'?K.F(sir(n)+'이 나갔습니다.',n.join(', ')+' left.'):r.jn?K.F(sir(n)+'이 들어왔습니다.',n.join(', ')+' joined.'):K.F(h+'님이 '+sir(n)+'을 초대했습니다.',h+' invited '+n.join(', ')+'.')},k])}else{e.m=msg(e,t);l.push([e.m,k,o])}map[i]=l.length-1;e.o=o});
 const d=bar&&bar[1].of&&bar[1].of.m?-58*(E(t,bar[1].sw,.3)-S(t,bar[1].sw+.35,.35,1)):0;if(d<-.5)bar[1].of.o.dx=d;
 const g=GR(),go=()=>{chat(l,Object.assign({k:up,s,on:on?(yk&&!yk.done?1:KY.blink(t,0)):0,sk,ps,lift:bar?56*bar[0]:0,over:(z,bt)=>{
   if(d<-3){const m=bar[1].of.m,x=m.x+m.w+26,y=m.y+m.h/2;lu(()=>G({a:c01(-d/50),s:c01(-d/45),x,y},()=>{cir(x,y,15,'rgba(255,255,255,.5)');ki('reply',x,y,17)}))}
   if(bar&&bar[0]>.01)G({a:bar[0],dy:(1-bar[0])*16},()=>{lb(()=>rr(12,bt-58,369,50,16,card()));lu(()=>rr(26,bt-47,3,28,1.500,YL));tl(K.F(nm(bar[1].qw||1)+'에게 답장','Reply to '+nm(bar[1].qw||1)),38,bt-37,13,700);tl(bar[1].q||' ',38,bt-19,13,400,sb(),'left',270);ib('x',359,bt-33,17,{c:sb()})});
   if(men&&men[0]>.01){const us=[1,2,3,4,5,6,7,8,9].filter(u=>u!==men[1]).slice(0,2);us.splice(1,0,men[1]);G({a:c01(men[0]),dy:(1-c01(men[0]))*16},()=>{lb(()=>shade(14,3,'rgba(0,0,0,.12)',()=>rr(12,bt-164,369,154,18,card())));us.forEach((u,i)=>{const Y=bt-160+i*49;if(i===1&&men[2]>0)lu(()=>G({a:.06*men[2]},()=>rr(18,Y,357,48,12,ink())));av(u,42,Y+24,16);tl(nm(u),68,Y+29.500,15.500,500)})})}}},g?{n:P.cn(t)}:{}));kb(up,yk||{h:{}})};
 if(opt('tst')==='n'&&t<2.300){fromNoti(t,P.nr,go)}
 else if(opt('tst')==='l'&&t<1.500){const n=g?1:0;push(S(t,.6,.5,1),()=>chats({r:{[n]:{p:press(t,.46),bk:1-E(t,.9,.15)}}}),go);tp(190,CY0+CH*n+34,t,.55)}else go();
 P.U.forEach(q=>{if(q[2])q[1]>0?tp(160,799,t,q[0]-.050):tp(100,260,t,q[0]-.050)});
 X.forEach(e=>{const m=e.m;if(e.send!=null)tp(357,KT-31,t,e.send-.050);if(e.pk!=null)tp(160,KT-54-87,t,e.pk-.050);if(e.sw!=null&&e.of&&e.of.m)touch(190+d*1.500,e.of.m.y+18,IO(t,e.sw-.1,e.sw+.4,.12));if(!m)return;if(e.play)tp(m.x+22,m.y+22,t,e.play-.050);if(e.r.k==='vo'&&e.t1){tp(m.x+110,m.y+82,t,e.t1-.050);tp(m.x+120,m.y+m.h-30,t,e.t2-.050)}if(e.r.k==='cal'&&e.t1)tp(m.x+64,m.y+138,t,e.t1-.050)});
 K.at('talk',X.filter(e=>e.at>0&&isM(e.r)).map(e=>[e.w?'a':'me',e.at]))}
/* 홈 화면에 알림이 내려옴 → 누르면 알림이 커지며 그 대화방이 열림 */
function fromNoti(t,r,go){const N=A.notif,a=.4,b=1.700,k=S(t,b,.48,1),u=c01(k),q=S(t,a,.5,.86),g=GR(),w=r&&r.w?(g?r.w:1):1;
 const body=!r?L2('7시 어때?','How about 7?'):isT(r)?r.x:r.k==='p'?K.F('사진을 보냈습니다.','Sent a photo.'):r.k==='v'?K.F('동영상을 보냈습니다.','Sent a video.'):r.k==='d'?K.F('음성메시지','Voice message'):r.x||'';
 const e=g?[[1,2,3],L('대학교 친구들','College friends'),nm(w)+': '+body]:[1,nm(1),body];
 if(u<.999)N.home();
 if(k<=.01)G({dy:-150*(1-q)},()=>G({s:1-.03*press(t,b-.13),x:196,y:91},()=>N.card(54,e,{op:1})));
 else clip(lerp(14,0,k),lerp(54,0,k),lerp(365,393,k),lerp(74,852,k),lerp(25,55,u),()=>{G({a:c01(u*2.200)},go);if(u<.4)G({a:1-u*2.500},()=>N.card(54,e,{op:1}))});
 I.bar(u>.6?null:W);tp(190,91,t,b-.050)}
/* 다른 대화방 모션도 같은 편집 칸으로 고친 대화를 그대로 보여 줌. 1:1 은 talk, 단톡은 gtalk. 고친 적이 없으면 null */
const still=g=>{const a=(O.opt||{})[g?'gtalk':'talk'];if(!Array.isArray(a)||!a.length)return null;let clk=1090,pw=null;const out=[],qt={0:'',1:''};
 a.forEach(r=>{const w=r.w?(g?r.w:1):0;if(r.tm)clk=mm(r.tm);else if(isM(r)&&pw!=null&&pw!==w)clk++;if(isM(r))pw=w;
  if(r.k==='day')out.push([{day:K.F(r.x,r.x)}]);else if(r.k==='nw')out.push([{nw:1}]);else if(r.k==='sys')out.push([{sys:K.F(r.x,r.x)}]);
  else if(r.k==='in'||r.k==='out'){const n=list(r.x);out.push([{sys:r.k==='out'?K.F(sir(n)+'이 나갔습니다.',n.join(', ')+' left.'):K.F(sir(n)+'이 들어왔습니다.',n.join(', ')+' joined.')}])}
  else if(isM(r)&&(!isT(r)||String(r.x||'').trim())){const e={r,w,clk:clk%1440,at:-9,q:String(r.q||'').trim()||qt[w?0:1],qw:g?1:0};if(isT(r))qt[w?1:0]=r.x;out.push([msg(e,99)])}});
 return out.length?out:null};
/* 고치기 전 편집 칸에 보이는 줄: 그 화면의 기본 대화 */
const from=g=>K.quiet(()=>(g?GK():TK())).map((m,i)=>{const id=(g?'gk':'tk')+i;if(m.day)return{id,k:'day',w:0,x:m.day,st:1};if(m.sys)return{id,k:'sys',w:0,x:m.sys,st:1};const h=/(\d+):(\d+)/.exec(m.tm||''),pm=/오후|PM/.test(m.tm||''),o={id,k:'x',w:m.me?0:(m.u||1),x:m.s||'',st:1};if(h)o.tm=String(+h[1]%12+(pm?12:0)).padStart(2,'0')+':'+h[2];return o}).filter(r=>r.k!=='x'||r.x);
KK.TKR={KN,noti,rows,def,isT,isM,GR,ids,still,from};
V(3,'ka-room-talk','채팅하기',6,'말풍선, 답장, 사진·파일·투표, 날짜, 읽음 1, 입력창과 키보드|더한 순서대로 하나씩 오고 감. 내 글은 키보드로 치고 보내고, 상대가 읽으면 1이 사라짐|대화방|나눈 대화',2,draw,{parts:[.6,5],opts:[Object.assign(seg('rg','대화방',[['','1:1'],['g','그룹']]),{re:1}),Object.assign(seg('tst','어디서 시작할까요',[['n','알림에서'],['l','채팅 목록에서'],['','대화방에서']]),{re:1}),{k:'talk',n:'채팅 연출 (위에서부터 차례대로)',type:'ui',ui:(v,save,h)=>KK.TKR.ui(v,save,h)},seg('tap','대화가 나타나는 방식',[['','올라오며 (기존 방식)'],['c','하드 컷 (바로)']]),seg('tty','내가 글 보낼 때',[['','치는 모습 보이기'],['x','바로 보내기']]),seg('tgp','사이 간격',[['f','짧게'],['','보통'],['s','길게']]),{k:'ttm',n:'처음 시각',type:'time',v:'18:10'},{k:'rn',n:'대화방 인원',type:'range',min:3,max:100,v:4,int:1,unit:'명'}]});
const c=last();K.talk.vary(c,plan);c.shown=()=>c.opts.filter(q=>q.k!=='rn'||GR());
/* 줄에 적은 글은 문구 칸에 또 나오지 않게 함 */
c.mine=s=>{const z=x=>String(x||'').replace(/\s/g,''),v=z(s),l=[];rows().forEach(r=>['x','q','l','sz','dt','pl','len'].forEach(k=>r[k]&&l.push(z(r[k]))));return!!v&&l.some(x=>x.indexOf(v)>=0||v.length>1&&x.indexOf(v.slice(0,-1))>=0)};
})();

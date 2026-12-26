/* 트위치 전체 화면과 그 위의 채팅 (TWF). 재생기 묶음(.t-stg)을 새로 만들지 않고 그대로 크게 펴므로 영상이 끊기지 않음 */
window.TWF=function(X,R,S,A,B){
const{ic,b}=X,{$,$$,keep,sheet}=R,Z=B.Z,PC=!!window.CTPC,doc=document,root=doc.documentElement,app=$('#app');
/* 예전에 저장한 값에도 새 설정 칸을 채워 둠. ov 전체 화면 채팅, al 후원·구독 알림 */
B.fill=()=>{S.ov=Object.assign({on:1,op:55,z:0,h:2,x:1,y:1},S.ov);S.al=Object.assign({on:1,sub:1,fx:1,msg:1,vol:50,sec:5},S.al);S.cs=S.cs||{ts:0,z:0,bg:1};S.sns=S.sns||{}};B.fill();
/* 화면을 다시 그려도 재생기 묶음은 원래 것을 다시 끼움(전체 화면·채팅·알림이 그대로 이어짐) */
B.keepS=(e,f)=>{const o=$('.t-stg[data-k0]:not(.pv)',e),a=doc.activeElement,q=a&&o&&o.contains(a)&&/TEXTAREA|INPUT/.test(a.tagName)?a:null,m=o&&$('[data-chat]',o),y=m&&m._e===false?m.scrollTop:-1;f();const n=$('.t-stg[data-k0]:not(.pv)',e);if(!o)return;if(!n||n.dataset.k0!==o.dataset.k0){if(Z.fs===o)setTimeout(leave);return}$('.t-ct',o).innerHTML=$('.t-ct',n).innerHTML;icn(o);n.replaceWith(o);if(m)m.scrollTop=y<0?1e9:y;if(q)q.focus({preventScroll:true})};
const stg=()=>$$('.t-stg[data-k0]:not(.pv)').pop(),key=e=>e.dataset.k0.split('|'),
/* 채팅 상자: 열림 여부(S.ov.on)는 전체 화면 여부(Z.fs)와 따로 저장 */
box=()=>{const e=Z.fs;if(!e)return;const w=$('.t-ovw',e),[k]=key(e),on=S.ov.on&&k!=='clip',c=$('.t-ov',w);e.classList.toggle('oc',!!on);if(on&&!c){w.innerHTML=`<section class="t-ov" aria-label="채팅"><header class="t-ovh"><i></i><b>${k==='live'?'채팅':'지난 채팅'}</b>${b('tos',ic('sliders-horizontal',18),{l:'채팅 모양'})}${b('tot',ic('x',18),{l:'채팅 닫기'})}</header>${B.chat(e.dataset.u,{ov:1,vod:k==='video'})}</section>`;B.down()}else if(!on)w.innerHTML='';look();icn(e)},
icn=e=>{const f=Z.fs===e,on=S.ov.on;$$('.tot',e).forEach(q=>{q.innerHTML=ic(on?'chat-circle-slash':'chat-circle',22);q.setAttribute('aria-label',on?'채팅 숨기기':'채팅 보기')});$$('.tpf',e).forEach(q=>{q.innerHTML=ic(f?'corners-in':'corners-out',22);q.setAttribute('aria-label',f?'전체 화면 끝내기':'전체 화면')})},
look=()=>{const c=Z.fs&&$('.t-ov',Z.fs),o=S.ov;/* 알림은 채팅 상자를 피해 남은 자리 가운데에 뜸 */if(Z.fs)Z.fs.dataset.s=!c?'':o.x>.6?'r':o.x<.4?'l':'';if(!c)return;c.style.setProperty('--ox',o.x);c.style.setProperty('--oy',o.y);c.style.setProperty('--oh',[46,64,88][o.h]+'%');c.style.setProperty('--op',o.op/100);const h=$('.t-ch',c);h.className=h.className.replace(/ z\d/,' z'+o.z)};
/* 눕히기: 세로로 든 폰(과 폰 미리보기)에서는 돌려서 채우고, 글을 쓰는 동안은 키보드에 맞춰 바로 세움 */
let typ=0;const size=()=>{root.style.setProperty('--fw',app.clientWidth+'px');root.style.setProperty('--fh',app.clientHeight+'px')},
lan=()=>!PC&&doc.body.classList.contains('lan'),mood=()=>{const f=!!Z.fs;size();app.classList.toggle('fsa',f);app.classList.toggle('typ',f&&!PC&&!lan()&&!!typ);app.classList.toggle('rot',f&&!PC&&!lan()&&!typ)};new ResizeObserver(size).observe(app);
let lay=null,nat=0;const enter=()=>{const e=stg();if(!e||Z.fs)return;Z.fs=e;typ=0;e.classList.add('fs');mood();box();
 lay={k:'fs',cls:'fs',keep:1,el:doc.createElement('i'),end:()=>{lay=null;leave()}};if(!PC){R.L.push(lay);history.pushState({d:R.L.length},'')}
 const q=root.requestFullscreen;if(q&&(PC||doc.body.classList.contains('mob')))q.call(root).then(()=>{nat=1;if(!PC&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}).catch(()=>{})},
leave=()=>{const e=Z.fs;if(!e)return;Z.fs=0;typ=0;e.classList.remove('fs','oc');$('.t-ovw',e).innerHTML='';icn(e);mood();if(lay&&R.L.includes(lay)){const n=R.L.length-R.L.indexOf(lay);lay.end=0;lay=null;R.back(n)}lay=null;if(doc.fullscreenElement)doc.exitFullscreen().catch(()=>{});nat=0;B.down();B.now()};
B.full=()=>Z.fs?leave():enter();B.fsx=leave;
doc.addEventListener('fullscreenchange',()=>{if(!doc.fullscreenElement&&nat){nat=0;leave()}});
if(PC)doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&Z.fs&&!R.L.length&&!$('.ask')&&!$('#pop.in')){e.stopImmediatePropagation();leave()}else if(e.key==='c'&&Z.fs&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(e.target.tagName))A.tot()},true);
app.addEventListener('focusin',e=>{if(Z.fs&&/TEXTAREA|INPUT/.test(e.target.tagName)&&!/range|checkbox/.test(e.target.type)){typ=1;mood()}});app.addEventListener('focusout',()=>setTimeout(()=>{const a=doc.activeElement;if(typ&&!(a&&/TEXTAREA|INPUT/.test(a.tagName)&&a.type!=='range')){typ=0;mood()}},60));
/* 폰을 진짜로 눕히면 화면을 다 쓰고, 방송을 보던 중이면 저절로 전체 화면 */
if(!PC&&matchMedia('(pointer:coarse)').matches){let au=0;const vv=window.visualViewport,vh=()=>{if(lan())root.style.setProperty('--vh',(vv?vv.height:innerHeight)+'px')};vv&&vv.addEventListener('resize',()=>setTimeout(vh));const f=()=>{const t=doc.activeElement;/* 키보드 때문에 낮아진 것은 눕힌 것이 아님 */if(t&&t.tagName==='TEXTAREA'&&!doc.body.classList.contains('lan'))return;const l=innerWidth>innerHeight&&innerWidth<1000&&Math.min(screen.width,screen.height)<560,b0=doc.body.classList,was=b0.contains('lan');if(l){b0.add('mob','lan');root.style.setProperty('--k',1);vh();if(!was&&stg()&&!Z.fs&&R.L.length&&R.L[R.L.length-1].cls==='t-wt'){enter();au=1}}else if(was){b0.remove('lan');if(au&&Z.fs)leave();au=0}mood()};addEventListener('resize',()=>setTimeout(f));setTimeout(f)}
/* 채팅 상자 옮기기: 위쪽 손잡이를 끎. 돌린 화면에서는 끄는 방향도 돌려서 셈 */
let g=null;doc.addEventListener('pointerdown',e=>{const h=e.target.closest('.t-ovh');if(!h||e.target.closest('button')||app.classList.contains('typ'))return;const c=h.parentNode,p=c.parentNode;g={x:e.clientX,y:e.clientY,a:S.ov.x,b:S.ov.y,w:p.clientWidth-c.offsetWidth,h:p.clientHeight-c.offsetHeight,k:PC||lan()?1:app.getBoundingClientRect().width/app.clientWidth,c};c.classList.add('dg');h.setPointerCapture&&h.setPointerCapture(e.pointerId)});
doc.addEventListener('pointermove',e=>{if(!g)return;let x=(e.clientX-g.x)/g.k,y=(e.clientY-g.y)/g.k;if(app.classList.contains('rot'))[x,y]=[y,-x];const c=v=>Math.max(0,Math.min(1,v));S.ov.x=g.w>0?c(g.a+x/g.w):g.a;S.ov.y=g.h>0?c(g.b+y/g.h):g.b;look()});['pointerup','pointercancel'].forEach(n=>doc.addEventListener(n,()=>{if(g){g.c.classList.remove('dg');g=null;keep()}}));
/* 채팅 모양 고치기 */
const seg=(a,l,v)=>`<div class="t-sg">${l.map((q,i)=>b(a,q,{v:i,c:+v===i?'on':''})).join('')}</div>`;
A.tot=()=>{S.ov.on=S.ov.on?0:1;keep();box();if($('.t-osd'))R.re()};
A.tos=()=>sheet('t-dg t-osd',e=>{const o=S.ov;e.innerHTML=`<i class="gr"></i><h3>전체 화면 채팅</h3><div class="t-li"><span><b>채팅 보기</b></span>${X.sw('tot','',!!o.on)}</div><label class="t-rl">배경 진하기 <input type="range" data-ov="op" min="0" max="95" value="${o.op}" style="--v:${o.op/.95}%"><b>${o.op}%</b></label><h4>글자 크기</h4>${seg('toz',['보통','크게','아주 크게'],o.z)}<h4>상자 높이</h4>${seg('toh',['낮게','보통','높게'],o.h)}<h4>자리</h4>${seg('tox',['왼쪽','가운데','오른쪽'],Math.round(o.x*2))}<p class="t-fn">채팅 맨 위를 끌어서 원하는 자리로 옮길 수도 있어요.</p>`});
Object.assign(A,{toz:i=>{S.ov.z=+i;keep();look();R.re()},toh:i=>{S.ov.h=+i;keep();look();R.re()},tox:i=>{S.ov.x=i/2;keep();look();R.re()}});
doc.addEventListener('input',e=>{const t=e.target;if(t.dataset.ov){S.ov[t.dataset.ov]=+t.value;t.style.setProperty('--v',t.value/t.max*100+'%');t.nextElementSibling.textContent=t.value+'%';look();keep()}});
/* 채널·카테고리로 옮길 때는 먼저 전체 화면을 끝냄 */
B.gofs=()=>['chan','cat','search','watch','video','clip','dash','live','home'].forEach(n=>{let f=B.go[n];Object.defineProperty(B.go,n,{configurable:true,get:()=>v=>{if(!Z.fs)return f(v);leave();setTimeout(()=>f(v),PC?0:60)},set:v=>f=v})});
};

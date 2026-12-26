/* 채팅. 메시지 하나는 언제나 한 행. 방송마다 따로 모아 두고, 보고 있는 동안 샘플 시청자가 말함 */
(function(){
const{html,Ic}=AF,{useState,useRef,useEffect,useLayoutEffect}=React,R={};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
AF.room=l=>R[l]||(R[l]={m:[],n:0,fx:[],on:new Set()});
AF.push=(l,o)=>{const r=AF.room(l);r.m.push(Object.assign({i:++r.n},o));if(r.m.length>250)r.m.splice(0,r.m.length-250);r.on.forEach(f=>f())};
const talk=(l,w)=>{const s=AF.S(),u=rnd(AF.US.filter(x=>!s.hide.includes(x.id)))||AF.US[0];const c=w.c;if(Math.random()<.07)return AF.push(l,{k:'c',u:w.id,n:w.n,b:'bj',x:rnd(AF.BS)});if(Math.random()<.035){const n=rnd([10,10,30,50,100,100,300]);return AF.gift(l,w,u,n,Math.random()<.5?rnd(AF.BM):'')}AF.push(l,{k:'c',u:u.id,n:u.n,b:u.k,x:Math.random()<.45?rnd(AF.TK[c]||AF.TK.all):rnd(AF.TK.all)})};
/* 방에 들어감. 나갈 때 돌려받은 함수를 부름 */
AF.join=(l,w)=>{const r=AF.room(l),me=AF.S().me;if(!r.m.length){AF.push(l,{k:'s',x:`${me?me.n+'('+me.id+')':'손님'} 님이 대화에 참여하였습니다. 아프리카TV에서 즐거운 채팅 되시길 바랍니다.`});if(!w.me)for(let i=0;i<8;i++)talk(l,w)}if(w.me){AF.push(l,{k:'s',x:'방송을 시작했습니다. 샘플 시청자가 곧 들어옵니다.'})}let t;const go=()=>{t=setTimeout(()=>{if(!document.hidden)talk(l,w);go()},500+Math.random()*1900)};go();return()=>clearTimeout(t)};
/* 별풍선 보내기: 채팅 한 행 + 화면 효과. 같은 사람이 12초 안에 또 보내면 연속 */
AF.gift=(l,w,u,n,x)=>{const r=AF.room(l),p=r.last,now=Date.now(),co=p&&p.u===u.id&&now-p.t<12e3?p.co+1:1;r.last={u:u.id,t:now,co};AF.push(l,{k:'b',u:u.id,n:u.n,c:n,x,co});r.fx.push({i:Math.random(),n:u.n,u:u.id,c:n,x,co});r.on.forEach(f=>f());if(Math.random()<.8||u.me)setTimeout(()=>AF.push(l,{k:'c',u:w.id,n:w.n,b:'bj',x:`${u.n} 님 별풍선 ${AF.num(n)}개 감사합니다!!`}),1500)};
AF.send=(l,w,n,x)=>{const s=AF.S(),had=s.don[w.id]||0,u={id:s.me.id,n:s.me.n,me:1};AF.set(s=>{s.bal-=n;s.don[w.id]=had+n;s.hist=[{b:w.id,c:n,x,t:Date.now()}].concat(s.hist);if(!s.fan[w.id])s.fan[w.id]=0;s.fan[w.id]+=n});if(l){AF.gift(l,w,u,n,x);if(!had)AF.push(l,{k:'f',x:`${u.n} 님이 ${w.n} 님의 ${AF.num(w.fan+1)}번째 팬클럽 회원이 되셨습니다.`});const k=AF.rank(w.id).findIndex(q=>q.me)+1;if(k===1)AF.push(l,{k:'f',x:`${u.n} 님이 별풍선 랭킹 1위가 되셨습니다!`})}};
AF.sticker=(l,w,n)=>{const s=AF.S();if(s.stk<n)return AF.say('스티커','스티커가 모자랍니다.');AF.set(s=>{s.stk-=n});AF.push(l,{k:'t',n:s.me.n,u:s.me.id,c:n})};
const BD={bj:['BJ','bj'],m:['매니저','mg'],h:['열혈','hot'],f:['팬','fan'],s:['구독','sub'],me:['나','me']};
const mine=w=>{const s=AF.S(),o=[];if(s.sub.includes(w))o.push('s');if(s.fan[w])o.push(AF.rank(w).findIndex(q=>q.me)<20&&s.fan[w]>=500?'h':'f');return o};
const Bdg=({k})=>{const q=BD[k];return q?html`<i class=${'a-bd '+q[1]}>${q[0]}</i>`:null};AF.Bdg=Bdg;
const Row=React.memo(({m,w,id})=>{if(m.k==='s'||m.k==='f')return html`<p class=${'a-cr '+(m.k==='f'?'fan':'sys')}>${m.x}</p>`;
if(m.k==='b')return html`<p class="a-cr bal" style=${{'--t':AF.tier(m.c)[0]}}><${AF.Bal} n=${m.c} z=${30}/><span><b>${m.n}</b><small>(${m.u})</small> 님<br/><strong>별풍선 ${AF.num(m.c)}개</strong>를 선물하셨습니다.${m.co>1?html`<em>${m.co}연속!</em>`:null}${m.x?html`<q>${m.x}</q>`:null}</span></p>`;
if(m.k==='t')return html`<p class="a-cr stk"><i>S</i><span><b>${m.n}</b> 님이 스티커 ${m.c}개를 선물하셨습니다.</span></p>`;
return html`<p class=${'a-cr '+(m.b||'')}>${(m.bs||[m.b]).map(k=>html`<${Bdg} key=${k} k=${k}/>`)}<button type="button" class="n" onClick=${()=>AF.open('user',{u:m.u,n:m.n,w:w.id})}>${m.n}${id?html`<small>(${m.u})</small>`:null}</button><span class="x">${m.x}</span></p>`});
const EM=['ㅋㅋㅋ','하트','박수','오열','깜짝','최고','ㅠㅠ','안녕'];
/* o: {l, w, foot(아래 칸 왼쪽 단추), over(영상 위에 얹힘)} */
AF.Chat=({l,w,over,compact})=>{const S=AF.useS(),[,re]=useState(0),box=useRef(),stick=useRef(true),[jump,sj]=useState(0),[em,sem]=useState(0),[x,sx]=useState(''),r=AF.room(l);
useEffect(()=>{const f=()=>re(n=>n+1);r.on.add(f);return()=>r.on.delete(f)},[l]);
useLayoutEffect(()=>{const b=box.current;if(b&&stick.current)b.scrollTop=b.scrollHeight;else if(b&&r.m.length)sj(r.m.length?1:0)},[r.n,S.set.fs,S.set.ch,S.set.cw]);
useEffect(()=>{const b=box.current;if(!b||!window.ResizeObserver)return;const o=new ResizeObserver(()=>{if(stick.current)b.scrollTop=b.scrollHeight});o.observe(b);return()=>o.disconnect()},[]);
const sc=e=>{const b=e.target,a=b.scrollHeight-b.scrollTop-b.clientHeight<40;stick.current=a;if(a&&jump)sj(0)},send=v=>AF.login(()=>{const t=(v||x).trim();if(!t)return;stick.current=true;const me=AF.S().me;AF.push(l,{k:'c',u:me.id,n:me.n,b:w.me?'bj':'',bs:w.me?['bj']:mine(w.id),x:t});if(!v)sx('');sem(0)});
return html`<div class=${'a-chat '+(over?'over ':'')+(compact?'cmp':'')} style=${{'--fs':S.set.fs+'px'}}><div class="ls" ref=${box} onScroll=${sc}><div class="sp"></div>${r.m.filter(m=>!S.hide.includes(m.u)).map(m=>html`<${Row} key=${m.i} m=${m} w=${w} id=${S.set.id}/>`)}</div>
${jump?html`<button type="button" class="jp" onClick=${()=>{stick.current=true;const b=box.current;b.scrollTop=b.scrollHeight;sj(0)}}>새 채팅 보기 <${Ic} n="down" z=${13}/></button>`:null}
${em?html`<div class="em">${EM.map(e=>html`<button type="button" key=${e} onClick=${()=>send('('+e+')')}>${e}</button>`)}</div>`:null}
<form onSubmit=${e=>{e.preventDefault();send()}}><button type="button" class="ic" aria-label="이모티콘" onClick=${()=>sem(em?0:1)}><${Ic} n="smile" z=${22}/></button><input value=${x} onChange=${e=>sx(e.target.value)} placeholder=${S.me?'채팅을 입력하세요':'로그인 후 채팅에 참여할 수 있습니다'} aria-label="채팅" maxlength="100" enterkeyhint="send" onFocus=${()=>{if(!S.me){document.activeElement.blur();AF.login()}}}/><button type="submit" class="go">보내기</button>${w.me?null:html`<button type="button" class="ic st" aria-label="스티커" onClick=${()=>AF.login(()=>AF.open('stk',{l,w}))}>S</button><button type="button" class="ic bl" aria-label="별풍선" onClick=${()=>AF.login(()=>AF.open('gift',{l,w}))}><${AF.Bal} n=${100} z=${20}/></button>`}</form></div>`};
/* 영상 위 별풍선 효과: 한 번에 하나씩 */
AF.Fx=({l})=>{const[c,sc]=useState(null),r=AF.room(l);useEffect(()=>{let t,b=0;const go=()=>{if(b||!r.fx.length)return;b=1;const q=r.fx.shift();sc(q);t=setTimeout(()=>{sc(null);t=setTimeout(()=>{b=0;go()},250)},q.c>=1000?6000:4200)};r.on.add(go);go();return()=>{r.on.delete(go);clearTimeout(t)}},[l]);if(!c)return null;const k=c.c>=1000?12:c.c>=100?7:3;
return html`<div class="a-fx" key=${c.i}><div class="up">${Array.from({length:k},(_,i)=>html`<span key=${i} style=${{left:8+i*84/k+'%',animationDelay:(i*37%10)/10+'s'}}><${AF.Bal} n=${c.c} z=${26}/></span>`)}</div><div class="m"><${AF.Bal} n=${c.c} z=${64}/><b class="c">${AF.num(c.c)}</b><p><b>${c.n}</b> 님이<br/>별풍선 <em>${AF.num(c.c)}개</em>를 선물!${c.co>1?html`<i>${c.co}연속</i>`:null}</p>${c.x?html`<q>${c.x}</q>`:null}</div></div>`};
AF.Rank=({b,n})=>{AF.useS();return html`<ol class="a-rk">${AF.rank(b).slice(0,n||10).map((q,i)=>html`<li key=${q.u+i} class=${q.me?'me':''}><i class=${i<3?'t':''}>${i+1}</i><b>${q.n}</b><small>${q.u}</small>${i===0?html`<u>회장</u>`:i<20?html`<u class="h">열혈</u>`:null}<span><${AF.Bal} n=${q.c} z=${11}/>${AF.num(q.c)}</span></li>`)}</ol>`};
})();

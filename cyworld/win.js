/* 떠 있는 작은 창(CW.open)과 여러 화면이 같이 쓰는 조각. 싸이월드는 세부 기능이 모두 팝업 창이다 */
(function(){
const X=IE,W=CW,D=CYD,{esc,$,$$}=X,WN=[];let Z=30;
/* o: t 제목(또는 함수) w h, d() 내용, f(칸) 붙은 뒤, x() 닫힐 때 */
W.open=(k,o)=>{let w=WN.find(w=>w.k===k);if(!w){w={k,o,e:document.createElement('section')};w.e.className='cw w-'+k;w.e.setAttribute('role','dialog');w.e.innerHTML='<div class="ti"><b></b>'+(o.mm?'<button data-a="cwm|'+k+'" class="mn0" aria-label="최소화"><u></u></button><button class="mx0" disabled aria-label="최대화"><u></u></button>':'')+'<button data-a="cwx|'+k+'" class="x" aria-label="닫기"><u></u></button></div><div class="cb"></div>';document.body.append(w.e);const n=WN.length,W0=innerWidth,H0=innerHeight;w.e.style.width=o.w+6+'px';w.e.style.height=o.h+32+'px';w.e.style.left=Math.max(4,(W0-o.w)/2+(k==='hp'?0:n*16))+'px';w.e.style.top=Math.max(4,(H0-o.h-32)/2+(k==='hp'?6:n*10))+'px';WN.push(w);drag(w);w.e.addEventListener('pointerdown',()=>up(w),true)}w.o=o;up(w);draw(w);return w};
const up=w=>{w.e.style.zIndex=++Z;if(Z>74){WN.sort((a,b)=>a.e.style.zIndex-b.e.style.zIndex).forEach((v,i)=>v.e.style.zIndex=30+i);Z=30+WN.length}};
const draw=(w,keep)=>{const c=$('.cb',w.e),S=$$('[data-sc]',c).map(e=>[e.dataset.sc,e.scrollTop]);$('.ti b',w.e).textContent=(typeof w.o.t==='function'?w.o.t():w.o.t)+(w.o.ie===0?'':' - Microsoft Internet Explorer');c.innerHTML=w.o.d();if(keep)S.forEach(s=>{const e=$(`[data-sc="${s[0]}"]`,c);if(e)e.scrollTop=s[1]});w.o.f&&w.o.f(c,w)};
const drag=w=>{const t=$('.ti',w.e);t.onpointerdown=e=>{if(e.target.closest('button'))return;const x=e.clientX-w.e.offsetLeft,y=e.clientY-w.e.offsetTop;t.setPointerCapture(e.pointerId);t.onpointermove=m=>{w.e.style.left=Math.max(60-w.e.offsetWidth,Math.min(innerWidth-60,m.clientX-x))+'px';w.e.style.top=Math.max(0,Math.min(innerHeight-28,m.clientY-y))+'px'};t.onpointerup=t.onpointercancel=()=>t.onpointermove=null}};
W.win=k=>WN.find(w=>w.k===k);W.close=k=>{const i=WN.findIndex(w=>w.k===k);if(i<0)return;const w=WN[i];WN.splice(i,1);w.o.x&&w.o.x();w.e.remove()};W.closeAll=()=>[...WN].forEach(w=>W.close(w.k));
/* 다시 그리기. soft: 글 쓰는 중인 창은 건드리지 않는다(저절로 온 소식) */
const busy=e=>$$('input,textarea',e).some(i=>!['checkbox','radio','hidden','file','range'].includes(i.type)&&i.value!==i.defaultValue)||e.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
W.re=soft=>{WN.forEach(w=>{if(!(soft&&(w.o.hold||busy(w.e))))draw(w,1)});if(!(soft&&busy($('#ieP'))))X.paint()};W.one=k=>{const w=W.win(k);w&&draw(w,1)};
X.A.cwx=k=>W.close(k);X.A.cwm=k=>W.win(k).e.classList.toggle('mini');
/* 조각 */
W.b=(s,a,c)=>`<button type="button" class="bt ${c||''}" data-a="${a}">${s}</button>`;W.sb=(s,c)=>`<button class="bt ${c||''}">${s}</button>`;
W.who=(u,c)=>{const h=W.h(u),i=X.S.in&&W.il(X.S.in,u);return h?`<a href="#" class="who ${c||''}" data-a="who|${u}">${esc(h.n)}</a>${i?`<i class="ilm">(${esc(i.nk)})</i>`:''}`:'떠난 사람'};
W.nn=(t,h)=>W.nw(t)?'<b class="nn">N</b>':'';W.pg=(n,p,a)=>n<2?'':`<p class="pgs">${p>0?`<a href="#" data-a="${a}${p-1}">◀</a>`:''}${[...Array(n)].map((_,i)=>i===p?`<b>${i+1}</b>`:`<a href="#" data-a="${a}${i}">${i+1}</a>`).join('')}${p<n-1?`<a href="#" data-a="${a}${p+1}">▶</a>`:''}</p>`;
W.ops=(n,v)=>`<select name="${n}" class="ops">${Object.keys(D.OP).map(k=>`<option value="${k}" ${k===v?'selected':''}>${D.OP[k]}</option>`).join('')}</select>`;
W.sel=(n,L,v,a)=>`<select name="${n}" ${a?`data-a="${a}"`:''}>${L.map(l=>{const[k,t]=Array.isArray(l)?l:[l,l];return `<option value="${esc(k)}" ${k===v?'selected':''}>${esc(t)}</option>`}).join('')}</select>`;
W.br=s=>esc(s).replace(/\n/g,'<br>');W.lock='<b class="lk0" title="비밀">비밀</b>';W.opm=o=>o==='il'?'<b class="lk0 i">일촌</b>':o==='me'?W.lock:'';
W.need=()=>{if(X.S.in)return 1;X.alert('로그인을 하셔야 이용할 수 있습니다.','싸이월드');return 0};
/* 댓글 묶음. P 글, h 홈피, k 갈래(pt·bd·gb), 답글은 re */
W.cms=(P,h,k,cls)=>{const me=X.S.in,L=P.cm||P.c||[],row=(c,l)=>`<li class="${l?'re':''}">${l?'└ ':''}${W.who(c.u)} : ${W.br(c.x)} <small>${X.dt(c.t,'d').slice(2).replace(/-/g,'.')} ${X.dt(c.t,'h')}</small>${W.nn(c.t)}${me&&!l&&k==='bd'?`<a href="#" data-a="cmr|${c.id}">답글</a>`:''}${c.u===me||h.id===me?`<a href="#" class="xx" data-a="cmx|${k}|${h.id}|${P.id}|${c.id}" title="삭제">×</a>`:''}</li>`+L.filter(q=>q.re===c.id).map(q=>row(q,1)).join('');return `<div class="cms ${cls||''}"><ul>${L.filter(c=>!c.re).map(c=>row(c)).join('')}</ul>${me?`<form data-s="cmS" class="cmf"><input type="hidden" name="k" value="${k}|${h.id}|${P.id}"><input type="hidden" name="re"><label>댓글</label><input name="x" maxlength="120" autocomplete="off">${W.sb('확인')}</form>`:''}</div>`};
const find=(k,id,p)=>(k==='gb'?W.h(id).gb:W.h(id)[k]).find(q=>q.id===p);W.find=find;const cl=(k,P)=>k==='gb'?P.c:P.cm;
X.F.cmS=(o,f)=>{const x=o.x.trim();if(!x||!W.need())return;const[k,id,p]=o.k.split('|'),P=find(k,id,p);if(!P)return X.alert('지워진 글입니다.','싸이월드');cl(k,P).push({id:X.id(),u:X.S.in,x,t:Date.now(),...(o.re?{re:o.re}:{})});W.pat(id,'cm',{s:P.s||P.x.split('\n')[0],r:[k,p]});W.sv();f.x.value='';W.re();W.sim&&W.sim('cm',id,k,p)};
X.A.cmx=s=>{const[k,id,p,c]=s.split('|');X.confirm('댓글을 삭제하시겠습니까?',()=>{const P=find(k,id,p),L=cl(k,P);L.splice(0,L.length,...L.filter(q=>q.id!==c&&q.re!==c));W.sv();W.re()},'싸이월드')};
X.A.cmr=(c,e)=>{const f=$('.cmf',e.closest('.cms'));f.re.value=f.re.value===c?'':c;$('label',f).textContent=f.re.value?'└ 답글':'댓글';f.x.focus()};
/* 이름을 누르면 뜨는 차림 */
X.A.who=(u,e,ev)=>{const me=X.S.in,i=me&&W.il(me,u),L=[['미니홈피 가기',()=>W.go(u)]];if(me&&u!==me){L.push(['쪽지 보내기',()=>W.note(u)]);L.push(i?['일촌명 바꾸기',()=>W.ilE(u)]:['일촌 신청',()=>W.ask(u)])}X.menu(L,ev.clientX,ev.clientY)};
X.A.go=u=>W.go(u);X.A.note=u=>W.need()&&W.note(u);X.A.ask=u=>W.need()&&W.ask(u);
/* 사진 고르기 */
W.pick=()=>new Promise(y=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>i.files[0]?W.put(i.files[0]).then(y,()=>X.alert('그림 파일을 열 수 없습니다.','싸이월드')):0;i.click()});
})();

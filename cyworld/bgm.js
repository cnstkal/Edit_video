/* 배경음악 재생기. 소리는 ../soundcloud/a 에 있는 직접 만든 샘플. 첫 누름 뒤에만 소리가 난다 */
(function(){
const X=IE,W=CW,D=CYD,{A,$}=X,a=new Audio(),B=W.bg={};let L=[],i=0,want=0,ts='',own='';a.preload='none';
const set=(k,go)=>{const b=D.BG[k];a.src='../soundcloud/a/'+b[2]+'.mp3';a.playbackRate=b[3];a.volume=X.S.vo==null?.5:X.S.vo;if(go)a.play().catch(()=>0)};
B.enter=(id,keep)=>{const h=W.h(id);if(!h)return;if(keep&&own===id&&L[i]&&h.bgm.includes(L[i])&&!a.paused){const c=L[i];L=[...h.bgm];i=L.indexOf(c);return B.tick(1)}own=id;L=[...h.bgm];i=0;ts='';a.pause();if(L.length){want=1;set(L[0],1)}B.tick(1)};
B.leave=()=>{a.pause();want=0;own=''};B.tst=()=>{if(ts){ts='';a.pause();if(want&&L[i])set(L[i],1)}};A.bgT=k=>{if(ts===k)return B.tst();ts=k;set(k,1)};
/* 자동 재생이 막히면 첫 누름에서 */
addEventListener('pointerup',()=>{if(want&&a.paused&&a.src&&!ts&&own)a.play().catch(()=>0)},true);
B.html=()=>`<img class="px" width="14" height="14" alt="" src="${PX.url('nt',()=>{const b=PX.new(14,14);b.r(5,2,1,8,'#fff').r(11,1,1,8,'#fff').r(5,1,7,2,'#fff').e(4,10,1.600,1.200,'#fff').e(10,9,1.600,1.200,'#fff');return b.cv()})}"><span class="bt0"><i></i></span><button data-a="bp|p" title="이전 노래">|◀</button><button data-a="bp|y" class="y" title="재생">▶</button><button data-a="bp|n" title="다음 노래">▶|</button><input type="range" min="0" max="1" step=".05" value="${X.S.vo==null?.5:X.S.vo}" aria-label="소리 크기"><button data-a="bgL">목록</button>`;
B.tick=f=>{const e=$('#bgm');if(!e)return;const k=L[i],b=D.BG[k],t=b?`${b[0]} - ${b[1]}`:'배경음악이 없습니다',s=$('.bt0 i',e);if(s.textContent!==t)s.textContent=t;s.className=b&&!a.paused?'mv':'';$('.y',e).textContent=a.paused?'▶':'■';const r=$('input',e);r.oninput=()=>{X.S.vo=a.volume=+r.value;X.save()};if(f&&W.win('bgl'))W.one('bgl')};
['play','pause','ended'].forEach(n=>a.addEventListener(n,()=>{if(n==='ended'){if(ts)return B.tst();if(L.length){i=(i+1)%L.length;set(L[i],1)}}B.tick(1)}));
A.bp=x=>{if(!L.length)return;ts='';if(x==='y'){if(a.paused){want=1;a.play().catch(()=>0)}else{want=0;a.pause()}}else{i=(i+(x==='n'?1:L.length-1))%L.length;want=1;set(L[i],1)}B.tick(1)};
A.bgL=()=>W.open('bgl',{t:'배경음악',w:320,h:320,d:()=>{const k=L[i],b=D.BG[k];return `<div class="fm">${b?`<div class="bgn">${W.art(k,72)}<p><b>${b[0]}</b><br>${b[1]}<br><small>${a.paused?'멈춤':'듣는 중'}</small></p></div>`:''}<ol class="bgo rs" data-sc="b">${L.map((q,j)=>`<li class="${j===i?'on':''}"><a href="#" data-a="bgG|${j}">${j+1}. ${D.BG[q][0]} - ${D.BG[q][1]}</a>${X.S.in&&own!==X.S.in&&!W.has(W.me(),'bg',q)?W.b('사기','itW|bg|'+q):''}</li>`).join('')||'<li class="gy">걸어 둔 노래가 없습니다.</li>'}</ol><footer>${own===X.S.in?W.b('노래 고르기','setW|bg'):''}${W.b('배경음악 가게','shop|bgm|bg')}</footer></div>`}});
A.bgG=j=>{i=+j;ts='';want=1;set(L[i],1);B.tick(1)};B.st=()=>({p:!a.paused,k:L[i],t:a.currentTime});
})();

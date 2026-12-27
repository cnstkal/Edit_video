/* 보이스콜: 걸기·걸려 옴·통화 중·끝. 실제 음성은 이어지지 않는다 */
(function(){
const X=BW,{html,Ic}=X,{useState,useEffect}=React;
X.Call=({c})=>{const me=X.me,o=1-me,[mu,sm]=useState(0),[sp,ss]=useState(0),[,h]=useState(0);X.tick(500);const inc=c.st==='ring'&&c.by!==me;useEffect(()=>{if(c.st==='end'){const i=setTimeout(()=>X.set(s=>{if(s.ca&&s.ca.i===c.i)s.ca=null}),2600);return()=>clearTimeout(i)}},[c.st]);
const tm=c.st==='on'?X.dur(Math.max(0,Math.floor((X.now()-c.t0)/1e3))):'';
if(X.mini&&c.st!=='end'&&!inc)return html`<button class="cmini" onClick=${()=>{X.mini=0;X.hit()}}><${Ic} n="phone" s=${18} f=${1}/>${X.nm(o)} · ${tm||'연결 중'}<span>통화로 돌아가기</span></button>`;
const B=(n,t,f,on)=>html`<button class=${'cb'+(on?' on':'')} aria-pressed=${on==null?null:!!on} onClick=${f}><i><${Ic} n=${n} s=${28}/></i>${t}</button>`;
return html`<div class=${'call '+c.st+(inc?' inc':'')}><div class="cp"><${X.Pic} v=${X.im(o)}/>${c.st==='ring'?html`<i/><i/>`:null}</div><div class="cn"><h2>${X.nm(o)} <${X.Ht} s=${20}/></h2><p>${c.st==='on'?tm:c.st==='end'?(c.r==='ok'?'통화가 끝났어요 · '+X.dur(c.d):c.r==='no'?'받지 않았어요':c.r==='miss'?'연결되지 않았어요':'통화를 취소했어요'):inc?'보이스콜이 왔어요':'연결 중'}</p></div>
${c.st==='end'?null:inc?html`<div class="cr"><button class="no0" onClick=${()=>X.hang('no')}><i><${Ic} n="phone-disconnect" s=${32} f=${1}/></i>거절</button><button class="ok0" onClick=${X.pick0}><i><${Ic} n="phone" s=${32} f=${1}/></i>받기</button></div>`:html`<div class="cs">${B(mu?'microphone':'microphone','음소거',()=>sm(!mu),mu)}${B('corners-out','작게 보기',()=>{X.mini=1;X.hit()})}${B(sp?'speaker-high':'speaker-low','스피커',()=>ss(!sp),sp)}</div><button class="ce0" aria-label="통화 끝내기" onClick=${()=>X.hang('cancel')}><${Ic} n="phone-disconnect" s=${34} f=${1}/></button>`}<small class="cx">연습용이라 실제 목소리는 연결되지 않아요</small></div>`};
})();

/* 로그인: 시작 화면, 국가번호, 전화번호, 인증번호(화면에 보여 주는 가상 코드), 2단계 인증, 이름·사진·사용자명, QR, 패스키, 잠금 암호 */
(function(){
const TG=window.TG,{html,Ic,Av,Img,T}=TG,{useState,useEffect}=React;
const CC=[['🇰🇷','대한민국','+82'],['🇺🇸','미국','+1'],['🇯🇵','일본','+81'],['🇨🇳','중국','+86'],['🇬🇧','영국','+44'],['🇫🇷','프랑스','+33'],['🇩🇪','독일','+49'],['🇻🇳','베트남','+84'],['🇹🇭','태국','+66'],['🇮🇳','인도','+91'],['🇦🇺','호주','+61'],['🇨🇦','캐나다','+1']];
const PLANE=html`<svg viewBox='0 0 100 100' class='logo' aria-hidden='true'><defs><linearGradient id='tglg' x1='0' y1='0' x2='0' y2='1'><stop stopColor='#2aabee'/><stop offset='1' stopColor='#229ed9'/></linearGradient></defs><circle cx='50' cy='50' r='50' fill='url(#tglg)'/><path d='M22 49l47-18c2.500-1 5 1 4 5l-8 37c-.6 3-2.500 3.500-5 2.200l-12-9-6 6c-1 1-1.500 1-2 0l1-12 23-21c1-1-.3-1.400-1.600-.6L34 57l-12-4c-2.600-.8-2.600-2.600 0-4z' fill='#fff'/></svg>`;TG.PLANE=PLANE;
TG.Auth=()=>{const U=TG.U,A=U.auth||{step:'intro'};const set=o=>TG.ui({auth:{...A,...o}});const has=TG.S.acc.length>0;
 const[cc,setCc]=useState(CC[0]),[num,setNum]=useState(A.num||''),[code,setCode]=useState(''),[pw,setPw]=useState(''),[err,setErr]=useState(''),[first,setF]=useState(''),[last,setL]=useState(''),[user,setUser]=useState(''),[photo,setPhoto]=useState(null),[keep,setKeep]=useState(1),[sec,setSec]=useState(30);
 useEffect(()=>setErr(''),[A.step]);
 useEffect(()=>{if(A.step!=='qr')return;const i=setInterval(()=>setSec(s=>s<=1?30:s-1),1000);return()=>clearInterval(i)},[A.step]);
 const phone=cc[2]+' '+num.replace(/\D/g,'').replace(/^0/,'').replace(/(\d{2})(\d{3,4})(\d{4})$/,'$1-$2-$3');
 const known=p=>p===TG.SAMPLE.phone||TG.S.acc.some(a=>a.phone===p)||!!TG.S.parked[p];
 const sendCode=()=>{if(num.replace(/\D/g,'').length<8)return setErr('전화번호를 확인해 주세요.');TG.confirm(phone+'\n\n이 번호가 맞나요? 실제 문자나 전화는 보내지 않아요.',()=>set({step:'code',phone,num,code:String(10000+Math.random()*9e4|0)}),'맞아요')};
 const enter=p=>{const old=TG.S.acc.find(a=>a.phone===p)||TG.S.parked[p];if(old&&old.set.twofa)return set({step:'pw',phone:p,hint:old.set.hint,pass:old.set.twofa});if(p===TG.SAMPLE.phone)return TG.login(p,TG.SAMPLE);if(known(p))return TG.login(p,{});set({step:'name',phone:p})};
 const check=v=>{setCode(v);setErr('');if(v.length===5){if(v===A.code){setCode('');enter(A.phone)}else setErr('코드가 달라요. 화면에 보이는 코드를 입력해 주세요.')}};
 const back=A.step==='intro'?(A.add&&has?()=>TG.ui({auth:null}):null):()=>set({step:A.step==='code'?'phone':A.add&&A.step==='phone'?'intro':'intro'});
 const close=A.add&&has?html`<button class='gb' onClick=${()=>TG.ui({auth:null})} aria-label='닫기'><${Ic} n='x'/></button>`:null;
 let body;
 if(A.step==='intro')body=html`${PLANE}<h1>Telegram</h1><p>빠르고 안전한 메신저를<br/>연습용으로 체험해 보세요.</p><${TG.Btn} onClick=${()=>set({step:'phone'})}>메시지 시작하기<//><${TG.Btn} kind='text' onClick=${()=>TG.login(TG.SAMPLE.phone,TG.SAMPLE)}>샘플 계정으로 바로 둘러보기<//>`;
 else if(A.step==='phone')body=html`<h2>전화번호</h2><p>국가를 고르고 번호를 적어 주세요.<br/>아무 번호나 괜찮아요. 문자는 가지 않아요.</p>
  <button class='fld sel' onClick=${()=>TG.pick('국가 선택',CC.map((c,i)=>[i,c[0]+' '+c[1],c[2]]),CC.indexOf(cc),i=>setCc(CC[i]))}>${cc[0]} ${cc[1]} <span>›</span></button>
  <label class='phone'><b>${cc[2]}</b><input type='tel' autoFocus value=${num} placeholder='10 1234 5678' onChange=${ev=>setNum(ev.target.value.replace(/[^\d ]/g,''))} onKeyDown=${ev=>ev.key==='Enter'&&sendCode()}/></label>
  <label class='chk'><input type='checkbox' checked=${!!keep} onChange=${ev=>setKeep(ev.target.checked)}/> 로그인 상태 유지</label><p class='red'>${err}</p>
  <${TG.Btn} disabled=${!num.trim()} onClick=${sendCode}>다음<//><${TG.Btn} kind='text' onClick=${()=>set({step:'qr'})}>QR 코드로 로그인<//><${TG.Btn} kind='text' onClick=${()=>set({step:'passkey'})}>패스키로 로그인<//><p class='hint'>기존 계정 시험: 010-0000-0000</p>`;
 else if(A.step==='code')body=html`<div class='bigemo'>💬</div><h2>${A.phone}</h2><p>다른 기기의 Telegram 앱으로 코드를 보냈어요.</p><div class='demo'>연습용 인증번호 <b>${A.code}</b></div>
  <input class='code' inputMode='numeric' autoFocus maxLength='5' value=${code} placeholder='•••••' onChange=${ev=>check(ev.target.value.replace(/\D/g,''))}/><p class='red'>${err}</p>
  <${TG.Btn} kind='text' onClick=${()=>{set({code:String(10000+Math.random()*9e4|0)});setCode('')}}>코드 다시 받기<//><${TG.Btn} kind='text' onClick=${()=>set({step:'phone'})}>번호 고치기<//>`;
 else if(A.step==='pw')body=html`<div class='bigemo'>🔒</div><h2>2단계 인증</h2><p>설정해 둔 비밀번호를 입력해 주세요.${A.hint?html`<br/>힌트: ${A.hint}`:null}</p><input class='fld' type='password' autoFocus value=${pw} onChange=${ev=>setPw(ev.target.value)}/><p class='red'>${err}</p><${TG.Btn} onClick=${()=>{if(pw!==A.pass)return setErr('비밀번호가 달라요.');TG.login(A.phone,A.phone===TG.SAMPLE.phone?TG.SAMPLE:{})}}>다음<//>`;
 else if(A.step==='name')body=html`<h2>프로필 설정</h2><p>이름과 사진, 사용자명을 정해 주세요.</p>
  <button class='bigph' onClick=${ev=>TG.menu(ev,[{ic:'image',t:'사진 올리기',fn:()=>TG.upload('image/*',setPhoto)},...['a1','a2','s1','s7'].map((n,i)=>({ic:'user',t:'샘플 사진 '+(i+1),fn:()=>setPhoto(TG.M.F(n))}))])}>${photo?html`<${Img} src=${photo}/>`:html`<${Ic} n='camera' f s=${30}/>`}</button>
  <input class='fld' autoFocus value=${first} placeholder='이름 (필수)' onChange=${ev=>setF(ev.target.value)}/><input class='fld' value=${last} placeholder='성 (선택)' onChange=${ev=>setL(ev.target.value)}/><input class='fld' value=${user} placeholder='사용자명 (선택, 영어 5자 이상)' onChange=${ev=>setUser(ev.target.value.trim())}/><p class='red'>${err}</p>
  <${TG.Btn} disabled=${!first.trim()} onClick=${()=>{if(user&&!/^[a-z][a-z0-9_]{4,31}$/i.test(user))return setErr('사용자명은 영어로 시작하고 5자 이상이어야 해요.');TG.login(A.phone,{first:first.trim(),last:last.trim(),user,photo})}}>가입하기<//>`;
 else if(A.step==='qr')body=html`<div class='qrbox'><${TG.Svg} h=${TG.qr('login'+(sec>15?1:2))}/></div><h2>QR 코드로 로그인</h2><ol><li>휴대폰에서 Telegram 을 엽니다</li><li>설정 → 기기 → 데스크톱 기기 연결</li><li>이 화면의 QR 코드를 비춥니다</li></ol><p class='hint'>모양만 낸 연습용 코드 · ${sec}초 뒤 바뀜</p><${TG.Btn} onClick=${()=>TG.login(TG.SAMPLE.phone,TG.SAMPLE)}>휴대폰에서 스캔한 것으로 하기<//><${TG.Btn} kind='text' onClick=${()=>set({step:'phone'})}>전화번호로 로그인<//>`;
 else body=html`<div class='bigemo'>🔑</div><h2>패스키로 로그인</h2><p>저장해 둔 패스키로 바로 들어갑니다.<br/>(화면만 흉내 냅니다. 생체 정보를 읽지 않아요)</p><div class='pkcard' role='button' onClick=${()=>{set({busy:1});setTimeout(()=>TG.login(TG.SAMPLE.phone,TG.SAMPLE),900)}}><${Ic} n='shield-check' f s=${30}/><div><b>${A.busy?'확인 중…':'지훈 · jihoon_demo'}</b><small>이 기기의 패스키 (샘플)</small></div></div><${TG.Btn} kind='text' onClick=${()=>set({step:'phone'})}>다른 방법으로 로그인<//>`;
 return html`<div class='auth'><header>${back?html`<button class='gb' aria-label='뒤로' onClick=${back}><${Ic} n='caret-left'/></button>`:html`<span/>`}${close||html`<span/>`}</header><div class='abox'>${body}</div></div>`};
TG.Lock=()=>{const[v,setV]=useState(''),[bad,setBad]=useState(0);const tap=d=>{const n=(v+d).slice(0,4);setV(n);if(n.length===4){if(n===TG.A().set.passcode){TG.ui({locked:0})}else{setBad(1);setTimeout(()=>{setV('');setBad(0)},500)}}};
 useEffect(()=>{const k=e=>{if(/^\d$/.test(e.key))tap(e.key);if(e.key==='Backspace')setV(v.slice(0,-1))};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)});
 return html`<div class='lockv'>${PLANE}<b>암호를 입력하세요</b><div class=${'dots'+(bad?' bad':'')}>${[0,1,2,3].map(i=>html`<i key=${i} class=${i<v.length?'on':''}/>`)}</div><div class='pad9'>${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map((k,i)=>k===''?html`<span key=${i}/>`:html`<button key=${i} onClick=${()=>k==='⌫'?setV(v.slice(0,-1)):tap(k)}>${k}</button>`)}</div></div>`};
})();

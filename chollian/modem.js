/* 모뎀: 소리(식으로 만든 것. 요청서에 있어 '사용자 파일만' 규칙의 예외). 실제 전화는 걸지 않는다 */
(function(){
const X=IE,C=CH;let ac=null,nd=[];
const on=()=>{if(!X.S.snd)return null;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac}catch(e){return null}},ton=(f,t,d,v,ty)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+d-.01);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);nd.push(o);return o},noi=(t,d,v,f,q)=>{const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(.65+.35*Math.sin(i/ac.sampleRate*188));const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter();s.buffer=b;l.type='bandpass';l.frequency.value=f;l.Q.value=q;g.gain.value=v;s.connect(l).connect(g).connect(ac.destination);s.start(t);nd.push(s)};
const DT={1:[697,1209],2:[697,1336],3:[697,1477],4:[770,1209],5:[770,1336],6:[770,1477],7:[852,1209],8:[852,1336],9:[852,1477],0:[941,1336]};
C.quiet=()=>{nd.forEach(o=>{try{o.stop()}catch(e){}});nd=[]};
/* 수화기 → 01420 → 신호 → 삐이익 → 치지직 (모두 6초쯤) */
C.dial=()=>{C.quiet();if(!on())return;const t=ac.currentTime+.05;ton(350,t,.7,.05);ton(440,t,.7,.05);[...'01420'].forEach((n,i)=>DT[n].forEach(f=>ton(f,t+.85+i*.14,.09,.07)));ton(440,t+1.9,.6,.045);ton(480,t+1.9,.6,.045);ton(2100,t+2.8,.55,.05);ton(1300,t+3.4,.2,.05);ton(2250,t+3.62,.28,.04);ton(980,t+3.95,.22,.05,'square');ton(1650,t+4.18,.24,.04,'square');ton(1800,t+4.45,.5,.03,'sawtooth');noi(t+4.5,1.35,.22,1700,.7);noi(t+5.2,.65,.13,2600,1.2)};
C.beep=(f,d)=>{if(on())ton(f||880,ac.currentTime+.01,d||.09,.05,'square')};C.mailS=()=>{if(on()){const t=ac.currentTime;ton(880,t,.08,.05,'square');ton(1320,t+.1,.12,.05,'square')}};C.hang=()=>{if(on())ton(480,ac.currentTime+.02,.35,.05),ton(620,ac.currentTime+.02,.35,.05)};
C.ST=[['전화를 거는 중: 01420',850],['응답을 기다리는 중',1900],['모뎀이 신호를 맞추는 중',2800],['사용자 이름과 암호를 확인하는 중',4700],['접속되었습니다 (57,600bps)',5700]];
})();

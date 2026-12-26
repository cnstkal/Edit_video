/* 방송국 게시글. BJ마다 정해진 글이 나옴. 내가 쓴 글은 store의 S.posts */
(function(){
const NO=[['방송 시간 안내','안녕하세요. 방송 시간은 {t}입니다. 사정이 생기면 여기에 먼저 적겠습니다.'],['채팅 규칙 꼭 읽어 주세요','욕설, 도배, 다른 방송 이야기는 삼가 주세요. 매니저 분들이 도와주고 계십니다.'],['이번 주 휴방 안내','수요일은 하루 쉽니다. 목요일에 봬요!']],
FR=[['오늘 방송 레전드였음','중간에 진짜 배꼽 빠지는 줄 알았습니다'],['다시보기 언제 올라오나요','놓친 부분이 있어서요 ㅠㅠ'],['처음 왔는데 분위기 좋네요','채팅창이 따뜻해요. 즐겨찾기 하고 갑니다.'],['다음에 이거 해 주세요','{n} 님이 하면 재밌을 것 같아요'],['팬클럽 가입했습니다!','오래오래 방송해 주세요'],['컴퓨터 사양이 궁금합니다','화질이 정말 깨끗하네요']],
AR=[['라떼로 그려 봤어요','{n} 님 드리려고 연습했어요','r36'],['{n} 님 닮은 인형','선물로 보내 드릴게요','k19'],['눈사람으로 만들었습니다','목도리가 포인트입니다','a6']],PH=[['방송 책상 정리했습니다','드디어 치웠어요','k35'],['오늘 간식','맛있었어요','f81'],['산책하다 찍음','날씨가 좋아서요','e64']];
AF.posts=(b,k)=>{const w=AF.who(b),h=[...b].reduce((n,c)=>(n*31+c.charCodeAt(0))%997,3),f=s=>s.replace('{n}',w.n).replace('{t}',w.time),src={no:NO,fr:FR,art:AR,ph:PH}[k],base=w.me?[]:src.map((p,i)=>{const u=AF.US[(h+i*5)%AF.US.length];return{id:b+k+i,k,b,u:k==='no'||k==='ph'?b:u.id,n:k==='no'||k==='ph'?w.n:u.n,t:f(p[0]),x:f(p[1]),p:p[2]||'',d:AF.T0-(i*1.7+h%3+.2)*864e5,v:120+(h*(i+3))%4000,l:3+(h*(i+2))%180,c:[AF.US[(h+i)%30],AF.US[(h+i+9)%30]].slice(0,i%3).map((q,j)=>({id:b+k+i+'c'+j,u:q.id,n:q.n,x:['공감합니다','감사합니다!','ㅋㅋㅋㅋ'][(i+j)%3],t:AF.T0-(i+.1)*864e5}))}});
const s=AF.S();return(s.posts[b]||[]).filter(p=>p.k===k).concat(base).filter(p=>!s.hide.includes(p.id))};
AF.T0=Date.now();
AF.sched=b=>{const w=AF.who(b),D='월화수목금토일';let on=/매일|새벽/.test(w.time)?[0,1,2,3,4,5,6]:[];const m=w.time.match(/([월화수목금토일])~([월화수목금토일])/);if(m)for(let i=D.indexOf(m[1]);i<=D.indexOf(m[2]);i++)on.push(i);else if(!on.length)[...w.time].forEach(c=>{const i=D.indexOf(c);if(i>=0&&!on.includes(i))on.push(i)});const h=w.time.match(/(\d+)시/);return[...D].map((d,i)=>({d,on:on.includes(i),t:h?h[1]+':00':''}))};
})();

/* 가상 봇: 날씨·음악·번역·이미지·게임·일정·BotFather. 답은 준비된 규칙이고 실제 서비스와 연결되지 않음 */
(function(){
const TG=window.TG;
const CM={
b_weather:[['start','처음부터'],['now','지금 날씨'],['week','이번 주 날씨']],
b_music:[['start','처음부터'],['random','아무 곡이나'],['list','전체 곡'],['premium','광고 없는 모드 (Stars)']],
b_trans:[['start','처음부터'],['lang','번역할 언어']],
b_image:[['start','처음부터'],['random','그림 한 장'],['hd','고화질 묶음 (Stars)']],
b_game:[['start','처음부터'],['ttt','틱택토'],['dice','주사위'],['number','숫자 맞히기'],['app','미니 앱 열기']],
b_plan:[['start','처음부터'],['list','할 일 목록'],['clear','끝낸 일 지우기']],
botfather:[['newbot','새 봇 만들기'],['mybots','내 봇'],['help','도움말']]};
TG.commands=id=>{const b=TG.A().bots.find(b=>b.id===id);return b?[['start','시작'],...b.cmds.map(c=>[c[0],c[1]])]:CM[id]||[['start','시작']]};
const WX={서울:[-4,'맑음','☀️'],부산:[3,'구름 조금','🌤'],제주:[6,'눈','🌨'],도쿄:[9,'흐림','☁️'],대구:[0,'맑음','☀️'],런던:[5,'비','🌧']};
const TR={'안녕하세요':['Hello','こんにちは','你好'],'고마워':['Thank you','ありがとう','谢谢'],'사랑해':['I love you','愛してる','我爱你'],'새해 복 많이 받아':['Happy New Year','明けましておめでとう','新年快乐'],'지금 가고 있어':['I’m on my way','今向かっています','我在路上'],'맛있게 드세요':['Enjoy your meal','召し上がれ','请慢用']};
const LG=['English','日本語','中文'];
const say=(c,x,o,d)=>{TG.U.typing[c.id]={who:c.peer,until:Date.now()+900};TG.emit();TG.later(d==null?700:d,()=>{delete TG.U.typing[c.id];TG.incoming(c.id,c.peer,Object.assign({x},o||{}))})};
const wx=n=>{const w=WX[n]||[((n.charCodeAt(0)+n.length)%14)-4,'구름 많음','⛅'];return w[2]+' '+n+' · '+w[1]+'\n지금 '+w[0]+'°C · 최고 '+(w[0]+5)+'° / 최저 '+(w[0]-4)+'°\n(샘플 날씨)'};
const wkb=n=>[[{t:'🔄 새로 고침',cb:'w:'+n},{t:'📅 이번 주',cb:'wk:'+n}],[{t:'다른 도시',cb:'w?'}]];
const cities={kb:[[{t:'서울',cb:'w:서울'},{t:'부산',cb:'w:부산'}],[{t:'제주',cb:'w:제주'},{t:'도쿄',cb:'w:도쿄'}]]};
const track=i=>({k:'audio',track:i,kb:[[{t:'⏭ 다른 곡',cb:'mu:r'},{t:'♫ 목록',cb:'mu:l'}]]});
const list=()=>({kb:TG.TRACKS.slice(0,8).map((t,i)=>[{t:(i+1)+'. '+t.t+' – '+t.a,cb:'mu:'+t.id}])});
const PICS=['1','3','4','6','7','9','12','14','15','17'];
const img=()=>({k:'photo',src:TG.M.X(PICS[Math.random()*PICS.length|0]),kb:[[{t:'🎲 다시',cb:'im:r'},{t:'⭐ 고화질 묶음 10',cb:'im:hd'}]]});
/* 게임 */
const win=b=>{for(const[a,c,d]of[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.every(Boolean)?'=':''};
const board=(b,end)=>({kb:[0,3,6].map(r=>[0,1,2].map(i=>({t:b[r+i]||'·',cb:end?'noop':'ttt:'+(r+i)}))).concat([[{t:'새 판',cb:'ttt:new'}]])});
const todo=()=>{const L=TG.A().todos;return{x:L.length?'🗓 할 일 '+L.filter(t=>!t.d).length+'개 남음':'할 일이 없어요. 적어서 보내면 담아 둘게요.',kb:L.map((t,i)=>[{t:(t.d?'✅ ':'⬜️ ')+t.t,cb:'td:'+i}]).concat([[{t:'끝낸 일 지우기',cb:'td:clear'}]])}};
const father=()=>({kb:TG.A().bots.map(b=>[{t:'@'+TG.user(b.id).user,cb:'bf:'+b.id}]).concat([[{t:'➕ 새 봇 만들기',cb:'bf:new'}]])});

TG.botReply=(c,m)=>{const id=c.peer,t=String(m.x||'').trim(),cmd=t.startsWith('/')?t.slice(1).split(/[ @]/)[0]:'';
 const mine=TG.A().bots.find(b=>b.id===id);
 if(mine){const q=mine.cmds.find(x=>x[0]===cmd);say(c,cmd==='start'?mine.hello:q?q[2]:'"'+t+'" 라고 하셨네요. 아직 배운 명령이 없어요.');return}
 if(id==='botfather'){
  if(c.step==='name'){c.step='user';c.tmp={name:t};return say(c,'좋아요. 이제 사용자명을 보내 주세요. 영어로, bot 으로 끝나야 해요. 예: tetris_bot')}
  if(c.step==='user'){if(!/^[a-z0-9_]{3,}bot$/i.test(t))return say(c,'사용자명은 영어·숫자·밑줄만 쓰고 bot 으로 끝나야 해요.');if(TG.A().users.some(u=>u.user===t))return say(c,'이미 있는 사용자명이에요.');
   const bid='mybot_'+Date.now();TG.up(a=>{a.users.push({id:bid,first:c.tmp.name,last:'',user:t,bot:1,color:5,glyph:'🤖',bio:'내가 만든 봇',seen:0,phone:''});a.bots.push({id:bid,hello:'안녕하세요! '+c.tmp.name+' 입니다.',cmds:[]})});c.step='';return say(c,'🎉 봇을 만들었어요: @'+t+'\n/mybots 에서 관리할 수 있어요.',father())}
  if(c.step&&c.step.startsWith('hello:')){const b=TG.A().bots.find(b=>b.id===c.step.slice(6));if(b)b.hello=t;c.step='';return say(c,'시작 인사를 바꿨어요.')}
  if(c.step&&c.step.startsWith('cmd:')){const b=TG.A().bots.find(b=>b.id===c.step.slice(4));const q=t.match(/^\/?([a-z0-9_]+)\s+(.+?)\s*[=:]\s*(.+)$/i);if(!b||!q)return say(c,'이렇게 보내 주세요: menu 메뉴 보기 = 오늘의 메뉴는 떡국');b.cmds.push([q[1],q[2],q[3]]);c.step='';return say(c,'/'+q[1]+' 명령을 더했어요.')}
  if(cmd==='newbot'){c.step='name';return say(c,'새 봇의 이름을 보내 주세요.')}
  if(cmd==='mybots')return say(c,TG.A().bots.length?'관리할 봇을 고르세요.':'아직 만든 봇이 없어요.',father());
  return say(c,'/newbot 새 봇 만들기\n/mybots 내 봇 관리\n(연습용 BotFather 예요)')}
 if(id==='b_weather'){if(cmd==='start')return say(c,'도시를 고르거나 이름을 보내 주세요. (샘플 날씨)',cities);if(cmd==='now')return say(c,wx('서울'),{kb:wkb('서울')});if(cmd==='week')return say(c,'서울 이번 주\n월 ☀️ 1° · 화 ☁️ 3° · 수 🌨 -2° · 목 ☀️ 0° · 금 🌤 4° (샘플)');return say(c,wx(t.slice(0,12)),{kb:wkb(t.slice(0,12))})}
 if(id==='b_music'){if(cmd==='start')return say(c,'곡 이름이나 가수를 보내 주세요. 직접 만든 샘플 음원이에요.',list());if(cmd==='list')return say(c,'전체 곡',list());if(cmd==='premium')return say(c,'광고 없는 모드 · 50 Stars (연습용)',{kb:[[{t:'⭐ 50 결제',cb:'pay:50:음악 봇 광고 없는 모드'}]]});
  const h=cmd==='random'?null:TG.TRACKS.find(x=>(x.t+' '+x.a).toLowerCase().includes(t.toLowerCase()));return cmd==='random'||h?say(c,'',track(h?h.id:1+(Math.random()*12|0))):say(c,'"'+t+'" 곡을 못 찾았어요. 목록에서 골라 주세요.',list())}
 if(id==='b_trans'){if(cmd==='start'||cmd==='lang')return say(c,'번역할 문장을 고르거나 보내 주세요. 준비된 문장만 번역해요.',{kb:Object.keys(TR).map(k=>[{t:k,cb:'tr:'+k}])});const r=TR[t];return say(c,r?LG.map((l,i)=>l+': '+r[i]).join('\n'):'샘플 번역기라 준비된 문장만 할 수 있어요.',r?null:{kb:Object.keys(TR).slice(0,4).map(k=>[{t:k,cb:'tr:'+k}])})}
 if(id==='b_image'){if(cmd==='start')return say(c,'아무 말이나 보내면 그림을 한 장 보내 드려요.');if(cmd==='hd')return say(c,'고화질 그림 3장 · 10 Stars (연습용)',{kb:[[{t:'⭐ 10 결제',cb:'im:hd'}]]});return say(c,'',img(),1100)}
 if(id==='b_game'){if(cmd==='ttt'){c.ttt=Array(9).fill('');return say(c,'틱택토! 당신은 ❌ 입니다.',board(c.ttt))}if(cmd==='dice')return say(c,'🎲 '+['⚀','⚁','⚂','⚃','⚄','⚅'][Math.random()*6|0]);if(cmd==='number'){c.num=1+(Math.random()*100|0);return say(c,'1부터 100까지 숫자를 하나 정했어요. 맞혀 보세요!')}if(cmd==='app')return say(c,'미니 앱',{kb:[[{t:'🎮 눈송이 잡기 열기',cb:'app'}]]});
  const n=+t;if(c.num&&n){if(n===c.num){c.num=0;return say(c,'🎉 정답!')}return say(c,n<c.num?'⬆️ 더 커요':'⬇️ 더 작아요')}
  return say(c,'무엇을 할까요?',{kb:[[{t:'❌⭕ 틱택토',cb:'ttt:new'},{t:'🎲 주사위',cb:'dice'}],[{t:'🔢 숫자 맞히기',cb:'num'},{t:'🎮 미니 앱',cb:'app'}]]})}
 if(id==='b_plan'){if(cmd==='start')return say(c,'할 일을 보내면 담아 둘게요.\n/list 목록');if(cmd==='clear')TG.up(a=>a.todos=a.todos.filter(t=>!t.d));else if(!cmd&&t)TG.up(a=>a.todos.push({t:t.slice(0,60),d:0}));const d=todo();return say(c,d.x,d)}
 say(c,'/start 를 눌러 주세요.')};

/* 인라인 단추 */
TG.botButton=(c,m,cb)=>{const [k,v,w]=cb.split(':');const edit=(x,o)=>{Object.assign(m,o||{},x!=null?{x}:{},{edited:0});TG.up()};
 if(k==='w?')return edit('도시를 고르거나 이름을 보내 주세요.',cities);
 if(k==='w')return edit(wx(v),{kb:wkb(v)});
 if(k==='wk')return edit(v+' 이번 주\n월 ☀️ · 화 ☁️ · 수 🌨 · 목 ☀️ · 금 🌤 (샘플)',{kb:wkb(v)});
 if(k==='mu')return v==='l'?say(c,'전체 곡',list()):say(c,'',track(v==='r'?1+(Math.random()*12|0):+v),300);
 if(k==='tr')return say(c,LG.map((l,i)=>l+': '+TR[v][i]).join('\n'),null,300);
 if(k==='im'){if(v==='hd'){if(!TG.pay(10,'이미지 봇 고화질 묶음'))return;return say(c,'결제 완료! 3장 보내 드려요.',{k:'album',srcs:[TG.M.X(2),TG.M.X(8),TG.M.X(16)]})}return say(c,'',img(),600)}
 if(k==='pay'){if(TG.pay(+v,w))say(c,'⭐ '+v+' 결제가 끝났어요. 고마워요! (연습용 Stars)');return}
 if(k==='dice')return say(c,'🎲 '+(1+(Math.random()*6|0)),null,300);
 if(k==='num'){c.num=1+(Math.random()*100|0);return say(c,'1부터 100까지 맞혀 보세요!',null,300)}
 if(k==='app')return TG.over('miniapp',{cid:c.id});
 if(k==='ttt'){if(v==='new'){c.ttt=Array(9).fill('');return edit('틱택토! 당신은 ❌ 입니다.',board(c.ttt))}const b=c.ttt||(c.ttt=Array(9).fill(''));if(b[+v])return;b[+v]='❌';let r=win(b);if(!r){const e=b.map((x,i)=>x?-1:i).filter(i=>i>=0);const good=['⭕','❌'].map(p=>e.find(i=>{const q=b.slice();q[i]=p;return win(q)===p})).find(i=>i!=null);b[good!=null?good:b[4]?e[Math.random()*e.length|0]:4]='⭕';r=win(b)}
  return edit(r==='❌'?'🎉 이겼어요!':r==='⭕'?'봇이 이겼어요 😎':r==='='?'비겼어요':'당신 차례예요 (❌)',board(b,!!r))}
 if(k==='td'){if(v==='clear')TG.up(a=>a.todos=a.todos.filter(t=>!t.d));else TG.up(a=>{const t=a.todos[+v];if(t)t.d=t.d?0:1});const d=todo();return edit(d.x,d)}
 if(k==='bf'){if(v==='new'){c.step='name';return say(c,'새 봇의 이름을 보내 주세요.')}if(v==='hello'){c.step='hello:'+w;return say(c,'새 시작 인사를 보내 주세요.')}if(v==='cmd'){c.step='cmd:'+w;return say(c,'명령을 이렇게 보내 주세요:\nmenu 메뉴 보기 = 오늘의 메뉴는 떡국')}if(v==='del'){return TG.confirm('이 봇을 지울까요?',()=>{TG.up(a=>{a.bots=a.bots.filter(b=>b.id!==w);a.users=a.users.filter(u=>u.id!==w);a.chats=a.chats.filter(x=>x.peer!==w)});say(c,'봇을 지웠어요.')})}
  return say(c,'@'+TG.user(v).user+' 관리',{kb:[[{t:'시작 인사 바꾸기',cb:'bf:hello:'+v}],[{t:'명령 더하기',cb:'bf:cmd:'+v}],[{t:'대화 열기',cb:'open:'+v}],[{t:'봇 지우기',cb:'bf:del:'+v}]]},200)}
 if(k==='open')return TG.go('chat',{id:TG.openUser(v)})};
})();

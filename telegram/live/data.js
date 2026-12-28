/* 텔레그램 직접 써보기의 처음 자료. 사람·글·채널·숫자는 모두 지어낸 것. 모바일과 PC가 같이 씀 */
(function(){
const TG=window.TG=window.TG||{};
const F=n=>'../fromm/p/'+n+'.jpg',X=n=>'../pinterest/p/x'+n+'.jpg',C=n=>'../commu/img/'+n+'.jpg',V=n=>'../tiktok/v/v'+n;
TG.M={F,X,C,V,au:n=>'../soundcloud/a/'+n+'.mp3'};
TG.TRACKS=[['새벽 산책','하루비'],['노란 우산','온도'],['Night Window','mellow tin'],['첫눈 오는 길','서리'],['Paper Boat','lumo'],['퇴근길','밤공기'],['Blue Hour','nari'],['여름 끝','파랑주의보'],['Soft Static','kiro'],['별 헤는 밤','은하수'],['Cocoa','melt'],['다시, 봄','새싹']].map(([t,a],i)=>({id:i+1,t,a,src:TG.M.au(i+1)}));

/* 사람: id, 이름, 성, 사용자명, 전화, 소개, 사진, 마지막 접속(분, 0=온라인), 연락처 */
const U=(id,first,last,user,phone,bio,photo,seen,contact,o)=>Object.assign({id,first,last,user,phone,bio,photo,seen,contact},o||{});
TG.seedUsers=()=>[
U('mj','민지','','minji_k','+82 10-0000-1101','주말엔 카페 투어 ☕',F('a1'),0,1,{prem:1,emoji:'🌷',music:2,bd:'3월 14일'}),
U('jh','준호','박','junho_p','+82 10-0000-1102','축구, 고기, 그리고 잠',F('s1'),7,1),
U('mom','엄마','','','+82 10-0000-1103','밥은 먹고 다니니',F('a4'),42,1),
U('dad','아빠','','','+82 10-0000-1104','등산이 최고',F('s2'),310,1),
U('sy','서연','이','seoyeon.lee','+82 10-0000-1105','기획 3팀 · 회의는 짧게',F('a2'),2,1,{prem:1,emoji:'💼'}),
U('dh','도현','최','dohyun_dev','+82 10-0000-1106','빌드 깨면 커피 삼',F('s3'),18,1),
U('hr','하린','정','harin_fan','+82 10-0000-1107','최애는 늘 옳다 💜',F('a3'),0,1,{prem:1,emoji:'💜',music:5}),
U('yk','유키','','yuki_tokyo','+81 90-0000-2201','東京 → Seoul ✈️ 한국어 공부 중',F('a5'),95,1),
U('em','Emma','Stone','emma_uk','+44 7700 900123','London. Film photography.',F('a6'),1500,1),
U('tj','태준','김','tj_photo','+82 10-0000-1108','필름 카메라 수집가',F('s4'),55,1),
U('na','나은','윤','naeun_y','+82 10-0000-1109','',F('n1'),4300,1),
U('wo','우진','한','woojin_h','+82 10-0000-1110','스터디장 📚',F('s5'),12,1),
U('sm','수민','강','sumin_k','+82 10-0000-1111','고양이 두 마리 집사',F('n3'),130,0),
U('jy','지유','오','jiyu_oh','+82 10-0000-1112','',F('n4'),600,0),
U('hs','현수','서','hyunsu_s','+82 10-0000-1113','러닝 크루 모집 중',F('s6'),9000,0),
U('ar','아린','','arin_art','+82 10-0000-1114','일러스트 커미션 문의는 DM',F('n6'),3,0,{prem:1,emoji:'🎨'}),
/* 봇 */
U('b_weather','날씨 봇','','weather_demo_bot','','도시 이름을 보내면 샘플 날씨를 알려 드려요.',null,0,0,{bot:1,color:4,glyph:'⛅'}),
U('b_music','음악 봇','','tune_demo_bot','','직접 만든 샘플 음원을 찾아 틀어 드려요.',null,0,0,{bot:1,color:5,glyph:'🎧'}),
U('b_trans','번역 봇','','trans_demo_bot','','준비된 문장을 여러 언어로 바꿔 드려요.',null,0,0,{bot:1,color:2,glyph:'🌐'}),
U('b_image','이미지 봇','','image_demo_bot','','주제를 고르면 그림을 보내 드려요.',null,0,0,{bot:1,color:6,glyph:'🖼️'}),
U('b_game','게임 봇','','play_demo_bot','','틱택토, 주사위, 숫자 맞히기',null,0,0,{bot:1,color:1,glyph:'🎮'}),
U('b_plan','일정 관리 봇','','plan_demo_bot','','할 일을 적어 두고 체크해요.',null,0,0,{bot:1,color:3,glyph:'🗓️'}),
U('botfather','BotFather','','botfather_demo','','내 봇을 만들고 관리해요. (연습용)',null,0,0,{bot:1,color:0,glyph:'🤖',official:1})
];

/* 처음 대화. [보낸 사람, 내용, 몇 분 전, 더할 것] */
TG.seedChats=now=>{
let n=0;const m=(f,x,ago,o)=>Object.assign({id:'m'+(++n),f,k:'text',x,t:now-ago*6e4,st:f==='me'?'read':''},o||{});
const P=(f,src,x,ago,o)=>m(f,x||'',ago,Object.assign({k:'photo',src},o||{}));
const Vd=(f,i,x,ago,o)=>m(f,x||'',ago,Object.assign({k:'video',src:V(i)+'.mp4',poster:V(i)+'.jpg',dur:12},o||{}));
const sys=(x,ago,o)=>Object.assign(m('',x,ago,o),{k:'sys'});
const chat=(id,type,o)=>Object.assign({id,type,msgs:[],unread:0},o);
const mem=(ids,own)=>ids.map((id,i)=>({id,role:id===own?'owner':i<2?'admin':'member'}));
const perms=()=>({send:1,media:1,stickers:1,polls:1,invite:1,pin:0,info:0,topics:0});
const L=[];
L.push(chat('saved','saved',{pin:2,msgs:[m('me','와이파이 비번: cafe2026',5000),P('me',X(4),'바다 여행 때 찍은 거',2900),m('me','https://telegram.org/blog',1400),m('me','연말 정산 서류 1월 15일까지',300)]}));
L.push(chat('mj','u',{peer:'mj',pin:1,unread:2,msgs:[
 m('mj','야 이번 주 토요일 뭐 해?',1600),m('me','별일 없어. 왜?',1590),
 m('mj','성수에 새로 생긴 카페 가자! 케이크 맛집이래 🍰',1585),
 P('mj',X(3),'여기야',1584,{reacts:{'❤️':['me']}}),
 m('me','분위기 미쳤다 ㅋㅋ 가자',1500),
 m('mj','',1400,{k:'voice',dur:14,tr:'토요일 두 시에 성수역 3번 출구에서 보자. 늦으면 케이크 사기!'}),
 m('me','콜! 두 시',1390),
 m('mj','',60,{k:'sticker',s:'mong:1'}),
 m('mj','예약했어. 창가 자리야 😎',34),m('mj','늦지 마라~',33)]}));
L.push(chat('mom','u',{peer:'mom',unread:1,msgs:[
 m('mom','아들, 이번 설에는 언제 내려오니',2000),m('me','28일 저녁에 갈게요!',1950),
 m('mom','',1900,{k:'loc',place:'우리 집',addr:'샘플 위치'}),
 P('mom',X(11),'김치 보냈다. 내일 도착할 거야',210),
 m('mom','밥 꼭 챙겨 먹고 🍚',45)]}));
L.push(chat('jh','u',{peer:'jh',mute:1,msgs:[m('jh','이번 주 풋살 올 거지?',800),m('me','무릎이 좀.. 구경은 갈게',790),m('jh','',780,{k:'gif',g:'haha'}),m('jh','',700,{k:'call',dir:'in',miss:0,dur:192}),m('me','유니폼 사이즈 L 맞지?',300)]}));
L.push(chat('sy','u',{peer:'sy',folder:'work',msgs:[
 m('sy','내일 회의 자료 초안 공유드려요',420),
 m('sy','',419,{k:'file',name:'2027_1분기_기획안_v3.pdf',size:'2.4 MB'}),
 m('me','확인했습니다. 3페이지 일정만 한 번 더 봐 주세요',400,{edited:1}),
 m('sy','네! 수정해서 오전 중에 다시 드릴게요',380,{reacts:{'👍':['me']}})]}));
L.push(chat('hr','u',{peer:'hr',unread:3,msgs:[m('hr','티켓팅 성공했어?????',90),m('me','실패.. 대기번호 3만',80),m('hr','나 두 장 잡음 🎫✨',15),m('hr','같이 가자!!',14),m('hr','',13,{k:'sticker',s:'byul:2'})]}));
L.push(chat('yk','u',{peer:'yk',msgs:[m('yk','안녕하세요! 한국어 연습해도 돼요?',3000),m('me','그럼요 😊 편하게 해요',2990),m('yk','서울의 겨울은 정말 춥네요',1200),P('yk',X(14),'오늘 한강',1199),m('me','핫팩 필수예요 ㅋㅋ',1100)]}));
L.push(chat('em','u',{peer:'em',arch:1,msgs:[m('em','Developed the last roll! Will send scans soon 📷',7000),m('me','Can’t wait to see them!',6900)]}));
L.push(chat('secret_mj','s',{peer:'mj',dev:'mob',ttl:60,msgs:[sys('비밀대화를 시작했어요. 이 대화는 이 기기에만 저장돼요.',4000),m('mj','이건 비밀인데 🤫',3990),m('me','말해 봐',3980)]}));
L.push(chat('g_friends','g',{title:'불금 모임 🍻',color:3,desc:'한 달에 한 번은 꼭 모이기',owner:'me',members:mem(['me','mj','jh','tj','na'],'me'),perms:perms(),link:'https://t.me/+friend2026demo',unread:12,mention:1,msgs:[
 sys('내가 그룹을 만들었어요',9000),
 m('jh','이번 달 모임 언제 할까',500),
 m('me','',495,{k:'poll',q:'12월 송년회 날짜',opts:[{t:'29일 (화)',v:['jh']},{t:'30일 (수)',v:['mj','tj','na']},{t:'31일 (목)',v:[]}],multi:0}),
 m('mj','30일 좋아!',480),m('tj','장소는 내가 예약할게',470,{reacts:{'🔥':['mj','jh'],'👍':['na']}}),
 P('tj',X(9),'후보 1',465),P('tj',X(5),'후보 2',464),
 m('na','@나 너 후보 2 괜찮아? #송년회',120,{men:1}),
 m('jh','회비 3만 원씩!',100),m('mj','',90,{k:'sticker',s:'kong:0'})],pins:['__poll']}));
L.push(chat('g_school','g',{title:'한빛고 3-2 동창회',color:1,desc:'졸업 10년차',owner:'wo',members:mem(['wo','me','jh','na','sm','jy','hs'],'wo'),perms:perms(),link:'https://t.me/+class32demo',unread:4,mute:1,topics:[{id:'t1',name:'일반',icon:'💬'},{id:'t2',name:'공지',icon:'📢'},{id:'t3',name:'잡담',icon:'☕'},{id:'t4',name:'사진',icon:'📷'},{id:'t5',name:'자료 공유',icon:'📁'}],msgs:[
 m('wo','올해 동창회는 2월 둘째 주 토요일입니다!',1000,{topic:'t2',reacts:{'👍':['me','jh','na']}}),
 m('wo','참석 여부는 1월 말까지 알려 주세요',998,{topic:'t2'}),
 m('na','다들 잘 지내?',600,{topic:'t1'}),m('sm','완전 오랜만이다 ㅋㅋ',590,{topic:'t1'}),
 m('hs','러닝 크루 관심 있는 사람 🏃',200,{topic:'t3'}),m('jy','나 요즘 빵 만들어',150,{topic:'t3'}),
 P('jy',X(12),'졸업식 사진 찾음',900,{topic:'t4'}),P('me',X(2),'',890,{topic:'t4'}),
 m('wo','',2000,{topic:'t5',k:'file',name:'동창회_회비_정산.xlsx',size:'48 KB'})]}));
L.push(chat('g_fan','g',{title:'루미너스 팬 수다방 ✨',color:5,desc:'매너 채팅! 스포는 가려 주세요',owner:'hr',members:mem(['hr','ar','me','sm','yk','jy'],'hr'),perms:Object.assign(perms(),{polls:0}),link:'https://t.me/+lumifandemo',unread:58,msgs:[
 sys('하린 님이 「컴백 D-3」 메시지를 고정했어요',300),
 m('hr','컴백 D-3!!! 스밍 리스트 정리해 왔어',301,{pin:1,reacts:{'💜':['ar','sm','yk','me']}}),
 m('ar','팬아트 그려봤어요',200),P('ar',F('n8'),'',199,{reacts:{'😍':['hr','yk'],'🔥':['sm']}}),
 m('yk','너무 예뻐요!!',180),m('sm','티저 봤어? 소름',40),m('jy','#컴백 #티저 반응 모음 올릴게',20),m('hr','다들 오늘 9시 라이브 잊지 마 🔔',5)]}));
L.push(chat('g_proj','g',{title:'앱 리뉴얼 프로젝트',color:0,desc:'1월 31일 출시 목표',owner:'sy',folder:'work',members:mem(['sy','me','dh','wo','ar'],'sy'),perms:perms(),link:'https://t.me/+renewdemo',unread:2,msgs:[
 m('sy','',700,{k:'check',q:'이번 주 할 일',items:[{t:'로그인 화면 시안',by:'ar'},{t:'API 명세 정리',by:'dh'},{t:'QA 시나리오 작성',by:null},{t:'스토어 문구',by:null}],others:1}),
 m('dh','',260,{k:'file',name:'api_spec.zip',size:'1.1 MB'}),
 m('dh','빌드 올렸어요. 테스트 부탁!',258,{reacts:{'🎉':['sy']}}),
 m('ar','아이콘 시안 3개입니다',50),P('ar',X(16),'B안이 제일 낫지 않을까요',49),m('sy','B안 좋아요 👏',10)]}));
L.push(chat('g_photo','g',{title:'필름 사진방 📷',color:6,desc:'하루 한 컷',owner:'tj',members:mem(['tj','em','me','na','jy'],'tj'),perms:perms(),link:'https://t.me/+filmroomdemo',msgs:[
 P('tj',X(1),'남산',1500),P('em',X(4),'Film is not dead',1400),P('na',X(6),'',1300),Vd('tj',2,'걷다가 찍은 영상',800),P('me',X(8),'동네 골목',500,{reacts:{'❤️':['tj','na']}})]}));

/* 채널 */
const cm=(f,x,ago)=>({id:'c'+(++n),f,x,t:now-ago*6e4});
const post=(x,ago,views,o)=>Object.assign(m('ch',x,ago),{views,comments:[],reacts:{}},o||{});
const R=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v]));
const ch=(id,title,user,desc,photo,subs,o,posts)=>L.push(chat(id,'c',Object.assign({title,user,desc,photo,subs,joined:1,pub:1,discuss:1,sign:0,msgs:posts,link:user?'https://t.me/'+user:'https://t.me/+'+id},o)));
ch('ch_news','연예 속보 NOW','now_ent_demo','드라마·음악·영화 소식 (샘플 채널)',X(10),184200,{unread:7,verified:1},[
 post('🎬 겨울 드라마 「눈꽃 우체국」 첫 방송 시청률 8.2%로 출발',900,42100,{reacts:R({'🔥':812,'👍':402}),comments:[cm('hr','본방 봤는데 영상미 대박',880),cm('sm','OST 누가 불렀어요?',870)]}),
 Object.assign(post('밴드 「파랑주의보」 2월 단독 콘서트 확정. 예매는 1월 8일 저녁 8시에 열립니다.\n\n장소는 올림픽공원 일대로 알려졌으며, 자세한 좌석 배치와 가격은 추후 공개됩니다. 소속사는 시야 제한석 없이 운영하겠다고 밝혔습니다. 지난 여름 투어가 전석 매진된 만큼 이번에도 치열한 예매전이 예상됩니다.',300,38800),{ai:'파랑주의보 2월 콘서트 확정 · 예매 1월 8일 20시 · 좌석과 가격은 추후 공개',reacts:R({'🎉':1290,'❤️':640})}),
 post('📸 시상식 레드카펫 현장 모음',60,21000,{k:'album',srcs:[F('n2'),F('n7'),F('n9'),F('n10')],reacts:R({'😍':977})})]);
ch('ch_fan','루미너스 공식 팬페이지','lumi_fan_demo','팬이 운영하는 채널 (샘플)',F('a3'),23500,{unread:3},[
 post('컴백 티저 1 공개 💜',400,12000,{k:'video',src:V(5)+'.mp4',poster:V(5)+'.jpg',dur:12,reacts:R({'💜':3200})}),
 post('컴백 기념 가장 기대되는 콘셉트는?',200,9800,{k:'poll',q:'기대되는 콘셉트',opts:[{t:'청량',n:1820},{t:'다크',n:1411},{t:'레트로',n:905}],total:4136}),
 post('비하인드 사진 유료 공개 ⭐ (연습용 Stars)',30,4100,{k:'photo',src:F('n6'),paid:25,reacts:R({'⭐':210})})]);
ch('ch_music','매일 한 곡 🎵','daily_tune_demo','하루에 한 곡씩 소개해요',X(13),9120,{},[
 post('오늘의 곡: 새벽 산책 – 하루비',1500,3100,{k:'audio',track:1,reacts:R({'❤️':88})}),
 post('퇴근길에 듣기 좋은 곡',120,2600,{k:'audio',track:6,reacts:R({'👌':41})})]);
ch('ch_notice','Telegram 도우미 공지','','이 시뮬레이터의 안내 채널. 실제 Telegram 공식 채널이 아니에요.',null,512000,{color:0,glyph:'📣',pub:1,discuss:0,verified:1,mute:1},[
 post('환영해요! 왼쪽 위 편집, 오른쪽 위 새 메시지 단추부터 눌러 보세요.',5000,210000),
 post('폴더는 설정 → 채팅 폴더에서 만들 수 있어요.\n비밀대화는 연락처 프로필의 ⋯ 메뉴에서 시작합니다. #도움말',2000,190000,{pin:1})]);
ch('ch_hobby','주말 캠핑 노트 🏕','camp_note_demo','초보 캠퍼를 위한 장비와 장소',X(15),4380,{owner:'me',mine:1},[
 post('첫 캠핑 준비물 체크리스트를 정리했어요.',2600,1800,{reacts:R({'👍':64}),comments:[cm('jh','랜턴 추천 좀요',2500),cm('tj','난로는 환기 필수!',2400)]}),
 post('',700,1500,{k:'file',name:'캠핑_체크리스트.pdf',size:'320 KB'}),
 post('눈 오는 날 다녀온 곳. 지도는 댓글에 있어요.',90,960,{k:'photo',src:X(17),reacts:R({'❤️':102,'🔥':18})})]);

/* 탐색에만 나오는 공개 채널 */
const ex=(id,title,user,desc,photo,subs,posts)=>ch(id,title,user,desc,photo,subs,{joined:0},posts);
ex('ex_cook','오늘 뭐 먹지','what2eat_demo','10분 요리 레시피',C('bab'),77100,[post('김치볶음밥에 버터 한 조각이면 끝 🍳',500,22000),post('남은 떡국떡으로 떡볶이',100,9000,{k:'photo',src:C('bab')})]);
ex('ex_art','일러스트 창고','art_box_demo','매주 올라오는 그림',X(18),31800,[post('겨울 시리즈 3',800,8800,{k:'photo',src:X(18)})]);
ex('ex_game','인디게임 발견','indie_find_demo','작지만 재밌는 게임',X(5),15400,[post('이번 주 추천: 눈밭 우체부',1200,5100)]);
ex('ex_travel','골목 여행','alley_trip_demo','국내 작은 동네 여행',X(6),52600,[post('통영의 겨울 골목 📍',1300,14000,{k:'photo',src:X(6)})]);

/* 봇 대화 */
L.push(chat('b_weather','b',{peer:'b_weather',started:1,msgs:[m('me','/start',3300),m('b_weather','안녕하세요! 도시를 고르거나 이름을 보내 주세요. (샘플 날씨)',3299,{kb:[[{t:'서울',cb:'w:서울'},{t:'부산',cb:'w:부산'}],[{t:'제주',cb:'w:제주'},{t:'도쿄',cb:'w:도쿄'}]]})]}));
L.push(chat('b_plan','b',{peer:'b_plan',started:1,msgs:[m('me','/start',2800),m('b_plan','할 일을 그냥 보내면 목록에 담아요.\n/list 목록 보기',2799)]}));
/* 고정 메시지 표시 연결 */
L.forEach(c=>{const p=c.msgs.filter(x=>x.pin).map(x=>x.id);if(c.pins){const q=c.msgs.find(x=>x.k==='poll');p.push(q.id);q.pin=1}c.pins=p});
return L};

TG.seedFolders=()=>[
{id:'f_personal',name:'개인',types:['u','s'],ids:[],no:[]},
{id:'f_group',name:'그룹',types:['g'],ids:[],no:[]},
{id:'f_channel',name:'채널',types:['c'],ids:[],no:[]},
{id:'f_unread',name:'읽지 않음',types:['u','g','c','b','s'],unread:1,ids:[],no:[]},
{id:'f_work',name:'업무',types:[],ids:['sy','g_proj'],no:[]}];

TG.seedStories=now=>{const s=(u,ago,o)=>Object.assign({id:'s_'+u+'_'+ago,u,t:now-ago*6e4,privacy:'all',views:[],items:[]},o);return[
s('mj',120,{kind:'photo',src:F('n3'),cap:'성수 나들이 🌿',els:[{k:'loc',v:'성수동',x:50,y:78}]}),
s('mj',60,{kind:'photo',src:X(3),cap:'케이크 최고'}),
s('hr',200,{kind:'video',src:V(3)+'.mp4',poster:V(3)+'.jpg',cap:'콘서트 가는 길 💜',music:5}),
s('tj',400,{kind:'photo',src:X(9),cap:'필름 한 롤'}),
s('yk',600,{kind:'photo',src:X(14),cap:'한강 · 漢江'}),
s('ar',800,{kind:'photo',src:F('n8'),cap:'새 그림 ✏️',els:[{k:'link',v:'arin.example',x:50,y:82}]}),
s('me',900,{kind:'photo',src:X(4),cap:'작년 바다',views:[{u:'mj',r:'❤️'},{u:'jh'},{u:'sy',r:'🔥'},{u:'tj'}],seen:1,pinned:1})]};

TG.seedCalls=now=>[
{id:'k1',u:'jh',dir:'in',video:0,t:now-700*6e4,dur:192},
{id:'k2',u:'mom',dir:'out',video:1,t:now-1900*6e4,dur:640},
{id:'k3',u:'sy',dir:'in',video:0,t:now-2900*6e4,dur:0,miss:1},
{id:'k4',u:'hr',dir:'out',video:0,t:now-5000*6e4,dur:75}];
})();

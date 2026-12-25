/* 네이버웹툰 샘플 그림(전역 ART): 표지·컷·회차 그림을 코드로 그린 SVG. 모두 지어낸 인물·장면 */
window.ART=(function(){
const u=(w,h,s)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*2}" height="${h*2}">${s}</svg>`),
 HC=['#2b2230','#6b3f22','#c98a3c','#7c4a86','#37507a','#a33a3a'],OF=['#3d5a99','#e2574c','#2f8f6b','#f0b43c','#6c5ab7','#33363f','#e98bab','#4aa3c7'],EY=['#5a3a22','#2d6a8c','#3b7a4b','#7a4a9c'];
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5;return s-Math.floor(s)};
/* 인물: (x,y)=얼굴 가운데, s=얼굴 반지름. e: 0 미소 1 놀람 2 화남 3 슬픔 4 활짝 */
const BK=['','M-104-20C-120 60-118 170-96 236L96 236C118 170 120 60 104-20z','M-106-20C-122 40-116 84-88 104L88 104C116 84 122 40 106-20z','M70-60C150-70 176 40 134 130C126 70 110 30 78 10z'],
 FR=['M-104 6C-122-84-60-134 4-130C74-132 122-80 104 8C98-20 88-38 74-52C60-30 46-26 30-52C16-26-6-22-22-50C-38-22-58-22-72-46C-88-34-98-14-104 6z','M-106 30C-126-84-62-130 0-130C62-130 126-84 106 30C96-6 88-32 62-58C20-20-40-24-70-52C-90-26-98-4-106 30z','M-106 44C-124-80-64-130 0-130C64-130 124-80 106 44C100 6 94-20 84-34L-84-34C-94-20-100 6-106 44z','M-104 10C-120-86-58-130 4-130C66-130 120-84 104 10C96-30 70-62 20-72C-30-66-84-42-104 10z'];
const who=(x,y,s,c,e,f)=>{const h=HC[c%6],st=(c*5+2)%4,o=OF[(c*3)%8],ey=EY[c%4],k=s/100,L=(a,b)=>`<path d="${a}" fill="none" stroke="#2a1c1c" stroke-width="${b||6}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const eye=q=>e===4?L(`M${q*42-20} 18q20-22 40 0`,7):`<ellipse cx="${q*42}" cy="16" rx="19" ry="${e===1?25:21}" fill="#fff"/><ellipse cx="${q*42+2}" cy="19" rx="13" ry="${e===1?14:17}" fill="${ey}"/><circle cx="${q*42+2}" cy="20" r="7" fill="#1a1218"/><circle cx="${q*42-3}" cy="11" r="5" fill="#fff"/>`+L(`M${q*42-21} ${e===1?-2:6}q21-18 42 0`,7);
 return `<g transform="translate(${x} ${y}) scale(${f?-k:k} ${k})"><path d="${BK[st]}" fill="${h}"/>${st===3?`<circle cx="76" cy="-52" r="16" fill="${o}"/>`:''}
<path d="M-34 70L-38 150L38 150L34 70z" fill="#efc09c"/><path d="M-190 420C-186 190-120 156-42 138Q0 176 42 138C120 156 186 190 190 420z" fill="${o}"/><path d="M-42 138Q0 196 42 138L58 150Q0 226-58 150z" fill="#fff" opacity=".85"/><path d="M-112 420L-104 250M112 420L104 250" stroke="#000" stroke-width="5" opacity=".18"/>
<ellipse cx="-98" cy="18" rx="15" ry="22" fill="#f3c7a4"/><ellipse cx="98" cy="18" rx="15" ry="22" fill="#f3c7a4"/><path d="M-98-10C-100 60-46 112 0 114C46 112 100 60 98-10C96-112-96-112-98-10z" fill="#ffe1c7"/>
${eye(-1)}${eye(1)}${L(e===2?'M-64-14L-24-2M64-14L24-2':e===3?'M-62-10Q-44-24-24-26M62-10Q44-24 24-26':'M-64-20Q-44-34-24-24M64-20Q44-34 24-24',6)}<path d="M-3 44l5 8h-7" fill="none" stroke="#c98b6b" stroke-width="4"/>
${e===1?'<ellipse cx="0" cy="78" rx="12" ry="15" fill="#8c2f2f"/>':e===2?L('M-20 80Q0 66 20 80'):e===3?L('M-15 80Q0 70 15 80')+'<path d="M-54 44q-9 20 0 26q9-6 0-26" fill="#7cc8f5"/>':e===4?'<path d="M-24 66Q0 104 24 66z" fill="#8c2f2f"/>':L('M-18 72Q0 88 18 72')}
<ellipse cx="-64" cy="52" rx="17" ry="9" fill="#ff9c8f" opacity=".5"/><ellipse cx="64" cy="52" rx="17" ry="9" fill="#ff9c8f" opacity=".5"/><path d="${FR[st]}" fill="${h}"/><path d="M-60-92Q-10-118 44-98" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".28"/></g>`};
/* 배경 b: 0 방 1 밤거리 2 숲 3 하늘·바다 4 교실 5 집중선 6 반짝이 */
const G=(id,a,b2)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b2}"/></linearGradient></defs>`,bg=(b,w,h,n)=>{const R=(a,c)=>`<rect width="${w}" height="${h}" fill="${a}"/>`;let s='';
 if(b===0){s=G('g','#f7e3c8','#e9c49c')+R('url(#g)')+`<rect x="${w*.58}" y="${h*.1}" width="${w*.3}" height="${h*.36}" fill="#bfe3f5" stroke="#fff" stroke-width="8"/><path d="M${w*.73} ${h*.1}v${h*.36}" stroke="#fff" stroke-width="5"/><rect y="${h*.8}" width="${w}" height="${h*.2}" fill="#b98456"/><rect x="${w*.08}" y="${h*.44}" width="${w*.26}" height="${h*.37}" rx="4" fill="#8c5b3a"/>`;for(let i=0;i<7;i++)s+=`<rect x="${w*(.1+i*.032)}" y="${h*.48}" width="${w*.024}" height="${h*.12}" fill="${OF[(i+n)%8]}"/>`}
 else if(b===1){s=G('g','#141a3c','#6d4a86')+R('url(#g)')+`<circle cx="${w*.78}" cy="${h*.16}" r="${w*.07}" fill="#fff3c4"/>`;for(let i=0;i<7;i++){const x=w*i/7,H=h*(.3+rnd(i+n)*.35);s+=`<rect x="${x}" y="${h-H}" width="${w/7+1}" height="${H}" fill="${i%2?'#1b1f3f':'#262b54'}"/>`;for(let j=0;j<8;j++)if(rnd(i*9+j+n)>.45)s+=`<rect x="${x+w*(.02+.05*(j%2))}" y="${h-H+h*.03+Math.floor(j/2)*h*.06}" width="${w*.03}" height="${h*.025}" fill="#ffd97a"/>`}}
 else if(b===2){s=G('g','#d9f0c9','#8cc48a')+R('url(#g)');for(let i=0;i<9;i++){const x=w*(i/8),H=h*(.55+rnd(i+n)*.3),c=['#5fa46b','#478a5c','#2f6e4c'][i%3];s+=`<path d="M${x-w*.13} ${h}L${x} ${h-H}L${x+w*.13} ${h}z" fill="${c}"/>`}s+=`<ellipse cx="${w/2}" cy="${h}" rx="${w*.7}" ry="${h*.12}" fill="#2a5b41"/>`}
 else if(b===3){s=G('g','#7cc7f2','#e6f7ff')+R('url(#g)')+`<g fill="#fff"><ellipse cx="${w*.25}" cy="${h*.2}" rx="${w*.16}" ry="${h*.035}"/><ellipse cx="${w*.32}" cy="${h*.175}" rx="${w*.09}" ry="${h*.035}"/><ellipse cx="${w*.78}" cy="${h*.3}" rx="${w*.14}" ry="${h*.03}"/></g><rect y="${h*.66}" width="${w}" height="${h*.34}" fill="#2f8fc0"/><path d="M0 ${h*.74}h${w*.4}M${w*.5} ${h*.8}h${w*.5}M${w*.1} ${h*.88}h${w*.5}" stroke="#fff" stroke-width="3" opacity=".5"/>`}
 else if(b===4){s=R('#efe7d2')+`<rect x="${w*.08}" y="${h*.1}" width="${w*.84}" height="${h*.36}" rx="4" fill="#2f5a48" stroke="#b98a55" stroke-width="9"/><path d="M${w*.16} ${h*.2}h${w*.3}M${w*.16} ${h*.27}h${w*.2}" stroke="#fff" stroke-width="4" opacity=".7"/><rect y="${h*.74}" width="${w}" height="${h*.26}" fill="#c99a63"/>`}
 else if(b===5){s=R(['#fff3b8','#ffd9d0','#d9e6ff'][n%3]);for(let i=0;i<44;i++){const a=i/44*6.283+rnd(i)*.08,q=.34+rnd(i+7)*.14,W=w*1.4,x=w/2,y=h/2;s+=`<path d="M${x+Math.cos(a)*w*q} ${y+Math.sin(a)*h*q}L${x+Math.cos(a-.03)*W} ${y+Math.sin(a-.03)*W}L${x+Math.cos(a+.03)*W} ${y+Math.sin(a+.03)*W}z" fill="#2a1c1c" opacity=".8"/>`}}
 else{s=G('g','#ffd9e6','#ffeedd')+R('url(#g)');for(let i=0;i<16;i++){const x=rnd(i+n)*w,y=rnd(i*3+n)*h,r=5+rnd(i+5)*12;s+=i%2?`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".6"/>`:`<path d="M${x} ${y-r}q${r*.15} ${r*.85} ${r} ${r}q-${r*.85} ${r*.15}-${r} ${r}q-${r*.15}-${r*.85}-${r}-${r}q${r*.85}-${r*.15} ${r}-${r}" fill="#ff9fc0" opacity=".7"/>`}}
 return s};
const GB={일상:0,판타지:2,로맨스:6,개그:5,스릴러:1,액션:5,드라마:3,스포츠:4},esc=s=>String(s).replace(/[<&>]/g,''),font='font-family="Pretendard,Apple SD Gothic Neo,Noto Sans KR,sans-serif" font-weight="900"';
/* 표지 w:{cv,t,g} */
const cover=w=>{const i=w.cv,l=esc(w.t).split(' '),n=l.length>2?[l.slice(0,-1).join(' '),l[l.length-1]]:l,fs=q=>Math.min(27,112/Math.max(3,[...q].reduce((a,c)=>a+(c===' '?.35:1),0))),y0=n.length>1?116:134,dk=GB[w.g]===1;
 let y=y0;return u(120,156,bg(GB[w.g]||0,120,156,i)+(i%3===0?who(88,56,20,i+7,(i+1)%5,1):'')+who(i%3===0?48:60,66,i%3===0?28:33,i,[0,4,2,1][i%4])+`<defs><linearGradient id="t" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></linearGradient></defs><rect y="86" width="120" height="70" fill="url(#t)"/>`+n.map((q,j)=>{const f=fs(q),r=`<text x="60" y="${y}" font-size="${f}" text-anchor="middle" ${font} fill="${j===n.length-1?(dk?'#ffe27a':'#fff'):'#fff'}" stroke="#1b1420" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${q}</text>`;y+=Math.max(20,f*.98);return r}).join(''))};
/* 말풍선 */
const wrapT=(t,m)=>{const o=[''];esc(t).split(' ').forEach(q=>{const c=o[o.length-1];if((c+' '+q).length>m&&c)o.push(q);else o[o.length-1]=c?c+' '+q:q});return o},
 say=(t,x,y,tx,ty)=>{if(!t)return'';const l=wrapT(t,9),w=Math.max(...l.map(q=>q.length))*16+46,h=l.length*22+34;x=Math.max(w/2+8,Math.min(352-w/2,x));return `<path d="M${x-13} ${y+h/2-8}L${tx} ${ty}L${x+13} ${y+h/2-8}z" fill="#fff" stroke="#1c1418" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${h/2}" fill="#fff" stroke="#1c1418" stroke-width="2.5"/><path d="M${x-11} ${y+h/2-9}h22" stroke="#fff" stroke-width="6"/>`+l.map((q,i)=>`<text x="${x}" y="${y+6+(i-(l.length-1)/2)*22}" font-size="16" text-anchor="middle" ${font.replace('900','600')} fill="#1c1418">${q}</text>`).join('')};
/* 컷 하나(가로 360). k=몇 번째, t=[대사,대사2] */
const HT=[430,390,300,440,210,380,400,320,420,260],FX=['두근','번쩍!','쿵','휙—','덜컹'];
const cut=(w,e,k,t)=>{const i=w.cv,h=HT[k%10],b=GB[w.g]||0,a=i,z=i+7,n=i+e+k;t=t||[];let s='';const cap=(q,y)=>q?`<rect x="20" y="${y}" width="${q.length*14+28}" height="34" fill="#fffdf4" stroke="#1c1418" stroke-width="1.500"/><text x="34" y="${y+22}" font-size="14" ${font.replace('900','600')} fill="#1c1418">${esc(q)}</text>`:'';
 switch(k%10){case 0:s=bg(b===5?1:b,360,h,n)+who(110,h-66,24,a,0)+cap(t[0],22);break;
 case 1:s=bg(b===5?0:b,360,h,n)+who(240,250,72,a,[0,1,3][n%3])+say(t[0],120,72,190,168);break;
 case 2:s=bg(5,360,h,n)+who(180,170,92,z,1,1)+`<text x="66" y="250" font-size="46" ${font} fill="#e2342b" stroke="#fff" stroke-width="8" paint-order="stroke" transform="rotate(-12 66 250)">${FX[n%5]}</text>`;break;
 case 3:s=bg(b===5?4:b,360,h,n+3)+who(92,300,56,a,2)+who(272,290,56,z,3,1)+say(t[0],112,64,100,200)+say(t[1],250,150,268,212);break;
 case 4:s=`<rect width="360" height="${h}" fill="#17131c"/>`+wrapT(t[0]||'',14).map((q,j)=>`<text x="180" y="${98+j*30}" font-size="18" text-anchor="middle" ${font.replace('900','500')} fill="#f4efe6">${q}</text>`).join('');break;
 case 5:s=bg(3,360,h,n)+who(180,230,78,a,4)+say(t[0],100,60,150,140);break;
 case 6:s=bg(6,360,h,n)+who(130,250,74,z,0)+say(t[0],252,80,180,176);break;
 case 7:s=bg(1,360,h,n+2)+who(286,h-50,20,a,0)+who(236,h-48,20,z,0,1)+cap(t[0],20);break;
 case 8:s=bg(b===5?0:b,360,h,n+1)+who(120,276,78,a,1)+say(t[0],242,84,180,190);break;
 default:s=`<rect width="360" height="${h}" fill="#fff"/><text x="180" y="120" font-size="17" text-anchor="middle" ${font.replace('900','600')} fill="#1c1418">${esc(t[0]||'')}</text><text x="180" y="160" font-size="13" text-anchor="middle" ${font.replace('900','500')} fill="#888">다음 화에 계속</text>`}
 return u(360,h,s)};
/* 회차 작은 그림 */
const th=(w,e)=>u(144,96,bg([GB[w.g]||0,5,3,6][e%4],144,96,w.cv+e)+who(e%2?96:50,54,e%3?24:32,e%3?w.cv:w.cv+7,e%5,e%2));
return{cover,cut,th,HT,who,bg,u};
})();
/* 회차 대사: 줄마다 [컷 번호별 글] */
window.WTS=[['평범한 화요일 저녁',['저기, 이거 떨어뜨리셨어요.'],0,['왜 이제 말해!','미안… 놀랄까 봐.'],'그날부터 모든 게 달라졌다.',['그래도 다행이다!'],['내일도 여기 있을 거지?'],'집으로 가는 길',['잠깐, 저 불빛 뭐지?'],'문이 저절로 열렸다.'],
['비가 그친 다음 날',['오늘은 조용하네…'],0,['너, 어제 거기 있었지?','그걸 어떻게 알아?'],'아무도 모르는 줄 알았는데.',['좋아, 같이 가자!'],['약속은 꼭 지킬게.'],'밤 열한 시',['발소리가 들려.'],'누군가 이름을 불렀다.'],
['개학 첫날',['자리가 여기 맞나?'],0,['그건 내 자리야.','먼저 앉은 사람이 임자지!'],'첫인상은 최악이었다.',['하하, 농담이야!'],['도시락 같이 먹을래?'],'방과 후 옥상',['저 편지, 누가 뒀지?'],'편지에는 내 이름이 있었다.'],
['세 번째 시험 날',['이번엔 꼭 해낸다.'],0,['포기하는 게 좋을걸.','한 번만 더 해 볼게.'],'숨을 크게 들이마셨다.',['됐다! 됐어!'],['처음부터 믿고 있었어.'],'불 켜진 가게 앞',['어? 문이 잠겼어.'],'시계가 거꾸로 돌고 있었다.']];

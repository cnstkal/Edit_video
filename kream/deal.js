/* 거래: 수수료, 구매·판매, 입찰 체결, 검수, 배송, 정산, 발매 응모, 중고 판매. 모두 가상이고 실제 결제는 없다 */
(function(){
const S=()=>KR.S(),{id,won,note}=KR,H=36e5,D=24*H,fl=n=>Math.floor(n/100)*100;
/* 수수료(부가세 포함): 구매 일반 3%·프리미엄 2%, 판매 2,500원(프리미엄 20,000원) + 등급 요율. USED 는 0 */
KR.LV=[.06,.05875,.0575,.05625,.055];KR.LVP=[.031,.02975,.0285,.02725,.026];
KR.feeB=(p,a)=>p.u?0:fl(Math.min(a*(KR.has(p,'p')?.02:.03),3e5)*1.1);
KR.feeS=(p,a)=>p.u?0:Math.min(fl((KR.has(p,'p')?2e4:2500)+a*(KR.has(p,'p')?KR.LVP:KR.LV)[S().lv-1]),3e5);
KR.pts=()=>S().pt.reduce((a,x)=>a+x.a,0);
KR.cpOk=(c,a,fast)=>c.k==='ship'?!fast:c.k==='fast'?fast:a>=(c.m||0);
KR.quote=(p,a,o={})=>{const fee=KR.feeB(p,a),ship=o.keep?0:o.fast?5000:3000,c=S().cp.find(x=>x.id===o.cp),dc=c&&KR.cpOk(c,a,o.fast)?(c.k==='won'?c.a:Math.min(ship,c.a)):0,pt=Math.min(o.pt||0,a+fee+ship-dc);return{fee,ship,dc,pt,total:a+fee+ship-dc-pt}};
/* 상품마다 가능한 판매 방식이 다르다 */
KR.ways=p=>{const o=[{k:'std',n:'검수센터 선불 발송',d:'체결된 뒤 48시간 안에 센터로 보냅니다'}];if(KR.has(p,'f')&&!KR.has(p,'L')&&/sn|cl|bg|ac|et|wl/.test(p.c))o.push({k:'store',n:'보관 판매',d:'먼저 창고에 보내 검수를 끝내 두고, 팔리면 바로 정산됩니다'});return o};
KR.wayNo=p=>KR.ways(p).length>1?'':/cd|fg|lg|fd/.test(p.c)?'컬렉터블은 보관 판매를 받지 않습니다.':KR.has(p,'L')||KR.has(p,'p')?'고가 상품은 보관 판매를 받지 않습니다.':'이 상품은 빠른배송 대상이 아니라 보관 판매를 할 수 없습니다.';
/* 단계 */
KR.ST=['발송 대기','발송 완료','센터 도착','검수 중','검수 합격','배송 준비','배송 중','배송 완료'];KR.STX=['판매자가 상품을 보내기를 기다리고 있습니다.','판매자가 검수센터로 상품을 보냈습니다.','검수센터에 상품이 도착했습니다.','전문 검수원이 상품을 확인하고 있습니다.','모든 항목을 통과했습니다.','포장을 마치고 택배사를 기다립니다.','상품이 배송지로 가고 있습니다.','상품이 도착했습니다.'];
KR.stN=o=>o.cx?'취소 완료':o.bad?o.res==='refund'?'환불 완료':o.res==='back'?'반송 중':o.res==='backed'?'반송 완료':'검수 불합격':o.side==='store'&&o.st===4?'보관 완료':KR.ST[o.st];
KR.CK=[['정품 여부','auth'],['상품 상태','state'],['오염 및 파손','dirt'],['사용 흔적','wear'],['구성품','kit'],['사이즈 및 옵션','size'],['제품 라벨','label'],['박스 및 포장','box']];
const WHY=[[2,'앞코에 지워지지 않는 오염이 있습니다.',1],[3,'밑창에서 착용 흔적이 확인되었습니다.',0],[4,'여분 끈 등 구성품이 빠져 있습니다.',1],[5,'주문한 사이즈와 라벨의 사이즈가 다릅니다.',0],[7,'박스 모서리가 크게 찢어져 있습니다.',1],[6,'제품 라벨이 훼손되어 있습니다.',0]];
const WHY2=[[2,'표면에 설명에 없던 스크래치가 있습니다.',1],[4,'설명에 적힌 구성품과 다릅니다.',1],[1,'상품 상태가 등록한 등급과 다릅니다.',0]];
const step=()=>({f:6e3,n:14e3,s:6e4})[S().set.spd]||14e3;
const inv=()=>'6'+String(Math.floor(1e10+Math.random()*9e10));
const add=(s,o)=>{o.id=id();o.no=(o.side==='buy'?'B':o.side==='sell'?'A':'S')+'-SN'+String(Date.now()).slice(-8)+(10+s.or.length%90);o.t=Date.now();o.lg=[[o.st,o.t]];o.nx=o.t+step();s.or=[o].concat(s.or);return o};
const adr=()=>S().ad.find(a=>a.d)||S().ad[0];KR.adr=adr;KR.card=()=>S().cd.find(c=>c.d)||S().cd[0];
const spend=(s,q,x,cp)=>{if(q.pt)s.pt=[{t:Date.now(),x,a:-q.pt}].concat(s.pt);if(cp)s.cp=s.cp.filter(c=>c.id!==cp)};
/* 즉시 구매 */
KR.buyNow=(p,z,o)=>{const a=o.price,q=KR.quote(p,a,o);let r;KR.set(s=>{r=add(s,{side:'buy',pid:p.id,z,a,fee:q.fee,ship:q.ship,dc:q.dc,pt:q.pt,total:q.total,fast:o.fast?1:0,drop:o.drop?1:0,st:o.fast||o.drop?5:0,ad:o.ad,cd:o.cd,rq:o.rq||''});spend(s,q,p.k+' 구매',q.dc?o.cp:0);if(p.u){s.us=[p.id].concat(s.us)}else if(!o.drop)KR.trade(p,z,a,1);s.bs=s.bs.filter(b=>!(b.p===p.id&&b.z===z))});note('buy','구매가 체결되었습니다. '+p.k+' '+z,['order',r.id],p.id,'trade');KR.ping();return r};
/* 즉시 판매 / 보관 상품은 이미 검수를 마쳐 바로 정산 */
const sold=(s,p,z,a,vt,way)=>{const fee=KR.feeS(p,a),o=add(s,{side:'sell',pid:p.id,z,a,fee,set:a-fee,st:vt?5:0,way:vt?'store':way||'std',vt:vt||0});if(vt){s.vt=s.vt.filter(x=>x.id!==vt);o.paid=o.t}return o};
KR.sellNow=(p,z,a,vt)=>{let r;KR.set(s=>{r=sold(s,p,z,a,vt);KR.trade(p,z,a,1)});note('sell',vt?'보관 상품이 판매되어 바로 정산했습니다. '+p.k:'판매가 체결되었습니다. 48시간 안에 발송해 주세요. '+p.k+' '+z,['order',r.id],p.id,'trade');KR.ping();return r};
/* 보관 판매 신청 */
KR.toStore=(p,z,n)=>{let r;KR.set(s=>{for(let i=0;i<n;i++)r=add(s,{side:'store',pid:p.id,z,a:0,fee:0,st:0})});return r};
/* 입찰: 값이 맞으면 그 자리에서 체결된다 */
KR.bidBuy=(p,z,pr,days,o)=>{const a=KR.ask(p,z);if(a&&pr>=a)return{o:KR.buyNow(p,z,Object.assign({},o,{price:a}))};const b={id:id(),side:'buy',pid:p.id,z,pr,d:days,to:Date.now()+days*D,t:Date.now(),st:'live',ad:o.ad,cd:o.cd,pt:o.pt||0,cp:o.cp||0};KR.set(s=>{s.bd=[b].concat(s.bd)});return{b}};
KR.bidSell=(p,z,pr,days,vt)=>{const a=KR.bid(p,z);if(a&&pr<=a)return{o:KR.sellNow(p,z,a,vt)};const b={id:id(),side:'sell',pid:p.id,z,pr,d:days,to:Date.now()+days*D,t:Date.now(),st:'live',vt:vt||0};KR.set(s=>{s.bd=[b].concat(s.bd)});return{b}};
KR.bidEdit=(i,pr,days)=>{const b=S().bd.find(x=>x.id===i),p=KR.p(b.pid),buy=b.side==='buy',q=buy?KR.ask(p,b.z):KR.bid(p,b.z);if(b.st==='live'&&(buy?pr>=q:pr<=q&&q)){KR.set(()=>{b.pr=pr});return fill(b,q)}KR.set(()=>{b.pr=pr;b.d=days;b.to=Date.now()+days*D;b.t=Date.now();b.st='live'})};
KR.bidCx=i=>KR.set(s=>{s.bd.find(x=>x.id===i).st='cx'});KR.bidDel=i=>KR.set(s=>{s.bd=s.bd.filter(x=>x.id!==i)});
const fill=KR.fill=(b,pr)=>{const p=KR.p(b.pid);let r;b.st='done';b.ft=Date.now();b.fp=pr;if(b.side==='buy'){const s=S(),q=KR.quote(p,pr,{pt:Math.min(b.pt,KR.pts()),cp:b.cp});r=add(s,{side:'buy',pid:p.id,z:b.z,a:pr,fee:q.fee,ship:q.ship,dc:q.dc,pt:q.pt,total:q.total,st:0,ad:b.ad,cd:b.cd,bid:1});spend(s,q,p.k+' 구매',q.dc?b.cp:0);note('buy','구매 입찰이 체결되었습니다. '+p.k+' '+b.z+' '+won(pr),['order',r.id],p.id,'trade')}else{r=sold(S(),p,b.z,pr,b.vt);r.bid=1;note('sell','판매 입찰이 체결되었습니다. '+p.k+' '+b.z+' '+won(pr),['order',r.id],p.id,'trade')}b.oid=r.id;KR.trade(p,b.z,pr,1);KR.set(()=>{});return r};
/* 내 입찰이 가장 유리할 때만 기다린 끝에 시장이 받아 준다 */
const bids=now=>S().bd.forEach(b=>{if(b.st!=='live')return;if(now>b.to){b.st='end';note(b.side==='buy'?'buy':'sell','입찰 기간이 끝났습니다. '+KR.p(b.pid).k,['bids',b.side],b.pid,'trade');return}const p=KR.p(b.pid),buy=b.side==='buy',a=KR.ask(p,b.z),q=KR.bid(p,b.z);if(buy?pr1(b.pr>=a,a):pr1(b.pr<=q,q))return;function pr1(ok,x){if(ok&&x){fill(b,x);return 1}}if(now-b.t>9e3&&(buy?b.pr>=q:b.pr<=a)&&Math.random()<.14)fill(b,b.pr)});
/* 검수 결과 */
const verdict=o=>{const m=S().set.ins,p=KR.p(o.pid),bad=m==='bad'||(m==='auto'&&Math.random()<.12);if(!bad)return;const w=p.u?WHY2:/sn/.test(p.c)?WHY:WHY.filter(x=>x[0]!==3&&(p.sz.length>1||x[0]!==5)),r=w[KR.hash(o.id)%w.length];o.bad=1;o.why=r[0];o.whx=p.c==='sn'||p.u?r[1]:r[1].replace('앞코에','표면에').replace('여분 끈 등 ','');o.soft=r[2]};
const ORD={buy:o=>o.st===4?'검수에 합격했습니다. ':o.st===2?'상품이 검수센터에 도착했습니다. ':o.st===6?'배송을 시작했습니다. ':o.st===7?'배송이 끝났습니다. ':'',sell:o=>o.st===4?'검수에 합격해 정산했습니다. ':o.st===2?'보낸 상품이 검수센터에 도착했습니다. ':'',store:o=>o.st===4?'검수에 합격해 창고에 보관했습니다. ':o.st===2?'보관 신청 상품이 센터에 도착했습니다. ':''};
KR.next=(o,now=Date.now())=>{if(o.cx||o.st>=7||(o.bad&&o.res!=='back'))return;const p=KR.p(o.pid);
if(o.res==='back'){o.res='backed';o.lg.push(['b',now]);return}
if(o.side==='store'&&o.st>=4)return;if(o.side!=='buy'&&o.st===0&&!o.inv)return;
if(o.st===3){verdict(o);if(o.bad){o.lg.push(['f',now]);note('ins','검수에서 불합격했습니다. '+p.k,['order',o.id],o.pid,'trade');return}}
o.st++;o.lg.push([o.st,now]);o.nx=now+step();if(o.st===1&&!o.inv)o.inv=inv();if(o.st===6)o.dl=inv();
if(o.st===4&&o.side==='sell'&&!o.paid)o.paid=now;if(o.st===4&&o.side==='store')S().vt=[{id:id(),pid:o.pid,z:o.z,t:now,oid:o.id}].concat(S().vt);
const m=ORD[o.side](o);if(m)note(o.st>=6?'ship':'ins',m+p.k,['order',o.id],o.pid,o.st>=6?'ship':'trade')};
KR.nextOf=i=>KR.set(s=>KR.next(s.or.find(o=>o.id===i)));
const orders=now=>S().or.forEach(o=>{if(now>=o.nx&&!o.cx&&o.st<7)KR.next(o,now)});
KR.send=(i,co,n)=>KR.set(s=>{const o=s.or.find(x=>x.id===i);o.co=co;o.inv=n;o.st=1;o.lg.push([1,Date.now()]);o.nx=Date.now()+step()});KR.inv=inv;
/* 취소: 구매는 30분 안 무료, 그 뒤 발송 전까지 5,000원. 발송하면 취소할 수 없다 */
KR.canCx=o=>!o.cx&&!o.bad&&(o.side==='buy'?(o.fast||o.drop?o.st===5:o.st===0):o.st===0&&!o.inv);
KR.cxFee=o=>o.side==='buy'?Date.now()-o.t<30*6e4?0:5000:o.side==='sell'?Math.round(o.a*.1):0;
KR.cancel=o=>KR.set(s=>{o.cxf=KR.cxFee(o);o.cx=Date.now();o.lg.push(['c',o.cx]);if(o.pt)s.pt=[{t:o.cx,x:'구매 취소 환급',a:o.pt}].concat(s.pt);if(KR.p(o.pid).u&&o.side==='buy')s.us=s.us.filter(x=>x!==o.pid)});
/* 불합격 뒤에 할 일 */
KR.after=(o,k)=>KR.set(s=>{const t=Date.now();if(k==='keep'){o.keep=1;o.bad=0;o.st=5;o.nx=t+step();o.a2=Math.round(o.a*.95/1000)*1000;o.lg.push([5,t])}else if(k==='refund'){o.res=k;o.lg.push(['r',t]);if(o.pt)s.pt=[{t,x:'검수 불합격 환급',a:o.pt}].concat(s.pt)}else{o.res='back';o.nx=t+step()*2;o.inb=inv();o.lg.push(['k',t])}});
KR.settled=()=>S().or.filter(o=>o.side==='sell'&&o.paid);
/* 발매 응모 */
KR.phase=r=>{const n=Date.now();return n<r.o?0:n<r.c?1:2};KR.PH=['발매 예정','발매 중','발매 완료'];KR.isDraw=r=>/응모/.test(r.m);
KR.enter=(p,z)=>{KR.set(s=>{s.en[p]={z,t:Date.now(),r:0}});note('rel','응모를 마쳤습니다. 이 연습에서는 30초쯤 뒤에 결과가 나옵니다. '+KR.p(p).k,['drop',p],p,'rel')};
const draws=now=>{Object.keys(S().en).forEach(k=>{const e=S().en[k];if(!e.r&&now-e.t>3e4){e.r=Math.random()<.5?1:2;note('rel',(e.r===1?'응모에 당첨되었습니다. 발매가로 살 수 있습니다. ':'아쉽지만 당첨되지 않았습니다. ')+KR.p(k).k,['drop',k],k,'rel')}});KR.REL.forEach(r=>{const a=S().al2[r.p];if(a===1&&now>=r.o){S().al2[r.p]=2;note('rel',KR.p(r.p).k+' 발매가 시작되었습니다.',['drop',r.p],r.p,'rel')}})};
/* 관심 상품 가격, 스타일 반응, 내 중고 상품 */
const watch=()=>{const s=S();s.svp=s.svp||{};s.sv.forEach(i=>{const p=KR.p(i);if(!p||p.u||KR.soon(p))return;const n=KR.lowAsk(p),o=s.svp[i];if(!o){s.svp[i]=n;return}const r=(n-o)/o;if(Math.abs(r)>=.04){s.svp[i]=n;note('price',`관심 상품 ${p.k} 즉시 구매가가 ${Math.abs(r*100).toFixed(1)}% ${r>0?'올랐습니다':'내렸습니다'}. ${won(n)}`,['item',i],i,'price')}})};
const SAY=['색감이 정말 좋네요','정사이즈로 신으셨나요?','저도 이거 고민 중이었어요','사진 분위기 최고예요','오늘 코디 저장해 갑니다'];
const social=now=>S().my.forEach(p=>{if(now-p.t>8e3&&p.l<40&&Math.random()<.12){const u=KR.USE[Math.floor(Math.random()*KR.USE.length)];p.l+=1+Math.floor(Math.random()*3);note('style',`${u.n} 님이 내 스타일을 좋아합니다.`,['post',p.id],p.im[0],'style');if(Math.random()<.45){const x=SAY[Math.floor(Math.random()*SAY.length)];S().cm[p.id]=(S().cm[p.id]||[]).concat({id:id(),u:u.id,x,t:now});note('style',`${u.n} 님이 댓글을 남겼습니다: ${x}`,['post',p.id],p.im[0],'style')}}});
const used=now=>S().myu.forEach(u=>{if(u.st==='wait'&&now-u.t>12e3){u.st='sale';u.t2=now;note('ins','중고 상품 등록이 승인되어 판매를 시작했습니다. '+u.k,['used',u.id],u.id,'trade')}else if(u.st==='sale'&&now-u.t2>25e3&&Math.random()<.06){u.st='sold';const o=add(S(),{side:'sell',pid:u.id,z:'ONE SIZE',a:u.pr,fee:0,set:u.pr,st:0,way:'std',used:1});note('sell','중고 상품이 팔렸습니다. 48시간 안에 발송해 주세요. '+u.k,['order',o.id],u.id,'trade')}});
KR.HK.push(bids,orders,draws,watch,social,used);
KR.fav=i=>{const p=KR.p(i),on=!S().sv.includes(i);KR.set(s=>{s.sv=on?[i].concat(s.sv):s.sv.filter(x=>x!==i);if(on&&p&&!p.u)(s.svp=s.svp||{})[i]=KR.price(p)})};
})();

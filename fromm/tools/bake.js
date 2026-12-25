/* 아티 사진·기본 사진을 p/ 에 굽는다. 저장소 맨 위에서 8123 포트로 서버를 켠 뒤: node fromm/tools/bake.js */
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:8123/fromm/tools/bake.html');
const R=await p.evaluate(()=>{const o={},mk=(n,w,h,f,q)=>{const c=document.createElement('canvas');c.width=w;c.height=h;K.on(c.getContext('2d'),g=>f(g,w,h));o[n]=c.toDataURL('image/jpeg',q||.86)};
for(let i=0;i<7;i++){mk('a'+(i+1),480,480,(g,w,h)=>FA.por(g,i,0,0,w,h));mk('s'+(i+1),720,960,(g,w,h)=>FA.por(g,i,0,0,w,h))}
[1,2,3,4,6,7,8,9,10,24].forEach((n,j)=>mk('n'+n,900,675,(g,w,h)=>{g.save();NA.pic(n,0,0,w,h,0);g.restore()}));return o});
for(const k in R)fs.writeFileSync(__dirname+'/../p/'+k+'.jpg',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()

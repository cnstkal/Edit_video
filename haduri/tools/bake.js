/* 웹캠 사진 p/ 와 움직임 c/ 를 굽는다. node haduri/tools/bake.js [shots|loops|poses] */
const {chromium}=require('playwright'),fs=require('fs'),D=__dirname,O=D+'/../';
(async()=>{const m=process.argv[2]||'';const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
await p.setContent('<canvas id=c></canvas>');await p.addScriptTag({path:D+'/../logo.js'});await p.addScriptTag({path:D+'/cast.js'});await p.evaluate(s=>window.__init(s),fs.readFileSync(D+'/face.glsl','utf8'));
const put=(f,d)=>fs.writeFileSync(O+f,Buffer.from(d.split(',')[1],'base64'));fs.mkdirSync(O+'p',{recursive:true});fs.mkdirSync(O+'c',{recursive:true});
if(!m||m==='shots')for(const k of await p.evaluate(()=>Object.keys(SHOTS)))put('p/'+k+'.jpg',await p.evaluate(k=>__shot(k),k));
if(!m||m==='loops')for(const k of await p.evaluate(()=>Object.keys(LOOPS)))put('c/'+k+'.jpg',await p.evaluate(k=>__loop(k),k));
if(!m||m==='poses')for(const k of ['star','pretty','choco','wolf'])for(const q of await p.evaluate(()=>Object.keys(POSE)))put('c/'+k+'-'+q+'.jpg',await p.evaluate(a=>__loop(...a),[k,q]));
await b.close()})();

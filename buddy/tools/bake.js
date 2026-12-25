/* art.js·icons.js로 img/ 파일 만들기: node buddy/tools/bake.js  (Playwright와 Pillow 필요) */
const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),D=__dirname+'/..';
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent('<canvas></canvas>');await p.addScriptTag({path:D+'/art.js'});await p.addScriptTag({path:D+'/tools/icons.js'});
const o=await p.evaluate(()=>{const R={},mk=(w,h,k,f)=>{const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.scale(k,k);f(x);return c.toDataURL().split(',')[1]};
for(const n in ICONS)R['ic-'+n]=[32,32,0,[mk(32,32,6,ICONS[n])]];for(const n in BIG)R['ib-'+n]=[28,28,0,[mk(32,32,6,BIG[n])]];
BA.BN.forEach((n,i)=>R['bean-'+String(i+1).padStart(2,'0')]=[24,24,1,Array.from({length:6},(_,f)=>mk(24,24,10,c=>BA.bean(c,i,f/6)))]);return R});await b.close();
fs.writeFileSync('/tmp/bake.json',JSON.stringify(o));
console.log(cp.execFileSync('python3',['-I','-c',`
import json,base64,io,sys
from PIL import Image
o=json.load(open('/tmp/bake.json'));D=sys.argv[1]
# 원본 화면이나 사용자 그림에서 딴 것은 덮어쓰지 않음
KEEP='ib-buddy ib-hompy ib-action ib-game ib-music ib-event ib-memo ib-pc ib-bubble ib-letter ib-gpad ib-mapan ib-talkpc ib-mrb ib-key ic-font ic-cool ic-img ic-clip ic-fon ic-foff ic-play ic-ppl ic-home ic-emo ic-mark ic-who ic-disk ic-pclk ic-add ic-find ic-chat ic-info ic-conf ic-note ic-sms ic-talk ic-file ic-box ic-trash ic-star ic-ani ic-avatar ic-bell ic-clock ic-door ic-game ic-lock ic-manage ic-memo ic-music ic-pen ic-share ic-cam ic-mic ic-st-away ic-st-busy ic-st-call ic-st-study ic-st-eat ic-st-lack ic-st-boy ic-st-girl'.split()
for n,(w,h,g,F) in o.items():
    if n in KEEP or n[:6]=='ic-st-':continue
    w=h=20 if n[:3]=='ic-' else w
    I=[Image.open(io.BytesIO(base64.b64decode(f))).convert('RGBA').resize((w,h),Image.BOX) for f in F];K=4
    if not g:
        i=I[0];a=i.getchannel('A').point(lambda v:255 if v>118 else 0);r=Image.new('RGB',i.size,(255,255,255));px=i.load();rp=r.load()
        [rp.__setitem__((x,y),px[x,y][:3]) for x in range(w) for y in range(h)]
        q=r.quantize(14).convert('RGBA');q.putalpha(a);q.resize((w*K,h*K),0).save(D+'/img/'+n+'.png',optimize=True);continue
    Q=[]
    for i in I:
        a=i.getchannel('A').point(lambda v:255 if v>110 else 0);r=Image.new('RGB',i.size,(255,255,255));r.paste(i.convert('RGB'),mask=a);r=r.resize((w*K,h*K),0);a=a.resize((w*K,h*K),0);q=r.quantize(24);m=q.copy();m.paste(255,mask=a.point(lambda v:255-v));m.info['transparency']=255;Q.append(m)
    Q[0].save(D+'/img/'+n+'.gif',save_all=True,append_images=Q[1:],duration=130,loop=0,transparency=255,disposal=2)
# 신발(logo-*, ic-shoe*)은 사용자가 준 아이콘 그림이라 여기서 만들지 않음
print(len(o),'files')`,D]).toString());fs.unlinkSync('/tmp/bake.json')})()

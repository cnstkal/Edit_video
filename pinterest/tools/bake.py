"""핀 그림(추상 포스터) 굽기: python3 pinterest/tools/bake.py  → pinterest/p/x1~x18.jpg"""
import math,random,os
from PIL import Image,ImageDraw
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','p');Z=2;W=480
def new(r,c):
    im=Image.new('RGB',(W*Z,round(W*r)*Z),c);return im,ImageDraw.Draw(im),im.width,im.height
def cir(d,x,y,r,c):d.ellipse((x-r,y-r,x+r,y+r),fill=c)
def out(n,im):im.resize((im.width//Z,im.height//Z),Image.LANCZOS).save(f'{O}/x{n}.jpg',quality=84,optimize=True)
def petal(d,x,y,r,n,c,m,k=.42):
    for i in range(n):a=i*math.tau/n;cir(d,x+math.cos(a)*r*.6,y+math.sin(a)*r*.6,r*k,c)
    cir(d,x,y,r*.3,m)
random.seed(7)
im,d,w,h=new(1.4,'#f3e6d3')
for i,c in enumerate(['#c8553d','#e08e45','#f2c14e','#7a9e7e','#33658a','#f3e6d3']):r=w*(.42-i*.06);d.pieslice((w/2-r,h*.72-r*1.1,w/2+r,h*.72+r*1.1),180,360,fill=c)
d.rectangle((0,h*.72,w,h),fill='#f3e6d3');cir(d,w*.78,h*.18,w*.08,'#c8553d');out(1,im)
im,d,w,h=new(1,'#f7f3ea');n=6
for i in range(n):
    for j in range(n):
        if (i+j)%2:d.rectangle((i*w/n,j*h/n,(i+1)*w/n,(j+1)*h/n),fill='#e9a6a6')
out(2,im)
im,d,w,h=new(1.6,'#264653')
for k,c in enumerate(['#2a9d8f','#8ab17d','#e9c46a','#f4a261','#e76f51']):
    p=[(x,h*(.18+k*.16)+math.sin(x/w*6.3+k*.7)*h*.045) for x in range(0,w+20,20)];d.polygon(p+[(w,h),(0,h)],fill=c)
out(3,im)
im,d,w,h=new(1.5,'#fbd9b5');cir(d,w*.5,h*.38,w*.25,'#ef6f4c')
for k,c in enumerate(['#d98f8f','#b56576','#6d597a','#355070']):
    p=[(x,h*(.5+k*.11)+math.sin(x/w*4+k*1.9)*h*.05) for x in range(0,w+20,20)];d.polygon(p+[(w,h),(0,h)],fill=c)
out(4,im)
im,d,w,h=new(1.75,'#1b1f3b')
for i in range(5):
    y=h*(.14+i*.18);cir(d,w/2,y,w*.1,'#f4e9cd')
    if i!=2:s=(-1 if i<2 else 1)*[.07,.13,0,.13,.07][i];cir(d,w/2+s*w,y,w*.1,'#1b1f3b')
for i in range(70):cir(d,random.random()*w,random.random()*h,random.choice([2,3,4]),'#c9c3a8')
out(5,im)
im,d,w,h=new(1.25,'#9cc5a1')
for j in range(6):
    for i in range(5):petal(d,(i+.5+(j%2)*.5)*w/5,(j+.5)*h/6,w*.085,8,'#ffffff','#f6bd4b')
out(6,im)
im=Image.new('RGBA',(W*Z,W*Z),'#fffdf7');l=Image.new('RGBA',im.size,(0,0,0,0))
for q in (0,1):
    t=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(t)
    for i in range(0,10,2):a=i*im.width/10;b=a+im.width/10;d.rectangle((a,0,b,im.width) if q else (0,a,im.width,b),fill=(80,130,190,110))
    im=Image.alpha_composite(im,t)
out(7,im.convert('RGB'))
im,d,w,h=new(1.35,'#f6efe4')
for i in range(9):
    x,y=w*(.22+.28*(i%3)),h*(.2+.3*(i//3));c=['#e4572e','#17bebb','#ffc914','#2e282a','#76b041'][i%5]
    for k in range(5):
        a=-1.2+k*.6;d.line((x,y+h*.09,x+math.sin(a)*w*.11,y+h*.09-math.cos(a)*h*.15),fill=c,width=int(w*.045));cir(d,x+math.sin(a)*w*.11,y+h*.09-math.cos(a)*h*.15,w*.0225,c)
out(8,im)
im,d,w,h=new(1.2,'#f2e8cf')
for i,c in enumerate(['#bc4749','#f2e8cf','#6a994e','#f2e8cf','#386641','#f2e8cf','#bc4749']):cir(d,w*.5,h*.5,w*(.46-i*.065),c)
out(9,im)
im,d,w,h=new(1.55,'#ffffff')
for i,c in enumerate(['#cdb4db','#ffc8dd','#ffafcc','#bde0fe','#a2d2ff']):d.rounded_rectangle((w*.1,h*(.07+i*.175),w*.9,h*(.225+i*.175)),w*.04,fill=c)
out(10,im)
im,d,w,h=new(1.45,'#efe9dd');m=w/4;cs=['#d62828','#003049','#f77f00','#eae2b7','#fcbf49']
for j in range(6):
    for i in range(4):
        x,y=i*m,j*m;c=random.choice(cs);k=random.randint(0,3)
        if k==0:d.pieslice((x-m,y-m,x+m,y+m),0,90,fill=c)
        elif k==1:cir(d,x+m/2,y+m/2,m*.42,c)
        elif k==2:d.polygon([(x,y),(x+m,y),(x,y+m)],fill=c)
        else:d.rectangle((x,y,x+m,y+m/2),fill=c)
out(11,im)
im,d,w,h=new(1.5,'#ffe5ec')
for i,(x,y,c) in enumerate([(.28,.36,'#fb6f92'),(.5,.26,'#ff8fab'),(.72,.4,'#e5383b')]):
    X,Y=w*x,h*y;d.line((X,Y,w*(.5+(x-.5)*.3),h*.95),fill='#588157',width=int(w*.022));r=w*.105
    d.ellipse((X-r,Y-r*.9,X+r,Y+r*1.2),fill=c);d.polygon([(X-r,Y+r*.2),(X-r,Y-r*1.3),(X-r*.33,Y-r*.5),(X,Y-r*1.5),(X+r*.33,Y-r*.5),(X+r,Y-r*1.3),(X+r,Y+r*.2)],fill=c)
for s in(-1,1):d.pieslice((w*.5+s*w*.17-w*.2,h*.55,w*.5+s*w*.17+w*.2,h*1.05),90 if s>0 else 0,180 if s>0 else 90,fill='#588157')
out(12,im)
im,d,w,h=new(1.78,'#000')
for y in range(h):t=y/h;d.line((0,y,w,y),fill=(int(18+190*t**2),int(16+90*t**1.6),int(58+90*t)))
for i in range(150):cir(d,random.random()*w,random.random()**1.6*h*.8,random.choice([1,2,2,4]),'#fff6e0')
d.polygon([(0,h),(0,h*.86),(w*.3,h*.7),(w*.5,h*.84),(w*.74,h*.66),(w,h*.82),(w,h)],fill='#12122b');out(13,im)
im,d,w,h=new(.75,'#f4ecd8')
for i,c in enumerate(['#d1495b','#edae49','#66a182','#2e4057']):
    q=int(w*.055);d.line([(0,h*(.62+i*.1)),(w*.45,h*(.62+i*.1)),(w*(.86+i*.03),h*(.0+i*.06))],fill=c,width=q,joint='curve')
out(14,im)
im,d,w,h=new(1.3,'#fff3d6')
for j in range(4):
    for i in range(3):
        x,y=(i+.5)*w/3,(j+.5)*h/4;c=[('#f77f00','#ffb703'),('#80b918','#d4e157'),('#ef476f','#ff9fb2')][(i+j)%3];r=w*.135;cir(d,x,y,r,c[0]);cir(d,x,y,r*.88,'#fffbe9')
        for k in range(8):a=k*45;d.pieslice((x-r*.8,y-r*.8,x+r*.8,y+r*.8),a+3,a+42,fill=c[1])
out(15,im)
im,d,w,h=new(1.15,'#f5f1eb')
for i in range(170):
    x,y=random.random()*w,random.random()*h;r=random.uniform(10,34);a=random.random()*6;n=random.randint(4,6);d.polygon([(x+math.cos(a+k*6.283/n)*r*random.uniform(.6,1.1),y+math.sin(a+k*6.283/n)*r*random.uniform(.6,1.1)) for k in range(n)],fill=random.choice(['#c97b63','#5e7c7a','#e0b589','#3d405b','#d9c5b2']))
out(16,im)
im,d,w,h=new(1.4,'#dfe7e2');d.rectangle((0,h*.74,w,h),fill='#c5a880')
for a in range(-4,5):
    X,Y=w*(.5+a*.075),h*(.14+abs(a)*.03);d.line((w*.5,h*.52,X,Y),fill='#8a7a5c',width=8);d.ellipse((X-w*.03,Y-h*.05,X+w*.03,Y+h*.05),fill='#e8dcc0')
d.rectangle((w*.44,h*.46,w*.56,h*.56),fill='#b5533c');d.ellipse((w*.3,h*.52,w*.7,h*.86),fill='#b5533c');out(17,im)
im,d,w,h=new(1.6,'#e8d5c4');d.rectangle((0,h*.8,w,h),fill='#c89f7f')
for j in range(3):
    for i in range(2):x,y=w*(.28+i*.27),h*(.1+j*.2);d.polygon([(x,y),(x+w*.23,y-h*.03),(x+w*.23,y+h*.14),(x,y+h*.17)],fill='#fff3df')
d.rounded_rectangle((w*.1,h*.62,w*.62,h*.84),40,fill='#6b8f71');d.rounded_rectangle((w*.06,h*.7,w*.68,h*.88),40,fill='#7ea384');out(18,im)

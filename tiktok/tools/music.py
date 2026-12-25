# 샘플 영상 음악 8개 (직접 만든 짧은 반복 곡). python3 music.py 임시폴더
import sys,numpy as np,wave
SR=48000;D=8;N=SR*D
def hz(m):return 440*2**((m-69)/12)
def add(b,t,y,g):
    i=(int(t*SR)+np.arange(len(y)))%N; np.add.at(b,i,y*g)
def pluck(m,l=.5,k=9):
    t=np.arange(int(l*SR))/SR;f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t/.004)
def pad(m,l):
    t=np.arange(int(l*SR))/SR;f=hz(m);e=np.minimum(1,np.minimum(t/.25,(l-t)/.35));return (np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.004*t)+.3*np.sin(4*np.pi*f*t))*e*.4
def kick():
    t=np.arange(int(.3*SR))/SR;return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))/2.2))*np.exp(-t*13)
rg=np.random.default_rng(3)
def hat(k=70):
    t=np.arange(int(.12*SR))/SR;n=rg.standard_normal(len(t));return np.diff(n,prepend=0)*np.exp(-t*k)
def clap():
    t=np.arange(int(.2*SR))/SR;return rg.standard_normal(len(t))*np.exp(-t*24)*np.minimum(1,t/.002)
C=[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],[[57,60,64,67],[50,53,57,60],[55,59,62,65],[48,52,55,59]],[[62,66,69],[57,61,64],[59,62,66],[55,59,62]],[[52,55,59],[48,52,55],[55,59,62],[50,54,57]],[[55,59,62],[52,55,59],[48,52,55],[50,54,57]],[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],[[50,53,57],[58,62,65],[53,57,60],[48,52,55]]]
ST=['beat','bright','lofi','bright','beat','lofi','calm','beat']
for i in range(8):
    b=np.zeros(N);s=ST[i]
    for c,ch in enumerate(C[i]):
        T=c*2
        for m in ch:add(b,T,pad(m,2.2),{'calm':.3,'lofi':.24}.get(s,.14))
        add(b,T,pluck(ch[0]-12,1.2,2.5),.5)
        if s!='calm':add(b,T+1,pluck(ch[0]-12,.8,3.5),.35)
        P=[0,1,2,1,2,1,0,2] if i%2 else [0,2,1,2,0,2,1,2]
        for j,p in enumerate(P):
            if s=='lofi' and j%2 and j!=5:continue
            if s=='calm' and j%2:continue
            add(b,T+j*.25,pluck(ch[p%len(ch)]+12,.7,5 if s=='calm' else 8),.24)
        if s!='calm':
            for j in range(4):
                if s=='beat' or j%2==0:add(b,T+j*.5,kick(),.8)
                if j%2:add(b,T+j*.5,clap(),.12 if s=='lofi' else .2)
                add(b,T+j*.5+.25,hat(),.06);
                if s=='beat':add(b,T+j*.5,hat(120),.04)
    if s in('calm','lofi'):
        n=np.convolve(rg.standard_normal(N),np.ones(60)/60,'same');b+=n*(.12 if s=='calm' else .05)*(1+.6*np.sin(np.arange(N)/SR*np.pi/2))
    b=np.tanh(b/np.abs(b).max()*1.3)*.62
    w=wave.open(f'{sys.argv[1]}/m{i}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((b*32767).astype('<i2').tobytes());w.close()

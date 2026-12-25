/* 샘플 영상 만들기: node tiktok/tools/video.js 번호 임시폴더 (서버 8123 필요). 소리는 music.py */
const {chromium}=require('playwright'),fs=require('fs'),{execFileSync}=require('child_process');
(async()=>{const i=+process.argv[2],d=process.argv[3]+'/'+i;fs.mkdirSync(d,{recursive:true});const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/tiktok/tools/scenes.html');
for(let n=0;n<240;n++){const s=await p.evaluate(([i,t])=>frame(i,t),[i,n/30]);fs.writeFileSync(d+'/'+String(n).padStart(3,'0')+'.jpg',Buffer.from(s.split(',')[1],'base64'))}await b.close();
const o=__dirname+'/../v/v'+(i+1),A=['-loglevel','error','-y','-framerate','30','-i',d+'/%03d.jpg','-i',process.argv[3]+'/m'+i+'.wav','-t','8'];
execFileSync('ffmpeg',A.concat(['-c:v','libx264','-crf','27','-preset','slow','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart',o+'.mp4']));
execFileSync('ffmpeg',A.concat(['-c:v','libvpx-vp9','-crf','38','-b:v','0','-cpu-used','4','-row-mt','1','-c:a','libopus','-b:a','72k',o+'.webm']));
execFileSync('ffmpeg',['-loglevel','error','-y','-i',d+'/'+(i===7?'045':'060')+'.jpg','-vf','scale=300:-1','-q:v','5',o+'.jpg'])})();

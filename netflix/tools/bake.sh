#!/bin/bash
# 가로 샘플 영상 만들기: 저장소에 있는 tiktok/v/v1~v8(8초)을 가로로 잘라 순서만 바꿔 이어 붙임. netflix 폴더에서 실행: bash tools/bake.sh
T=../tiktok/v
mk(){ o=$1;shift;in='';f='';m='';i=0;for n in $*;do in="$in -i $T/v$n.mp4";k=$((i%2));y=$([ $k = 0 ]&&echo "(ih-oh)*(.62-.030*t)"||echo "(ih-oh)*(.38+.030*t)");f="$f[$i:v]fps=24,crop=540:304:0:'$y',scale=854:480,setsar=1,format=yuv420p[v$i];[$i:a]aresample=44100,aformat=channel_layouts=stereo,afade=t=in:d=0.4,afade=t=out:st=7.5:d=0.5[a$i];";m="$m[v$i][a$i]";i=$((i+1));done
ffmpeg -nostdin -v error -y $in -filter_complex "$f${m}concat=n=$i:v=1:a=1[v][a]" -map '[v]' -map '[a]' -c:v libx264 -profile:v main -preset slow -crf 27 -movflags +faststart -c:a aac -b:a 80k v/$o.mp4
ffmpeg -nostdin -v error -y -i v/$o.mp4 -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -cpu-used 4 -c:a libopus -b:a 64k v/$o.webm;}
mk a 1 8 7 6 3 1 4 7 & mk b 6 4 3 8 1 6 7 3 & mk c 7 4 1 3 8 6 7 4 & mk d 3 6 4 1 7 3 8 6 & wait

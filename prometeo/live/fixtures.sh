#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p fixtures
id="${1:-wave}"
if [[ "$id" == palm ]]; then
 curl -fL --retry 2 -A 'PrometeoLiveQA/1.0' 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Right_Hand_Palm.png' -o fixtures/palm.png
 ffmpeg -loglevel error -y -f lavfi -i color=c=black:s=640x480:r=15:d=2 -loop 1 -i fixtures/palm.png -filter_complex "[1:v]scale=-2:200,setsar=1,pad=640:480:35:12:black,fps=15,trim=duration=14,setpts=PTS-STARTPTS[p];[0:v][p]concat=n=2:v=1:a=0,format=yuv420p[v]" -map '[v]' -t 16 -pix_fmt yuv420p fixtures/palm.y4m
else
 case "$id" in
 wave) url='https://upload.wikimedia.org/wikipedia/commons/5/58/HandWaveExample.webm';;
 face) url='https://upload.wikimedia.org/wikipedia/commons/b/b9/20140529_-_Smiling.webm';;
 body) url='https://upload.wikimedia.org/wikipedia/commons/f/f1/Jumping_Jacks-GcfADxQr0kI.webm';;
 *) exit 2;;
 esac
 curl -fL --retry 2 -A 'PrometeoLiveQA/1.0' "$url" -o "fixtures/$id.webm"
 ffmpeg -loglevel error -y -stream_loop -1 -i "fixtures/$id.webm" -t 18 -vf 'scale=640:480:force_original_aspect_ratio=decrease,pad=640:480:(ow-iw)/2:(oh-ih)/2,fps=15,format=yuv420p' -an "fixtures/$id.y4m"
fi
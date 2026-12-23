#!/bin/bash
# Parallel render: splits the episode into N video-only segments, joins them, then muxes narration.
# usage: tools/render_par.sh m3v01 [workers=4]
set -e; cd "$(dirname $0)/.."; ep=$1; n=${2:-4}; B=episodes/$ep/build; T=$(mktemp -d)
total=$(node -p "Math.ceil(require('./$B/timeline.json').total*30)")
k=$((n*3)); per=$(( (total+k-1)/k )); : > $T/list
for i in $(seq 0 $((k-1))); do echo "file '$T/$(printf %02d $i).mp4'" >> $T/list; done
seq 0 $((k-1)) | xargs -P $n -I{} bash -c 'i={}; a=$((i*'$per')); b=$((a+'$per')); [ $b -gt '$total' ] && b='$total'; node tools/render.mjs '$ep' --noaudio --from $(node -p "$a/30") --to $(node -p "$b/30") --outfile '$T'/$(printf %02d $i).mp4 >'$T'/$i.log 2>&1 && echo "segment $i ok" || { echo "segment $i FAILED"; tail -3 '$T'/$i.log; exit 255; }'
ffmpeg -v error -y -f concat -safe 0 -i $T/list -i $B/narration.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 44100 -ac 2 -movflags +faststart $B/${ep^^}.mp4
rm -r $T; ls -la $B/${ep^^}.mp4

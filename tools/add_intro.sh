#!/bin/bash
# Prepend the CMI logo intro (engine/assets/cmi_intro.mp4, 3.2 s, from reference EQ06) to a rendered episode,
# with a 0.5 s fade into scene 1, and write a matching shifted .srt.
# usage: tools/add_intro.sh eq01      (reads build/EQ01.body.mp4 if present, else moves EQ01.mp4 there first)
set -e; cd "$(dirname $0)/.."; ep=$1; B=episodes/$ep/build; N=${ep^^}
INTRO=engine/assets/cmi_intro.mp4; ID=3.2; XF=0.5; OFF=$(python3 -c "print($ID-$XF)")
[ -f $B/$N.body.mp4 ] || mv $B/$N.mp4 $B/$N.body.mp4
ffmpeg -v error -y -i $INTRO -i $B/$N.body.mp4 -filter_complex \
 "[0:v]fps=30,format=yuv420p,settb=1/30,setpts=PTS-STARTPTS[i];[1:v]fps=30,format=yuv420p,settb=1/30,setpts=PTS-STARTPTS[b];[i][b]xfade=transition=fade:duration=$XF:offset=$OFF[v];[1:a]adelay=${OFF}s:all=1[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 44100 -ac 2 -movflags +faststart $B/$N.mp4
python3 - "$B/subtitles.srt" "$B/$N.srt" "$OFF" <<'PY'
import sys, re
src, dst, off = sys.argv[1], sys.argv[2], float(sys.argv[3])
def sh(m):
    h, mi, s, ms = map(int, m.groups()); t = h*3600 + mi*60 + s + ms/1000 + off; ms = int(round(t*1000))
    return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
open(dst, 'w').write(re.sub(r'(\d\d):(\d\d):(\d\d),(\d\d\d)', sh, open(src).read()))
PY
echo "wrote $B/$N.mp4 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 $B/$N.mp4)s) + $N.srt"

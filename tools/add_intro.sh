#!/usr/bin/env bash
# Prepend the CMI logo intro (engine/intro/cmi_intro.mp4: first 3.2 s of reference video EQ06, logo only)
# to a rendered episode, cross-fading (0.5 s) into the episode's opening. Net shift = 2.7 s.
# usage: tools/add_intro.sh m4_41a
# Idempotent: the first run keeps the raw render as build/<EP>.raw.mp4 (git-ignored) and
# every run rebuilds build/<EP>.mp4 = intro + raw. Subtitles are shifted by the intro length the same way.
set -euo pipefail
ep=$1; root=$(cd "$(dirname "$0")/.." && pwd); b=$root/episodes/$ep/build
EP=$(echo "${ep#m4_}" | tr a-z A-Z); EP=M4_$EP
intro=$root/engine/intro/cmi_intro.mp4
fade=0.5
off=$(python3 -c "print(round($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$intro") - $fade, 3))")
[ -f "$b/$EP.raw.mp4" ] || mv "$b/$EP.mp4" "$b/$EP.raw.mp4"
[ -f "$b/subtitles.raw.srt" ] || mv "$b/subtitles.srt" "$b/subtitles.raw.srt"
ffmpeg -v error -y -i "$intro" -i "$b/$EP.raw.mp4" \
  -filter_complex "[0:v]fps=30,settb=AVTB,format=yuv420p[i];[1:v]fps=30,settb=AVTB,format=yuv420p[m];[i][m]xfade=transition=fade:duration=$fade:offset=$off[v];[1:a]adelay=delays=$(python3 -c "print(int($off*1000))"):all=1[a]" -map "[v]" -map "[a]" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -ar 44100 -ac 2 \
  -movflags +faststart "$b/$EP.tmp.mp4"
mv "$b/$EP.tmp.mp4" "$b/$EP.mp4"
python3 -I - "$b/subtitles.raw.srt" "$b/subtitles.srt" "$off" <<'PY'
import re, sys
src, dst, off = sys.argv[1], sys.argv[2], float(sys.argv[3])
def sh(m):
    t = int(m[1])*3600 + int(m[2])*60 + int(m[3]) + int(m[4])/1000 + off
    ms = round(t*1000); h, ms = divmod(ms, 3600000); mi, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{mi:02d}:{s:02d},{ms:03d}'
txt = open(src, encoding='utf-8').read()
open(dst, 'w', encoding='utf-8').write(re.sub(r'(\d\d):(\d\d):(\d\d),(\d\d\d)', sh, txt))
PY
echo "intro added: $b/$EP.mp4 (+${off}s)"

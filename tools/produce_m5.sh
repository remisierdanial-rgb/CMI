#!/bin/bash
# Module 5 production: TTS (with 3.4 s CMI logo intro) -> MP4.  usage: tools/produce_m5.sh m5v02
set -e; cd "$(dirname $0)/.."; ep=$1
python3 -I tools/build_audio.py episodes/$ep --intro 3.4
node tools/render.mjs $ep
echo "DONE $ep"

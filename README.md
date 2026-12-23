# CMI · Smart Money Concept — Level 9: SMC Trading Strategy
Siri video motion graphics pendidikan (**narasi suara English, sari kata Bahasa Melayu**), dengan gaya visual dipadankan pada video rujukan *ILMU L1 EP03*.

## Status
| Fasa | Hasil | Fail |
|---|---|---|
| 1 · Content Mapping | ✅ | `docs/01_CONTENT_MAPPING.md` |
| 2 · Technical Validation | ✅ (3 item perlu semakan CMI/Bursa) | `docs/02_TECHNICAL_VALIDATION.md` |
| 3 · Storyboard | ✅ Semua episod (dijana daripada spec) | `docs/03_ROADMAP_STORYBOARD.md`, `episodes/*/STORYBOARD.md` |
| 4 · Production | ✅ **14 video dirender**: EP01–EP11, EP12A, EP12B, EP13 | `episodes/*/build/EP*.mp4` |
| 5 · Quality Audit | ✅ | `docs/08_QUALITY_AUDIT_EP01.md`, `docs/10_QUALITY_AUDIT_SERIES.md` |

Bahan sokongan: `docs/04_FRAMEWORKS_CHECKLISTS.md` (SOP checklists, entry checklist, SL/TP framework, RR & sizing guide, contoh risiko FCPO) · `docs/05_GLOSSARY.md` · `docs/06_KNOWLEDGE_CHECK_EXERCISES.md` (18 soalan + 10 latihan berjawapan) · `docs/07_REFERENCES.md` · `docs/09_VISUAL_STYLE_GUIDE.md`.

## Cara menghasilkan video
Keperluan: Node 18+, Playwright + Chromium, ffmpeg, Python 3 + `pip install edge-tts`.
```bash
tools/produce.sh ep05                               # semua langkah untuk satu episod (audio → MP4 → storyboard)
tools/sheet.sh ep05 /tmp/sheet                      # semak susun atur: frame hujung setiap babak + contact sheet
python3 -I tools/build_audio.py episodes/ep01      # TTS BM → narration.wav, timeline, subtitles.srt
node tools/check_ep01_chart.js                      # carta sepadan dengan narasi
python3 -I tools/validate_math.py                   # semua contoh berangka
node tools/render.mjs ep01 --stills 120,400 --out /tmp/st   # semak frame pegun
node tools/render.mjs ep01                          # → episodes/ep01/build/EP01.mp4 (1080p30, H.264/AAC)
node tools/storyboard.js ep01                       # → episodes/ep01/STORYBOARD.md
```
Pratonton langsung (dengan audio): buka `engine/player.html?ep=ep01` melalui pelayan web tempatan (cth. `npx http-server .` → `/engine/player.html?ep=ep01&t=330`).

## Struktur
```
engine/     player.html · engine.js (enjin animasi deterministik) · style.css (tema) · fonts/
episodes/   _lib.js — templat babak + penjana contoh FCPO (dipetakan daripada templat EP01 yang disahkan)
            epNN/spec.js — narasi + babak + data carta (sumber kebenaran)
            epNN/build/  — audio, timeline, srt, mp4 (dijana; narration.wav diabaikan oleh git)
tools/      build_audio.py · render.mjs · storyboard.js · validate_math.py · check_ep01_chart.js
docs/       dokumen Fasa 1–5
```

## Nota penting
- Suara narasi dalam English menggunakan suara neural Microsoft (edge-tts, `en-US-ChristopherNeural`). Teks English bagi setiap cue terdapat dalam `episodes/epNN/en.txt` (dan dijana automatik untuk contoh FCPO oleh `_lib.js`). Teks BM dalam `spec.js` kekal sebagai sari kata di skrin. Teks skrip dihantar ke perkhidmatan TTS tersebut semasa binaan. `node tools/en_todo.js epNN` menyenaraikan cue yang belum mempunyai narasi English.
- Untuk produksi akhir, suara manusia boleh dirakam menggunakan lajur English dalam `STORYBOARD.md`, diletakkan di `build/narration.wav`, dengan masa cue dilaraskan dalam `timeline.json`.
- Semua contoh FCPO ialah **ilustrasi hipotetikal**. Sahkan spesifikasi kontrak dengan Bursa Malaysia Derivatives sebelum diterbitkan (lihat V-05 dan V-06).
- Untuk tujuan pendidikan sahaja. Bukan nasihat kewangan.

## Equity Series — Modul 3: Reading Chart & Market
| Video | Durasi | Fail |
|---|---|---|
| 01 · Technical Analysis Overview | 13:42 | `episodes/m3v01/build/M3V01.mp4`, `docs/M3_VIDEO01_PRODUCTION.md` |
| 02 · Reading Candlesticks | 12:11 | `episodes/m3v02/build/M3V02.mp4`, `docs/M3_VIDEO02_PRODUCTION.md` |
| 03 · The 4 Rules of Technical Analysis | 8:20 | `episodes/m3v03/build/M3V03.mp4`, `docs/M3_VIDEO03_PRODUCTION.md` |
| 04 · Trends & Market Phases | 9:18 | `episodes/m3v04/build/M3V04.mp4`, `docs/M3_VIDEO04_PRODUCTION.md` |
| 05 · The Setup We Look For: Uptrend (HH, HL) | 11:38 | `episodes/m3v05/build/M3V05.mp4`, `docs/M3_VIDEO05_PRODUCTION.md` |
| 06 · Continuation Patterns | 10:00 | `episodes/m3v06/build/M3V06.mp4`, `docs/M3_VIDEO06_PRODUCTION.md` |
| 07 · Reversal Patterns: Double Top & Double Bottom | 9:35 | `episodes/m3v07/build/M3V07.mp4`, `docs/M3_VIDEO07_PRODUCTION.md` |
| 08 · Support & Resistance | 11:55 | `episodes/m3v08/build/M3V08.mp4`, `docs/M3_VIDEO08_PRODUCTION.md` |

Rujukan modul: `docs/M3_REFERENCES.md`. Babak dikongsi: `episodes/_eqs.js`.

```bash
node tools/check_m3v01.js; node tools/check_m3.js 02 03 04 05 06 07 08   # narasi sepadan dengan carta
python3 -I tools/build_audio.py episodes/m3v01     # audio + timeline
tools/render_par.sh m3v01 4                        # render selari
```
Tema: `theme: 'eq'` dan `intro` (logo CMI) dalam spec. Data dan indikator: `episodes/_eq.js`.

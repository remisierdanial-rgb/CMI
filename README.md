# CMI · Modul 4 — Pro Style & Strategy (Siri Ekuiti)
Siri 9 video (jumlah ≈ 89 minit) motion graphics pendidikan ekuiti (**narasi & teks skrin English, sari kata Bahasa Melayu**). Susun atur dan tema dipadankan dengan video rujukan *MODUL 2 · ASAS MEMBACA CARTA*. Hanya CMI disebut sebagai penerbit.

| Video | Tajuk | Durasi | Fail |
|---|---|---|---|
| 4.1A | Stock Screener Fundamentals & Filters | 11:42 | `episodes/m4_41a/build/M4_41A.mp4` |
| 4.1B | Building Three Professional Screeners | 10:03 | `episodes/m4_41b/build/M4_41B.mp4` |
| 4.2 | The Professional Weekend Routine | 10:34 | `episodes/m4_42/build/M4_42.mp4` |
| 4.3A | Weekly Candles & the 52-Week High | 8:39 | `episodes/m4_43a/build/M4_43A.mp4` |
| 4.3B | Resting at Support & Pullback Analysis | 10:03 | `episodes/m4_43b/build/M4_43B.mp4` |
| 4.4 | Building a Professional Stock Watchlist | 9:19 | `episodes/m4_44/build/M4_44.mp4` |
| 4.5A | Pre-Market Preparation & Market-Open Observation | 8:13 | `episodes/m4_45a/build/M4_45A.mp4` |
| 4.5B | Breakout, Pullback & ORB Execution | 10:19 | `episodes/m4_45b/build/M4_45B.mp4` |
| 4.5C | Risk Management, Execution & Post-Market Review | 11:31 | `episodes/m4_45c/build/M4_45C.mp4` |

- Panduan siri (objektif, kandungan, arahan gerakan, penjenamaan PCSB): `docs/M4_01_SERIES_GUIDE.md`
- Audit kualiti dan item yang perlu disahkan sebelum diterbitkan: `docs/M4_02_QUALITY_AUDIT.md`
- Skrip narasi dan storyboard bercap masa: `episodes/m4_XX/STORYBOARD.md`
- Bina semula satu video: `python3 -I tools/build_audio.py episodes/m4_45c && node tools/render.mjs m4_45c && tools/add_intro.sh m4_45c && node tools/storyboard.js m4_45c`
- Setiap video bermula dengan intro logo CMI (`engine/intro/cmi_intro.mp4`, 3.2 s pertama video rujukan EQ06), di-*cross-fade* 0.5 s ke babak pembukaan. Cap masa SRT dan storyboard sudah termasuk anjakan 2.7 s.
- Pustaka ekuiti: `episodes/_eq.js` (data fiksyen deterministik, SMA, RSI Wilder, babak screener/rekod/carta berbilang, semakan `E.chk`)

---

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

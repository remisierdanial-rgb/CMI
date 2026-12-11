# CMI Equity Series · Modul 1 — Introduction to Stock Market & Equity
## Nota Produksi, Semakan Fakta & Kawalan Kualiti

**Pengajar:** Remisier Danial · CMT MSTA CFTE  **Dihasilkan:** Disember 2026
**Format:** narasi suara **English** (TTS neural `en-US-ChristopherNeural`), **sari kata Bahasa Melayu** dibakar ke dalam video, 1920×1080 · 30 fps · H.264/AAC.
**Gaya visual:** dipadankan dengan video rujukan **EQ06** (Modul 2 · Asas Membaca Carta): latar navy dengan grid halus, lencana kuning `M1`, pengepala dua baris kiri (modul / *Capital Market Institute · Equity Series*), kanan (`VIDEO 0X — TAJUK` / `SCENE n · LABEL`), kicker JetBrains Mono berjarak, tajuk Inter, panel bersempadan, kotak sari kata bawah, bar kemajuan kuning, penutup penafian + jenama *Capital Market Institute · Understanding Markets. Building Knowledge.*

> **Perbezaan daripada Master Prompt §4:** Master Prompt meminta narasi BM. Arahan susulan (video rujukan EQ06) menetapkan **narasi English dengan sari kata BM yang kelihatan**. Siri ini mengikut arahan susulan. Istilah kewangan English dikekalkan dan diterangkan dalam BM pada sari kata.

| Video | Tajuk (asal) | Durasi | Sasaran blueprint | Babak | Cue | Fail |
|---|---|---|---|---|---|---|
| 01 | Stocks in Everyday Life | **13:33** | 12–15 min | 20 | 115 | `episodes/eq01/build/EQ01.mp4` |
| 02 | Why You Should Understand Stock | **12:08** | 10–12 min | 18 | 95 | `episodes/eq02/build/EQ02.mp4` |
| 03 | How Profits Are Made | **15:27** | 15–18 min | 22 | 125 | `episodes/eq03/build/EQ03.mp4` |
| 04 | Shariah Ruling & Screening Criteria | **14:39** | 15–18 min | 21 | 112 | `episodes/eq04/build/EQ04.mp4` |

Semua ≤ 20 min (termasuk intro logo CMI 2.7 s). V2 lebih ~8 s daripada 12 min; V4 ~21 s di bawah 15 min — kedua-duanya jauh di bawah had 20 min.

**Skrip lengkap bertarikh masa** (narasi English + sari kata BM, setiap cue) dijana daripada sumber kebenaran `spec.js`:
`episodes/eq01/STORYBOARD.md` · `eq02/STORYBOARD.md` · `eq03/STORYBOARD.md` · `eq04/STORYBOARD.md`. Sari kata `.srt` berada dalam `build/subtitles.srt` setiap episod.

**Pembuka CMI (semua video):** setiap video bermula dengan intro logo *Capital Market Institute — Understanding Markets. Building Knowledge.* atas latar putih selama 3.2 s (diambil daripada video rujukan EQ06, `engine/assets/cmi_intro.mp4`), kemudian *fade* 0.5 s ke babak pertama — sama seperti EQ06. Ditambah oleh `tools/add_intro.sh epNN`. Kerana intro ini, **semua masa dalam jadual babak & STORYBOARD.md berganjak +2.7 s** dalam MP4 akhir; sari kata yang sepadan dengan MP4 akhir ialah `build/EQ0X.srt` (`build/subtitles.srt` = masa tanpa intro).

**Peralihan (semua video):** setiap babak masuk dengan *fade* 0.35 s; elemen muncul berperingkat mengikut cue narasi (naik 14 px + fade 0.55 s); carta dilukis secara progresif; babak keluar dengan *fade* 0.35 s. Tiada kesan berlebihan, selaras dengan EQ06.

---

## VIDEO 01 — Stocks in Everyday Life (13:33)
**Objektif:** (1) takrif saham, shareholder & equity; (2) peratus pemilikan melalui contoh perniagaan; (3) syarikat awam vs persendirian, jenama vs syarikat; (4) Bursa Malaysia, primary vs secondary market, IPO; (5) market capitalisation.

| # | Masa | Seksyen | Visual / motion graphics | Teks & istilah utama di skrin |
|---|---|---|---|---|
| 1 | 00:00–00:24 | Hook | 3 kad jenama (Apple, McDonald's, MR D.I.Y.) dengan kod bursa | Pelanggan → pemegang saham |
| 2 | 00:24–00:58 | Pengenalan | Tajuk, objektif bertanda, garis meningkat, kad pengajar | Remisier Danial · CMT MSTA CFTE |
| 3 | 00:58–01:51 | A | "Satu hari biasa": 6 kad bermasa (AAPL, 1155, 5347, 6012, 5296) | Syarikat tersenarai dalam hidup harian |
| 4 | 01:51–02:22 | A | Dua panel: pelanggan vs pemegang saham | Pemilikan · untung & risiko |
| 5 | 02:22–03:02 | B | Pernyataan besar "Saham = satu unit pemilikan" | Stock / Share |
| 6 | 03:02–03:38 | B | Senarai istilah + panel formula | Shareholder · Equity · Issued shares |
| 7 | 03:38–04:08 | B | Panel kiraan | 10,000 ÷ 1,000,000 = 1% · 20% |
| 8 | 04:08–04:59 | C | Carta donut animasi 90/10, nilai tengah bertukar | RM100,000 · RM10,000 = 10% |
| 9 | 04:59–05:42 | C | Panel kiraan skala | 1,000 ÷ 1 bilion = 0.0001% · hak dividen & undi AGM |
| 10 | 05:42–06:30 | D | Jadual Sdn Bhd vs Berhad tersenarai | Bukan semua "Berhad" tersenarai |
| 11 | 06:30–07:41 | D | Jadual jenama → syarikat → status | McDonald's Malaysia (Gerbang Alaf, Sdn Bhd) · PETRONAS induk vs PETRONAS Dagangan |
| 12 | 07:41–08:32 | E | Senarai + panel tiga pasaran | Main · ACE · LEAP · SC |
| 13 | 08:32–09:10 | E | 4 kad sebab penyenaraian | Modal · bukan pinjaman · tanggungjawab |
| 14 | 09:10–10:00 | E | Carta aliran berlingkar primer → sekunder | IPO · wang → syarikat vs → penjual |
| 15 | 10:00–10:43 | E | 5 langkah bernombor | PO · akaun CDS · board lot 100 |
| 16 | 10:43–11:33 | F | Panel kiraan | RM2.50 × 400 juta = RM1 bilion · RM1.2 bilion |
| 17 | 11:33–12:10 | F | Carta bar: A vs B | Harga tinggi ≠ syarikat besar |
| 18–20 | 12:10–13:31 | Penutup | Rumusan · peta siri · penafian + jenama | "Saham ialah pemilikan dalam perniagaan" |

**Pengiraan:** 1% · 20% · 10% · 0.0001% · RM1,000,000,000 · RM1.2 bilion · RM500 juta vs RM2,000 juta.

## VIDEO 02 — Why You Should Understand Stock (12:08)
**Objektif:** pendapatan vs aset; inflasi & kuasa beli; pemilikan perniagaan; istilah kewangan asas; kepelbagaian; peranan pasaran saham dalam ekonomi.

| # | Masa | Seksyen | Visual | Teks / istilah |
|---|---|---|---|---|
| 1 | 00:00–00:21 | Hook | Bar RM100 vs ≈RM74.41 (andaian 3%) | Kuasa beli |
| 2 | 00:21–00:46 | Pengenalan | Tajuk & objektif | — |
| 3 | 00:46–01:29 | A | Dua panel pendapatan vs aset | Asset · tidak dijamin |
| 4 | 01:29–02:12 | A | Aliran: jualan → untung → labur semula → dividen → harga → pemegang saham | "Mungkin" — tidak dijamin |
| 5 | 02:12–02:57 | B | Panel kiraan + istilah | 100×1.03¹⁰ = RM134.39 · 100÷1.03¹⁰ = RM74.41 |
| 6 | 02:57–03:40 | B | Bar vs garisan inflasi 3% | Real return 2.5% − 3% ≈ −0.5% |
| 7 | 03:40–04:36 | C | 6 kad sektor (teknologi, perbankan, pengguna, telko, perladangan) | Contoh sahaja, bukan cadangan |
| 8 | 04:36–05:10 | C | Aliran tadbir urus: pemegang saham → lembaga → CEO → perniagaan | AGM |
| 9 | 05:10–06:00 | D | Penyata pendapatan | RM50j − RM42j = RM8j |
| 10 | 06:00–06:49 | D | Bar bertindan aset vs liabiliti + ekuiti | 100 − 60 = 40 · debt |
| 11 | 06:49–07:25 | D | Senarai semak + sumber rasmi | Laporan suku tahunan/tahunan |
| 12 | 07:25–08:34 | E | Jadual 5 kelas aset | FD (PIDM, had ditetapkan) · saham · bon/sukuk · unit amanah · ETF |
| 13 | 08:34–09:21 | E | Kiraan tertumpu vs pelbagai | −50% vs −10% |
| 14 | 09:21–10:06 | F | Gelung aliran ekonomi | Capital allocation |
| 15 | 10:06–10:51 | F | Primer vs sekunder (peranan ekonomi) | Liquidity · price discovery |
| 16–18 | 10:51–12:06 | Penutup | Rumusan · siri · penafian | "Literasi kewangan" |

## VIDEO 03 — How Profits Are Made (15:27)
**Objektif:** capital gain (realised/unrealised); dividen, DPS, yield, ex-date; total return & kos transaksi; faktor harga; investor vs trader; platform dagangan.

| # | Masa | Seksyen | Visual | Teks / istilah |
|---|---|---|---|---|
| 1 | 00:00–00:19 | Hook | Carta harga dua pelabur fiksyen (Aina untung, Ben rugi) | — |
| 2 | 00:19–00:48 | Pengenalan | Tajuk & objektif | — |
| 3 | 00:48–01:12 | A | 2 kad sumber pulangan | Capital gain · dividend income |
| 4 | 01:12–01:41 | B | Carta harga RM1.00 → RM1.50 | — |
| 5 | 01:41–02:21 | B | Kiraan | RM500 · 50% (sebelum kos) |
| 6 | 02:21–03:00 | B | Kiraan rugi | −RM200 · −20% · pulih perlu +25% |
| 7 | 03:00–03:42 | B | Unrealised vs realised | Untung kertas ≠ wang di tangan |
| 8 | 03:42–04:21 | C | Aliran dividen | Lembaga pengarah · interim/akhir |
| 9 | 04:21–04:54 | C | Kiraan DPS | RM0.10 × 1,000 = RM100 |
| 10 | 04:54–05:38 | C | Kiraan yield | 5% · 10% · yield tinggi perlu diteliti |
| 11 | 05:38–06:28 | C | Garis masa ex-date dengan zon layak/tidak layak | Dividen tidak dijamin |
| 12 | 06:28–07:25 | D | Bar bertindan total return | RM300 (15%) → bersih RM260 (13%) selepas kos ilustrasi RM40 |
| 13 | 07:25–08:37 | E | 9 kad faktor harga | Supply/demand … pengumuman korporat |
| 14 | 08:37–09:25 | E | Kiraan untung vs jangkaan | +10% vs jangkaan +25% → mungkin jatuh · "priced in" |
| 15 | 09:25–10:20 | F | Jadual investor vs trader | — |
| 16 | 10:20–11:14 | F | FA vs TA | Kedua-duanya boleh guna kedua-dua alat |
| 17 | 11:14–12:28 | G | **Ilustrasi platform generik** (watchlist, carta, panel harga, sorotan) | Phillip Capital Sdn Bhd · POEMS MY — konteks, bukan iklan |
| 18 | 12:28–13:07 | G | 5 langkah memerhati saham | Memerhati ≠ melabur |
| 19 | 13:07–14:03 | Semakan | 3 soalan + jawapan | — |
| 20–22 | 14:03–15:25 | Penutup | Rumusan · siri · penafian | "Tiada pulangan yang dijamin" |

## VIDEO 04 — Shariah Ruling & Screening Criteria (14:39)
**Objektif:** prinsip pelaburan patuh Shariah; peranan SC & SAC; metodologi tiga komponen; penanda aras 5%, nisbah 33%, penilaian kualitatif; contoh fiksyen; menyemak senarai rasmi; tanggungjawab pelabur.

| # | Masa | Seksyen | Visual | Teks / istilah |
|---|---|---|---|---|
| 1 | 00:00–00:25 | Hook | Syarikat P vs Q (ilustrasi) | Reputasi ≠ status |
| 2 | 00:25–00:57 | Pengenalan | Tajuk & objektif | — |
| 3 | 00:57–01:43 | A | Riba · maisir · gharar · haram + panel prinsip | Saham = pemilikan aktiviti |
| 4 | 01:43–02:13 | A | Pernyataan "Tersenarai ≠ patuh Shariah" | — |
| 5 | 02:13–03:02 | B | SC · SAC + panel kemas kini Mei & Nov | Senarai Sekuriti Patuh Shariah |
| 6 | 03:02–03:41 | C | Aliran 3 komponen | <5% · <33% · kualitatif |
| 7 | 03:41–04:33 | D | 12 kad aktiviti tidak patuh | Termasuk bekas kategori 20% |
| 8 | 04:33–05:39 | D | Jadual garis masa semakan SAC (281/288/296) | Tunggal 5% · TK berakhir ≥ 31 Dis 2025 · total income |
| 9 | 05:39–06:07 | D | Formula | Tidak patuh ÷ Group Total Income < 5% |
| 10 | 06:07–06:46 | E | Dua panel nisbah | Islam/sukuk dikecualikan |
| 11 | 06:46–07:20 | E | Senarai tujuan | Penglibatan riba |
| 12 | 07:20–08:05 | F | Senarai kualitatif | Persepsi awam · imej · maslahah · umum balwa |
| 13 | 08:05–09:06 | G | Kiraan aktiviti — *Syarikat Contoh Berhad (FIKSYEN)* | 18 ÷ 500 = 3.6% |
| 14 | 09:06–09:44 | G | Bar nisbah vs ambang | 3.6% <5% · 15% <33% · 25% <33% |
| 15 | 09:44–10:35 | G | Senario "what if" + kesimpulan | 6.2% > 5% · **tiada status diisytiharkan** |
| 16 | 10:35–11:21 | H | 5 langkah sumber rasmi | Senarai SC · Bursa · laporan syarikat |
| 17 | 11:21–12:08 | I | Senarai tanggungjawab | Bukan fatwa peribadi |
| 18 | 12:08–13:02 | Semakan | 3 soalan + jawapan | — |
| 19–21 | 13:02–14:37 | Penutup | Rumusan · Modul 1 selesai · penafian Shariah | — |

---

## Sumber (production notes)
**Shariah (V4)**
- SC — Resolutions of the Shariah Advisory Council: https://www.sc.com.my/development/icm/shariah/resolutions-of-the-shariah-advisory-council-of-the-sc
- SC — *The 288th and 296th SAC meetings* (single 5% benchmark; 20% removed; FY ending on/after 31 Dec 2025): https://www.sc.com.my/api/documentms/download.ashx?id=9043d9d8-5ecf-400f-86ea-d4f5d22edae9
- SC — FAQ on Revised Shariah Screening Methodology: https://www.sc.com.my/regulation/regulatory-faqs/frequently-asked-questions-on-revised-shariah-screening-methodology
- SC (via Bursa Malaysia) — *Part 1: Revision of the…* (281st meeting, 11 Jul 2024: Total Income = Revenue + Other Income + Share of Profit): https://www.bursamalaysia.com/sites/5bb54be15f36ca0af339077a/content_entry6545042539fba2073dff6c40/67c8115ae6414a46cebbdf97/files/PART1-_1.PDF
- SC — List of Shariah-Compliant Securities by the SAC (May 2026 edition; cash & debt ratios < 33%, Islamic accounts / Islamic financing & sukuk excluded): https://www.sc.com.my/api/documentms/download.ashx?id=9f03c706-607f-4fbe-b4c7-91afc352ee49
- Bursa Academy — SC & qualitative assessment: https://bursaacademy.bursamarketplace.com/en/securities-commission-mal

**Phillip Capital / POEMS (V3)**
- Phillip Capital Malaysia — POEMS MY: https://www.phillip.com.my/poems-my/ (watchlist)
- Phillip Capital Malaysia — Stocks: https://www.phillip.com.my/stocks/ · laman utama https://www.phillip.com.my/ (dahulu Phillip Futures Sdn Bhd; perniagaan broker saham sejak Ogos 2022)
- POEMS MY — App Store: https://apps.apple.com/us/app/poems-my/id6448743070 · Google Play: https://play.google.com/store/apps/details?id=com.phillip.poemsglobalmy2 (harga & berita pasaran masa nyata, carta TradingView)

**Syarikat & penyenaraian (V1, V2)**
- Komponen indeks Bursa (kod 1155 Maybank, 1023 CIMB, 5347 Tenaga, 6012 Maxis, 4863 Telekom Malaysia, 5296 MR D.I.Y.): https://sg.finance.yahoo.com/quote/%5EKLSE/components
- McDonald's Malaysia dikendalikan oleh Gerbang Alaf Restaurants Sdn Bhd: https://mcdonalds.com.my/company/news/statement-from-mcdonalds-malaysia-protecting-the-golden-arches · https://www.freemalaysiatoday.com/category/business/2024/01/04/mcdonalds-malaysia-targets-750-restaurants-by-2030
- Apple Inc. (NASDAQ: AAPL), McDonald's Corporation (NYSE: MCD) — penyenaraian AS yang umum diketahui.

**Konsep pasaran (V1–V3):** Bursa Malaysia (struktur Main/ACE/LEAP, board lot, CDS, pengumuman syarikat) — https://www.bursamalaysia.com · SC InvestSmart — https://www.sc.com.my/investsmart · PIDM — https://www.pidm.gov.my

## Log semakan fakta & item untuk pengesahan akhir
Rangkaian sesi produksi tidak dapat mengakses `sc.com.my` secara terus; fakta SC disahkan melalui hasil carian yang memetik dokumen SC/Bursa di atas. **Sila sahkan item bertanda ⚑ terhadap dokumen asal sebelum terbitan awam.**

| ID | Perkara | Status |
|---|---|---|
| F-01 | Penanda aras tunggal 5% (SAC ke-288, 24 Feb 2025), 20% dimansuhkan (SAC ke-296, 13 Nov 2025), terpakai TK berakhir ≥ 31 Dis 2025 | ✅ dokumen SC |
| F-02 | Penyebut *total income* (SAC ke-281, 11 Jul 2024) menggantikan hasil & PBT kumpulan | ✅ dokumen SC/Bursa |
| F-03 | Nisbah tunai & hutang < 33%; tunai Islam, pembiayaan Islam & sukuk dikecualikan | ✅ senarai SC Mei 2026 |
| F-04 ⚑ | Senarai penuh aktiviti di bawah 5% tunggal — video menyenaraikan kategori 5% sejarah + "broker saham konvensional" & "sewa daripada aktiviti tidak patuh" (bekas 20%). Sahkan sama ada hotel/resort & share trading masih disebut | ⚑ sahkan |
| F-05 ⚑ | "Share of profit" dalam total income ditafsir sebagai bahagian untung syarikat bersekutu & usaha sama | ⚑ sahkan kata-kata tepat |
| F-06 ⚑ | Senarai dikemas kini dua kali setahun, "lazimnya Mei & November" | ⚑ sahkan |
| F-07 | Panduan SAC bagi sekuriti diklasifikasi semula — disebut secara umum sahaja tanpa butiran | ✅ (tiada dakwaan spesifik) |
| F-08 | Phillip Capital Sdn Bhd dahulu Phillip Futures Sdn Bhd; broker saham sejak 2022; POEMS MY: watchlist, harga & berita, carta | ✅ laman/aplikasi rasmi · ⚑ semak semula sebelum terbit |
| F-09 | Paparan platform dalam V3 ialah **ilustrasi generik**, bukan tangkapan skrin POEMS; tiada dakwaan akses pasaran, yuran atau jaminan pulangan | ✅ |
| F-10 | Kod Bursa yang dipaparkan: 1155, 1023, 5347, 6012, 4863, 5296 | ✅ · Nestlé (Malaysia), SD Guthrie, PETRONAS Dagangan dipaparkan **tanpa** kod |
| F-11 ⚑ | PETRONAS Dagangan Berhad tersenarai; Petroliam Nasional Berhad tidak tersenarai | ⚑ sahkan (pengetahuan umum) |
| F-12 ⚑ | Bursa: Main/ACE/LEAP (LEAP untuk pelabur sofistikated), 1 board lot = 100 unit, akaun CDS | ⚑ sahkan dengan laman Bursa |
| F-13 | Kos transaksi: hanya jenis kos dinyatakan (brokerage, yuran penjelasan, duti setem, cukai atas brokerage); jumlah RM40 dilabel ilustrasi | ✅ tiada kadar dinyatakan |
| F-14 | Cukai dividen tidak dinyatakan (dasar boleh berubah) — penonton dirujuk kepada pihak berkuasa cukai | ✅ |
| F-15 | Inflasi 3% dan semua harga/syarikat (Syarikat A/B, SAHAM A–F, Syarikat Contoh Berhad, Aina/Ben) adalah hipotetikal & dilabel | ✅ |

## Kawalan kualiti (Master Prompt §9)
- [x] Tepat empat video, tajuk subtopik asal digunakan tepat.
- [x] Setiap video ≤ 20 min (13:33 · 12:08 · 15:27 · 14:39).
- [x] Mesra pemula; setiap istilah diterangkan dalam BM pada sari kata.
- [x] Semua pengiraan disahkan: `python3 -I tools/validate_eq_math.py` → 39 calculations OK.
- [x] Contoh syarikat: jenama dibezakan daripada syarikat; subsidiari vs induk (PETRONAS); pemegang lesen persendirian (McDonald's Malaysia).
- [x] Metodologi Shariah terkini (5% tunggal, total income, 33%); 20% dibentangkan sebagai *metodologi terdahulu* sahaja.
- [x] Phillip Capital & POEMS MY disebut secara kontekstual, tanpa promosi atau dakwaan tidak disahkan.
- [x] Tiada janji keuntungan; risiko & "tidak dijamin" diulang di setiap video.
- [x] Urutan pembelajaran logik (apa → kenapa → bagaimana pulangan → saringan Shariah), tanpa pengulangan: primer/sekunder diperkenal di V1, peranan ekonominya di V2.
- [x] Hook dalam 15 saat pertama; rumusan jelas di setiap penutup; penafian standard (+ penafian Shariah di V4).
- [x] Sumber disenaraikan di atas.

## Cara menjana semula
```bash
python3 -I tools/build_audio.py episodes/eq03     # TTS English → narration.wav, timeline, subtitles.srt (BM)
node tools/render.mjs eq03                        # → episodes/eq03/build/EQ03.mp4 (tanpa intro)
tools/add_intro.sh eq03                          # + intro logo CMI → EQ03.mp4 akhir & EQ03.srt
node tools/storyboard.js eq03                     # → episodes/eq03/STORYBOARD.md
tools/sheet.sh eq03 /tmp/sheet                    # contact sheet frame hujung setiap babak
```
Narasi suara manusia boleh menggantikan TTS: rakam lajur English dalam `STORYBOARD.md`, letak di `build/narration.wav`, laraskan masa cue dalam `timeline.json`.

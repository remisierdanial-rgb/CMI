# Modul 4 · Pro Style & Strategy — Panduan Siri

Siri video motion graphics pendidikan ekuiti untuk **Capital Market Institute (CMI)**. **Narasi dan teks skrin dalam English; sari kata Bahasa Melayu sahaja.** Susun atur dan tema mengikut video rujukan *MODUL 2 · ASAS MEMBACA CARTA*: lencana amber, baris pengepala, kicker, panel, sari kata di bawah, bar kemajuan amber, dan babak penutup (Key Points, peta siri dengan *YOU ARE HERE*, rujukan, penafian, dan *CAPITAL MARKET INSTITUTE · UNDERSTANDING MARKETS. BUILDING KNOWLEDGE.*).

**Aliran kerja yang diajar:** SCREEN → REVIEW → ANALYSE → WATCHLIST → EXECUTE → REVIEW

## Hasil per video

Setiap video mempunyai sumber kebenaran `episodes/m4_XX/spec.js`. Ia memegang narasi English, sari kata BM, babak, data carta fiksyen dan semakan aritmetik. Fail berikut dijana daripadanya:

| Hasil | Fail |
|---|---|
| Video 1080p30 (H.264/AAC) | `episodes/m4_XX/build/M4_XX.mp4` |
| Skrip narasi + storyboard bercap masa (English + BM) | `episodes/m4_XX/STORYBOARD.md` |
| Sari kata BM | `episodes/m4_XX/build/subtitles.srt` |
| Masa setiap cue | `episodes/m4_XX/build/timeline.json` |

**Intro (semua video):** logo CMI di atas latar putih (diambil terus daripada 3.2 s pertama video rujukan EQ06), kemudian *cross-fade* 0.5 s ke babak pembukaan. Ditambah oleh `tools/add_intro.sh`.

**Arahan gerakan (semua video):**
- Tajuk masuk dari bawah (fade + naik 10 px).
- Panel masuk berperingkat mengikut cue narasi.
- Lilin carta didedahkan satu demi satu dari kiri, dan bahagian kanan carta disembunyikan (tiada *look-ahead*).
- Garisan paras dilukis dari kiri ke kanan; label muncul selepas garisan.
- Zon muncul dengan isian lut sinar; penanda bulat berdenyut sekali.
- Baris pengiraan muncul satu demi satu, segerak dengan narasi.
- Bar kemajuan amber di bawah.

Semua harga, ticker (ABC, MNO, PQR, STU, XYZ …) dan angka ialah **contoh fiksyen**, dilabel "FICTIONAL ILLUSTRATION" pada skrin.

---

### 4.1A · Stock Screener Fundamentals & Filters
- **Objektif:** memahami fungsi screener, beza screening dengan analisis carta, sembilan penapis utama, serta Relative Volume (RVOL) dan RSI secara terperinci.
- **Kandungan utama:** screener sebagai penapis, bukan isyarat. Penapis fundamental dan teknikal. RVOL = volum semasa ÷ purata (500k → 1M = 2.0×). RSI Wilder (RS 2 → 66.67). Overbought ≠ jual, oversold ≠ beli, dan divergence. Volum tinggi tidak semestinya bullish.
- **Rekap:** screener memendekkan senarai; keputusan dibuat pada carta dan pelan.

### 4.1B · Building Three Professional Screeners
- **Objektif:** membina screener Momentum, Breakout (berhampiran high 52 minggu) dan Pullback.
- **Kandungan utama:** penapis bagi setiap screener. Formula jarak dari high (2.70%). Semakan pullback secara automatik vs manual. Aliran kerja TradingView 9 langkah (skema, bukan tangkapan skrin). Kesilapan lazim.
- **Rekap:** setiap screener menjawab soalan yang berbeza; hasilnya calon, bukan dagangan.

### 4.2 · The Professional Weekend Routine
- **Objektif:** rutin hujung minggu dua jam, dari atas ke bawah.
- **Kandungan utama:** pasaran (indeks ilustrasi, **bukan** FBM KLCI sebenar). Breadth 620/380 = 1.63. Sektor (jadual fiksyen). Kekuatan relatif saham. Semakan hasil screener. Analisis pelbagai jangka masa. Empat kategori. Pelan dagangan bertulis (entry 1.62, SL 1.54, T1 2R 1.78, T2 3R 1.86). Jadual masa (= 120 minit).
- **Rekap:** keputusan dibuat pada hujung minggu, bukan semasa pasaran bergerak.

### 4.3A · Weekly Candles & the 52-Week High
- **Objektif:** membaca lilin mingguan dan konteks high 52 minggu.
- **Kandungan utama:** anatomi lilin. Pengagregatan harian → mingguan (O 1.50 / H 1.62 / L 1.49 / C 1.58). Jarak dari high 52 minggu (2.70%). Enam situasi di high. Breakout palsu. Penemuan George & Hwang (2004), dinyatakan sebagai data AS dan bukan jaminan.
- **Rekap:** high 52 minggu ialah konteks, bukan isyarat beli.

### 4.3B · Resting at Support & Pullback Analysis
- **Objektif:** membezakan rehat sihat di sokongan daripada kerosakan struktur.
- **Kandungan utama:** sokongan sebagai zon. Role reversal. Senarai semak 7 tanda. Demonstrasi pullback sihat. Pullback vs pembalikan. Tiga setup fiksyen:
  - breakout 52W, ~1.89R;
  - pullback, ~1.71R, dengan "langkau jika bawah minimum anda";
  - julat, 2R.
- **Rekap:** sokongan boleh pecah; stop-loss sentiasa diletakkan di bawah zon.

### 4.4 · Building a Professional Stock Watchlist
- **Objektif:** daripada hasil screener kepada watchlist yang terurus.
- **Kandungan utama:** watchlist vs screener. Empat watchlist. Enam kriteria. Rekod watchlist (1.50 / 1.42 / 1.60 / 1.52 / 1.46 / 1.65 / 1.72). Analisis RR. Tutorial watchlist TradingView 10 langkah dan amaran harga (skema). "Amaran bukan isyarat". Penyelenggaraan. Contoh breakout gagal di mana stop dihormati.
- **Rekap:** watchlist ialah pelan yang menunggu pengesahan.

### 4.5A · Pre-Market Preparation & Market-Open Observation
- **Objektif:** persediaan sebelum pasaran dan pemerhatian pada pembukaan.
- **Kandungan utama:** faktor global. Berita korporat dan pengumuman Bursa (tiada berita syarikat sebenar ditunjukkan). Jadual sesi Bursa (perlu disahkan). Risiko gap (1.50 → 1.60 = 6.67%; risiko 0.06 → 0.14 = 2.33×). Buku pesanan fiksyen dan spread. Senarai pemerhatian.
- **Rekap:** pastikan pelan masih sah; matlamatnya bukan mencari idea baru.

### 4.5B · Breakout, Pullback & ORB Execution
- **Objektif:** melaksanakan tiga strategi dengan syarat, pengesahan, entry, stop, sasaran dan invalidation.
- **Kandungan utama:**
  - Breakout dalam 7 langkah, dengan contoh berjaya (entry 1.64, SL 1.57, 2R 1.78).
  - Empat senario: berjaya, palsu, retest dan mengejar. Mengejar membuat risiko 0.07 → 0.19 (2.71×) dengan baki ganjaran hanya 0.02.
  - Pullback dalam 7 langkah, dengan contoh lengkap MNO (zon 1.02–1.05, entry 1.10, SL 1.01, T1 1.20 ≈ 1.11R, T2 1.28 = 2R). Pelan dibuat dahulu, kemudian hasil didedahkan.
  - **ORB 15 minit pertama**, dinyatakan sebagai **parameter pilihan, bukan peraturan** (ORH 1.55, ORL 1.50, entry 1.56, SL 1.52, 2R 1.64).
  - ORB palsu: keluar pada penutupan semula dalam julat (−0.50R).
  - Peraturan ORB dan nota Bursa. Perbandingan tiga strategi.
- **Rekap:** setiap strategi boleh gagal; stop-loss menentukan kerugian.

### 4.5C · Risk Management, Execution & Post-Market Review
- **Objektif:** risiko setiap dagangan, saiz posisi, RR, expectancy, jenis pesanan, pelaksanaan dan semakan selepas pasaran.
- **Kandungan utama:**
  - RM10,000 × 1% = RM100.
  - (1.50 − 1.45) = 0.05 → 2,000 saham = 20 lot. Nilai RM3,000 = 30% modal, sebelum kos.
  - Kos tidak termasuk: brokeraj, duti setem, fi penjelasan dan slippage.
  - Pembundaran lot: 1,428.57 → 1,400 saham, risiko RM98.
  - RR RM100 : RM200 = 1:2.
  - Expectancy, dengan andaian ilustrasi: 40% → +RM20, 30% → −RM10, titik pulang modal 33.3%.
  - Siri 10 kerugian: 1% → −9.56%; 5% → −40.13% (perlu +67.0% untuk pulih).
  - Pesanan market, limit, stop loss dan take profit. Bid/ask, spread dan buku pesanan fiksyen.
  - Market order merentasi paras (purata 1.504, slippage). Pelaksanaan separa dengan limit order. Pengesahan.
  - Senarai semak pesanan generik.
  - Sebutan PCSB/POEMS yang halus (lihat bawah).
  - Semakan selepas pasaran dan jurnal: kerugian dengan proses gred A. Matriks proses vs hasil. **PROCESS OVER PROFIT.**
- **Rekap:** saiz ditentukan oleh stop; proses dinilai, bukan satu hasil.

## Penjenamaan PCSB/POEMS (4.5C sahaja)
Ayat yang digunakan, mengikut cadangan:
- **Sari kata BM:** "Selepas anda mempunyai trading plan, langkah seterusnya ialah memahami bagaimana untuk melaksanakan pesanan saham melalui platform equity yang sesuai. Di Malaysia, Phillip Capital Sdn Bhd menyediakan perkhidmatan dan kemudahan dagangan melalui ekosistem POEMS dan platform equity berkaitan."
- **Narasi:** terjemahan English bagi ayat yang sama.

Yang **tidak** dibuat:
- Tiada skrin PCSB/POEMS direka.
- Tiada proses pesanan, fi, deposit minimum atau syarat akaun dinyatakan.
- Tiada dakwaan bahawa TradingView melaksanakan pesanan melalui PCSB. Video menyatakan "In this module, TradingView is used for analysis only".
- Senarai semak pesanan dilabel "generic, not any broker's screen".

## Rujukan yang digunakan
- TradingView Help Center (Screener, filters, walkthrough, watchlist, alerts).
- George & Hwang (2004), *Journal of Finance* 59(5), doi:10.1111/j.1540-6261.2004.00695.x.
- Wilder (1978), Weinstein, Minervini, O'Neil, Elder.
- Bursa Malaysia (bursamalaysia.com).
- Phillip Capital Sdn Bhd (phillip.com.my).

Nombor halaman tidak dinyatakan kerana tidak dapat disahkan.

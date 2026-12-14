# Modul 4 · Audit Kualiti Akhir

## 1. Semakan automatik (lulus)
| Semakan | Kaedah | Keputusan |
|---|---|---|
| Tiada sebutan nama individu atau gelaran profesional yang dilarang | Carian tanpa kira huruf ke atas semua `spec.js`, `STORYBOARD.md`, `subtitles.srt`, `_eq.js` dan dokumen Modul 4 | **0 padanan**. Hanya "CMI / Capital Market Institute" disebut. |
| Aritmetik dalam narasi | Setiap nombor dikira daripada data yang sama yang dilukis; `E.chk(...)` menggagalkan binaan jika data dan narasi tidak sepadan | Semua lulus (lihat senarai §2) |
| OHLC sah | `validateOHLC` dalam enjin (H ≥ O,C ≥ L) | Lulus |
| RSI | Wilder RSI(14) dikira daripada data fiksyen yang dilukis | Lulus |
| Tiada *look-ahead* | Bahagian kanan carta disembunyikan, dengan "?" / "OUTCOME NOT VISIBLE", sebelum hasil didedahkan | Lulus (4.2, 4.3B, 4.4, 4.5B, 4.5C) |
| Bahasa | Narasi English (edge-tts `en-US-ChristopherNeural`); teks skrin English; sari kata BM | Lulus |

## 2. Pengiraan yang disahkan secara automatik (contoh)
- **RVOL:** 1,000,000 ÷ 500,000 = 2.0.
- **RSI:** avg gain 0.30 ÷ avg loss 0.15 → RS 2 → 100 − 100/3 = 66.67.
- **Jarak dari high:** (1.85 − 1.80) ÷ 1.85 = 2.70%.
- **Breadth:** 620 ÷ 380 = 1.63.
- **Gap:** (1.60 − 1.50) ÷ 1.50 = 6.67%. Risiko 0.06 → 0.14 = 2.33×.
- **Risiko:**
  - RM10,000 × 1% = RM100.
  - 0.05/saham → 2,000 saham = 20 lot. Nilai RM3,000.
  - Pembundaran: RM100 ÷ 0.07 = 1,428.57 → 1,400 saham, risiko RM98.
- **RR:** RM100 : RM200 = 1:2.
- **Expectancy:** 0.4×200 − 0.6×100 = +20. 0.3×200 − 0.7×100 = −10. Titik pulang modal 1/(1+2) = 33.3%.
- **Siri kerugian:** 1 − 0.99¹⁰ = 9.56%. 1 − 0.95¹⁰ = 40.13%. Pemulihan 1/0.95¹⁰ − 1 = 67.0%.
- **Buku pesanan:** 1,200×1.50 + 800×1.51 = 3,008 → purata 1.504.
- **Mengejar:** risiko 0.07 → 0.19 = 2.71×. Baki ganjaran 0.02.
- **ORB:** ORH 1.55 / ORL 1.50. Entry 1.56, SL 1.52, risiko 0.04, 2R = 1.64. Keluar awal −0.02 = −0.50R.
- **Soalan uji minda:**
  - 4.5B: (2.42 − 2.34) = 0.08 → 2R = 2.58.
  - 4.5C: RM20,000 × 0.5% = RM100 ÷ 0.10 = 1,000 saham. 0.35×2 − 0.65 = +0.05R.

## 3. Prinsip ketepatan yang diterapkan
- Overbought ≠ jual. Oversold ≠ beli. Volum tinggi tidak semestinya bullish. Breakout boleh gagal (4.4, 4.5B). Sokongan boleh pecah (4.3B, 4.5B).
- ORB 15 minit dinyatakan sebagai **parameter strategi pilihan, bukan peraturan pasaran** (5, 30 atau 60 minit juga digunakan).
- Peratus risiko dinyatakan sebagai pilihan peribadi, bukan peraturan.
- Kadar menang dalam contoh expectancy dilabel "illustrative assumptions · not real statistics".
- Kos (brokeraj, duti setem, fi penjelasan, slippage) dinyatakan tetapi **tidak diberi nilai**. Penonton diarah menyemak kadar semasa daripada broker dan nota kontrak.

## 4. ⚠ Item yang TIDAK dapat disahkan semasa produksi — perlu disemak CMI sebelum diterbitkan
Laman tradingview.com, bursamalaysia.com, phillip.com.my dan wiley.com tidak dapat dicapai dari persekitaran produksi. Item berikut ditulis daripada pengetahuan umum dan diberi label berhati-hati di skrin:

| # | Item | Video | Label di skrin / tindakan |
|---|---|---|---|
| U-01 | Nama menu, butang dan label TradingView (Screener, filters, watchlist, alerts "Crossing Up/Down") | 4.1B, 4.4 | "Workflow per TradingView Help Center at time of production; labels may change". Skema ditanda "not a screenshot". |
| U-02 | Definisi dan tempoh lookback Relative Volume dalam screener TradingView; definisi "Technical Rating" | 4.1A, 4.1B | Diterangkan secara konsep; sahkan dengan Help Center. |
| U-03 | Waktu sesi Bursa (pra-pembukaan 8:30–9:00, 9:00–12:30, rehat 12:30–2:30, 2:30–4:45, pra-penutupan/TAL 4:45–5:00) | 4.5A, 4.5B | Nota "verify with Bursa Malaysia" di skrin. |
| U-04 | Laluan menu pengumuman syarikat di laman Bursa | 4.5A | Nota "menu may change". Tiada berita sebenar ditunjukkan. |
| U-05 | Saiz tick (0.005 bawah RM1; 0.01 untuk RM1–9.99) dan lot papan 100 unit | 4.5A, 4.5C | Disebut sebagai contoh; sahkan dengan peraturan Bursa semasa. |
| U-06 | Kata-kata tepat abstrak George & Hwang (2004) | 4.3A | Penemuan diringkaskan secara umum, sebagai "US data, not a guarantee". Sahkan dengan artikel asal (DOI disertakan). |
| U-07 | Nama platform PCSB / ekosistem POEMS dan URL phillip.com.my | 4.5C | Ayat cadangan pengguna digunakan tanpa butiran tambahan. Sahkan nama platform semasa dengan PCSB. |
| U-08 | Ketersediaan pesanan stop automatik / take-profit dan pilihan *validity* pada platform broker | 4.5C | Dinyatakan "depends on your platform — check its official documentation". |
| U-09 | Rujukan buku (Weinstein, Minervini, O'Neil, Elder, Wilder) | Semua | Tiada nombor halaman atau petikan langsung dibuat. |

## 5. Perkara yang sengaja TIDAK dibuat
- Tiada tangkapan skrin atau tiruan skrin TradingView, Bursa atau PCSB/POEMS. Semua ialah skema yang dilabel.
- Tiada harga, statistik, fi, deposit minimum atau syarat akaun sebenar.
- Tiada dakwaan bahawa TradingView melaksanakan pesanan melalui PCSB.
- Tiada data FBM KLCI sebenar. Carta indeks dilabel "illustrative — NOT actual FBM KLCI".

## 6. Cadangan sebelum penerbitan
1. Semak U-01 hingga U-08 dengan sumber rasmi, dan kemas kini `spec.js` jika perlu. Bina semula dengan `tools/produce.sh m4_XX` atau langkah dalam README.
2. Pertimbangkan suara manusia untuk versi akhir. Lajur English dalam `STORYBOARD.md` sedia untuk rakaman.
3. Semakan pematuhan dalaman CMI terhadap penafian dan sebutan PCSB.

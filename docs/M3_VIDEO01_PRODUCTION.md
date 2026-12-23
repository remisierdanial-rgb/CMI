# Modul 3 · Video 01 — Technical Analysis Overview: Dokumen Produksi

**Status: menunggu kelulusan.** Video 02–08 hanya dibina selepas Video 01 diluluskan.

| Perkara | Butiran |
|---|---|
| A. Tajuk | Technical Analysis Overview |
| C. Durasi | 13:42 · 24 babak · 133 cue |
| Audio | English, `en-US-ChristopherNeural` |
| Teks di skrin | English sahaja. Bahasa Melayu hanya pada sari kata |
| Skrip penuh (D, E) | `episodes/m3v01/STORYBOARD.md` (masa, narasi English, sari kata BM) |
| Kod visual (F, G, H) | `episodes/m3v01/spec.js` |

## B. Objektif pembelajaran
1. Membezakan Technical Analysis dan Fundamental Analysis.
2. Membaca harga, volume dan timeframe secara bersama.
3. Meletakkan indikator pada tempat yang betul: konteks sebelum signal.
4. Menukar analisis menjadi entry, exit, invalidation dan saiz risiko.

## Liputan 13 topik
| # | Topik | Babak |
|---|---|---|
| 1 | What is Technical Analysis | 3 |
| 2 | Fundamental vs Technical | 4, 5 |
| 3 | Why traders study price | 6 |
| 4 | Market discounts information | 7 |
| 5 | Price action | 8 |
| 6 | Volume | 9 |
| 7 | Timeframes | 10 |
| 8 | Trend, momentum, volatility, structure | 11, 12 |
| 9 | Leading vs lagging | 13 |
| 10 | Indicators should not replace price | 14, 15 |
| 11 | Entry, exit, invalidation, risk | 16 |
| 12 | Limitations | 18 |
| 13 | No pattern is a guarantee | 17 |

## F–I. Gerakan dan peralihan
- Pembukaan: logo CMI 3 saat, kemudian cross-fade ke babak pertama, sama seperti video rujukan.
- Candle dibina satu demi satu; anotasi muncul selaras dengan narasi; peralihan babak 0.35 saat.
- Babak 1: carta kosong → harga → volume → trend, support, resistance.
- Babak 10: zoom mingguan → harian → 60 minit. Ketiga-tiganya daripada siri harga yang sama.

## J. Reka bentuk bunyi
Suara sahaja, tanpa muzik atau kesan bunyi, seperti video rujukan.

## K, L. Rumusan dan penafian
Babak 21 (rumusan) dan babak 24 (penafian).

## M. Rujukan mengikut babak
| Sumber | Babak |
|---|---|
| John J. Murphy, *Technical Analysis of the Financial Markets* | 3, 7–9, 11–14 |
| Adam Grimes, *The Art and Science of Technical Analysis* | 3, 11, 12, 16–18 |
| Steve Nison, *Japanese Candlestick Charting Techniques* | 15 |
| Robert Rhea, *The Dow Theory* | 7 |
| J. Welles Wilder Jr., *New Concepts in Technical Trading Systems* | 13, 14 (RSI 14) |

Rujukan ini ditulis daripada pengetahuan umum tentang buku-buku tersebut; nombor halaman belum disemak.

## Keputusan yang mengatasi master prompt
- Suara English dengan sari kata BM, bukan suara BM.
- Hanya CMI disebut. Nama individu, kelayakan profesional, PCSB dan POEMS tidak muncul dalam video.
- Semua carta ialah ilustrasi hipotetikal. Tiada data sebenar Bursa Malaysia digunakan.

## Semakan kualiti
`node tools/check_m3v01.js` menyemak bahawa narasi sepadan dengan candle: breakout, retest, HH/HL/LH/LL, kelewatan moving average, RSI, stop loss, sasaran, saiz posisi, panjang sari kata dan ketiadaan nama yang tidak dibenarkan. Moving average dan RSI dikira daripada candle yang dipaparkan.

# Laporan Audit & Perbaikan UI/UX — Peta Petualangan Membaca

Tanggal: 8 Desember 2026 · Target utama: laptop 1366 × 768, kelompok 4–5 siswa kelas II SD pada satu laptop.

Metode: inventarisasi rute dari `src/app/AppRoutes.tsx`, lalu setiap halaman dan state dibuka di browser bawaan (Chromium, dev server Vite) pada 1366 × 768 dengan tangkapan layar. Pemeriksaan otomatis (skrip di halaman) mencari overflow horizontal, tombol di luar layar, dan area bergulir di 1280 × 720, 1440 × 900, 1920 × 1080, serta 768 × 1024. Hasil diverifikasi ulang setelah perbaikan.

## 1. Halaman yang diperiksa

| Rute | Halaman | Catatan |
|---|---|---|
| `#/` | Pembuka (sapaan → nama kelompok → layar perayaan), Lanjutkan/Mulai Baru | Identitas & setup kelompok ada di halaman ini (storyboard L-01) |
| `#/peta` | Peta Petualangan + dialog **Sesi** + konfirmasi hapus | |
| `#/pos/gerbang-huruf` | Pos 1 + pop-up **Misi Bunyi** | |
| `#/pos/hutan-suku-kata` | Pos 2 + pop-up **Misi Kata** | |
| `#/pos/kampung-cerita` | Pos 3 + pop-up kata sulit + pop-up **Misi Cerita** | |
| `#/pos/puncak-tantangan` | Pos 4: Misi 1 Cerita Ulang (suara/tulis + dialog izin mikrofon), Misi 2 Kuis Evaluasi, Misi 3 Perasaan & Skor, pop-up Remedial | Evaluasi & jurnal perasaan berada di Pos 4 sesuai storyboard revisi |
| `#/sertifikat` | Apresiasi & sertifikat (skor ≥ 70) / sertifikat terkunci | Menggantikan halaman "Apresiasi" lama |
| `#/panduan` (tab Cara Bermain, Kerja Kelompok, Suara, Menjawab, Tujuan Belajar, Profil) | Petunjuk & Informasi + Profil | |
| `#/pengembang`, `#/kelompok`, `#/apresiasi` | Rute lama → dialihkan | Dicek tidak buntu |
| `#/<lainnya>` | Halaman tidak ditemukan | |
| Komponen global | Header, Pengaturan Suara, pemandu (GuideBubble), Modal, ConfirmationDialog, FeedbackPanel, QuizOption, ProgressIndicator | |

Catatan cakupan: halaman "Jurnal Refleksi" dan "Apresiasi" terpisah tidak ada lagi sejak storyboard revisi (Desember 2026). Jurnal perasaan ada di Pos 4 Misi 3, apresiasi di `#/sertifikat`. Tidak dibuat halaman baru.

## 2. Masalah UI yang ditemukan

1. **Dekorasi latar mengintip di sela kontrol.** Rumah, pohon, papan "ba-ju", dan kupu-kupu dari latar halaman muncul di celah antara tombol navigasi dan panel, misalnya atap rumah di belakang tombol "Pos 2" dan papan di belakang "Lanjut ke Pos 3". Akibatnya tampilan terasa berantakan.
2. **Overlay pop-up terlalu tipis** (gelap 45%). Latar warna-warni bersaing dengan soal kuis.
3. **Teks pemandu kecil** (14,5 px) untuk anak kelas II.
4. **Peta:** label "Kampung Cerita" menutupi bangunan perpustakaan. Bilah progres di samping peta tidak berlabel dan hampir tak terlihat di atas langit.
5. **Kuis Evaluasi Akhir:** kartu jawaban kecil (≈100 px) di area kosong yang besar.
6. **Sertifikat terkunci & halaman tidak ditemukan:** kartu kecil menempel di atas, dengan setengah layar kosong dan tanpa maskot.
7. **Pos 3:** panel "Langkah Diskusi CIRC" setinggi layar dengan setengah bagian bawah kosong (saat kelompok tidak mengisi anggota).
8. **Fokus keyboard** hampir sama dengan cincin "dipilih" pada kartu huruf, sehingga sulit dibedakan.
9. **Tablet tegak (< 820 px):** tata letak tiga kolom terjepit; kartu huruf bertumpuk satu per baris dan teks terpotong-potong.

## 3. Masalah UX yang ditemukan

1. **Dua ajakan utama bersaing di setiap pos.** "Mulai Misi …" (oranye) dan "Lanjut ke Pos N" (biru) sama-sama mencolok, sehingga anak bisa melewati misi.
2. **Pos 4 setelah cerita benar:** tombol "Lanjut ke Kuis Evaluasi" terdorong ke bawah layar (perlu gulir). Pujian juga tampil dua kali ("Hore! Cerita kalian sudah sesuai…").
3. **Kuis Evaluasi:** "Soal Berikutnya" berwarna utama sebelum soal dijawab, seolah mengajak melewati soal. Tidak ada ajakan berdiskusi seperti di kuis pos lain.
4. **Tombol peta "Mulai Petualangan 1"** kurang jelas maksudnya.
5. **Dialog Sesi** hanya berisi tombol merah "Hapus Sesi" tanpa penjelasan bahwa progres tersimpan otomatis.
6. **Sertifikat terkunci** tidak memberi tahu pos mana yang belum selesai.
7. **Halaman tidak ditemukan** tanpa sesi berlabel "Kembali ke Peta", padahal peta memerlukan sesi.
8. **Pemandu panjang (Pos 1)** berisiko mendorong tombol navigasi keluar layar setelah teks diperbesar (ditemukan saat verifikasi, lalu diperbaiki).

## 4. Perbaikan yang diimplementasikan

| # | Perbaikan | Alasan |
|---|---|---|
| 1 | `SceneBackdrop`: properti tinggi dipindah ke ujung kiri/kanan dan direndahkan. Tema dibawa oleh warna langit/bukit dan siluet cakrawala transparan; kupu-kupu ke tepi layar. | Latar mendukung suasana tanpa mengganggu kontrol. |
| 2 | `Modal`: overlay 60% + blur 2 px. | Satu fokus saat pop-up terbuka. |
| 3 | `GuideBubble` (tata letak kolom): teks 16 px / line-height 1,4; tombol dengar 44 px; maskot duduk di samping tombol dengar; gelembung bisa menyusut dengan gulir internal sebagai pengaman. | Keterbacaan, dan tombol navigasi tidak pernah keluar layar. |
| 4 | `StationShell`: tombol "Lanjut ke Pos N" / "Ke Peta" bergaya sekunder sampai pos selesai, lalu berubah menjadi tombol misi (oranye). | Satu ajakan utama per layar. |
| 5 | `RetellBoard`: setelah cerita sesuai, papan diringkas menjadi kartu sukses, kutipan cerita kelompok, **Ubah Cerita**, dan **Lanjut ke Kuis Evaluasi** (terlihat tanpa gulir). Kalimat pujian ganda dihapus dari `describeEvaluation`. | Langkah berikutnya jelas; tidak ada teks berulang. |
| 6 | Kuis Evaluasi: kartu jawaban grid 4 kolom setinggi 96 px, ajakan "Diskusikan dulu bersama kelompok…", tombol berikutnya sekunder sampai soal dijawab. | Mudah diklik bersama; mendorong diskusi; tidak mengajak melewati soal. |
| 7 | Komponen baru `MessageScreen` (maskot + judul + pesan + tombol, di tengah layar) dipakai oleh sertifikat terkunci dan halaman tidak ditemukan. Sertifikat terkunci menampilkan daftar Pos 1–4 (ikon + teks selesai/belum) dan skor terakhir; ada tombol Peta. Halaman tidak ditemukan memakai "Ke Halaman Depan" bila belum ada sesi. | Tidak ada jalan buntu; anak tahu harus ke mana. |
| 8 | Peta: perpustakaan, rumah, dan sumur digeser agar tidak tertutup label. `ProgressIndicator` mendapat `caption` ("Pos yang sudah selesai") dan kartu putih. CTA menjadi "Mulai Pos N" / "Lanjut ke Pos N". | Penanda wilayah terlihat; progres bisa dibaca; ajakan jelas. |
| 9 | Dialog Sesi: jumlah pos selesai, keterangan "Progres tersimpan otomatis di laptop ini…", dan catatan bahwa hapus sesi dilakukan bersama guru. | Mengurangi risiko anak menghapus progres. |
| 10 | Pos 3: panel Diskusi CIRC tidak lagi meregang kosong bila tidak ada daftar anggota; teks langkah 17 px. | Komposisi seimbang. |
| 11 | Fokus keyboard global: garis putus-putus biru 4 px + halo kuning (juga di `buttonStyles`). | Beda jelas dari status "dipilih" (garis padat gelap). |
| 12 | Di bawah 820 px (mode alir) semua grid halaman (peta, pos, petunjuk, profil, sertifikat) menjadi satu kolom (`min-[820px]:` breakpoint). | Tablet tegak tetap rapi; desktop tidak berubah. |

## 5. Komponen yang diperbaiki atau dibuat

- **Baru:** `components/layout/MessageScreen.tsx`.
- **Diperbaiki (sumber, berdampak ke banyak halaman):** `SceneBackdrop`, `Modal`, `GuideBubble`, `StationShell`, `ProgressIndicator`, `QuizOption` (prop `className`), `buttonStyles` + gaya fokus global.
- **Halaman/fitur:** `RetellBoard`, `Station4Page`, `Station3Page`, `MapPage`, `CertificatePage`, `NotFoundPage`, `WorldMap`, `GuidePage`, `Station1Page` (grid responsif).

## 6. Hasil pemeriksaan responsivitas

Aplikasi memakai panggung 1280 × 680 yang diskalakan ke layar (≥ 820 px), jadi tata letak desktop identik dan hanya berubah ukuran.

| Ukuran | Overflow horizontal | Tombol di luar layar | Area bergulir di dalam panggung |
|---|---|---|---|
| 1280 × 720 (10 rute) | Tidak ada | 0 | 0 |
| 1366 × 768 | Tidak ada | 0 | Hanya Pos 4 Misi 1 saat umpan balik "coba lagi" tampil (panel bergulir sendiri, dan umpan balik otomatis digulir ke pandangan) |
| 1440 × 900 (8 rute) | Tidak ada | 0 | Panggung 1418 × 754; sisa ruang diisi langit |
| 1920 × 1080 (4 rute) | Tidak ada | 0 | Panggung 1891 × 1005 |
| 768 × 1024 (mode alir) | Tidak ada setelah perbaikan (sebelumnya kolom terjepit) | — | Halaman bergulir vertikal biasa |

Pop-up dirender di dalam panggung sehingga ikut terskala dan selalu muat.

## 7. Hasil pengujian interaksi

Dicoba manual di browser (1366 × 768):
- **Pembuka:** nama → layar perayaan → Buka Peta.
- **Peta:** CTA, dialog Sesi, dan kembali.
- **Pos 1:** kartu huruf dipilih + suara; Misi Bunyi jawaban salah memberi petunjuk ramah dan Coba Lagi.
- **Pos 2:** Misi Kata dibuka.
- **Pos 3:** tampilan bacaan.
- **Pos 4:** cerita tertulis kurang ide memberi saran; cerita lengkap memunculkan kartu sukses dan Lanjut ke Kuis; tab kuis berfungsi.
- **Halaman lain:** sertifikat terkunci, halaman tidak ditemukan, tab Profil, dan rute lama dialihkan.
- **Keyboard:** Tab menampilkan cincin fokus baru; Escape menutup pop-up.
- **Konsol browser:** 0 error saat menyapu 14 rute.

Uji otomatis (Vitest + Testing Library): **72/72 lulus**. Yang ditambahkan dalam audit ini:
- kartu sukses Pos 4 + Ubah Cerita;
- daftar langkah pada sertifikat terkunci;
- halaman tidak ditemukan tanpa sesi;
- CTA "Mulai Pos 1" dan label progres di peta.

Uji yang sudah ada tetap mencakup: audio tidak bertumpuk (TC-010), audio gagal (TC-018), penyimpanan/pemulihan/reset sesi (TC-015–017), umpan balik benar/salah, remedial, dan sertifikat.

## 8. Hasil production build

- `npm run lint`: lulus, tanpa peringatan.
- `npx tsc -b --noEmit`: tanpa error.
- `npm run test`: 72 lulus.
- `npm run build`: berhasil (JS ±422 kB, gzip ±130 kB).

## 9. Keterbatasan yang belum terselesaikan

- **Mikrofon sungguhan** belum diuji di laptop sekolah. Alurnya diuji dengan pengenal suara tiruan, dan dialog izin diperiksa di browser.
- **Cek kontras** dilakukan visual, belum dengan alat pengukur WCAG otomatis. Teks putih hanya dipakai di atas warna gelap sesuai design system.
- **Pemutaran audio** di browser hanya dicek sekilas (kartu huruf dan pemandu). Jaminan tidak bertumpuk berasal dari desain `AudioManager` (satu elemen audio) dan uji unit.
- **Ponsel (< 600 px)** belum dioptimalkan secara khusus. Prioritasnya desktop sesuai brief; layout sudah tidak pecah di 768 px.
- **Materi yang menunggu klien:** rekaman suara anak, rubrik cerita ulang (draf), dan musik berlisensi (lihat `CONTENT_STATUS.md`).

## Ringkasan sebelum → sesudah

| Area | Sebelum | Sesudah |
|---|---|---|
| Halaman pos | Dua tombol utama bersaing; dekorasi mengintip di sela tombol; teks pemandu 14,5 px | Satu ajakan utama (misi); latar rapi di tepi; teks pemandu 16 px; navigasi selalu terlihat |
| Pop-up | Latar tembus terang | Overlay gelap + blur, fokus pada soal |
| Pos 4 | Langkah berikutnya tersembunyi di bawah; pujian ganda; kartu jawaban kecil | Kartu sukses ringkas + tombol lanjut terlihat; kartu jawaban besar + ajakan diskusi |
| Peta | Perpustakaan tertutup label; progres tanpa label; "Mulai Petualangan 1" | Semua penanda terlihat; "Pos yang sudah selesai 0/4"; "Mulai/Lanjut ke Pos N" |
| Sertifikat terkunci / 404 | Kartu kecil di atas, tanpa arah | Maskot + daftar langkah + tombol jelas, di tengah layar |
| Keyboard | Fokus mirip "dipilih" | Fokus putus-putus + halo kuning |
| Tablet tegak | Kolom terjepit | Satu kolom rapi |

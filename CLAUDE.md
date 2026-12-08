# CLAUDE.md — Peta Petualangan Membaca

> Dokumen ini adalah sumber instruksi utama untuk pengembangan aplikasi **Peta Petualangan Membaca**. Baca seluruh dokumen ini sebelum mengubah kode. Jika ada konflik antara asumsi implementasi dan kebutuhan pembelajaran di sini, utamakan kebutuhan pembelajaran dan tandai konflik tersebut untuk ditinjau.

> **Pembaruan 8 Desember 2026 (`CLIENT_REVISION.md`):** peta & latar ilustrasi baru, halaman Petunjuk & Informasi (menggantikan "Tentang Pengembang"; biodata hanya dari `src/config/siteConfig.ts`), musik anak + efek suara + pengaturan suara, suara Bahasa Indonesia (TTS sementara, daftar rekaman di `docs/RECORDING_LIST.md`), serta cerita ulang Pos 4 dengan suara (Web Speech API, izin guru, fallback tulisan, penilai kata kunci lokal yang dapat diganti). Detail: `docs/TECHNICAL_ARCHITECTURE.md`.
>
> **Pembaruan 3 Desember 2026 (storyboard revisi "STORYBOARD RAHIMA ALIYA"):** alur mengikuti layar L-01–L-09 (identitas cukup Nama Siswa/Nama Kelompok; tiap pos pembahasan dulu lalu misi; Pos 4 berisi Kirim Cerita, Kuis Evaluasi Akhir berskor 0–100, sertifikat jika skor ≥ 70, pop-up remedial jika < 70). Ambang skor 70 ditetapkan penyusun bahan ajar sehingga menggantikan larangan ambang numerik di §2.5/§4.4/FR-08. Halaman depan memuat identitas pengembang (Rahima Aliya Noor Sya'ban) dan halaman "Tentang Pengembang". Suara pemandu berupa suara anak; palet warna dibuat lebih ceria (lihat `docs/TECHNICAL_ARCHITECTURE.md`).
>
> **Pembaruan keputusan pemilik proyek (29 November 2026):** materi pada `src/data/` ditetapkan final (`approved`) dan lencana draf dihapus. Audio dibuat dengan suara TTS Bahasa Indonesia dan ilustrasi SVG dibuat sendiri (lihat `docs/ASSET_MANIFEST.md`). Aplikasi dideploy ke GitHub Pages. Ketentuan §1.6, §1.7, dan §11 tentang draf/placeholder digantikan oleh keputusan ini.

## 1. Peran dan aturan kerja Claude Code

Bertindak sebagai senior frontend engineer yang juga memahami implementasi produk edukasi untuk anak sekolah dasar. Tugas utama adalah menerjemahkan rancangan bahan ajar menjadi aplikasi web yang stabil, mudah digunakan, ramah anak, dan konsisten.

Aturan kerja wajib:

1. **Periksa repository sebelum bekerja.** Lihat struktur folder, `package.json`, dependensi, script, dan kode yang sudah ada. Jangan menghapus atau mengganti konfigurasi yang masih berfungsi tanpa alasan teknis yang jelas.
2. **Ambil keputusan secara mandiri.** Gunakan keputusan produk dalam dokumen ini sebagai sumber kebenaran. Jangan meminta konfirmasi untuk keputusan kecil atau hal yang sudah ditetapkan. Jika ada detail yang belum ditentukan, pilih opsi paling sederhana, aman, konsisten dengan tujuan pembelajaran, lalu catat asumsi tersebut.
3. **Bangun MVP secara end-to-end dalam satu rangkaian pengerjaan.** Implementasikan seluruh alur utama dari cover sampai jurnal refleksi dalam satu eksekusi kerja. Urutan fase pada bagian 12 hanya menjadi urutan internal agar pengerjaan terstruktur, bukan alasan untuk berhenti, menunggu persetujuan, atau menyerahkan pekerjaan setengah jadi. Jangan berhenti setelah fondasi atau satu halaman jika fitur lain masih dapat diselesaikan dalam repository yang sama.
4. **Verifikasi hasil secara menyeluruh.** Setelah implementasi end-to-end, jalankan pemeriksaan yang tersedia, minimal lint, test, dan production build. Perbaiki error yang ditemukan sebelum menyatakan pekerjaan selesai. Jangan menyatakan fitur selesai jika belum diperiksa.
5. **Jaga ruang lingkup.** Jangan menambah backend, autentikasi, dashboard guru, database online, AI, leaderboard, atau fitur lain yang tidak diminta.
6. **Jangan mengarang materi akademik final.** Jangan membuat cerita, soal, kunci jawaban, definisi kosakata, atau naskah audio lalu memperlakukannya sebagai materi yang telah disetujui. Gunakan data draft/placeholder yang diberi penanda jelas sampai konten divalidasi.
7. **Jangan mengarang aset.** Jika ilustrasi, gambar, atau audio belum tersedia, gunakan placeholder lokal yang jelas dan konsisten. Jangan memakai gambar eksternal secara hotlink atau mengambil aset acak dari internet.
8. **Jaga dokumentasi.** Jika keputusan implementasi berubah, perbarui dokumentasi terkait dan jelaskan alasannya.
9. **Lindungi data anak.** Minimalkan data identitas. Jangan mengirim data kelompok atau refleksi ke layanan eksternal.
10. **Laporkan dengan jujur.** Di akhir setiap pekerjaan, laporkan file yang berubah, fungsi yang dibuat, pemeriksaan yang dijalankan, hasilnya, dan hal yang masih belum selesai.

Pola kerja: **inspect → decide → implement end-to-end → verify → report**. Buat keputusan implementasi yang masuk akal tanpa membebani pengguna dengan pertanyaan lanjutan. Laporkan hanya blocker nyata yang memang tidak dapat diatasi dari repository atau instruksi.

## 2. Ringkasan produk

### 2.1 Identitas

- Nama: **Peta Petualangan Membaca**.
- Jenis: aplikasi bahan ajar digital interaktif berbasis web.
- Mata pelajaran: Bahasa Indonesia.
- Sasaran: peserta didik SD kelas II A.
- Penggunaan: satu laptop digunakan bersama oleh satu kelompok berisi 4–5 siswa.
- Guru: mendampingi kegiatan secara langsung; tidak menggunakan dashboard khusus dalam MVP.
- Model pembelajaran: CIRC.
- Pendekatan yang disebut dalam bahan ajar: **Deep Learning dengan prinsip Mindful, Meaningful, dan Joyful**.

**Penting:** istilah *Deep Learning* dalam proyek ini adalah pendekatan pembelajaran yang berlandaskan Mindful, Meaningful, dan Joyful. Istilah tersebut **bukan** permintaan untuk membangun model AI, machine learning, neural network, atau chatbot.

### 2.2 Tujuan produk

Menyediakan pengalaman petualangan membaca yang membantu siswa:

- mengenali huruf vokal dan konsonan;
- membedakan huruf yang sering tertukar, yaitu b, p, d, q;
- mengenali bunyi konsonan ganda ng dan ny;
- merangkai suku kata menjadi kata sederhana yang bermakna;
- membaca kata dan kalimat pendek dengan fasih;
- memahami bacaan pendek bertema diri, keluarga, kesehatan, dan lingkungan sekitar;
- berdiskusi, menceritakan kembali/menulis sederhana, dan merefleksikan proses belajar bersama kelompok.

### 2.3 Capaian Pembelajaran yang menjadi acuan

Bidang Membaca & Memirsa: membaca kata-kata sederhana dengan fasih dari bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar, serta memahami isinya. Rumusan pembelajaran juga diselaraskan dengan menyimak, berbicara/mempresentasikan, dan menulis permulaan dalam aktivitas CIRC.

### 2.4 Tujuan Pembelajaran yang menjadi acuan

Melalui penjelajahan Peta Petualangan berbasis deep learning dan model CIRC, siswa kelas II SD mampu mengenali huruf/bunyi huruf mirip dan konsonan ganda, merangkai suku kata menjadi kata sederhana yang bermakna, membaca kata serta kalimat pendek bertema diri, keluarga, kesehatan, dan lingkungan sekitar dengan fasih, memahami isi bacaan, serta berdiskusi dan merefleksikan hasil belajar bersama kelompok.

### 2.5 Batasan produk MVP

**Termasuk dalam MVP:**

- cover/pembuka;
- identitas dan persiapan kelompok;
- peta utama dengan empat pos;
- materi dan aktivitas interaktif untuk empat pos;
- audio pelafalan, instruksi, narasi, serta feedback jika asetnya tersedia;
- latihan/kuis dan feedback;
- pemeriksaan penyelesaian;
- apresiasi dan misi pengayaan/cerita ulang;
- jurnal refleksi dan komitmen;
- penyimpanan lokal sesi dan progres kelompok;
- kemampuan memulai sesi kelompok baru dan mereset sesi dengan konfirmasi.

**Di luar MVP:**

- login/registrasi akun;
- backend/API/database server;
- sinkronisasi lintas perangkat;
- dashboard guru atau administrator;
- leaderboard, ranking, nyawa, atau kompetisi antarkelompok;
- AI/ML/chatbot;
- analitik akademik berbasis cloud;
- sistem penilaian numerik atau ambang kelulusan yang belum ditetapkan oleh penyusun bahan ajar.

Jangan menambahkan fitur di luar ruang lingkup hanya karena mudah dibuat atau terlihat menarik.

## 3. Keputusan produk dan UX yang sudah ditetapkan

Gunakan keputusan ini sebagai default. Jangan meminta pengguna mengulang keputusan berikut.

| Area | Keputusan |
|---|---|
| Gaya pengalaman | Immersive Adventure / Whimsical Storybook Adventure |
| Bentuk navigasi | Dunia petualangan dengan peta ilustratif sebagai pusat navigasi |
| Pengguna | Satu kelompok 4–5 siswa pada satu laptop |
| Guru | Mendampingi langsung, tanpa dashboard |
| Identitas kelompok | Nama regu, ketua, anggota dengan nama depan/panggilan, urutan membaca |
| Navigasi empat pos | Semua lokasi terlihat dan dapat dipilih dari peta; urutan 1–4 adalah jalur belajar yang direkomendasikan |
| Penguncian pos | Jangan mengunci seluruh pos secara keras. Siswa boleh membuka pos dari peta sesuai storyboard; sistem tetap menonjolkan pos berikutnya yang direkomendasikan dan meminta seluruh aktivitas wajib selesai sebelum checkpoint akhir dinyatakan tuntas |
| Kunjungan ulang | Pos yang sudah selesai boleh dibuka kembali tanpa menghapus status selesai |
| Pos 4 dan evaluasi | Tantangan, evaluasi kesiapan, serta refleksi menjadi satu rangkaian akhir Pos 4; checkpoint dilakukan di bagian akhir rangkaian ini |
| Refleksi | Dilakukan bersama kelompok pada satu laptop, bukan sistem jurnal individu atau akun siswa |
| Penyimpanan | LocalStorage, satu sesi aktif pada satu browser/perangkat |
| Operasional | Tidak membutuhkan internet saat aplikasi berjalan setelah build/aset tersedia secara lokal |
| Backend | Tidak ada untuk MVP |

### 3.1 Alur utama

1. Cover / Splash Screen.
2. Identitas & Kelompok CIRC.
3. Peta Utama.
4. Pos 1 — Gerbang Huruf & Bunyi.
5. Pos 2 — Hutan Suku Kata.
6. Pos 3 — Kampung Kata, Cerita & Diskusi CIRC.
7. Pos 4 — Puncak Tantangan, Evaluasi & Refleksi.
8. Pemeriksaan tuntas/siap lanjut di akhir Pos 4.
9. Jika belum tuntas: feedback penyemangat dan arahkan kelompok ke aktivitas yang belum selesai.
10. Jika tuntas: Apresiasi & Misi Pengayaan/Cerita Ulang.
11. Jurnal Refleksi & Komitmen.
12. Selesai.

Peta harus menampilkan keempat pos sebagai satu dunia yang saling terhubung. Berikan CTA yang menonjol menuju pos berikutnya yang direkomendasikan. Tombol peta/beranda harus konsisten.

### 3.2 Kelompok dan giliran membaca

- Kelompok terdiri dari 4–5 siswa.
- Nama regu wajib diisi.
- Nama ketua harus dipilih dari anggota kelompok.
- Minta nama depan atau nama panggilan saja; hindari data pribadi yang tidak diperlukan.
- Urutan membaca mengikuti daftar anggota dan dapat disesuaikan.
- Tampilkan siapa yang sedang mendapat giliran dan sediakan aksi “Giliran Berikutnya” jika relevan.
- Jangan mewajibkan lima peran berbeda karena ukuran kelompok dapat berjumlah empat orang. Peran diskusi boleh berupa saran fasilitasi, bukan pembatas penggunaan aplikasi.
- Semua jawaban dan keputusan pembelajaran dilakukan sebagai keputusan kelompok. Jangan membuat aplikasi hanya menguji siswa yang sedang memegang mouse.

## 4. Spesifikasi pembelajaran dan fitur per pos

### 4.1 Pos 1 — Gerbang Huruf & Bunyi

**Tujuan:** memahami huruf dan bunyi.

Materi acuan:

- huruf vokal dan konsonan;
- huruf mirip/sering tertukar: b, p, d, q;
- bunyi konsonan ganda: ng, ny.

Fitur:

- kartu huruf interaktif;
- audio pelafalan saat kartu diklik;
- penjelasan/perbandingan bentuk huruf;
- latihan membedakan huruf dan bunyi;
- pop-up kuis;
- feedback positif untuk jawaban benar;
- petunjuk dan ajakan mencoba lagi untuk jawaban keliru.

**Catatan sumber:** ada ketidakkonsistenan dalam tabel rancangan dasar yang hanya mencantumkan b, p, q. Indikator pembelajaran dan storyboard menyebut b, p, d, q. Gunakan daftar b, p, d, q serta ng, ny karena didukung oleh indikator dan storyboard; jangan hilangkan d.

### 4.2 Pos 2 — Hutan Suku Kata

**Tujuan:** memahami dan mengaplikasikan penyusunan suku kata menjadi kata sederhana yang bermakna.

Contoh kata yang tercantum dalam bahan ajar:

- ba-ju;
- cu-ci;
- nga-ji;
- nya-pu;
- se-hat.

Fitur:

- balok/kartu suku kata;
- gambar pendukung kata;
- audio pengejaan suku kata dan pembacaan kata utuh;
- latihan merangkai suku kata;
- pilihan jawaban dan pemeriksaan susunan;
- feedback benar/salah serta petunjuk.

Gunakan **click-to-select** sebagai interaksi utama: siswa memilih suku kata lalu suku kata tersebut masuk ke area rangkaian. Drag-and-drop boleh menjadi enhancement, bukan satu-satunya cara menyelesaikan tugas. Sediakan hapus/ulang pilihan.

Jangan menambahkan bank kata baru sebagai materi final tanpa persetujuan. Kata di atas adalah contoh yang tersedia pada bahan ajar.

### 4.3 Pos 3 — Kampung Kata, Cerita & Diskusi CIRC

**Tujuan:** mengaplikasikan kemampuan membaca dan memahami isi bacaan pendek serta berdiskusi.

Materi acuan:

- cerita pendek sekitar empat kalimat;
- tema keluarga, kesehatan, dan lingkungan sekitar;
- teks menggunakan huruf yang mudah dibaca dan spasi nyaman;
- kata sulit dapat dipilih untuk melihat arti/gambar;
- pertanyaan pemahaman isi cerita.

Fitur:

- halaman bacaan bergambar;
- audio narasi;
- tombol play/pause/replay;
- kata sulit interaktif dengan tooltip/popover berisi arti atau gambar;
- instruksi baca bergantian dan saling menyimak;
- aktivitas diskusi kelompok;
- pop-up soal cerita dan feedback.

Layout utama: dua area yang seimbang, bacaan di satu sisi dan tugas/diskusi di sisi lainnya. Pada layar yang lebih kecil, susun menjadi satu kolom tanpa membuat teks terlalu sempit.

**Jangan membuat cerita dan kunci jawaban final sendiri.** Sediakan struktur konten dan tandai item yang belum disediakan sebagai `draft` atau `TODO_CONTENT`.

### 4.4 Pos 4 — Puncak Tantangan, Evaluasi & Refleksi

**Tujuan:** merefleksikan hasil belajar, menyampaikan hasil kelompok, dan membangun rasa percaya diri.

Materi/aktivitas acuan:

- misi singkat kelompok;
- menceritakan kembali atau menulis 1–2 kata/kalimat sederhana;
- pilihan perasaan: “Senang & Lancar”, “Mulai Bisa”, “Masih Bingung”;
- feedback apresiatif yang sesuai dengan pilihan perasaan;
- kuis/evaluasi kesiapan melanjutkan sesuai flowchart.

Fitur:

- papan misi kelompok;
- area teks untuk jawaban kelompok jika dipilih menulis;
- opsi instruksi cerita ulang secara lisan;
- tiga pilihan ikon perasaan dengan label teks;
- pesan motivasi yang sesuai;
- pemeriksaan aktivitas tuntas/siap lanjut di akhir Pos 4.

Tidak perlu membuat sistem nilai atau skor minimum. Jika belum tuntas, tampilkan aktivitas yang belum selesai dan feedback penyemangat. Jika seluruh aktivitas wajib selesai, lanjutkan ke apresiasi.

### 4.5 Apresiasi, pengayaan, dan jurnal

Apresiasi & misi pengayaan:

- menyampaikan apresiasi atas usaha kelompok;
- menyediakan misi pengayaan/cerita ulang;
- tidak menggunakan ranking atau perbandingan kelompok.

Jurnal refleksi & komitmen:

- satu refleksi bersama kelompok;
- pertanyaan singkat mengenai pengalaman belajar dan bagian yang masih ingin dilatih;
- komitmen sederhana untuk latihan berikutnya;
- simpan secara lokal bersama sesi kelompok.

Pertanyaan jurnal dan naskah pesan adalah konten yang perlu dapat diedit melalui data. Jika belum divalidasi, tandai sebagai draft.

## 5. Design system

### 5.1 Creative direction

Nama arah visual: **Whimsical Storybook Adventure**.

Karakter visual: hangat, ramah, penuh rasa ingin tahu, ilustratif seperti buku cerita, ceria tetapi tidak terlalu ramai. Peta adalah elemen navigasi utama, bukan dekorasi semata.

Empat wilayah visual:

1. Gerbang Huruf — gerbang, papan huruf, taman; identitas coral/kayu hangat.
2. Hutan Suku Kata — pohon, jalan setapak, balok kata; identitas sage/forest green.
3. Kampung Cerita — rumah, perpustakaan, desa; identitas sky blue/warm beige.
4. Puncak Tantangan — gunung, bendera, awan; identitas lavender/honey.

Gunakan satu gaya ilustrasi yang konsisten. Jangan mencampur watercolor, 3D realistis, flat vector, dan foto stok dalam satu dunia. Jangan membuat suasana kompetisi yang menekan.

### 5.2 Color tokens

Gunakan token berikut sebagai nilai awal dan sentralisasikan dalam CSS/Tailwind theme. Hindari hardcode warna berbeda-beda di banyak komponen.

```css
:root {
  --color-forest: #557D5B;
  --color-sage: #9ABF91;
  --color-sky: #A8CBE8;
  --color-coral: #EAA18C;
  --color-lavender: #C2AFE0;

  --color-cream: #FFF6E8;
  --color-surface: #FFFEFA;
  --color-honey: #F2D58B;
  --color-sand: #E8DCC7;
  --color-mist: #DCE9D9;
  --color-lilac: #E8DFEF;

  --color-text: #403B35;
  --color-muted: #77716A;
  --color-border: #E8DCC7;

  --color-success: #4F895F;
  --color-info: #557DA6;
  --color-warning: #B77C35;
  --color-error: #B95F56;

  --font-family: "Nunito", "Trebuchet MS", sans-serif;
  --radius-button: 16px;
  --radius-card: 20px;
  --radius-popup: 24px;
  --content-width: 1200px;
  --header-height: 72px;

  --shadow-card: 0 8px 24px rgba(71, 61, 46, 0.08);
  --shadow-popup: 0 16px 48px rgba(71, 61, 46, 0.18);
}
```

Jaga kontras teks. Jangan mengandalkan warna saja untuk menyampaikan status; tambahkan label, ikon, atau bentuk.

### 5.3 Typography

- Font utama: Nunito.
- Judul cover/display: sekitar 48 px, ExtraBold.
- H1: 36 px, ExtraBold.
- H2: 30 px, Bold.
- H3: 24 px, Bold.
- Body materi: 20 px, Regular.
- Caption/keterangan: 16–18 px, Semibold/Regular.
- Line-height bacaan: sekitar 1.5.

Prioritaskan keterbacaan anak kelas II. Hindari font dekoratif untuk isi bacaan. Jika file font lokal tersedia, gunakan aset lokal. Jangan bergantung pada Google Fonts atau CDN saat runtime offline. Jika font Nunito lokal belum tersedia, gunakan fallback yang aman dan jangan menambahkan permintaan jaringan eksternal.

### 5.4 Spacing dan shape

Gunakan kelipatan 4 px: 4, 8, 12, 16, 24, 32, 48, 64 px.

- Tombol: radius 16 px.
- Kartu: radius 20 px.
- Pop-up/modal: radius 24 px.
- Input: radius sekitar 14 px.
- Padding halaman desktop: 40–48 px.
- Lebar konten maksimum: sekitar 1200 px.
- Target utama: 1366 × 768 px, desktop-first.

### 5.5 Komponen visual yang reusable

Buat komponen reusable sesuai kebutuhan, misalnya:

- `AdventureLayout`
- `AdventureHeader`
- `AudioPlayer`
- `PrimaryButton` dan `SecondaryButton`
- `FeedbackPanel`
- `MapLocation`
- `ProgressIndicator`
- `LetterCard`
- `SyllableBlock`
- `QuizOption`
- `VocabularyPopup`
- `FeelingSelector`
- `ReflectionForm`
- `ConfirmationDialog`

Nama dan pemecahan komponen boleh disesuaikan dengan struktur aktual, tetapi hindari duplikasi pola UI yang sama.

### 5.6 Interaksi dan motion

- Hover tombol: perubahan visual kecil, tidak berlebihan.
- Press: berikan feedback bahwa tombol ditekan.
- Kartu huruf: sorot pilihan dan putar audio setelah klik.
- Jawaban benar: apresiasi singkat/bintang kecil.
- Jawaban salah: petunjuk yang ramah dan opsi mencoba lagi.
- Pos selesai: penanda bendera/check.
- Perpindahan halaman/panel: transisi lembut sekitar 150–250 ms.
- Perayaan akhir: singkat, tidak menghambat.
- Hormati `prefers-reduced-motion`.
- Jangan gunakan flashing, animasi berulang yang mengganggu, atau confetti berlebihan.

## 6. UI/UX dan aksesibilitas

1. Satu layar harus memiliki satu tujuan utama yang jelas.
2. Gunakan instruksi singkat, konkret, dan sesuai kosakata anak kelas II SD.
3. Tombol interaksi cukup besar dan mudah diklik dengan mouse.
4. Hindari scroll berlebihan untuk menyelesaikan aktivitas utama pada layar laptop.
5. Jangan menempatkan CTA utama terlalu jauh di bawah viewport.
6. Sediakan navigasi kembali ke peta secara konsisten.
7. Berikan label yang jelas pada ikon; jangan mengandalkan ikon tanpa teks untuk aksi penting.
8. Semua kontrol penting dapat digunakan dengan keyboard dan memiliki focus state yang terlihat.
9. Kontras teks dan background harus memadai.
10. Bacaan harus nyaman dibaca; jangan menaruh paragraf panjang di atas ilustrasi yang ramai.
11. Pop-up hanya digunakan untuk informasi/aktivitas yang benar-benar membutuhkan fokus; jangan membuat setiap aksi memunculkan modal.
12. Sediakan loading, empty, success, error, dan fallback state yang jelas.
13. Desain utama desktop-first, tetapi layout tidak boleh rusak pada layar lebih kecil.
14. Jangan menggunakan istilah teknis atau instruksi panjang kepada siswa.

## 7. Teknologi dan arsitektur

### 7.1 Stack yang dipilih

Gunakan:

- React;
- Vite;
- TypeScript;
- Tailwind CSS;
- React Router untuk routing;
- Lucide React untuk ikon;
- React Context + `useReducer` untuk state sesi/progres pada MVP;
- HTMLAudioElement melalui satu audio manager/provider atau custom hook terpusat;
- LocalStorage untuk data sesi dan progres;
- Vitest dan React Testing Library untuk unit/component tests jika project belum memiliki test runner.

Jangan menambah library state management besar jika Context + reducer cukup. Jangan menambah dependency hanya untuk efek dekoratif sederhana.

### 7.2 Tidak ada backend

MVP berjalan di browser. Jangan membuat:

- server/API;
- MongoDB, MySQL, PostgreSQL;
- Firebase/Supabase;
- autentikasi;
- remote analytics;
- integrasi AI.

Semua materi dan aset dimuat dari bundle atau file lokal.

### 7.3 Target offline

Setelah aplikasi dibuild dan disediakan secara lokal, seluruh fitur pembelajaran harus tetap berfungsi tanpa internet.

- Simpan gambar, ikon khusus, audio, dan font yang digunakan sebagai aset lokal.
- Jangan hotlink gambar/audio dari internet.
- Jangan menggunakan runtime dependency pada CDN.
- Jangan memanggil API eksternal.
- Jangan memuat font dari layanan online.
- PWA/service worker bukan syarat MVP; tambahkan hanya jika memang diperlukan dan diuji terpisah.

### 7.4 Target struktur folder

Sesuaikan dengan repository yang sudah ada, tetapi pertahankan pemisahan tanggung jawab. Struktur target:

```text
project-root/
├── public/
│   ├── assets/
│   │   ├── world/
│   │   ├── characters/
│   │   ├── learning/
│   │   └── ui/
│   └── audio/
│       ├── opening/
│       ├── letters/
│       ├── syllables/
│       ├── stories/
│       └── feedback/
├── src/
│   ├── app/
│   ├── pages/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── audio/
│   │   └── feedback/
│   ├── features/
│   │   ├── group-setup/
│   │   ├── adventure-map/
│   │   ├── station-1/
│   │   ├── station-2/
│   │   ├── station-3/
│   │   ├── station-4/
│   │   ├── evaluation/
│   │   └── reflection/
│   ├── data/
│   ├── contexts/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── utils/
│   └── styles/
├── docs/
├── CLAUDE.md
└── package.json
```

Jangan membuat folder kosong secara berlebihan. Tambahkan folder saat diperlukan.

### 7.5 Routing target

Rute yang disarankan:

```text
/
/kelompok
/peta
/pos/gerbang-huruf
/pos/hutan-suku-kata
/pos/kampung-cerita
/pos/puncak-tantangan
/apresiasi
/refleksi
```

Checkpoint evaluasi dapat menjadi bagian dari halaman Pos 4 atau route internal jika implementasi lebih jelas. Jangan menciptakan pos pembelajaran kelima.

### 7.6 State dan persistence

Gunakan satu sumber state sesi yang konsisten. Simpan data yang diperlukan saja.

Model konseptual minimum:

```ts
type Feeling = "happy" | "learning" | "confused" | null;

type StationId =
  | "gerbang-huruf"
  | "hutan-suku-kata"
  | "kampung-cerita"
  | "puncak-tantangan";

interface GroupSession {
  id: string;
  groupName: string;
  leader: string;
  members: string[];
  readingOrder: string[];
  createdAt: string;
  updatedAt: string;
}

interface StationProgress {
  started: boolean;
  completed: boolean;
  completedActivityIds: string[];
  attempts?: number;
}

interface LearningProgress {
  stations: Record<StationId, StationProgress>;
  recommendedNextStation: StationId;
}

interface GroupReflection {
  feeling: Feeling;
  note: string;
  commitment?: string;
  updatedAt: string;
}

interface PersistedAppState {
  schemaVersion: number;
  activeSession: GroupSession | null;
  progress: LearningProgress | null;
  reflection: GroupReflection | null;
  updatedAt: string;
}
```

Model dapat disesuaikan jika implementasi aktual memerlukan field lain. Jangan menyimpan data yang tidak dibutuhkan.

Aturan persistence:

- Gunakan satu key LocalStorage yang diberi namespace, misalnya `peta-petualangan:session`.
- Sertakan `schemaVersion` untuk mengantisipasi perubahan bentuk data.
- Simpan otomatis setiap perubahan bermakna.
- Tangani JSON rusak, versi tidak dikenal, dan LocalStorage tidak tersedia tanpa membuat aplikasi crash.
- Sediakan tombol “Lanjutkan Sesi” jika ada sesi valid.
- Sediakan “Mulai Kelompok Baru” dengan dialog konfirmasi sebelum sesi lama diganti.
- Sediakan reset yang meminta konfirmasi eksplisit.
- Jangan menyimpan audio blob atau aset besar di LocalStorage.
- Jangan menyimpan data ke server atau mengirimkannya ke pihak ketiga.

### 7.7 Audio manager

Semua pemutaran audio harus dikelola melalui satu sistem terpusat agar tidak saling bertumpuk.

Kebutuhan:

- play, pause, replay;
- stop audio sebelumnya saat audio baru dimulai;
- status loading/error;
- kontrol mute untuk efek suara/background sound;
- audio materi tetap dapat diputar ulang;
- tangani file yang tidak ditemukan dengan pesan/fallback yang ramah;
- jangan autoplay sebelum ada interaksi pengguna yang memadai;
- jangan membuat tombol audio palsu jika file belum tersedia.

Nama folder/file awal:

```text
public/audio/
├── opening/
├── letters/
├── syllables/
├── stories/
└── feedback/
```

### 7.8 Data-driven content

Pisahkan materi dari komponen UI. Komponen tidak boleh berisi bank soal panjang atau naskah cerita hardcoded.

Contoh tipe data (sesuaikan seperlunya):

```ts
interface FeedbackContent {
  correct: string;
  incorrect: string;
  hint?: string;
}

interface LetterItem {
  id: string;
  character: string;
  audioSrc?: string;
  description?: string;
  contentStatus: "approved" | "draft" | "placeholder";
}

interface SyllableQuestion {
  id: string;
  imageSrc?: string;
  availableSyllables: string[];
  correctSyllables: string[];
  word: string;
  audioSrc?: string;
  feedback: FeedbackContent;
  contentStatus: "approved" | "draft" | "placeholder";
}

interface StoryContent {
  id: string;
  title: string;
  theme: "family" | "health" | "environment";
  sentences: string[];
  audioSrc?: string;
  questions: Array<{
    id: string;
    prompt: string;
    options: string[];
    correctOptionId: string;
  }>;
  contentStatus: "approved" | "draft" | "placeholder";
}
```

Data contoh di atas adalah skema teknis, bukan materi pembelajaran final. Jangan memasukkan pertanyaan/kunci jawaban fiktif dengan status `approved`.

## 8. Functional requirements dan acceptance criteria

Gunakan ID berikut untuk menghubungkan implementasi dengan pengujian.

### FR-01 — Welcome

- Pengguna melihat judul dan tombol mulai.
- Tombol mulai membuka Group Setup.
- Kontrol suara tersedia.
- Tidak ada audio yang diputar tanpa interaksi yang sesuai.

### FR-02 — Group Setup

- Pengguna dapat mengisi nama regu.
- Jumlah anggota 4–5 orang.
- Ketua dipilih dari anggota.
- Urutan membaca dapat ditentukan/diubah.
- Validasi input ditampilkan dengan bahasa ramah.
- Sesi tidak dapat dimulai dengan data wajib yang tidak valid.

### FR-03 — Adventure Map

- Empat pos tampil pada satu peta ilustratif.
- Semua pos dapat dipilih dari peta.
- Status setiap pos terlihat dengan ikon dan teks, bukan warna saja.
- Pos berikutnya yang direkomendasikan ditonjolkan.
- Progres diperbarui saat aktivitas wajib selesai.
- Pos yang telah selesai dapat dibuka kembali.

### FR-04 — Pos 1

- Kartu huruf dapat dipilih.
- Audio pelafalan terkait dapat diputar jika aset tersedia.
- Latihan membedakan huruf dapat dikerjakan.
- Sistem memeriksa jawaban berdasarkan data konten.
- Feedback benar dan salah tersedia.
- Siswa dapat mencoba lagi.

### FR-05 — Pos 2

- Balok suku kata dapat dipilih.
- Pilihan tampil dalam area rangkaian.
- Pilihan dapat dihapus/diulang.
- Sistem memeriksa susunan berdasarkan data konten.
- Gambar/audio kata ditampilkan/diputar jika aset tersedia.
- Feedback diberikan tanpa mempermalukan siswa.

### FR-06 — Pos 3

- Bacaan ditampilkan dengan ukuran dan spasi nyaman.
- Audio cerita memiliki play/pause/replay jika aset tersedia.
- Kata sulit dapat membuka bantuan.
- Instruksi membaca bergantian dan diskusi terlihat.
- Pertanyaan cerita dapat dijawab dan menghasilkan feedback.

### FR-07 — Pos 4

- Misi kelompok ditampilkan.
- Kelompok dapat memilih aktivitas cerita ulang atau menulis sesuai rancangan konten.
- Area menulis menerima 1–2 kata/kalimat sederhana.
- Tiga pilihan perasaan tersedia dan memiliki label teks.
- Feedback sesuai pilihan perasaan.
- Checkpoint penyelesaian berada di akhir rangkaian Pos 4.

### FR-08 — Checkpoint, Apresiasi, dan Pengayaan

- Sistem memeriksa aktivitas wajib, bukan kunjungan halaman semata.
- Jika belum tuntas, tampilkan bagian yang perlu dilanjutkan dan pesan penyemangat.
- Jika tuntas, tampilkan apresiasi dan misi pengayaan/cerita ulang.
- Jangan menerapkan nilai minimum numerik yang belum disahkan.

### FR-09 — Reflection

- Kelompok dapat menyimpan pilihan perasaan dan refleksi.
- Ada ruang komitmen sederhana.
- Data tersimpan pada sesi aktif.
- Kelompok dapat menyelesaikan perjalanan.

### FR-10 — Session Management

- Sesi tetap tersedia setelah refresh.
- Sesi dapat dilanjutkan.
- Sesi baru tidak mencampur data dengan sesi lama.
- Reset/pergantian sesi memerlukan konfirmasi.
- Kegagalan LocalStorage ditangani dengan graceful fallback/pesan jelas.

## 9. Non-functional requirements

- **Usability:** mudah dioperasikan anak kelas II SD dalam kelompok.
- **Readability:** ukuran teks materi dan kontras memadai.
- **Reliability:** tidak crash saat refresh, data kosong, audio gagal, atau navigasi kembali.
- **Performance:** transisi dan interaksi terasa responsif pada laptop sekolah yang wajar.
- **Offline:** aset dan fitur inti tersedia lokal setelah build.
- **Privacy:** minimisasi data anak; tidak ada pengiriman data ke pihak ketiga.
- **Maintainability:** materi, UI, dan logic terpisah.
- **Accessibility:** keyboard support, focus state, label teks, reduced motion, dan status tidak hanya berdasarkan warna.

## 10. Quality assurance dan test plan

Buat test sesuai kemampuan repository. Minimal uji logic penting untuk validasi kelompok, progress, evaluasi, dan penyimpanan. Gunakan Vitest + React Testing Library bila belum ada test setup yang layak. Hindari menambah tool E2E besar tanpa kebutuhan.

Skenario minimum:

| Test ID | Skenario | Ekspektasi |
|---|---|---|
| TC-001 | Nama regu kosong | Validasi tampil |
| TC-002 | Anggota kurang dari 4 atau lebih dari 5 | Validasi tampil |
| TC-003 | Ketua bukan anggota | Tidak dapat disimpan |
| TC-004 | Memulai sesi valid | Sesi tersimpan dan peta terbuka |
| TC-005 | Membuka setiap pos dari peta | Halaman pos yang sesuai terbuka |
| TC-006 | Memilih kartu huruf | Kartu merespons; audio jika aset tersedia |
| TC-007 | Jawaban kuis benar | Feedback benar tampil |
| TC-008 | Jawaban kuis salah | Petunjuk/feedback salah tampil dan retry tersedia |
| TC-009 | Merangkai suku kata | Sistem memeriksa urutan dengan benar |
| TC-010 | Memutar audio cerita | Kontrol audio berfungsi dan tidak bertumpuk |
| TC-011 | Menyelesaikan satu pos | Status pos diperbarui |
| TC-012 | Checkpoint dengan aktivitas belum selesai | Belum dinyatakan tuntas |
| TC-013 | Checkpoint semua aktivitas selesai | Apresiasi terbuka |
| TC-014 | Menyimpan refleksi | Refleksi tersimpan |
| TC-015 | Refresh browser | Sesi dan progres dipulihkan |
| TC-016 | Membuat kelompok baru | Sesi lama tidak tercampur |
| TC-017 | LocalStorage berisi JSON rusak | Aplikasi tidak crash |
| TC-018 | Aset audio tidak ada | Fallback/pesan tampil |

Sebelum melaporkan pekerjaan selesai, jalankan script yang tersedia. Target umum jika script telah disiapkan:

```bash
npm run lint
npm run test
npm run build
```

Jika salah satu script belum ada, jangan mengklaim telah menjalankannya. Laporkan bahwa script belum tersedia dan jalankan pemeriksaan pengganti yang masuk akal.

Lakukan pemeriksaan manual pada target laptop 1366 × 768 px. Pastikan layar utama tidak terpotong, teks bacaan terbaca, tombol dapat diklik, dan tidak terjadi horizontal overflow.

## 11. Content and asset readiness policy

Konten dan aset bahan ajar belum seluruhnya tersedia dalam spesifikasi awal. Karena itu:

- Buat `docs/CONTENT_STATUS.md` atau daftar status konten bila dokumentasi proyek belum memiliki daftar serupa.
- Tandai setiap konten `approved`, `draft`, atau `placeholder`.
- Jangan menyamarkan placeholder sebagai materi final.
- Jangan membuat file audio kosong atau tombol audio yang pura-pura aktif.
- Jika aset belum tersedia, tampilkan placeholder visual lokal yang jelas dan tidak merusak layout.
- Semua path aset harus terpusat dan mudah diganti.
- Pastikan aplikasi tetap bisa dibangun walaupun sebagian aset belum tersedia.
- Jangan mengubah ejaan contoh kata dari bahan ajar tanpa alasan; pertahankan ba-ju, cu-ci, nga-ji, nya-pu, se-hat sebagai contoh yang tercantum.

## 12. Urutan implementasi end-to-end

**Instruksi utama: selesaikan MVP secara menyeluruh dalam satu rangkaian pengerjaan.** Urutan berikut adalah urutan internal kerja, bukan tahapan yang mengharuskan Claude berhenti dan meminta persetujuan. Jangan berhenti setelah satu fase, jangan menunggu balasan pengguna di antara fase, dan jangan hanya menghasilkan rencana. Setelah audit repository, lanjutkan implementasi seluruh ruang lingkup MVP yang dapat diselesaikan.

Jika repository kosong, buat aplikasi dari awal. Jika repository sudah berisi aplikasi, pertahankan dan sesuaikan implementasi yang masih relevan. Hindari menimpa pekerjaan yang sudah ada.

### Langkah internal A — Audit dan fondasi

- Periksa struktur repository, package manager, `package.json`, konfigurasi, source code, dan script yang tersedia.
- Pertahankan stack yang sudah sesuai; jika belum ada aplikasi, gunakan React + Vite + TypeScript + Tailwind CSS.
- Siapkan routing, global styles, design tokens, struktur folder, serta lint/test/build yang wajar.
- Pastikan aplikasi dapat dijalankan dan dibuild.

### Langkah internal B — Sesi kelompok dan navigasi

- Implementasikan Group Setup dengan validasi jumlah anggota 4–5, nama regu, ketua yang dipilih dari anggota, dan urutan membaca.
- Implementasikan persistence adapter LocalStorage dengan schema version, autosave, resume, new session, dan reset dengan konfirmasi.
- Implementasikan peta utama yang menampilkan empat lokasi, status lokasi, progres, panduan, dan tujuan pembelajaran.
- Implementasikan route dan navigasi kembali ke peta secara konsisten.

### Langkah internal C — Sistem komponen, konten, dan audio

- Implementasikan komponen reusable sesuai kebutuhan nyata: layout, tombol, kartu, progress, feedback, dialog, audio player, dan kontrol aktivitas.
- Implementasikan model data-driven untuk materi dan kuis.
- Implementasikan satu audio manager agar audio tidak bertumpuk.
- Sediakan placeholder lokal yang jelas untuk aset yang belum tersedia. Jangan membuat tombol audio palsu atau memutar file yang tidak ada.

### Langkah internal D — Seluruh aktivitas pembelajaran

- Implementasikan Pos 1: kartu huruf b, p, d, q dan ng, ny; pelafalan; latihan; feedback; retry.
- Implementasikan Pos 2: pemilihan dan penyusunan suku kata dengan click-to-select; contoh kata dari bahan ajar; pemeriksaan jawaban; feedback; retry.
- Implementasikan Pos 3: layout bacaan; dukungan audio; kosakata interaktif; instruksi CIRC; area soal dan feedback.
- Implementasikan Pos 4: misi kelompok; pilihan cerita ulang atau menulis; pilihan perasaan; feedback; pemeriksaan penyelesaian.
- Jika konten akademik final belum tersedia, gunakan data placeholder/draft yang jelas ditandai dan dapat diganti tanpa mengubah komponen. Jangan mengarang konten lalu memberi status approved.

### Langkah internal E — Penyelesaian perjalanan

- Implementasikan checkpoint berdasarkan status aktivitas wajib, bukan sekadar kunjungan halaman.
- Jika belum tuntas, tampilkan aktivitas yang perlu dilanjutkan beserta pesan penyemangat.
- Jika tuntas, tampilkan apresiasi dan misi pengayaan/cerita ulang.
- Implementasikan jurnal refleksi dan komitmen kelompok.
- Pastikan seluruh progres dan refleksi tersimpan serta dapat dipulihkan.

### Langkah internal F — QA dan polish

- Tambahkan/jalankan unit dan component tests untuk validasi kelompok, progress, quiz logic, checkpoint, storage, dan audio manager sesuai kelayakan repository.
- Jalankan lint, test, dan production build.
- Perbaiki error yang ditemukan.
- Periksa tampilan desktop pada ukuran sekitar 1366 × 768 px dan pastikan tidak ada horizontal overflow atau konten utama terpotong.
- Periksa fallback ketika aset/audio tidak tersedia dan ketika LocalStorage gagal.
- Periksa navigasi refresh, resume, kelompok baru, dan reset.

### Definition of Done keseluruhan

MVP dianggap selesai apabila seluruh alur utama dapat dijalankan dari cover sampai jurnal refleksi; empat pos dapat dibuka dan aktivitas intinya berfungsi; feedback benar/salah berjalan; sesi kelompok dan progres tersimpan; audio yang tersedia berfungsi tanpa saling bertumpuk; konten/aset yang belum tersedia ditandai dengan jujur; dan lint/test/build yang tersedia berhasil atau keterbatasannya dijelaskan secara spesifik.

**Jangan mengakhiri pekerjaan hanya dengan mockup, wireframe, halaman landing, atau laporan rencana.** Hasil utama yang diminta adalah aplikasi MVP yang benar-benar terimplementasi di repository.

Jika ada blocker eksternal yang sungguh-sungguh membuat sebagian kecil fitur tidak dapat diselesaikan (misalnya file audio final belum diberikan), implementasikan struktur dan fallback yang benar, lanjutkan bagian lain, dan catat blocker tersebut dalam laporan akhir. Jangan biarkan satu aset yang belum tersedia menghentikan seluruh implementasi.

## 13. Coding standards

- Gunakan TypeScript; hindari `any` kecuali benar-benar diperlukan dan diberi alasan.
- Gunakan functional React components dan hooks.
- Pisahkan UI, data, domain logic, serta persistence.
- Gunakan nama komponen, fungsi, dan variabel yang deskriptif.
- Hindari satu file komponen yang terlalu besar; pecah berdasarkan tanggung jawab nyata, bukan sekadar membuat banyak file kecil.
- Hindari duplikasi validasi, feedback, dan pola navigasi.
- Gunakan semantic HTML.
- Jangan menambahkan `console.log` debug ke hasil akhir.
- Hindari `dangerouslySetInnerHTML`.
- Tangani error pada batas sistem: storage, audio, dan parsing data.
- Jangan menonaktifkan lint/type checks untuk menyembunyikan masalah.
- Jangan mengubah dependency atau versi mayor tanpa alasan kompatibilitas.
- Jangan menulis ulang seluruh konfigurasi project jika perbaikan lokal cukup.

## 14. Dokumentasi pendukung

Jika diperlukan, buat dan pelihara dokumen berikut. Jangan menyalin seluruh isi `CLAUDE.md` ke setiap file; gunakan dokumen pendukung untuk detail yang lebih dalam.

```text
docs/
├── PROJECT_BRIEF.md
├── REQUIREMENTS.md
├── LEARNING_CONTENT.md
├── USER_FLOWS.md
├── UI_UX_SPEC.md
├── DESIGN_SYSTEM.md
├── ASSET_MANIFEST.md
├── TECHNICAL_ARCHITECTURE.md
├── CONTENT_STATUS.md
├── TEST_PLAN.md
└── DEVELOPMENT_ROADMAP.md
```

Dokumen awal boleh dibuat bertahap. Prioritaskan dokumen yang diperlukan untuk fase yang sedang dikerjakan. Jangan membuat dokumentasi panjang yang tidak dipakai.

## 15. Instruksi saat memulai sesi Claude Code

Saat pertama kali membuka repository:

1. Baca `CLAUDE.md` ini secara menyeluruh.
2. Audit repository dan konfigurasi yang sudah ada.
3. Jika PDF bahan ajar tersedia di repository, gunakan untuk memeriksa detail konten. Jangan mengasumsikan file PDF tersedia jika tidak ditemukan.
4. Gunakan keputusan di dokumen ini sebagai keputusan default. Jangan meminta pengguna mengulang preferensi yang sudah ditetapkan.
5. Buat keputusan teknis kecil secara mandiri dan pilih implementasi sederhana yang konsisten dengan tujuan produk. Catat asumsi yang berdampak pada konten atau perilaku pembelajaran.
6. **Lanjutkan implementasi seluruh MVP end-to-end dalam satu rangkaian kerja.** Jangan berhenti setelah audit, setelah setup, setelah membuat peta, atau di antara fase. Jangan meminta persetujuan pengguna untuk melanjutkan fase berikutnya.
7. Jangan hanya menulis rencana atau mockup. Buat kode aplikasi yang berfungsi, sambungkan alur antarlayar, implementasikan persistence, dan jalankan verifikasi.
8. Jika sebagian konten atau aset final belum tersedia, gunakan placeholder lokal yang jelas ditandai, lanjutkan semua fitur lain, dan buat daftar penggantian konten/aset.
9. Pada akhir pengerjaan, berikan laporan ringkas mengenai implementasi, file penting yang dibuat/diubah, hasil lint/test/build, cara menjalankan aplikasi, serta konten/aset yang masih placeholder.

### Format laporan akhir

```text
## Implemented
- Ringkasan aplikasi dan alur yang sudah berfungsi.

## Important files
- File/folder utama yang dibuat atau diubah.

## Run the app
- Perintah instalasi dan menjalankan aplikasi.

## Verification
- Perintah lint/test/build yang dijalankan dan hasilnya.

## Remaining placeholders
- Hanya konten/aset yang memang belum tersedia atau blocker nyata.
```

Jangan melaporkan keberhasilan pemeriksaan yang tidak benar-benar dijalankan. Jika test script tidak tersedia atau pemeriksaan gagal karena lingkungan, jelaskan secara jujur dan tetap selesaikan pemeriksaan lain yang mungkin dilakukan.

## 16. Prinsip keputusan terakhir

Jika harus memilih antara visual yang ramai dan pengalaman membaca yang jelas, pilih pengalaman membaca yang jelas.

Jika harus memilih antara fitur baru dan kestabilan aktivitas inti, pilih kestabilan aktivitas inti.

Jika materi pembelajaran belum tersedia, pertahankan placeholder yang jujur daripada mengarang konten final.

Jika kebutuhan dokumen dan asumsi teknis berbeda, pertahankan maksud pembelajaran, jelaskan konflik, dan pilih implementasi paling sederhana yang tidak merusak alur belajar.

**Hasil akhir yang dituju:** sebuah aplikasi pembelajaran membaca yang terasa seperti petualangan buku cerita, dapat dipakai bersama oleh kelompok 4–5 siswa di satu laptop, mudah didampingi guru, berjalan secara lokal tanpa backend, dan benar-benar mendukung tujuan pembelajaran Bahasa Indonesia kelas II SD.

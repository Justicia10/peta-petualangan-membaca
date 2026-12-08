# Arsitektur Teknis

## Stack

React 19 · Vite 8 · TypeScript 6 · Tailwind CSS 4 (`@tailwindcss/vite`) · React Router 8 · lucide-react · Vitest 5 + Testing Library · ESLint 10. Tidak ada backend.

## Struktur

```text
src/
├── app/            App (provider + HashRouter), AppRoutes, RequireSession, routes
├── config/         siteConfig (identitas situs, profil pemilik, mode pengenalan suara)
├── pages/          Cover, Peta, Petunjuk & Informasi, Sertifikat, 404
├── features/       group-setup, adventure-map, station-1..4, evaluation (ChoiceQuiz, CheckpointDialog), reflection
├── components/     layout (AdventureLayout/Header, StationShell, ReaderTurn, StorageNotice),
│                   ui (Button, Modal, ConfirmationDialog, QuizOption, ProgressIndicator, ContentStatusBadge, ImageOrPlaceholder),
│                   audio (AudioButton, StoryAudioPlayer, SoundToggle), feedback (FeedbackPanel), illustrations (SVG)
├── data/           SEMUA materi & teks (station1..4, journey, stations, assetManifest)
├── contexts/       SessionProvider + sessionReducer, AudioProvider
├── hooks/          useSession, useCurrentReader, useAudioManager/useAudioState/useFeedbackSound
├── services/       storage, audioManager, backgroundMusic, soundEffects, soundSettings, speechRecognition, retellEvaluator
├── utils/          groupValidation, progress (checkpoint), answers, mission, vocabulary
├── types/          session.ts, content.ts
├── styles/         index.css (design token via @theme)
└── test/           setup, helper renderApp, uji alur aplikasi
```

## Keputusan

| Keputusan | Alasan |
|---|---|
| `HashRouter` + `base: "./"` | Build dapat disajikan dari server statis lokal apa pun (di subfolder sekalipun) tanpa aturan rewrite → mendukung offline. Rute tetap sesuai CLAUDE.md (`#/peta`, `#/pos/gerbang-huruf`, …), ditambah `#/selesai`. |
| Context + `useReducer` | Sesuai CLAUDE.md; aksi dibuat sekali (`useMemo([])`) agar stabil. |
| Satu key localStorage `peta-petualangan:session`, `schemaVersion: 1` | Disimpan otomatis setiap perubahan state. Data divalidasi bentuknya; JSON rusak/versi lain/storage diblokir → aplikasi tetap jalan dengan pesan untuk guru. |
| Status selesai pos dihitung di reducer dan tidak pernah dicabut | Kunjungan ulang aman. |
| Rekomendasi pos dihitung (bukan disimpan) | Pos pertama 1→4 yang belum selesai. |
| Progres di dalam aktivitas (mis. kartu yang sudah dibuka, kalimat yang sudah dibaca) tidak disimpan sampai aktivitas selesai | Menjaga data tetap minimal; yang dipulihkan adalah aktivitas wajib yang selesai. |
| Satu `AudioManager` dengan satu elemen `<audio>` | Audio tidak bertumpuk. Kanal `effect` (suara pemandu otomatis) dapat dimatikan lewat “Suara pemandu”; kanal `material` (pelafalan, narasi) selalu dapat diputar ulang. Tidak ada autoplay. |
| Layanan suara terpisah (`AudioProvider`) | `AudioManager` (suara), `BackgroundMusic` (musik anak orisinal, Web Audio atau file klien), `SoundEffects` (benar/coba lagi/pop), `SoundSettingsStore` (pengaturan tersimpan). Musik mengecil saat pemandu bicara; bunyi jawaban diputar dulu lalu suara pemandu menyusul agar tidak bertumpuk. |
| Aset hanya dipakai jika terdaftar di `AVAILABLE_ASSETS` | Mencegah tombol audio palsu; uji memastikan semua file terdaftar ada. |
| Deploy GitHub Pages via Actions | `base: "./"` + HashRouter → berjalan di `https://<user>.github.io/<repo>/` tanpa konfigurasi tambahan. |
| Pengaturan suara disimpan di perangkat | Key `peta-petualangan:sound` (bukan data siswa). |
| Font Nunito dari paket npm | Dibundel lokal, tanpa permintaan jaringan saat runtime. |
| Palet ceria (Desember 2026) | Atas permintaan pemilik, token warna di `src/styles/index.css` diganti warna cerah (sun, orange, leaf, ocean, grape, berry) dengan tombol bergaya "permen", latar langit + awan, judul kuning bergaris tepi. Teks putih hanya di atas warna gelap agar kontras tetap memadai. |
| Panggung satu layar (`Stage`) | Setiap layar dirancang pada kanvas 1280×680 lalu diskalakan agar pas di layar mana pun (laptop 1366×768 sampai monitor 1920×1080) tanpa gulir, seperti slide. Pop-up dirender di dalam panggung. Di bawah lebar 820 px (ponsel) layout mengalir biasa. Pos 4 dibagi tiga langkah (Cerita Ulang → Kuis satu soal per layar → Perasaan & Skor) agar muat. |
| Satu sumber naskah pemandu | `src/data/narration.json` dipakai komponen `GuideBubble` dan script audio, sehingga teks layar = isi suara. |
| Skor & sertifikat | `calculateScore` (0–100) dan `PASS_SCORE = 70` dari storyboard; sertifikat dicetak lewat `window.print()` dengan CSS cetak khusus. |

## Revisi klien (CLIENT_REVISION.md)

| Area | Implementasi |
|---|---|
| Identitas situs (CR-04) | Satu tempat: [`src/config/siteConfig.ts`](../src/config/siteConfig.ts) — `siteTitle`, `siteSubtitle`, `siteSlug`, `customDomain` (null: belum ditentukan klien), profil pemilik. Nama repo/URL GitHub Pages masih `peta-petualangan-membaca`; mengganti slug memerlukan rename repo. |
| Akun pemilik (CR-05) | **Tidak ada login palsu.** Titik integrasi masa depan: `siteConfig.ownerAccount` (`enabled: false`, `provider: null`). Bila nanti diperlukan, tambahkan penyedia autentikasi yang disetujui sekolah di sana dan batasi pengeditan `siteConfig`/profil ke pemilik; jangan pernah memakai kata sandi di kode statis. |
| Petunjuk & Informasi (CR-02) | Rute `#/panduan` (tanpa sesi pun bisa dibuka); tab Cara Bermain, Kerja Kelompok, Suara, Menjawab, Tujuan Belajar, Profil (`?tab=profil`). `#/pengembang` dialihkan ke tab Profil. Field profil yang `null` disembunyikan. |
| Peta & latar (CR-01, CR-11) | `WorldMap.tsx` (peta berlapis orisinal) dan `SceneBackdrop` (varian `map`, `alphabet`, `forest`, `village`, `summit`, `info`, `celebrate`) dipasang lewat `AdventureLayout scene=…` / `Stage backdrop`. Detail di tepi, panel bacaan tetap putih polos. |
| Bercerita dengan suara (CR-10) | [`speechRecognition.ts`](../src/services/speechRecognition.ts) membungkus Web Speech API (`id-ID`, hasil sementara, `processLocally` bila `SpeechRecognition.available()` melaporkan model lokal). Mikrofon hanya diminta setelah siswa menekan **Mulai Bercerita** dan menyetujui dialog penjelasan. Bila peramban hanya punya layanan online (mis. Chrome tanpa model lokal), dialog menampilkan **catatan untuk guru** bahwa suara diproses server penyedia peramban; mode diatur `siteConfig.speech.mode` (`"ask"` default, `"local-only"`, `"off"`). Firefox/peramban tanpa dukungan → otomatis kolom tulisan. Audio tidak pernah direkam atau disimpan; hanya teks cerita (`progress.retellText`) di localStorage. Teks hanya berasal dari hasil pengenalan peramban atau ketikan siswa. |
| Penilai cerita (CR-10) | Antarmuka `RetellEvaluator` di [`retellEvaluator.ts`](../src/services/retellEvaluator.ts); implementasi bawaan `keywordRetellEvaluator` (lokal, kata kunci dari `RETELL_RUBRIC`). Komponen `RetellBoard` menerima prop `evaluator` sehingga penilai lain dapat dipasang tanpa mengubah UI. |

## Model state

Lihat `src/types/session.ts`. Penambahan dari model konseptual CLAUDE.md: `StationProgress.attempts` (wajib, angka), `LearningProgress.currentReaderIndex`, `mission`, `checkpointPassed`, `journeyCompletedAt`; `GroupReflection.practiceAreas`. `recommendedNextStation` dihitung, tidak disimpan.

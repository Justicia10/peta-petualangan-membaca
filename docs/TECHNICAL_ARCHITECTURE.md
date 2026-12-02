# Arsitektur Teknis

## Stack

React 19 · Vite 8 · TypeScript 6 · Tailwind CSS 4 (`@tailwindcss/vite`) · React Router 8 · lucide-react · Vitest 5 + Testing Library · ESLint 10. Tidak ada backend.

## Struktur

```text
src/
├── app/            App (provider + HashRouter), AppRoutes, RequireSession, routes
├── pages/          Cover, Kelompok, Peta, Apresiasi, Refleksi, Selesai, 404
├── features/       group-setup, adventure-map, station-1..4, evaluation (ChoiceQuiz, CheckpointDialog), reflection
├── components/     layout (AdventureLayout/Header, StationShell, ReaderTurn, StorageNotice),
│                   ui (Button, Modal, ConfirmationDialog, QuizOption, ProgressIndicator, ContentStatusBadge, ImageOrPlaceholder),
│                   audio (AudioButton, StoryAudioPlayer, SoundToggle), feedback (FeedbackPanel), illustrations (SVG)
├── data/           SEMUA materi & teks (station1..4, journey, stations, assetManifest)
├── contexts/       SessionProvider + sessionReducer, AudioProvider
├── hooks/          useSession, useCurrentReader, useAudioManager/useAudioState/useFeedbackSound
├── services/       storage (localStorage + validasi skema), audioManager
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
| Satu `AudioManager` dengan satu elemen `<audio>` | Audio tidak bertumpuk. Kanal `effect` (pujian/penyemangat/latar) dapat dibisukan lewat “Suara Efek”; kanal `material` (pelafalan, narasi) selalu dapat diputar ulang. Tidak ada autoplay. |
| Aset hanya dipakai jika terdaftar di `AVAILABLE_ASSETS` | Mencegah tombol audio palsu; uji memastikan semua file terdaftar ada. |
| Deploy GitHub Pages via Actions | `base: "./"` + HashRouter → berjalan di `https://<user>.github.io/<repo>/` tanpa konfigurasi tambahan. |
| Pengaturan suara efek tidak disimpan | Preferensi perangkat sederhana; kembali “Nyala” setelah muat ulang. |
| Font Nunito dari paket npm | Dibundel lokal, tanpa permintaan jaringan saat runtime. |
| Palet ceria (Desember 2026) | Atas permintaan pemilik, token warna di `src/styles/index.css` diganti warna cerah (sun, orange, leaf, ocean, grape, berry) dengan tombol bergaya "permen", latar langit + awan, judul kuning bergaris tepi. Teks putih hanya di atas warna gelap agar kontras tetap memadai. |
| Panggung satu layar (`Stage`) | Setiap layar dirancang pada kanvas 1280×680 lalu diskalakan agar pas di layar mana pun (laptop 1366×768 sampai monitor 1920×1080) tanpa gulir, seperti slide. Pop-up dirender di dalam panggung. Di bawah lebar 820 px (ponsel) layout mengalir biasa. Pos 4 dibagi tiga langkah (Cerita Ulang → Kuis satu soal per layar → Perasaan & Skor) agar muat. |
| Satu sumber naskah pemandu | `src/data/narration.json` dipakai komponen `GuideBubble` dan script audio, sehingga teks layar = isi suara. |
| Skor & sertifikat | `calculateScore` (0–100) dan `PASS_SCORE = 70` dari storyboard; sertifikat dicetak lewat `window.print()` dengan CSS cetak khusus. |

## Model state

Lihat `src/types/session.ts`. Penambahan dari model konseptual CLAUDE.md: `StationProgress.attempts` (wajib, angka), `LearningProgress.currentReaderIndex`, `mission`, `checkpointPassed`, `journeyCompletedAt`; `GroupReflection.practiceAreas`. `recommendedNextStation` dihitung, tidak disimpan.

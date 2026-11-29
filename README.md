# Peta Petualangan Membaca

Bahan ajar digital interaktif Bahasa Indonesia untuk SD kelas II (model CIRC, pendekatan *deep learning*: Mindful, Meaningful, Joyful). Satu laptop dipakai bersama oleh satu kelompok berisi 4–5 siswa, didampingi guru.

Instruksi pengembangan utama ada di [CLAUDE.md](CLAUDE.md). Sumber rancangan: [docs/source/bahan-ajar.pdf](docs/source/bahan-ajar.pdf).

## Menjalankan

```bash
npm install        # sekali saja (butuh internet)
npm run dev        # mode pengembangan: http://localhost:5173
npm run build      # build produksi ke folder dist/
npm run preview    # mencoba hasil build: http://localhost:4173
```

Pemeriksaan:

```bash
npm run lint
npm run test
npm run build
```

## Memakai di kelas tanpa internet

Setelah `npm run build`, folder `dist/` berisi seluruh aplikasi (kode, font Nunito, ikon, ilustrasi). Tidak ada permintaan ke CDN, API, atau layanan luar. Salin proyek (atau folder `dist/`) ke laptop sekolah lalu jalankan `npm run preview` atau server statis lokal apa pun. Aplikasi memakai *hash routing* (`#/peta`) sehingga tidak butuh konfigurasi rewrite. Catatan: membuka `dist/index.html` langsung lewat `file://` tidak didukung browser untuk modul JavaScript.

## Deploy ke GitHub Pages

Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) menjalankan lint, test, dan build, lalu menerbitkan `dist/` ke GitHub Pages setiap push ke `main`.

1. Buat repository di GitHub dan push proyek ini ke branch `main`.
2. Di repository: **Settings → Pages → Source: GitHub Actions**.
3. Aplikasi tersedia di `https://<username>.github.io/<nama-repo>/`.

Tidak perlu mengubah konfigurasi: `base: "./"` dan hash routing membuat aplikasi berjalan di subfolder GitHub Pages.

## Alur

Cover → Identitas & Kelompok → Peta (4 pos) → Pos 1 Gerbang Huruf → Pos 2 Hutan Suku Kata → Pos 3 Kampung Cerita → Pos 4 Puncak Tantangan (kuis evaluasi, misi tim, perasaan, checkpoint) → Apresiasi & Misi Pengayaan → Jurnal Refleksi & Komitmen → Selesai.

Semua pos dapat dibuka dari peta; pos berikutnya yang disarankan ditonjolkan. Checkpoint di akhir Pos 4 memeriksa aktivitas wajib di keempat pos.

## Data

Progres disimpan hanya di `localStorage` perangkat (key `peta-petualangan:session`, `schemaVersion: 1`). Hanya nama panggilan yang diminta. Tidak ada backend, akun, atau pengiriman data.

## Dokumentasi

- [docs/CONTENT_STATUS.md](docs/CONTENT_STATUS.md) — daftar materi dan keputusan pembelajaran.
- [docs/ASSET_MANIFEST.md](docs/ASSET_MANIFEST.md) — daftar audio (suara Indonesia) & ilustrasi, dan cara membuatnya ulang.
- [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) — struktur kode, state, audio, keputusan teknis.
- [docs/TEST_PLAN.md](docs/TEST_PLAN.md) — pemetaan TC-001…TC-018 ke pengujian otomatis/manual.

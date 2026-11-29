# Asset Manifest

Semua aset disimpan lokal di `public/` dan ikut ter-build ke `dist/`, sehingga aplikasi tetap berjalan tanpa internet. Daftar resmi ada di `AVAILABLE_ASSETS` ([`src/data/assetManifest.ts`](../src/data/assetManifest.ts)); uji `assetManifest.test.ts` gagal jika ada path terdaftar yang filenya hilang.

## Audio — 36 klip MP3, Bahasa Indonesia

Dibuat dengan [`scripts/generate-audio.py`](../scripts/generate-audio.py) memakai suara neural Microsoft **id-ID-GadisNeural** (paket `edge-tts`), sedikit diperlambat agar jelas untuk anak kelas II. Yang dikirim ke layanan suara hanya teks materi, bukan data siswa. Nama huruf ditulis sesuai lafal Indonesia (be, de, pe, ki) agar dibaca benar.

| Path | Isi | Dipakai di |
|---|---|---|
| `audio/opening/sapaan-pembuka.mp3` | Sapaan pembuka | Cover, tombol “Dengar Sapaan” (tanpa autoplay) |
| `audio/opening/ayo-kita-mulai.mp3` | “Ayo kita mulai!” | Klik Mulai (efek) |
| `audio/opening/panduan-kelompok.mp3` | Aturan kerja sama | Halaman Kelompok |
| `audio/opening/arahan-peta.mp3` | Arahan memilih pos | Panduan peta |
| `audio/letters/{a,i,u,e,o,b,d,p,q,ng,ny}.mp3` | Nama huruf + bunyi + contoh | Pos 1 |
| `audio/syllables/{ba,ju,cu,ci,nga,ji,nya,pu,se,hat}.mp3` | Suku kata | Pos 2 (saat balok diklik) |
| `audio/syllables/kata-{baju,cuci,ngaji,nyapu,sehat}.mp3` | Mengeja lalu membaca utuh | Pos 2 |
| `audio/stories/cerita-rumah-sehat.mp3` | Narasi cerita | Pos 3 (Putar/Jeda/Ulang) |
| `audio/feedback/pujian.mp3`, `penyemangat.mp3` | Suara benar / coba lagi (efek) | Semua kuis & rangkai kata |
| `audio/feedback/perasaan-{happy,learning,confused}.mp3` | Respons per perasaan | Pos 4 |

Mengubah teks audio: edit `scripts/generate-audio.py`, lalu jalankan `python -m pip install edge-tts` dan `python scripts/generate-audio.py --force` (butuh internet saat membuat saja).

## Gambar — 9 ilustrasi SVG

Digambar sendiri lewat [`scripts/make-illustrations.mjs`](../scripts/make-illustrations.mjs) dengan gaya flat storybook dan palet design token yang sama dengan peta — tidak memakai gambar dari internet sehingga tidak ada masalah hak cipta dan gaya tetap seragam. Jalankan ulang dengan `node scripts/make-illustrations.mjs`.

| Path | Isi |
|---|---|
| `assets/learning/kata-{baju,cuci,ngaji,nyapu,sehat}.svg` | Gambar kata Pos 2 |
| `assets/learning/cerita-rumah-sehat.svg` | Ilustrasi cerita Pos 3 |
| `assets/learning/kosakata-{sabun,halaman,membantu}.svg` | Gambar kata sulit |

## Aset lain

- Ilustrasi cover & peta dunia: komponen SVG di `src/components/illustrations/`.
- Favicon kompas: `public/favicon.svg`.
- Font Nunito: paket `@fontsource-variable/nunito` (OFL), dibundel.
- Ikon: `lucide-react`, dibundel.

# Asset Manifest

Semua aset disimpan lokal di `public/` dan ikut ter-build ke `dist/`, sehingga aplikasi tetap berjalan tanpa internet. Daftar resmi ada di `AVAILABLE_ASSETS` ([`src/data/assetManifest.ts`](../src/data/assetManifest.ts)); uji `assetManifest.test.ts` gagal jika ada path terdaftar yang filenya hilang.

## Audio — 56 klip MP3, suara anak Bahasa Indonesia

Dibuat dengan [`scripts/generate-audio.py`](../scripts/generate-audio.py): suara neural Microsoft **id-ID-GadisNeural** dengan nada dinaikkan (+45 Hz) agar terdengar seperti suara anak — layanan ini tidak menyediakan suara anak Bahasa Indonesia asli, jadi hasilnya pendekatan. Naskah pemandu diambil dari `src/data/narration.json`. Hanya teks materi yang dikirim ke layanan suara.

| Path | Isi |
|---|---|
| `audio/guide/<kunci>.mp3` (30 klip) | Suara pemandu sesuai storyboard: sapaan, setelah Mulai, nama kosong/terisi, peta, panduan, pembahasan & umpan balik Pos 1–4, cerita benar/salah, evaluasi, berhasil, remedial, pesan perasaan |
| `audio/letters/{a,i,u,e,o,b,d,p,q,ng,ny}.mp3` | Nama huruf + bunyi |
| `audio/syllables/{ba,ju,cu,ci,nga,ji,nya,pu,se,hat}.mp3` | Suku kata |
| `audio/syllables/kata-{baju,cuci,ngaji,nyapu,sehat}.mp3` | Mengeja lalu membaca kata utuh |
| `audio/stories/cerita-rumah-sehat.mp3` | Narasi cerita (Dengarkan Cerita) |
| `audio/feedback/{benar,coba-lagi}.mp3` | Efek singkat |

Suara pemandu diputar otomatis saat layar dibuka (setelah ada klik pertama; browser memblokir autoplay sebelum itu) dan dapat dimatikan dengan tombol **Suara Pemandu**. Tombol speaker selalu bisa memutar ulang.

Mengubah naskah: edit `src/data/narration.json` atau script, lalu `python scripts/generate-audio.py --force`.

## Gambar — 9 ilustrasi SVG

Digambar sendiri lewat [`scripts/make-illustrations.mjs`](../scripts/make-illustrations.mjs) dengan gaya flat storybook dan palet design token yang sama dengan peta — tidak memakai gambar dari internet sehingga tidak ada masalah hak cipta dan gaya tetap seragam. Jalankan ulang dengan `node scripts/make-illustrations.mjs`.

| Path | Isi |
|---|---|
| `assets/learning/kata-{baju,cuci,ngaji,nyapu,sehat}.svg` | Gambar kata Pos 2 |
| `assets/learning/cerita-rumah-sehat.svg` | Ilustrasi cerita Pos 3 |
| `assets/learning/kosakata-{sabun,halaman,membantu}.svg` | Gambar kata sulit |

## Aset lain

- Ilustrasi cover, peta dunia, dan maskot pemandu (burung hantu): komponen SVG di `src/components/illustrations/`.
- Favicon kompas: `public/favicon.svg`.
- Font Nunito: paket `@fontsource-variable/nunito` (OFL), dibundel.
- Ikon: `lucide-react`, dibundel.

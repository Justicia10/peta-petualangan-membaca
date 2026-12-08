# Asset Manifest

Semua aset disimpan lokal di `public/` dan ikut ter-build ke `dist/`, sehingga aplikasi tetap berjalan tanpa internet. Daftar resmi ada di `AVAILABLE_ASSETS` ([`src/data/assetManifest.ts`](../src/data/assetManifest.ts)); uji `assetManifest.test.ts` gagal jika ada path terdaftar yang filenya hilang.

## Audio — 57 klip MP3, Bahasa Indonesia (SEMENTARA, TTS)

Dibuat dengan [`scripts/generate-audio.py`](../scripts/generate-audio.py) (paket `edge-tts`) memakai **id-ID-GadisNeural** (penutur asli Indonesia), nada dinaikkan (+25 Hz pemandu, +20 Hz pelafalan) agar terdengar lebih ceria. Suara "Emma" sebelumnya diganti karena revisi klien CR-07 meminta suara berbahasa Indonesia penuh tanpa logat Inggris.

**Ini suara sementara.** Revisi klien (CR-06) meminta suara anak-anak asli. Daftar rekaman lengkap (path file + naskah persis) ada di [`RECORDING_LIST.md`](RECORDING_LIST.md). Cara mengganti: rekam dengan nama file yang sama, timpa file di `public/audio/`, selesai — tidak perlu mengubah kode. Rekaman suara anak memerlukan izin orang tua/wali.

Naskah pemandu diambil dari `src/data/narration.json` (satu sumber teks layar = suara). Hanya teks materi yang dikirim ke layanan TTS saat membuat file; aplikasi sendiri tidak memanggil layanan apa pun.

| Path | Isi |
|---|---|
| `audio/guide/<kunci>.mp3` (28 klip) | Suara pemandu: sapaan, perayaan layar 2, peta, petunjuk, pembahasan & umpan balik Pos 1–4, izin mikrofon, cerita benar/salah, evaluasi, berhasil, remedial, pesan perasaan |
| `audio/letters/{a,i,u,e,o,b,d,p,q,ng,ny}.mp3` | Nama huruf + bunyi |
| `audio/syllables/{ba,ju,cu,ci,nga,ji,nya,pu,se,hat}.mp3` | Suku kata |
| `audio/syllables/kata-{baju,cuci,ngaji,nyapu,sehat}.mp3` | Mengeja lalu membaca kata utuh |
| `audio/stories/cerita-rumah-sehat.mp3` | Narasi cerita (Dengarkan Cerita) |
| `audio/feedback/{benar,coba-lagi}.mp3` | Ucapan singkat "Hore!" / "Belum tepat. Yuk, coba lagi!" |

Mengubah naskah: edit `src/data/narration.json` atau script, lalu `python scripts/generate-audio.py --force`.

## Musik, efek suara, dan bunyi tombol (CR-03, CR-08, CR-09)

Semua bisa diatur di panel **Pengaturan Suara** (header & halaman depan): Musik latar, Suara pemandu, Bunyi jawaban, Bunyi tombol, dan Volume musik. Pilihan diingat di perangkat (`peta-petualangan:sound`).

| Suara | Saat ini | Slot file klien (opsional) |
|---|---|---|
| Musik latar anak-anak | Instrumental orisinal ceria (C mayor, 104 bpm: lonceng, bas, pad, shaker) disintesis di browser oleh [`backgroundMusic.ts`](../src/services/backgroundMusic.ts). Pelan, mengecil otomatis saat pemandu bicara, berhenti saat tab tersembunyi dan saat merekam cerita. | `public/audio/music/children-background.mp3` |
| Bunyi benar ("Hore!") | Lonceng naik C–E–G–C ([`soundEffects.ts`](../src/services/soundEffects.ts)) | `public/audio/feedback/correct.mp3` |
| Bunyi coba lagi | Dua nada lembut turun, tidak mengagetkan | `public/audio/feedback/retry.mp3` |
| Bunyi tombol | "Pop" lembut, dibatasi agar tidak bertumpuk | `public/audio/ui/button-pop.mp3` |

Untuk memakai file klien: simpan file di path slot, lalu tambahkan path tersebut ke `AVAILABLE_ASSETS` di `src/data/assetManifest.ts` (lihat `CLIENT_AUDIO_SLOTS`). Hanya musik **orisinal atau berlisensi** yang boleh dipakai; belum ada file musik dari klien.

## Gambar — 9 ilustrasi SVG

Digambar sendiri lewat [`scripts/make-illustrations.mjs`](../scripts/make-illustrations.mjs) dengan gaya flat storybook dan palet design token yang sama dengan peta — tidak memakai gambar dari internet sehingga tidak ada masalah hak cipta dan gaya tetap seragam. Jalankan ulang dengan `node scripts/make-illustrations.mjs`.

| Path | Isi |
|---|---|
| `assets/learning/kata-{baju,cuci,ngaji,nyapu,sehat}.svg` | Gambar kata Pos 2 |
| `assets/learning/cerita-rumah-sehat.svg` | Ilustrasi cerita Pos 3 |
| `assets/learning/kosakata-{sabun,halaman,membantu}.svg` | Gambar kata sulit |

## Aset lain

- Ilustrasi cover, peta dunia (CR-01: taman huruf, hutan suku kata, kampung cerita & perpustakaan, puncak bendera, sungai & jembatan), latar per halaman (`SceneBackdrop`, CR-11) dan maskot pemandu: komponen SVG orisinal di `src/components/illustrations/` (potongan bersama di `scenery.tsx`). Gambar referensi klien tidak disalin.
- Favicon kompas: `public/favicon.svg`.
- Font Nunito: paket `@fontsource-variable/nunito` (OFL), dibundel.
- Ikon: `lucide-react`, dibundel.

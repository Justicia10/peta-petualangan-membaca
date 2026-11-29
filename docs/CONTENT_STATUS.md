# Status Konten

**Keputusan pemilik proyek (29 November 2026):** seluruh materi dipakai sekali jadi sebagai versi final. Semua item berstatus `approved`, dan lencana “Materi draf” dihapus dari tampilan. Jika materi diubah, edit file di `src/data/` — komponen tidak perlu disentuh.

| Area | Isi | Sumber | File |
|---|---|---|---|
| Cover | Judul, subjudul, tombol “Mulai” | Storyboard | `src/data/journey.ts` |
| Kelompok | Ajakan “Ayo duduk bersama kelompokmu!…”, aturan kerja sama, saran peran | Storyboard + disusun pengembang | `src/data/journey.ts` |
| Peta | Instruksi pilih pos, CP & TP | Storyboard, bagian B | `src/data/journey.ts` |
| Pos 1 | Vokal a, i, u, e, o; huruf mirip b, d, p, q; bunyi ng, ny; deskripsi bentuk; 7 soal Latihan Bunyi | Indikator & storyboard + disusun pengembang | `src/data/station1.ts` |
| Pos 2 | ba-ju, cu-ci, nga-ji, nya-pu, se-hat (ejaan bahan ajar); petunjuk makna; 4 soal Kuis Suku Kata | Bahan ajar + disusun pengembang | `src/data/station2.ts` |
| Pos 3 | Cerita “Rumah Sehat Dina” (4 kalimat), kosakata sulit, 3 pertanyaan diskusi, 3 soal cerita, langkah CIRC | Disusun pengembang (bahan ajar tidak memuat naskah cerita) | `src/data/station3.ts` |
| Pos 4 | Label & pertanyaan perasaan (storyboard), pesan motivasi, misi tim, 3 soal Kuis Evaluasi | Storyboard + disusun pengembang | `src/data/station4.ts` |
| Apresiasi & Jurnal | Pesan apresiasi, Misi Pengayaan, pertanyaan jurnal | Disusun pengembang | `src/data/journey.ts` |
| Audio | 36 klip suara Bahasa Indonesia | `scripts/generate-audio.py` | `public/audio/` |
| Gambar | 9 ilustrasi SVG | `scripts/make-illustrations.mjs` | `public/assets/learning/` |

## Keputusan yang memengaruhi pembelajaran

1. **Aktivitas wajib (dasar checkpoint)** — tanpa skor/ambang nilai:
   - Pos 1: membuka 6 kartu fokus (b, d, p, q, ng, ny) + Latihan Bunyi.
   - Pos 2: merangkai kelima kata + Kuis Suku Kata.
   - Pos 3: membaca 4 kalimat bergantian + semua pertanyaan diskusi dicentang + Soal Cerita.
   - Pos 4: Kuis Evaluasi + misi tim (cerita ulang lisan atau tulisan 1–2 kalimat) + pilih perasaan.
   Kuis selesai ketika setiap soal akhirnya dijawab benar (boleh mencoba lagi tanpa batas).
2. Kuis Evaluasi di Pos 4 mengikuti flowchart (“Kuis Evaluasi, Tantangan & Refleksi”).
3. Huruf mirip memakai b, p, d, q (indikator & storyboard), bukan b, p, q.
4. Cerita ulang lisan dikonfirmasi kelompok/guru dengan tombol “Kami sudah bercerita ulang”.
5. Perasaan dipilih di Pos 4 dan dapat diubah lagi di Jurnal; satu nilai untuk seluruh kelompok.

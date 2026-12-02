# Status Konten

**Keputusan pemilik proyek (29 November 2026):** seluruh materi dipakai sekali jadi sebagai versi final. Semua item berstatus `approved`, dan lencana “Materi draf” dihapus dari tampilan. Jika materi diubah, edit file di `src/data/` — komponen tidak perlu disentuh.

| Area | Isi | Sumber | File |
|---|---|---|---|
| Cover | Judul, subjudul, tombol “Mulai” | Storyboard | `src/data/journey.ts` |
| Kelompok | Ajakan “Ayo duduk bersama kelompokmu!…”, aturan kerja sama, saran peran | Storyboard + disusun pengembang | `src/data/journey.ts` |
| Peta | Instruksi pilih pos, CP & TP | Storyboard, bagian B | `src/data/journey.ts` |
| Pos 1 | Vokal a, i, u, e, o; huruf mirip b, d, p, q; bunyi ng, ny; deskripsi bentuk; 7 soal Latihan Bunyi | Indikator & storyboard + disusun pengembang | `src/data/station1.ts` |
| Pos 2 | ba-ju, cu-ci, nga-ji, nya-pu, se-hat (ejaan bahan ajar); petunjuk makna; Misi Kata (rangkai 5 kata) | Bahan ajar + disusun pengembang | `src/data/station2.ts` |
| Pos 3 | Cerita “Rumah Sehat Dina” (4 kalimat), kosakata sulit, 3 soal cerita, 3 langkah diskusi CIRC (storyboard) | Disusun pengembang (bahan ajar tidak memuat naskah cerita) | `src/data/station3.ts` |
| Pos 4 | 4 kartu alur cerita ulang, 5 soal Kuis Evaluasi Akhir, label perasaan (storyboard) | Storyboard + disusun pengembang | `src/data/station4.ts` |
| Sertifikat & Remedial | Teks sertifikat “Petualang Membaca Hebat”, pesan remedial | Storyboard L-08/L-09 | `src/data/journey.ts` |
| Naskah pemandu | Seluruh dialog maskot | Storyboard revisi | `src/data/narration.json` |
| Pengembang | Nama, peran, deskripsi, tujuan | Nama dari pemilik; teks lain disusun pengembang | `src/data/developer.ts` |
| Audio | 56 klip suara anak Bahasa Indonesia | `scripts/generate-audio.py` | `public/audio/` |
| Gambar | 9 ilustrasi SVG | `scripts/make-illustrations.mjs` | `public/assets/learning/` |

## Keputusan yang memengaruhi pembelajaran (storyboard revisi)

1. **Naskah pemandu** (sapaan, pembahasan tiap pos, umpan balik benar/salah, arahan skor, sertifikat, remedial) disalin dari storyboard revisi ke `src/data/narration.json` — satu sumber untuk teks layar dan audio.
2. **Misi wajib per pos:** Pos 1 Misi Bunyi, Pos 2 Misi Kata (merangkai 5 kata), Pos 3 Misi Cerita, Pos 4 cerita ulang + kuis evaluasi (skor ≥ 70) + pilih perasaan. Kuis Pos 1–3 boleh dicoba ulang tanpa batas.
3. **Misi Menceritakan Kembali dikenali otomatis** dengan menyusun 4 kartu alur cerita sesuai urutan (sambil kelompok bercerita lisan); kolom tulisan bebas bersifat opsional. Aplikasi tidak menilai cerita lisan/tulisan secara langsung.
4. **Kuis Evaluasi Akhir:** 5 soal (huruf mirip, ng/ny, suku kata, isi cerita), tiap soal 20 poin. Skor ≥ 70 → sertifikat "Petualang Membaca Hebat"; < 70 → Ulang Kuis (jawaban direset) atau Ulang Materi (kembali ke peta).
5. **Identitas:** cukup Nama Siswa/Nama Kelompok (wajib). Nama anggota opsional (maks. 5) untuk fitur giliran membaca.
6. **Halaman Tentang Pengembang:** peran, deskripsi, dan tujuan pengembangan disusun dari isi bahan ajar — sesuaikan di `src/data/developer.ts` bila perlu. Foto belum ada (tampil inisial "RA"); simpan foto di `public/assets/ui/pengembang.jpg` lalu isi `photo`.
7. Huruf mirip memakai b, p, d, q (indikator & storyboard).

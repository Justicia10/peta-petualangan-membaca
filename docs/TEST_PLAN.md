# Test Plan

Jalankan `npm run test`. Pengujian otomatis memakai Vitest + Testing Library (jsdom).

| Test ID | Skenario | Pengujian |
|---|---|---|
| TC-001 | Nama regu kosong | `utils/groupValidation.test.ts`, `test/app.flow.test.tsx` |
| TC-002 | Anggota < 4 atau > 5 | `groupValidation.test.ts`, `app.flow.test.tsx` |
| TC-003 | Ketua bukan anggota | `groupValidation.test.ts`, `app.flow.test.tsx` (UI hanya memungkinkan memilih ketua dari baris anggota) |
| TC-004 | Sesi valid tersimpan, peta terbuka | `app.flow.test.tsx`, `sessionReducer.test.ts` |
| TC-005 | Membuka pos dari peta | `app.flow.test.tsx` |
| TC-006 | Memilih kartu huruf | `app.flow.test.tsx` |
| TC-007 | Jawaban kuis benar | `answers.test.ts`, `app.flow.test.tsx` |
| TC-008 | Jawaban salah → petunjuk + Coba Lagi | `app.flow.test.tsx` |
| TC-009 | Merangkai suku kata | `answers.test.ts`, `app.flow.test.tsx` |
| TC-010 | Audio tidak bertumpuk | `services/audioManager.test.ts` |
| TC-011 | Status pos diperbarui | `sessionReducer.test.ts`, `app.flow.test.tsx` |
| TC-012 | Checkpoint belum tuntas | `progress.test.ts`, `app.flow.test.tsx` |
| TC-013 | Checkpoint tuntas → apresiasi | `progress.test.ts`, `app.flow.test.tsx` |
| TC-014 | Refleksi tersimpan | `sessionReducer.test.ts`, `app.flow.test.tsx` |
| TC-015 | Refresh memulihkan sesi | `storage.test.ts`, `app.flow.test.tsx` |
| TC-016 | Kelompok baru tidak tercampur | `sessionReducer.test.ts`, `app.flow.test.tsx` |
| TC-017 | JSON rusak | `storage.test.ts`, `app.flow.test.tsx` |
| TC-018 | Aset audio tidak ada / gagal dimuat | `audioManager.test.ts`, `AudioButton.test.tsx` (tanpa tombol palsu), `app.flow.test.tsx` (pesan ramah saat gagal putar); `assetManifest.test.ts` memastikan semua file terdaftar ada |

| CR-02 | Petunjuk & Informasi, profil tanpa biodata karangan | `app.flow.test.tsx` |
| CR-03/09 | Pengaturan suara tersimpan, data rusak aman | `services/soundSettings.test.ts` |
| CR-07 | Layar perayaan berbahasa Indonesia = suara | `app.flow.test.tsx` (TC-004) |
| CR-08 | Umpan balik "Hore, benar!" / "Belum tepat. Yuk, coba lagi!" | `app.flow.test.tsx` |
| CR-10 | Izin mikrofon setelah tombol ditekan, transkrip hanya dari pengenal suara, bisa diedit, fallback tulisan, umpan balik ide | `services/speechRecognition.test.ts`, `services/retellEvaluator.test.ts`, `app.flow.test.tsx` |

## Pemeriksaan manual (1366 × 768)

Dilakukan di browser pada server pengembangan: cover, kelompok, peta, Pos 1–4, pop-up kuis, pop-up checkpoint. Tidak ada horizontal overflow. Catatan: halaman Kelompok, Pos 2–4 memerlukan sedikit gulir vertikal; umpan balik kuis/rangkai otomatis digulir ke dalam tampilan.

Pemeriksaan yang belum dilakukan: perangkat sentuh dan pembaca layar sungguhan.

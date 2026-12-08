# Daftar Rekaman Suara Anak

Dibuat otomatis oleh `scripts/generate-audio.py`. Saat ini semua file berisi **suara sintetis sementara**
(penutur asli Indonesia, nada dinaikkan). Untuk memakai suara anak asli: rekam setiap kalimat di bawah
(dengan izin orang tua/wali), simpan sebagai MP3 dengan **nama file yang sama** di `public/audio/`,
lalu build ulang. Tidak perlu mengubah kode.

Bunyi pendek (benar, coba lagi, tombol) dan musik latar dibuat di browser; slot file penggantinya
dijelaskan di `docs/ASSET_MANIFEST.md`.

## Pembuka

| File | Kalimat yang direkam |
|---|---|
| `public/audio/guide/sapaan.mp3` | Halo teman-teman! Sudah siap mau belajar? Kalau sudah siap, coba klik Mulai ya! |
| `public/audio/guide/setelahMulai.mp3` | Yeay, kalian hebat! Semangat sekali! Sekarang tulis nama kalian atau nama kelompok, lalu klik Lanjut, ya! |
| `public/audio/guide/namaKosong.mp3` | Ups, nama kalian belum tertulis. Yuk, tulis dulu nama kalian atau nama kelompok, lalu klik Lanjut, ya! |

## Pembuka (layar 2)

| File | Kalimat yang direkam |
|---|---|
| `public/audio/guide/namaTerisi.mp3` | Yeay, kalian hebat! Regu kalian sudah siap memulai petualangan membaca! |

## Instruksi

| File | Kalimat yang direkam |
|---|---|
| `public/audio/guide/peta.mp3` | Ini adalah Peta Petualangan kita! Di setiap pos nanti kita belajar pembahasannya dulu, baru mengerjakan misinya. Sekarang, coba klik Pos 1: Gerbang Huruf ya! |
| `public/audio/guide/panduan.mp3` | Ketuk gambar speaker kalau kalian ingin mendengar penjelasan pemandu ya. Kalau sudah paham, klik Kembali ke Peta! |
| `public/audio/guide/pos1Pembahasan.mp3` | Di Pos 1 ini kita bahas huruf dulu ya! Lihat, huruf b punya perut di kanan bawah seperti bola, sedangkan d perutnya di kiri bawah. Huruf p tangkainya turun ke bawah, dan q tangkainya turun dengan lengkungan berlawanan. Lalu ada huruf gandengan ng dan ny seperti pada nga-ji dan nya-pu. Ketuk kartunya dan dengarkan bunyinya dulu, baru klik Mulai Misi Bunyi ya! |
| `public/audio/guide/pos2Pembahasan.mp3` | Sekarang kita bahas suku kata dulu ya! Kalau huruf-huruf digabung, jadilah suku kata. Contohnya: ba digabung ju dibaca baju; cu digabung ci dibaca cuci; nga digabung ji dibaca ngaji; nya digabung pu dibaca nyapu; dan se digabung hat dibaca sehat. Klik gambarnya untuk mendengar bunyi suku katanya dulu, baru klik Mulai Misi Kata ya! |
| `public/audio/guide/pos3Pembahasan.mp3` | Kita sampai di Kampung Cerita! Sebelum menjawab soal, baca dulu ceritanya bergantian bersama teman satu kelompokmu ya, teman yang lain menyimak. Kalau ada kata yang belum tahu artinya, klik katanya untuk melihat penjelasan, atau klik Dengarkan Cerita. Sudah paham isinya? Klik Mulai Misi Cerita ya! |
| `public/audio/guide/pos4Misi.mp3` | Selamat datang di Puncak Tantangan! Sekarang ceritakan kembali isi cerita Rumah Sehat Dina dengan kata-kata kalian sendiri. Tekan tombol Mulai Bercerita, lalu bicara dengan jelas. Kalau sudah, klik Kirim Cerita, ya! |
| `public/audio/guide/evaluasi.mp3` | Sekarang kerjakan kuis evaluasinya, pilih gambar wajah perasaan kalian, lalu klik Lihat Skor ya! |
| `public/audio/guide/izinMikrofon.mp3` | Untuk bercerita dengan suara, aplikasi perlu memakai mikrofon. Minta izin guru dulu, ya. Kalau tidak bisa, kalian boleh menulis ceritanya. |

## Huruf

| File | Kalimat yang direkam |
|---|---|
| `public/audio/letters/a.mp3` | a. |
| `public/audio/letters/i.mp3` | i. |
| `public/audio/letters/u.mp3` | u. |
| `public/audio/letters/e.mp3` | e. |
| `public/audio/letters/o.mp3` | o. |
| `public/audio/letters/b.mp3` | Huruf be. Bunyinya, ba. Seperti ba, pada kata baju. |
| `public/audio/letters/d.mp3` | Huruf de. Perutnya di kiri bawah. Bunyinya, da. |
| `public/audio/letters/p.mp3` | Huruf pe. Tangkainya turun ke bawah. Bunyinya, pa. |
| `public/audio/letters/q.mp3` | Huruf ki. Tangkainya turun dengan lengkungan berlawanan. |
| `public/audio/letters/ng.mp3` | Bunyi nga. Seperti pada kata, ngaji. |
| `public/audio/letters/ny.mp3` | Bunyi nya. Seperti pada kata, nyapu. |

## Suku kata & kata

| File | Kalimat yang direkam |
|---|---|
| `public/audio/syllables/ba.mp3` | ba. |
| `public/audio/syllables/ju.mp3` | ju. |
| `public/audio/syllables/cu.mp3` | cu. |
| `public/audio/syllables/ci.mp3` | ci. |
| `public/audio/syllables/nga.mp3` | nga. |
| `public/audio/syllables/ji.mp3` | ji. |
| `public/audio/syllables/nya.mp3` | nya. |
| `public/audio/syllables/pu.mp3` | pu. |
| `public/audio/syllables/se.mp3` | se. |
| `public/audio/syllables/hat.mp3` | hat. |
| `public/audio/syllables/kata-baju.mp3` | ba... ju... baju! |
| `public/audio/syllables/kata-cuci.mp3` | cu... ci... cuci! |
| `public/audio/syllables/kata-ngaji.mp3` | nga... ji... ngaji! |
| `public/audio/syllables/kata-nyapu.mp3` | nya... pu... nyapu! |
| `public/audio/syllables/kata-sehat.mp3` | se... hat... sehat! |

## Cerita

| File | Kalimat yang direkam |
|---|---|
| `public/audio/stories/cerita-rumah-sehat.mp3` | Rumah Sehat Dina. Pagi ini Dina bangun lebih awal. Dina mencuci tangan dengan sabun. Ibu menyapu halaman rumah. Dina membantu ibu agar rumah tetap sehat. |

## Umpan balik benar

| File | Kalimat yang direkam |
|---|---|
| `public/audio/feedback/benar.mp3` | Hore, benar! |
| `public/audio/guide/pos1Benar.mp3` | Hore, benar! Kalian sudah paham bentuk dan bunyinya! |
| `public/audio/guide/pos1Selesai.mp3` | Wah, pintar sekali! Kalian sudah paham bentuk dan bunyinya! Yuk klik Lanjut ke Pos 2! |
| `public/audio/guide/pos2Benar.mp3` | Hore, benar! Kalian hebat menggabungkan suku katanya! |
| `public/audio/guide/pos2Selesai.mp3` | Keren banget! Kalian hebat menggabungkan suku katanya! Yuk klik Lanjut ke Pos 3! |
| `public/audio/guide/pos3Benar.mp3` | Hore, benar! Kalian sudah membaca dan berdiskusi dengan kompak! |
| `public/audio/guide/pos3Selesai.mp3` | Hebat sekali! Kalian sudah membaca dan berdiskusi dengan sangat kompak! Yuk klik Lanjut ke Pos 4! |
| `public/audio/guide/ceritaBenar.mp3` | Hore, hebat sekali! Cerita kalian sudah sesuai dengan isi cerita. Ayo lanjut ke kuis! |

## Umpan balik coba lagi

| File | Kalimat yang direkam |
|---|---|
| `public/audio/feedback/coba-lagi.mp3` | Belum tepat. Yuk, coba lagi! |
| `public/audio/guide/pos1Salah.mp3` | Belum tepat. Yuk, coba lagi! Ingat lagi pembahasan tadi dan dengarkan bunyinya sekali lagi, ya. Pasti bisa! |
| `public/audio/guide/pos2Salah.mp3` | Susunannya belum tepat. Yuk, coba lagi! Lihat gambarnya dan ingat contoh tadi bersama temanmu, ya! |
| `public/audio/guide/pos3Salah.mp3` | Belum tepat, teman-teman. Yuk, coba lagi! Baca lagi kalimat ceritanya pelan-pelan bersama kelompokmu, ya! |
| `public/audio/guide/ceritaSalah.mp3` | Ceritanya sudah bagus! Yuk, tambahkan bagian cerita yang masih terlewat, lalu coba lagi bersama temanmu, ya! |
| `public/audio/guide/remedial.mp3` | Skor kalian belum mencapai 70 ya. Tidak apa-apa, tetap semangat! Namanya juga sedang belajar. Yuk klik Ulang Kuis untuk mencoba menjawab lagi, atau klik Ulang Materi untuk berlatih dari pos peta lagi ya! Pasti berhasil! |

## Penutup

| File | Kalimat yang direkam |
|---|---|
| `public/audio/guide/berhasil.mp3` | Hore, kalian hebat! Skor kalian tujuh puluh atau lebih. Kalian berhasil! Ini sertifikat untuk kalian. Terus rajin membaca di sekolah dan di rumah, ya. Sampai jumpa lagi! |
| `public/audio/guide/perasaanHappy.mp3` | Wah, hebat sekali! Kalian membaca dengan lancar. Terus semangat, ya! |
| `public/audio/guide/perasaanLearning.mp3` | Bagus! Kalian sudah mulai bisa. Sedikit latihan lagi pasti makin lancar. |
| `public/audio/guide/perasaanConfused.mp3` | Tidak apa-apa merasa bingung. Itu tanda kalian sedang belajar. Ayo minta bantuan guru dan coba lagi bersama! |


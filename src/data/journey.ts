/**
 * Teks pembuka, checkpoint, apresiasi, pengayaan, dan jurnal.
 * Teks yang dikutip dari storyboard ditandai "storyboard". Seluruh teks berstatus final (approved).
 */
export const OPENING = {
  title: "Peta Petualangan Membaca", // storyboard
  subtitle: "Bahasa Indonesia Kelas II SD", // storyboard
  startLabel: "Mulai", // storyboard
};

export const GROUP_GUIDE = {
  intro: "Ayo duduk bersama kelompokmu! Tentukan nama regu, ketua, dan giliran membaca ya.", // storyboard
  rules: [
    "Duduk berdekatan agar semua bisa melihat layar.",
    "Bergantian memegang mouse dan membaca.",
    "Putuskan jawaban bersama-sama.",
    "Saling menyimak dan membantu teman.",
  ],
  roleSuggestions: [
    "Ketua: mengajak teman bergiliran.",
    "Pembaca: membaca dengan suara jelas.",
    "Penyimak: mendengarkan dan membantu.",
  ],
};

export const MAP_TEXT = {
  instruction:
    "Pilih pos petualanganmu: 1. Gerbang Huruf, 2. Hutan Suku Kata, 3. Kampung Cerita, 4. Puncak Tantangan.", // storyboard
};

export const LEARNING_GOALS = {
  cp: "Membaca kata-kata sederhana dengan fasih dari bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar, serta memahami isinya.",
  tp: "Siswa mampu mengenali huruf/bunyi huruf mirip dan konsonan ganda, merangkai suku kata menjadi kata sederhana yang bermakna, membaca kata serta kalimat pendek dengan fasih, memahami isi bacaan, serta berdiskusi dan merefleksikan hasil belajar bersama kelompok.",
};

export const CHECKPOINT_TEXT = {
  title: "Apakah kalian siap lanjut?",
  button: "Periksa Kesiapan",
  notReadyTitle: "Sedikit lagi!",
  notReadyMessage:
    "Kalian sudah berusaha dengan baik. Masih ada misi yang belum selesai. Ayo selesaikan bersama!",
  readyTitle: "Semua misi selesai!",
};

export const APPRECIATION = {
  title: "Kalian Hebat!",
  message:
    "Terima kasih sudah membaca, menyimak, dan berdiskusi bersama. Setiap teman sudah berusaha dengan baik.",
  enrichmentTitle: "Misi Pengayaan",
  enrichmentSteps: [
    "Ceritakan kembali cerita Dina kepada guru atau teman kelompok lain.",
    "Cari satu benda di kelas yang namanya berawalan ng atau ny.",
    "Baca kembali kelima kata dari Hutan Suku Kata dengan suara jelas.",
  ],
};

export const JOURNAL = {
  title: "Jurnal Refleksi & Komitmen",
  intro: "Isi jurnal ini bersama kelompok. Ketua membantu menuliskan jawaban.",
  noteQuestion: "Apa yang paling kalian sukai dari petualangan hari ini?",
  practiceQuestion: "Bagian mana yang masih ingin kalian latih?",
  commitmentQuestion: "Apa janji latihan kelompok kalian untuk besok?",
  commitmentPlaceholder: "Contoh: Kami akan membaca satu cerita setiap hari.",
  maxLength: 300,
};

export const FINISH = {
  title: "Petualangan Selesai!",
  message: "Terima kasih sudah berpetualang membaca hari ini. Sampai jumpa di petualangan berikutnya!",
};

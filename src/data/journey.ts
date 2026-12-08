/**
 * Teks layar pembuka, peta, panduan, dan sertifikat (storyboard L-01, L-02, L-03, L-08, L-09).
 */
export const OPENING = {
  title: "Peta Petualangan Membaca",
  subtitle: "Bahasa Indonesia Kelas II SD",
  topic: "Membaca Permulaan",
  startLabel: "Mulai",
  nameLabel: "Nama Siswa / Nama Kelompok",
  namePlaceholder: "Contoh: Regu Pelangi",
  continueLabel: "Lanjut",
  membersLabel: "Nama anggota untuk giliran membaca (boleh dikosongkan)",
};

export const MAP_TEXT = {
  instruction: "Di setiap pos nanti kita bahas materinya dulu, baru kerjakan misinya ya! Yuk mulai di Pos 1: Gerbang Huruf!",
};

/**
 * Halaman Petunjuk & Informasi (CLIENT_REVISION CR-02). Kalimat pendek untuk siswa kelas II;
 * isi tab "Profil" diambil dari src/config/siteConfig.ts.
 */
export type InfoIcon = "speaker" | "card" | "map" | "mission" | "turn" | "mic" | "music" | "check" | "heart" | "pencil";

export interface InfoItem {
  icon: InfoIcon;
  title: string;
  text: string;
}

export const INFO_TABS = [
  {
    id: "cara-bermain",
    label: "Cara Bermain",
    items: [
      { icon: "map", title: "Pilih pos di peta", text: "Ketuk nomor pos di peta. Pos yang berkilau adalah pos berikutnya." },
      { icon: "speaker", title: "Dengar pemandu", text: "Ketuk tombol speaker untuk mendengar penjelasan." },
      { icon: "mission", title: "Mulai Misi", text: "Sesudah mendengar pembahasan, klik Mulai Misi." },
      { icon: "check", title: "Selesaikan semua pos", text: "Kerjakan Pos 1 sampai Pos 4. Tanda centang muncul kalau pos selesai." },
    ],
  },
  {
    id: "kerja-kelompok",
    label: "Kerja Kelompok",
    items: [
      { icon: "turn", title: "Bergantian membaca", text: "Lihat nama yang mendapat giliran di atas layar. Klik Giliran Berikutnya kalau sudah." },
      { icon: "heart", title: "Saling menyimak", text: "Dengarkan temanmu membaca. Bantu dengan sopan kalau ada yang lupa." },
      { icon: "card", title: "Putuskan bersama", text: "Diskusikan jawaban dulu bersama kelompok, baru klik jawabannya." },
    ],
  },
  {
    id: "suara",
    label: "Suara",
    items: [
      { icon: "music", title: "Pengaturan Suara", text: "Klik Pengaturan Suara di atas untuk menyalakan atau mematikan musik, suara pemandu, dan bunyi." },
      { icon: "speaker", title: "Dengar lagi", text: "Ketuk tombol speaker kapan saja untuk mengulang suara." },
      { icon: "mic", title: "Mikrofon", text: "Mikrofon hanya dipakai di Pos 4 kalau kalian menekan Mulai Bercerita dan guru mengizinkan." },
    ],
  },
  {
    id: "menjawab",
    label: "Menjawab",
    items: [
      { icon: "card", title: "Memilih jawaban", text: "Ketuk satu jawaban. Bunyi \"Hore!\" artinya benar." },
      { icon: "heart", title: "Belum tepat? Tidak apa-apa", text: "Baca petunjuknya, lalu coba lagi bersama teman." },
      { icon: "mic", title: "Bercerita dengan suara", text: "Di Pos 4, tekan Mulai Bercerita lalu ceritakan isi cerita. Kalian bisa memperbaiki tulisannya." },
      { icon: "pencil", title: "Atau menulis", text: "Kalau mikrofon tidak bisa dipakai, tulis ceritanya di kotak yang tersedia." },
    ],
  },
] as const satisfies ReadonlyArray<{ id: string; label: string; items: ReadonlyArray<InfoItem> }>;

/** Keterangan faktual tentang bahan ajar (bukan biodata pribadi). */
export const ABOUT_MATERIAL = [
  "Bahan ajar digital interaktif Bahasa Indonesia untuk kelas II SD.",
  "Model pembelajaran CIRC dengan pendekatan Deep Learning (Mindful, Meaningful, Joyful).",
  "Dipakai bersama satu kelompok (4–5 siswa) di satu laptop dan didampingi guru.",
];

export const LEARNING_GOALS = {
  cp: "Membaca kata-kata sederhana dengan fasih dari bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar, serta memahami isinya (selaras dengan menyimak, berbicara/mempresentasikan, dan menulis permulaan dalam aktivitas CIRC).",
  tp: "Melalui penjelajahan Peta Petualangan Membaca berbasis deep learning dan model CIRC dengan alur pembahasan sebelum misi, peserta didik kelas II SD mampu mengenali huruf dan bunyi huruf yang mirip serta konsonan ganda, merangkai suku kata menjadi kata sederhana yang bermakna, membaca kata serta kalimat pendek bertema diri, keluarga, kesehatan, dan lingkungan sekitar dengan fasih, memahami isi bacaan, menceritakan kembali isi bacaan, serta berdiskusi dan merefleksikan hasil belajar bersama kelompok.",
  itp: [
    "Mengenali huruf vokal dan konsonan, membedakan huruf yang sering tertukar (b, p, d, q), serta membedakan bunyi konsonan ganda (ng, ny) secara fasih dan tepat (Memahami).",
    "Menyusun suku kata menjadi kata-kata sederhana yang bermakna sesuai konteks diri sendiri dan kesehatan (Memahami / Mengaplikasikan).",
    "Membaca kata dan kalimat pendek dengan fasih serta memahami isi bacaan pendek bertema keluarga dan lingkungan sekitar saat diskusi kelompok CIRC (Mengaplikasi).",
    "Menceritakan kembali atau menulis kata/kalimat sederhana bersama kelompok serta merefleksikan kemajuan dan perasaan belajar (Merefleksi).",
  ],
};

export const CERTIFICATE = {
  title: "Sertifikat Penghargaan",
  award: "Petualang Membaca Hebat",
  givenTo: "Diberikan kepada",
  body: "atas keberhasilannya menyelesaikan Peta Petualangan Membaca dengan sangat baik. Kerja bagus!",
  praise: "Hore! Kalian Hebat!",
};

export const REMEDIAL = {
  message: "Skormu belum mencapai 70. Tetap semangat ya! Yuk pilih Ulang Kuis atau Ulang Materi supaya makin lancar!",
};

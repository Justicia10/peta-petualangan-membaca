import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EVALUATION_QUIZ } from "../data/station4";
import { STORAGE_KEY } from "../services/storage";
import { readStored, renderApp, seedSession } from "./renderApp";

describe("L-01 Pembuka & identitas", () => {
  it("FR-01: judul, identitas pengembang, kontrol suara, dan tombol Mulai", () => {
    renderApp("/");
    expect(screen.getByRole("heading", { name: "Peta Petualangan Membaca" })).toBeInTheDocument();
    expect(screen.getByText("Rahima Aliya Noor Sya'ban")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Tentang Pengembang" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Suara Pemandu/ })).toBeInTheDocument();
    expect(screen.getByText(/Halo teman-teman! Sudah siap mau belajar/)).toBeInTheDocument();
  });

  it("TC-001: klik Mulai lalu Lanjut dengan nama kosong menampilkan pengingat", async () => {
    const { user } = renderApp("/");
    await user.click(screen.getByRole("button", { name: "Mulai" }));
    expect(screen.getByText(/Yey, kalian hebat! Semangat sekali!/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Lanjut" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/belum tertulis/);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("TC-004: nama terisi → sesi tersimpan dan peta terbuka dengan sapaan personal", async () => {
    const { user } = renderApp("/");
    await user.click(screen.getByRole("button", { name: "Mulai" }));
    await user.type(screen.getByLabelText("Nama Siswa / Nama Kelompok"), "Regu Pelangi");
    await user.type(screen.getByRole("textbox", { name: "Anggota 1" }), "Ani");
    await user.type(screen.getByRole("textbox", { name: "Anggota 2" }), "Budi");
    await user.click(screen.getByRole("button", { name: "Lanjut" }));
    expect(screen.getByRole("heading", { name: /Halo, Regu Pelangi/ })).toBeInTheDocument();
    const stored = readStored();
    expect(stored.activeSession?.groupName).toBe("Regu Pelangi");
    expect(stored.activeSession?.readingOrder).toEqual(["Ani", "Budi"]);
  });

  it("halaman Tentang Pengembang menampilkan identitas", () => {
    renderApp("/pengembang");
    expect(screen.getByRole("heading", { name: /Tentang Pengembang/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Rahima Aliya Noor Sya'ban" })).toBeInTheDocument();
  });

  it("halaman pos tanpa sesi diarahkan ke halaman pembuka", () => {
    renderApp("/pos/gerbang-huruf");
    expect(screen.getByRole("button", { name: "Mulai" })).toBeInTheDocument();
  });
});

describe("L-02 Peta & L-03 Panduan", () => {
  it("TC-005: keempat pos tampil dan dapat dibuka", async () => {
    seedSession();
    const { user } = renderApp("/peta");
    const map = screen.getByRole("navigation", { name: "Peta empat pos" });
    const links = within(map).getAllByRole("link");
    expect(links).toHaveLength(4);
    expect(links[0]).toHaveAccessibleName(/Pos 1.*Belum dimulai.*Disarankan/);
    await user.click(within(map).getByRole("link", { name: /Pos 3/ }));
    expect(screen.getByRole("heading", { name: /Kampung Cerita/ })).toBeInTheDocument();
  });

  it("Panduan & CP/ITP memiliki dua tab dan tombol Kembali ke Peta", async () => {
    seedSession();
    const { user } = renderApp("/peta");
    await user.click(screen.getByRole("link", { name: /Panduan & CP\/ITP/ }));
    expect(screen.getByRole("tab", { name: "Cara Bermain & Tombol" })).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("tab", { name: /Tujuan Belajar/ }));
    expect(screen.getByText("Indikator Tujuan Pembelajaran")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Kembali ke Peta" }));
    expect(screen.getByRole("heading", { name: /Halo, Regu Pelangi/ })).toBeInTheDocument();
  });

  it("TC-015: sesi dipulihkan dan tombol Lanjutkan tersedia", () => {
    seedSession();
    renderApp("/");
    expect(screen.getByRole("button", { name: "Lanjutkan Petualangan" })).toBeInTheDocument();
  });

  it("TC-016: mulai dengan nama baru meminta konfirmasi lalu menghapus sesi lama", async () => {
    seedSession({ completeAll: true });
    const { user } = renderApp("/");
    await user.click(screen.getByRole("button", { name: "Mulai dengan Nama Baru" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Batal" }));
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBeNull();
    await user.click(screen.getByRole("button", { name: "Mulai dengan Nama Baru" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Ya, Mulai Baru" }));
    expect(screen.getByLabelText("Nama Siswa / Nama Kelompok")).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("TC-017: JSON rusak tidak membuat crash dan pesan ramah tampil", () => {
    window.localStorage.setItem(STORAGE_KEY, "{rusak");
    renderApp("/");
    expect(screen.getByRole("button", { name: "Mulai" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(/rusak/);
  });
});

describe("Pos 1–3: pembahasan lalu misi", () => {
  it("TC-006/TC-018: kartu huruf merespons; gagal putar ditangani ramah", async () => {
    seedSession();
    const { user, manager } = renderApp("/pos/gerbang-huruf");
    expect(screen.getByText(/Di Pos 1 ini kita bahas huruf dulu ya!/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Kartu huruf q" }));
    expect(screen.getByRole("button", { name: "Kartu huruf q" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByLabelText("Huruf yang dipilih")).toHaveTextContent(/lengkungan berlawanan/);
    expect(manager.getState().currentSrc).toMatch(/audio\/letters\/q\.mp3$/);
    await user.click(screen.getByRole("button", { name: "Dengar bunyi huruf q" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Suara belum bisa diputar");
  });

  it("TC-007/TC-008/TC-011: Misi Bunyi memberi umpan balik pemandu, bisa coba lagi, pos selesai", async () => {
    seedSession();
    const { user } = renderApp("/pos/gerbang-huruf");
    await user.click(screen.getByRole("button", { name: "Mulai Misi Bunyi" }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "d" }));
    expect(within(dialog).getByText(/yang ini masih salah ya/)).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Coba Lagi" }));

    const answers = ["b", "d", "p", "q", "a", "ng", "ny"];
    for (const [index, answer] of answers.entries()) {
      await user.click(within(dialog).getByRole("button", { name: answer }));
      expect(within(dialog).getByText(/Wah, pintar sekali!/)).toBeInTheDocument();
      await user.click(within(dialog).getByRole("button", { name: index === answers.length - 1 ? "Selesai" : "Soal Berikutnya" }));
    }
    expect(within(dialog).getByRole("link", { name: /Lanjut ke Pos 2/ })).toBeInTheDocument();
    const station = readStored().progress?.stations["gerbang-huruf"];
    expect(station?.completed).toBe(true);
    expect(station?.attempts).toBe(1);
  });

  it("TC-009: Misi Kata merangkai suku kata dengan klik, hapus, dan periksa", async () => {
    seedSession();
    const { user } = renderApp("/pos/hutan-suku-kata");
    expect(screen.getByRole("img", { name: "Gambar baju" })).toHaveAttribute("src", expect.stringMatching(/kata-baju\.svg$/));
    await user.click(screen.getByRole("button", { name: "Mulai Misi Kata" }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Suku kata ju" }));
    await user.click(within(dialog).getByRole("button", { name: "Suku kata ba" }));
    await user.click(within(dialog).getByRole("button", { name: "Periksa" }));
    expect(within(dialog).getByText(/susunan ini masih salah ya/)).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Coba Lagi" }));
    await user.click(within(dialog).getByRole("button", { name: "Suku kata ci" }));
    await user.click(within(dialog).getByRole("button", { name: "Hapus Satu" }));
    await user.click(within(dialog).getByRole("button", { name: "Suku kata ba" }));
    await user.click(within(dialog).getByRole("button", { name: "Suku kata ju" }));
    await user.click(within(dialog).getByRole("button", { name: "Periksa" }));
    expect(within(dialog).getByText(/Keren banget!/)).toBeInTheDocument();
  });

  it("FR-06: kata sulit membuka arti; tombol Dengarkan Cerita & Mulai Misi Cerita tersedia", async () => {
    seedSession();
    const { user } = renderApp("/pos/kampung-cerita");
    await user.click(screen.getByRole("button", { name: /^sabun/ }));
    expect(screen.getByRole("dialog", { name: "Arti kata sabun" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Arti kata sabun" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Dengarkan Cerita" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Suara cerita belum bisa diputar");
    expect(screen.getAllByText(/Giliran membaca/).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Mulai Misi Cerita" })).toBeInTheDocument();
  });
});

describe("L-07 Pos 4, L-08 Sertifikat, L-09 Remedial", () => {
  const answerQuiz = async (user: ReturnType<typeof renderApp>["user"], wrong: string[] = []) => {
    for (const [index, question] of EVALUATION_QUIZ.entries()) {
      const group = screen.getByRole("group", { name: new RegExp(question.prompt.replace(/[?.]/g, "\\$&")) });
      const option = wrong.includes(question.id)
        ? question.options.find((o) => o.id !== question.correctOptionId)!
        : question.options.find((o) => o.id === question.correctOptionId)!;
      await user.click(within(group).getByRole("button", { name: option.label }));
      const isLast = index === EVALUATION_QUIZ.length - 1;
      await user.click(screen.getByRole("button", { name: isLast ? "Lanjut ke Perasaan" : "Soal Berikutnya" }));
    }
  };

  it("Kirim Cerita: urutan salah → coba lagi; urutan tepat → kuis terbuka", async () => {
    seedSession();
    const { user } = renderApp("/pos/puncak-tantangan");
    expect(screen.getByRole("tab", { name: /Misi 2/ })).toBeDisabled();
    for (const text of ["Ibu menyapu", "Dina bangun", "Dina membantu", "Dina mencuci"]) {
      await user.click(screen.getByRole("button", { name: new RegExp(text) }));
    }
    await user.click(screen.getByRole("button", { name: "Kirim Cerita" }));
    expect(screen.getByText(/cerita kalian masih salah atau belum pas/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Coba Lagi" }));
    for (const text of ["Dina bangun", "Dina mencuci", "Ibu menyapu", "Dina membantu"]) {
      await user.click(screen.getByRole("button", { name: new RegExp(text) }));
    }
    await user.click(screen.getByRole("button", { name: "Kirim Cerita" }));
    expect(screen.getByText(/Cerita kalian sudah tepat!/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Lanjut ke Kuis Evaluasi" }));
    expect(screen.getByRole("group", { name: /Mana huruf d/ })).toBeInTheDocument();
  });

  it("TC-012/L-09: skor < 70 membuka pop-up remedial dengan Ulang Kuis", async () => {
    seedSession({ retellDone: true });
    const { user } = renderApp("/pos/puncak-tantangan");
    await answerQuiz(user, ["e1", "e2"]);
    expect(screen.getByRole("button", { name: /Lihat Skor/ })).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: /Mulai Bisa/ }));
    expect(screen.getByText(/Sedikit latihan lagi/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Lihat Skor/ }));
    const dialog = screen.getByRole("dialog", { name: "Tetap semangat!" });
    expect(dialog).toHaveTextContent("SKOR KAMU: 60");
    await user.click(within(dialog).getByRole("button", { name: "Ulang Kuis" }));
    expect(readStored().progress?.evaluation).toEqual({ answers: {}, score: null });
  });

  it("TC-013/L-08: skor ≥ 70 membuka sertifikat dengan nama kelompok", async () => {
    seedSession({ retellDone: true });
    const { user } = renderApp("/pos/puncak-tantangan");
    await answerQuiz(user, ["e1"]);
    await user.click(screen.getByRole("radio", { name: /Senang & Lancar/ }));
    await user.click(screen.getByRole("button", { name: /Lihat Skor/ }));
    expect(screen.getByRole("region", { name: "Sertifikat Penghargaan" })).toHaveTextContent("Petualang Membaca Hebat");
    expect(screen.getByRole("region", { name: "Sertifikat Penghargaan" })).toHaveTextContent("Regu Pelangi");
    expect(screen.getByText(/SKOR KAMU:/)).toHaveTextContent("80");
    expect(screen.getByRole("button", { name: /Cetak Sertifikat/ })).toBeInTheDocument();
    const stored = readStored();
    expect(stored.progress?.evaluation.score).toBe(80);
    expect(stored.reflection?.feeling).toBe("happy");
    expect(stored.progress?.stations["puncak-tantangan"].completed).toBe(true);
  });

  it("sertifikat terkunci jika skor belum mencapai 70", () => {
    seedSession({ score: 40 });
    renderApp("/sertifikat");
    expect(screen.getByRole("heading", { name: "Sertifikat belum terbuka" })).toBeInTheDocument();
  });
});

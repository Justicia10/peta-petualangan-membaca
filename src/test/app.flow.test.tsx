import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { STORAGE_KEY } from "../services/storage";
import { readStored, renderApp, seedSession } from "./renderApp";

describe("Cover & kelompok", () => {
  it("FR-01: cover menampilkan judul, tombol Mulai, dan kontrol suara", async () => {
    const { user } = renderApp("/");
    expect(screen.getByRole("heading", { name: "Peta Petualangan Membaca" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Suara Efek/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Mulai" }));
    expect(screen.getByRole("heading", { name: "Identitas & Kelompok" })).toBeInTheDocument();
  });

  it("TC-001/TC-002/TC-003: validasi ramah tampil dan sesi tidak dimulai", async () => {
    const { user } = renderApp("/kelompok");
    await user.click(screen.getByRole("button", { name: "Lanjut ke Peta" }));
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Nama regu belum diisi");
    expect(alert).toHaveTextContent("4–5 anggota");
    expect(alert).toHaveTextContent("Pilih ketua");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("TC-004: sesi valid tersimpan dan peta terbuka; urutan membaca dapat diubah", async () => {
    const { user } = renderApp("/kelompok");
    await user.type(screen.getByLabelText("Nama regu"), "Pelangi");
    for (const [index, name] of ["Ani", "Budi", "Citra", "Dodi"].entries()) {
      await user.type(screen.getByRole("textbox", { name: new RegExp(`^Anggota ${index + 1}`) }), name);
    }
    await user.click(screen.getByRole("button", { name: "Turunkan urutan anggota 1" }));
    await user.click(screen.getByRole("radio", { name: "Pilih Citra sebagai ketua" }));
    await user.click(screen.getByRole("button", { name: "Lanjut ke Peta" }));

    expect(screen.getByRole("heading", { name: /Peta Utama/ })).toBeInTheDocument();
    const stored = readStored();
    expect(stored.activeSession?.groupName).toBe("Pelangi");
    expect(stored.activeSession?.leader).toBe("Citra");
    expect(stored.activeSession?.readingOrder).toEqual(["Budi", "Ani", "Citra", "Dodi"]);
  });

  it("halaman pos tanpa sesi diarahkan ke formulir kelompok", () => {
    renderApp("/pos/gerbang-huruf");
    expect(screen.getByRole("heading", { name: "Identitas & Kelompok" })).toBeInTheDocument();
  });
});

describe("Peta", () => {
  it("TC-005: keempat pos tampil dan dapat dibuka", async () => {
    seedSession();
    const { user } = renderApp("/peta");
    const map = screen.getByRole("navigation", { name: "Peta empat pos" });
    const links = within(map).getAllByRole("link");
    expect(links).toHaveLength(4);
    expect(links[0]).toHaveAccessibleName(/Pos 1.*Belum dimulai.*Disarankan/);
    await user.click(within(map).getByRole("link", { name: /Pos 3/ }));
    expect(screen.getByRole("heading", { name: /Kampung Kata/ })).toBeInTheDocument();
  });

  it("TC-015: sesi dipulihkan setelah muat ulang dan tombol Lanjutkan Sesi tersedia", () => {
    seedSession();
    renderApp("/");
    expect(screen.getByRole("button", { name: "Lanjutkan Sesi" })).toBeInTheDocument();
    expect(screen.getByText(/Regu Pelangi/)).toBeInTheDocument();
  });

  it("TC-016: mulai kelompok baru meminta konfirmasi lalu menghapus sesi lama", async () => {
    seedSession({ completeAll: true });
    const { user } = renderApp("/");
    await user.click(screen.getByRole("button", { name: "Mulai Kelompok Baru" }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Batal" }));
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBeNull();
    await user.click(screen.getByRole("button", { name: "Mulai Kelompok Baru" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Ya, Mulai Baru" }));
    expect(screen.getByRole("heading", { name: "Identitas & Kelompok" })).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("TC-017: JSON rusak tidak membuat crash dan pesan ramah tampil", () => {
    window.localStorage.setItem(STORAGE_KEY, "{rusak");
    renderApp("/");
    expect(screen.getByRole("button", { name: "Mulai" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(/rusak/);
  });
});

describe("Pos 1", () => {
  it("TC-006/TC-018: kartu huruf merespons, audio tersedia, gagal putar ditangani ramah", async () => {
    seedSession();
    const { user, manager } = renderApp("/pos/gerbang-huruf");
    await user.click(screen.getByRole("button", { name: "Kartu huruf q" }));
    expect(screen.getByRole("button", { name: /^Kartu huruf q/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/perut bulat di kiri atas/)).toBeInTheDocument();
    expect(manager.getState().currentSrc).toMatch(/audio\/letters\/q\.mp3$/);
    // Di jsdom elemen audio tidak tersedia → diperlakukan seperti file gagal dimuat.
    await user.click(screen.getByRole("button", { name: "Dengar bunyi huruf q" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Suara belum bisa diputar");
    expect(screen.queryByText("Audio belum tersedia")).toBeNull();
  });

  it("membuka keenam kartu fokus menyelesaikan aktivitas kenali huruf", async () => {
    seedSession();
    const { user } = renderApp("/pos/gerbang-huruf");
    for (const id of ["b", "d", "p", "q", "ng", "ny"]) {
      await user.click(screen.getByRole("button", { name: new RegExp(`^Kartu huruf ${id}`) }));
    }
    expect(readStored().progress?.stations["gerbang-huruf"].completedActivityIds).toContain("s1-kenali-huruf");
  });

  it("TC-007/TC-008/TC-011: kuis memberi umpan balik, bisa coba lagi, dan pos selesai", async () => {
    seedSession();
    const { user } = renderApp("/pos/gerbang-huruf");
    for (const id of ["b", "d", "p", "q", "ng", "ny"]) {
      await user.click(screen.getByRole("button", { name: new RegExp(`^Kartu huruf ${id}`) }));
    }
    await user.click(screen.getByRole("button", { name: "Mulai Latihan Bunyi" }));
    const dialog = screen.getByRole("dialog");

    await user.click(within(dialog).getByRole("button", { name: "d" }));
    expect(within(dialog).getByText("Coba lagi")).toBeInTheDocument();
    expect(within(dialog).getByText(/Petunjuk:/)).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Coba Lagi" }));

    const answers = ["b", "d", "p", "q", "a", "ng", "ny"];
    for (const [index, answer] of answers.entries()) {
      await user.click(within(dialog).getByRole("button", { name: answer }));
      expect(within(dialog).getByText("Benar!")).toBeInTheDocument();
      await user.click(
        within(dialog).getByRole("button", { name: index === answers.length - 1 ? "Selesai" : "Soal Berikutnya" }),
      );
    }
    expect(within(dialog).getByText("Latihan selesai!")).toBeInTheDocument();
    const station = readStored().progress?.stations["gerbang-huruf"];
    expect(station?.completed).toBe(true);
    expect(station?.attempts).toBe(1);
  });
});

describe("Pos 2", () => {
  it("TC-009: merangkai suku kata dengan klik, hapus, dan periksa", async () => {
    seedSession();
    const { user } = renderApp("/pos/hutan-suku-kata");
    await user.click(screen.getByRole("button", { name: "Suku kata ju" }));
    await user.click(screen.getByRole("button", { name: "Suku kata ba" }));
    await user.click(screen.getByRole("button", { name: "Periksa" }));
    expect(screen.getByText(/Susunannya belum pas/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Coba Lagi" }));

    await user.click(screen.getByRole("button", { name: "Suku kata ci" }));
    await user.click(screen.getByRole("button", { name: "Hapus Satu" }));
    await user.click(screen.getByRole("button", { name: "Suku kata ba" }));
    await user.click(screen.getByRole("button", { name: "Suku kata ju" }));
    await user.click(screen.getByRole("button", { name: "Periksa" }));
    expect(screen.getByText(/ba-ju menjadi baju/)).toBeInTheDocument();
  });
});

describe("Pos 3", () => {
  it("FR-06: kata sulit membuka arti, audio cerita punya fallback, baca bergantian", async () => {
    seedSession();
    const { user } = renderApp("/pos/kampung-cerita");
    expect(screen.getByRole("img", { name: /Ilustrasi Dina/ })).toHaveAttribute("src", expect.stringMatching(/cerita-rumah-sehat\.svg$/));
    await user.click(screen.getByRole("button", { name: "Putar Cerita" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Suara cerita belum bisa diputar");
    await user.click(screen.getByRole("button", { name: /^sabun/ }));
    expect(screen.getByRole("dialog", { name: "Arti kata sabun" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Arti kata sabun" })).toBeNull();

    expect(screen.getAllByText("Ani").length).toBeGreaterThan(0);
    for (let i = 0; i < 4; i += 1) await user.click(screen.getByRole("button", { name: "Sudah dibaca" }));
    expect(screen.getByText("Dibaca Ani")).toBeInTheDocument();
    expect(screen.getByText("Dibaca Dodi")).toBeInTheDocument();
    expect(readStored().progress?.stations["kampung-cerita"].completedActivityIds).toContain("s3-baca-bergantian");
  });
});

describe("Pos 4, checkpoint, apresiasi, refleksi", () => {
  it("TC-012: checkpoint belum tuntas menampilkan penyemangat dan daftar misi", async () => {
    seedSession();
    const { user } = renderApp("/pos/puncak-tantangan");
    await user.click(screen.getByRole("button", { name: /Periksa Kesiapan/ }));
    const dialog = screen.getByRole("dialog", { name: "Sedikit lagi!" });
    expect(within(dialog).getByText(/Selesaikan semua soal Latihan Bunyi/)).toBeInTheDocument();
    expect(readStored()?.progress?.checkpointPassed ?? false).toBe(false);
  });

  it("FR-07: perasaan memberi pesan sesuai pilihan; misi menulis divalidasi", async () => {
    seedSession();
    const { user } = renderApp("/pos/puncak-tantangan");
    await user.click(screen.getByRole("radio", { name: /Masih Bingung/ }));
    expect(screen.getByText(/Tidak apa-apa merasa bingung/)).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Menulis" }));
    await user.click(screen.getByRole("button", { name: "Simpan Tulisan" }));
    expect(screen.getByText("Tulis paling sedikit satu kata, ya.")).toBeInTheDocument();
    await user.type(screen.getByLabelText(/Tulis 1–2 kata/), "Aku cuci tangan.");
    await user.click(screen.getByRole("button", { name: "Simpan Tulisan" }));
    const stored = readStored();
    expect(stored.progress?.mission).toEqual({ mode: "write", text: "Aku cuci tangan." });
    expect(stored.reflection?.feeling).toBe("confused");
  });

  it("TC-013/TC-014: semua tuntas → apresiasi → jurnal tersimpan → selesai", async () => {
    seedSession({ completeAll: true });
    const { user } = renderApp("/pos/puncak-tantangan");
    await user.click(screen.getByRole("button", { name: /Periksa Kesiapan/ }));
    expect(screen.getByRole("heading", { name: "Kalian Hebat!" })).toBeInTheDocument();
    expect(screen.getByText("Misi Pengayaan")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Isi Jurnal Refleksi" }));
    await user.click(screen.getByRole("button", { name: /Simpan Jurnal/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("Pilih perasaan");

    await user.click(screen.getByRole("radio", { name: /Senang & Lancar/ }));
    await user.type(screen.getByLabelText(/paling kalian sukai/), "Merangkai suku kata");
    await user.click(screen.getByRole("checkbox", { name: /Kampung Cerita/ }));
    await user.type(screen.getByLabelText(/janji latihan/), "Membaca setiap hari");
    await user.click(screen.getByRole("button", { name: /Simpan Jurnal/ }));

    expect(screen.getByRole("heading", { name: "Petualangan Selesai!" })).toBeInTheDocument();
    const stored = readStored();
    expect(stored.reflection).toMatchObject({
      feeling: "happy",
      note: "Merangkai suku kata",
      practiceAreas: ["kampung-cerita"],
      commitment: "Membaca setiap hari",
    });
    expect(stored.progress?.journeyCompletedAt).toBeTruthy();
  });

  it("apresiasi terkunci sebelum checkpoint tuntas", () => {
    seedSession();
    renderApp("/apresiasi");
    expect(screen.getByRole("heading", { name: "Apresiasi belum terbuka" })).toBeInTheDocument();
  });
});

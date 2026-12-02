import { describe, expect, it } from "vitest";
import { filledMembers, hasErrors, validateIdentity } from "./groupValidation";

describe("validateIdentity (L-01)", () => {
  it("menerima nama siswa/kelompok tanpa anggota", () => {
    expect(hasErrors(validateIdentity("Regu Pelangi", []))).toBe(false);
  });

  it("TC-001: nama kosong ditolak dengan pesan ramah", () => {
    expect(validateIdentity("   ", []).name).toMatch(/belum tertulis/);
  });

  it("TC-002: anggota lebih dari 5 atau ganda ditolak", () => {
    expect(validateIdentity("Regu", ["A", "B", "C", "D", "E", "F"]).members).toBeDefined();
    expect(validateIdentity("Regu", ["Ani", "ani"]).members).toMatch(/sama/);
    expect(hasErrors(validateIdentity("Regu", ["Ani", "Budi", "", "Citra"]))).toBe(false);
  });

  it("filledMembers mengabaikan isian kosong", () => {
    expect(filledMembers([" Ani ", "", "Budi"])).toEqual(["Ani", "Budi"]);
  });
});

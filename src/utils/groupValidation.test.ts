import { describe, expect, it } from "vitest";
import { hasErrors, moveItem, syncReadingOrder, validateGroup } from "./groupValidation";

const valid = {
  groupName: "Pelangi",
  members: ["Ani", "Budi", "Citra", "Dodi"],
  leader: "Ani",
  readingOrder: ["Ani", "Budi", "Citra", "Dodi"],
};

describe("validateGroup", () => {
  it("menerima kelompok valid 4 anggota", () => {
    expect(hasErrors(validateGroup(valid))).toBe(false);
  });

  it("TC-001: nama regu kosong ditolak", () => {
    const errors = validateGroup({ ...valid, groupName: "   " });
    expect(errors.groupName).toMatch(/Nama regu/);
  });

  it("TC-002: anggota kurang dari 4 atau lebih dari 5 ditolak", () => {
    const three = ["Ani", "Budi", "Citra"];
    expect(validateGroup({ ...valid, members: three, readingOrder: three }).members).toBeDefined();
    const six = ["A", "B", "C", "D", "E", "F"];
    expect(validateGroup({ ...valid, members: six, readingOrder: six, leader: "A" }).members).toBeDefined();
    const five = ["A", "B", "C", "D", "E"];
    expect(hasErrors(validateGroup({ ...valid, members: five, readingOrder: five, leader: "A" }))).toBe(false);
  });

  it("TC-003: ketua yang bukan anggota ditolak", () => {
    expect(validateGroup({ ...valid, leader: "Eko" }).leader).toMatch(/anggota/);
    expect(validateGroup({ ...valid, leader: "" }).leader).toBeDefined();
  });

  it("menolak nama anggota ganda", () => {
    const members = ["Ani", "ani", "Citra", "Dodi"];
    expect(validateGroup({ ...valid, members, readingOrder: members }).memberFields).toBeDefined();
  });

  it("urutan membaca harus berisi semua anggota", () => {
    expect(validateGroup({ ...valid, readingOrder: ["Ani", "Budi"] }).readingOrder).toBeDefined();
  });
});

describe("helper urutan", () => {
  it("moveItem menukar posisi", () => {
    expect(moveItem(["a", "b", "c"], 0, 1)).toEqual(["b", "a", "c"]);
    expect(moveItem(["a", "b"], 0, -1)).toEqual(["a", "b"]);
  });

  it("syncReadingOrder mempertahankan urutan lama dan menambah anggota baru", () => {
    expect(syncReadingOrder(["Budi", "Ani"], ["Ani", "Budi", "Citra"])).toEqual(["Budi", "Ani", "Citra"]);
  });
});

export const MAX_MEMBERS = 5;
export const MAX_NAME_LENGTH = 40;
export const MAX_MEMBER_NAME_LENGTH = 20;

export const normalizeName = (value: string) => value.trim().replace(/\s+/g, " ");

/** Anggota yang sudah diisi (nama kosong diabaikan). */
export function filledMembers(members: string[]): string[] {
  return members.map(normalizeName).filter((name) => name.length > 0);
}

export interface IdentityErrors {
  name?: string;
  members?: string;
}

/**
 * L-01: Nama siswa/kelompok wajib diisi. Anggota opsional (untuk giliran membaca),
 * maksimal 5 dan tidak boleh ganda.
 */
export function validateIdentity(name: string, members: string[]): IdentityErrors {
  const errors: IdentityErrors = {};
  const cleanName = normalizeName(name);
  if (!cleanName) errors.name = "Ups, nama kalian belum tertulis nih! Yuk tulis dulu nama kalian atau nama kelompok ya.";
  else if (cleanName.length > MAX_NAME_LENGTH) errors.name = "Namanya terlalu panjang. Pilih nama yang lebih singkat, ya.";

  const filled = filledMembers(members);
  const lower = filled.map((member) => member.toLocaleLowerCase("id"));
  if (filled.length > MAX_MEMBERS) errors.members = `Anggota paling banyak ${MAX_MEMBERS} orang.`;
  else if (new Set(lower).size !== lower.length) errors.members = "Ada nama anggota yang sama. Tambahkan inisial agar berbeda.";
  else if (filled.some((member) => member.length > MAX_MEMBER_NAME_LENGTH))
    errors.members = "Cukup tulis nama panggilan yang pendek, ya.";
  return errors;
}

export const hasErrors = (errors: IdentityErrors) => Boolean(errors.name || errors.members);

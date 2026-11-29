export const MIN_MEMBERS = 4;
export const MAX_MEMBERS = 5;
export const MAX_NAME_LENGTH = 20;

export interface GroupFormInput {
  groupName: string;
  members: string[];
  leader: string;
  readingOrder: string[];
}

export interface GroupFormErrors {
  groupName?: string;
  members?: string;
  memberFields?: Record<number, string>;
  leader?: string;
  readingOrder?: string;
}

export const normalizeName = (value: string) => value.trim().replace(/\s+/g, " ");

/** Anggota yang sudah diisi (nama kosong diabaikan). */
export function filledMembers(members: string[]): string[] {
  return members.map(normalizeName).filter((name) => name.length > 0);
}

export function validateGroup(input: GroupFormInput): GroupFormErrors {
  const errors: GroupFormErrors = {};
  const groupName = normalizeName(input.groupName);
  const members = filledMembers(input.members);

  if (!groupName) {
    errors.groupName = "Nama regu belum diisi. Ayo beri nama regu kalian!";
  } else if (groupName.length > MAX_NAME_LENGTH * 2) {
    errors.groupName = "Nama regu terlalu panjang. Pilih nama yang lebih singkat, ya.";
  }

  if (members.length < MIN_MEMBERS || members.length > MAX_MEMBERS) {
    errors.members = `Satu kelompok terdiri dari ${MIN_MEMBERS}–${MAX_MEMBERS} anggota. Sekarang ada ${members.length}.`;
  }

  const memberFields: Record<number, string> = {};
  const seen = new Map<string, number>();
  input.members.forEach((raw, index) => {
    const name = normalizeName(raw);
    if (!name) return;
    if (name.length > MAX_NAME_LENGTH) {
      memberFields[index] = "Cukup tulis nama panggilan yang pendek, ya.";
      return;
    }
    const key = name.toLocaleLowerCase("id");
    if (seen.has(key)) {
      memberFields[index] = "Nama ini sudah ada. Tambahkan inisial agar berbeda.";
    }
    seen.set(key, index);
  });
  if (Object.keys(memberFields).length > 0) errors.memberFields = memberFields;

  const leader = normalizeName(input.leader);
  if (!leader) {
    errors.leader = "Pilih ketua dari anggota kelompok.";
  } else if (!members.includes(leader)) {
    errors.leader = "Ketua harus salah satu anggota kelompok.";
  }

  const order = input.readingOrder.map(normalizeName);
  const sameMembers =
    order.length === members.length &&
    [...order].sort().join("|") === [...members].sort().join("|");
  if (!errors.members && !sameMembers) {
    errors.readingOrder = "Urutan membaca harus berisi semua anggota.";
  }

  return errors;
}

export function hasErrors(errors: GroupFormErrors): boolean {
  return Boolean(
    errors.groupName || errors.members || errors.leader || errors.readingOrder || errors.memberFields,
  );
}

/** Menyelaraskan urutan membaca dengan daftar anggota terbaru, mempertahankan urutan lama. */
export function syncReadingOrder(previousOrder: string[], members: string[]): string[] {
  const current = filledMembers(members);
  const kept = previousOrder.filter((name) => current.includes(name));
  const added = current.filter((name) => !kept.includes(name));
  return [...kept, ...added];
}

export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length || from === to) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

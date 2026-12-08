export const ROUTES = {
  cover: "/",
  map: "/peta",
  guide: "/panduan",
  station: (slug: string) => `/pos/${slug}`,
  certificate: "/sertifikat",
  /** Rute lama "Tentang Pengembang", kini dialihkan ke tab Profil. */
  developer: "/pengembang",
  profile: "/panduan?tab=profil",
} as const;

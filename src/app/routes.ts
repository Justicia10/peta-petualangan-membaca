export const ROUTES = {
  cover: "/",
  map: "/peta",
  guide: "/panduan",
  station: (slug: string) => `/pos/${slug}`,
  certificate: "/sertifikat",
  developer: "/pengembang",
} as const;

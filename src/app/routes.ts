export const ROUTES = {
  cover: "/",
  group: "/kelompok",
  map: "/peta",
  station: (slug: string) => `/pos/${slug}`,
  appreciation: "/apresiasi",
  reflection: "/refleksi",
  finish: "/selesai",
} as const;

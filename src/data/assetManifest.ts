/**
 * Daftar terpusat aset gambar dan audio (file ada di folder `public/`).
 *
 * Audio dibuat dengan `scripts/generate-audio.py` (suara Indonesia id-ID-GadisNeural),
 * ilustrasi dengan `scripts/make-illustrations.mjs`. Sebuah aset hanya dipakai jika path-nya
 * tercantum di `AVAILABLE_ASSETS`, sehingga aplikasi tidak pernah menampilkan tombol audio
 * palsu. Uji `assetManifest.test.ts` memastikan setiap path di sini benar-benar ada.
 */
const LETTER_IDS = ["a", "i", "u", "e", "o", "b", "d", "p", "q", "ng", "ny"];
const SYLLABLES = ["ba", "ju", "cu", "ci", "nga", "ji", "nya", "pu", "se", "hat"];
const WORDS = ["baju", "cuci", "ngaji", "nyapu", "sehat"];
const VOCABULARY = ["sabun", "halaman", "membantu"];
const FEELING_IDS = ["happy", "learning", "confused"];
const STORY_IDS = ["cerita-rumah-sehat"];

function resolve(path: string, available: ReadonlySet<string>): string | undefined {
  if (!available.has(path)) return undefined;
  return `${import.meta.env.BASE_URL}${path}`;
}

export function audioAsset(path: string): string | undefined {
  return resolve(path, AVAILABLE_ASSETS);
}

export function imageAsset(path: string): string | undefined {
  return resolve(path, AVAILABLE_ASSETS);
}

/** Path rencana, dipakai juga oleh dokumentasi dan pengujian. */
export const PLANNED_AUDIO = {
  opening: {
    greeting: "audio/opening/sapaan-pembuka.mp3",
    start: "audio/opening/ayo-kita-mulai.mp3",
    groupGuide: "audio/opening/panduan-kelompok.mp3",
    mapGuide: "audio/opening/arahan-peta.mp3",
  },
  feedback: {
    correct: "audio/feedback/pujian.mp3",
    incorrect: "audio/feedback/penyemangat.mp3",
  },
  letter: (id: string) => `audio/letters/${id}.mp3`,
  syllable: (syllable: string) => `audio/syllables/${syllable}.mp3`,
  word: (word: string) => `audio/syllables/kata-${word}.mp3`,
  story: (id: string) => `audio/stories/${id}.mp3`,
  feeling: (id: string) => `audio/feedback/perasaan-${id}.mp3`,
} as const;

export const PLANNED_IMAGES = {
  word: (word: string) => `assets/learning/kata-${word}.svg`,
  story: (id: string) => `assets/learning/${id}.svg`,
  vocabulary: (word: string) => `assets/learning/kosakata-${word}.svg`,
} as const;

export const AVAILABLE_ASSETS: ReadonlySet<string> = new Set<string>([
  ...Object.values(PLANNED_AUDIO.opening),
  ...Object.values(PLANNED_AUDIO.feedback),
  ...LETTER_IDS.map(PLANNED_AUDIO.letter),
  ...SYLLABLES.map(PLANNED_AUDIO.syllable),
  ...WORDS.map(PLANNED_AUDIO.word),
  ...STORY_IDS.map(PLANNED_AUDIO.story),
  ...FEELING_IDS.map(PLANNED_AUDIO.feeling),
  ...WORDS.map(PLANNED_IMAGES.word),
  ...STORY_IDS.map(PLANNED_IMAGES.story),
  ...VOCABULARY.map(PLANNED_IMAGES.vocabulary),
]);

export const FEEDBACK_AUDIO = {
  correct: audioAsset(PLANNED_AUDIO.feedback.correct),
  incorrect: audioAsset(PLANNED_AUDIO.feedback.incorrect),
};

export const OPENING_AUDIO = {
  greeting: audioAsset(PLANNED_AUDIO.opening.greeting),
  start: audioAsset(PLANNED_AUDIO.opening.start),
  groupGuide: audioAsset(PLANNED_AUDIO.opening.groupGuide),
  mapGuide: audioAsset(PLANNED_AUDIO.opening.mapGuide),
};

"""
Membuat seluruh audio berbahasa Indonesia untuk Peta Petualangan Membaca.

Suara pemandu, narasi cerita, dan umpan balik: en-US-EmmaMultilingualNeural ("Emma ceria",
dipilih pemilik) yang berbicara Bahasa Indonesia, nada sedikit dinaikkan.
Pelafalan huruf, suku kata, dan kata: id-ID-GadisNeural (penutur asli Indonesia) agar bunyi
pendek seperti "ba", "ju", "hat" tidak terbaca berlogat Inggris.
Naskah pemandu dibaca dari src/data/narration.json (sumber yang sama dengan teks di layar).
Hanya teks materi yang dikirim ke layanan TTS (tidak ada data siswa).
File hasil disimpan di public/audio/ sehingga aplikasi tetap berjalan offline.

Pemakaian:
    python -m pip install edge-tts
    python scripts/generate-audio.py            # buat file yang belum ada
    python scripts/generate-audio.py --force    # buat ulang semua
"""

import asyncio
import json
import pathlib
import sys

import edge_tts

ROOT_DIR = pathlib.Path(__file__).resolve().parent.parent
AUDIO = ROOT_DIR / "public" / "audio"
NARRATION = json.loads((ROOT_DIR / "src" / "data" / "narration.json").read_text(encoding="utf-8"))

GUIDE_VOICE = ("en-US-EmmaMultilingualNeural", "+30Hz")
PRONUNCIATION_VOICE = ("id-ID-GadisNeural", "+20Hz")
NORMAL = "+0%"
SLOW = "-20%"

# Nama huruf ditulis sesuai lafal Indonesia agar mesin suara membacanya dengan benar.
LETTERS = {
    "a": "a.",
    "i": "i.",
    "u": "u.",
    "e": "e.",
    "o": "o.",
    "b": "Huruf be. Bunyinya, ba. Seperti ba, pada kata baju.",
    "d": "Huruf de. Perutnya di kiri bawah. Bunyinya, da.",
    "p": "Huruf pe. Tangkainya turun ke bawah. Bunyinya, pa.",
    "q": "Huruf ki. Tangkainya turun dengan lengkungan berlawanan.",
    "ng": "Bunyi nga. Seperti pada kata, ngaji.",
    "ny": "Bunyi nya. Seperti pada kata, nyapu.",
}

SYLLABLES = ["ba", "ju", "cu", "ci", "nga", "ji", "nya", "pu", "se", "hat"]

WORDS = {
    "baju": "ba... ju... baju!",
    "cuci": "cu... ci... cuci!",
    "ngaji": "nga... ji... ngaji!",
    "nyapu": "nya... pu... nyapu!",
    "sehat": "se... hat... sehat!",
}

CLIPS: dict[str, tuple[str, str, tuple[str, str]]] = {
    "stories/cerita-rumah-sehat.mp3": (
        "Rumah Sehat Dina. "
        "Pagi ini Dina bangun lebih awal. "
        "Dina mencuci tangan dengan sabun. "
        "Ibu menyapu halaman rumah. "
        "Dina membantu ibu agar rumah tetap sehat.",
        "-10%",
        GUIDE_VOICE,
    ),
    "feedback/benar.mp3": ("Hore, benar!", NORMAL, GUIDE_VOICE),
    "feedback/coba-lagi.mp3": ("Ayo coba lagi!", NORMAL, GUIDE_VOICE),
}

for key, entry in NARRATION.items():
    CLIPS[f"guide/{key}.mp3"] = (entry.get("speech", entry["text"]), NORMAL, GUIDE_VOICE)
for letter, text in LETTERS.items():
    CLIPS[f"letters/{letter}.mp3"] = (text, SLOW if len(text) < 4 else NORMAL, PRONUNCIATION_VOICE)
for syllable in SYLLABLES:
    CLIPS[f"syllables/{syllable}.mp3"] = (f"{syllable}.", SLOW, PRONUNCIATION_VOICE)
for word, text in WORDS.items():
    CLIPS[f"syllables/kata-{word}.mp3"] = (text, SLOW, PRONUNCIATION_VOICE)


async def main(force: bool) -> None:
    made = 0
    for rel, (text, rate, (voice, pitch)) in CLIPS.items():
        target = AUDIO / rel
        if target.exists() and not force:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(target))
        made += 1
        print(f"ok  {rel}")
    print(f"selesai: {made} file dibuat, total {len(CLIPS)} klip")


if __name__ == "__main__":
    asyncio.run(main("--force" in sys.argv))

"""
Membuat seluruh audio berbahasa Indonesia untuk Peta Petualangan Membaca.

Suara: Microsoft Neural TTS id-ID-GadisNeural (melalui paket `edge-tts`).
Hanya teks materi yang dikirim ke layanan TTS (tidak ada data siswa).
File hasil disimpan di public/audio/ sehingga aplikasi tetap berjalan offline.

Pemakaian:
    python -m pip install edge-tts
    python scripts/generate-audio.py            # buat file yang belum ada
    python scripts/generate-audio.py --force    # buat ulang semua
"""

import asyncio
import pathlib
import sys

import edge_tts

VOICE = "id-ID-GadisNeural"
ROOT = pathlib.Path(__file__).resolve().parent.parent / "public" / "audio"

NORMAL = "-10%"  # sedikit lebih lambat agar jelas untuk anak kelas II
SLOW = "-25%"

# Nama huruf ditulis sesuai lafal Indonesia agar mesin suara membacanya dengan benar.
LETTERS = {
    "a": "a.",
    "i": "i.",
    "u": "u.",
    "e": "e.",
    "o": "o.",
    "b": "Huruf be. Bunyinya, ba. Seperti ba, pada kata baju.",
    "d": "Huruf de. Bunyinya, da. Seperti da, pada kata dadu.",
    "p": "Huruf pe. Bunyinya, pa. Seperti pu, pada kata nyapu.",
    "q": "Huruf ki. Perutnya di kiri, tongkatnya turun ke bawah.",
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

CLIPS = {
    "opening/sapaan-pembuka.mp3": (
        "Halo, teman-teman! Selamat datang di Peta Petualangan Membaca. "
        "Hari ini kita akan berpetualang bersama kelompok. Siap?",
        NORMAL,
    ),
    "opening/ayo-kita-mulai.mp3": ("Ayo kita mulai!", "+0%"),
    "opening/panduan-kelompok.mp3": (
        "Ayo duduk bersama kelompokmu! Tentukan nama regu, ketua, dan giliran membaca ya. "
        "Duduk berdekatan agar semua bisa melihat layar. Bergantian memegang mouse dan membaca. "
        "Putuskan jawaban bersama-sama. Saling menyimak dan membantu teman.",
        NORMAL,
    ),
    "opening/arahan-peta.mp3": (
        "Pilih pos petualanganmu. Satu, Gerbang Huruf. Dua, Hutan Suku Kata. "
        "Tiga, Kampung Cerita. Empat, Puncak Tantangan. Mulailah dari pos yang diberi tanda, ya!",
        NORMAL,
    ),
    "feedback/pujian.mp3": ("Hebat! Jawaban kalian benar!", "+0%"),
    "feedback/penyemangat.mp3": ("Hampir! Ayo coba lagi, kalian pasti bisa!", "+0%"),
    "feedback/perasaan-happy.mp3": (
        "Wah, hebat sekali! Kalian membaca dengan lancar. Terus semangat, ya!",
        NORMAL,
    ),
    "feedback/perasaan-learning.mp3": (
        "Bagus! Kalian sudah mulai bisa. Sedikit latihan lagi pasti makin lancar.",
        NORMAL,
    ),
    "feedback/perasaan-confused.mp3": (
        "Tidak apa-apa merasa bingung. Itu tanda kalian sedang belajar. "
        "Ayo minta bantuan guru dan coba lagi bersama!",
        NORMAL,
    ),
    "stories/cerita-rumah-sehat.mp3": (
        "Rumah Sehat Dina. "
        "Pagi ini Dina bangun lebih awal. "
        "Dina mencuci tangan dengan sabun. "
        "Ibu menyapu halaman rumah. "
        "Dina membantu ibu agar rumah tetap sehat.",
        "-15%",
    ),
}

for letter, text in LETTERS.items():
    CLIPS[f"letters/{letter}.mp3"] = (text, SLOW if len(text) < 4 else NORMAL)
for syllable in SYLLABLES:
    CLIPS[f"syllables/{syllable}.mp3"] = (f"{syllable}.", SLOW)
for word, text in WORDS.items():
    CLIPS[f"syllables/kata-{word}.mp3"] = (text, SLOW)


async def main(force: bool) -> None:
    made = 0
    for rel, (text, rate) in CLIPS.items():
        target = ROOT / rel
        if target.exists() and not force:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        await edge_tts.Communicate(text, VOICE, rate=rate).save(str(target))
        made += 1
        print(f"ok  {rel}")
    print(f"selesai: {made} file dibuat, total {len(CLIPS)} klip")


if __name__ == "__main__":
    asyncio.run(main("--force" in sys.argv))

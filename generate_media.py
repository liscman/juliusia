import json
from pathlib import Path
from urllib.parse import quote

ROOT_DIR = Path(__file__).resolve().parent
AUDIO_DIR = ROOT_DIR / "assets" / "audio"
IMAGES_DIR = ROOT_DIR / "assets" / "images"
OUTPUT_FILE = ROOT_DIR / "js" / "media.js"

AUDIO_EXTS = {".mp3", ".m4a", ".ogg", ".wav"}
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


def get_playlist() -> list[dict[str, str]]:
    if not AUDIO_DIR.is_dir():
        return []

    files = sorted(
        (p for p in AUDIO_DIR.iterdir() if p.is_file() and p.suffix.lower() in AUDIO_EXTS),
        key=lambda p: p.name.lower(),
    )

    return [
        {
            "title": p.stem,
            "src": f"assets/audio/{quote(p.name)}",
        }
        for p in files
    ]


def get_images_by_memory() -> dict[str, list[str]]:
    result: dict[str, list[str]] = {}
    if not IMAGES_DIR.is_dir():
        return result

    subdirs = sorted(
        (d for d in IMAGES_DIR.iterdir() if d.is_dir()),
        key=lambda d: d.name.lower(),
    )

    for sub in subdirs:
        memory_id = sub.name
        files = sorted(
            (p for p in sub.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTS),
            key=lambda p: p.name.lower(),
        )
        result[memory_id] = [
            f"assets/images/{quote(memory_id)}/{quote(p.name)}"
            for p in files
        ]

    return result


def main() -> None:
    playlist = get_playlist()
    images_by_memory = get_images_by_memory()

    content = (
        "// Plik generowany automatycznie przez: python3 generate_media.py\n"
        f"const playlist = {json.dumps(playlist, ensure_ascii=False, indent=2)};\n\n"
        f"const imagesByMemory = {json.dumps(images_by_memory, ensure_ascii=False, indent=2)};\n"
    )

    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_FILE.write_text(content, encoding="utf-8")
    print(
        f"Wygenerowano js/media.js — utworów: {len(playlist)}, "
        f"folderów ze zdjęciami: {len(images_by_memory)}"
    )


if __name__ == "__main__":
    main()
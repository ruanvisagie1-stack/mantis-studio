"""Export the intro loader stills for the web.

Reads the full-size Nano Banana stills from loader-src/ (git-ignored,
4096px PNGs on pure black) and writes small square WebPs to
public/loader/, keeping the numbered file names so the loader plays
them in order.

Run: python3 scripts/prepare_loader_images.py
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE_DIR = ROOT / "loader-src"
OUTPUT_DIR = ROOT / "public" / "loader"

# Reason: the loader shows each still at up to 180 CSS px; 480px covers
# that at 2.5x device pixel ratio while keeping each file small.
OUTPUT_SIZE = 480
WEBP_QUALITY = 82


def export_still(source: Path, output_dir: Path) -> Path:
    """
    Resize one source still to a square WebP.

    Args:
        source (Path): Full-size PNG from loader-src/.
        output_dir (Path): Folder the WebP is written to.

    Returns:
        Path: The written WebP file.
    """
    target = output_dir / f"{source.stem}.webp"
    with Image.open(source) as image:
        still = image.convert("RGB").resize(
            (OUTPUT_SIZE, OUTPUT_SIZE), Image.Resampling.LANCZOS
        )
        still.save(target, "WEBP", quality=WEBP_QUALITY, method=6)
    return target


def main() -> None:
    """Export every PNG in loader-src/ and report the file sizes."""
    sources = sorted(SOURCE_DIR.glob("*.png"))
    if not sources:
        raise SystemExit(f"No PNGs found in {SOURCE_DIR}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for source in sources:
        target = export_still(source, OUTPUT_DIR)
        print(f"{target.relative_to(ROOT)}  {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()

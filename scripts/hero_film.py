"""
Generate the hero film's 13 video clips with Seedance 2.0 on the Higgsfield API.

The stills are made by hand in Nano Banana Pro on higgsfield.ai (the API has
no Nano Banana Pro) and dropped into hero-film/stills/ as shot1..shot12
(.png / .jpg / .webp). Clip prompts are read straight from
docs/hero-film-prompts.md, so that file stays the single source of truth.

Credentials come from HF_API_KEY_ID / HF_API_KEY_SECRET in .env.local and
are only ever sent to api.higgsfield.ai (never printed or logged).

Usage (from the mantis-studio folder):
    python3 scripts/hero_film.py estimate           # prices only, no charge
    python3 scripts/hero_film.py run 1 2 3          # generate those shots
    python3 scripts/hero_film.py run all            # generate all 13

Nothing is generated without the `run` command, and `run` always prints
the estimate and asks for a typed "yes" first.
"""

import json
import random
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Dict, List, Optional

ROOT = Path(__file__).resolve().parent.parent
STILLS = ROOT / "hero-film" / "stills"
CLIPS = ROOT / "hero-film" / "clips"
PROMPTS_DOC = ROOT / "docs" / "hero-film-prompts.md"

API = "https://api.higgsfield.ai"
MODEL = "bytedance/seedance-2.0/image-to-video"
# Reason: 1080p because the clip fills a full-screen hero; audio off
# because the hero autoplays muted, and audio would only add cost.
CLIP_SETTINGS = {"duration": 5, "resolution": "1080p", "generate_audio": False}

# Which still starts each clip; shot 13 starts on the shot 12 still and ends
# on a pure black frame (the push into the spark).
START_STILL = {**{n: n for n in range(1, 13)}, 13: 12}
BLACK_END_SHOTS = {13}

TERMINAL = {"completed", "failed", "nsfw", "canceled"}
# Reason: Cloudflare in front of the API rejects Python's default
# "Python-urllib" user agent (HTTP 403, error code 1010).
USER_AGENT = "mantis-studio-hero-film/1.0"
POLL_TIMEOUT_S = 20 * 60


# macOS Keychain items (generic passwords) checked when .env.local lacks a key.
KEYCHAIN_SERVICES = {"HF_API_KEY_ID": "higgsfield-api-key-id", "HF_API_KEY_SECRET": "higgsfield-api-key-secret"}


def from_keychain(service: str) -> Optional[str]:
    """
    Read a generic password from the macOS Keychain.

    Args:
        service (str): Keychain service name.

    Returns:
        str | None: The stored value, or None if there is no such item.
    """
    import subprocess

    result = subprocess.run(["security", "find-generic-password", "-s", service, "-w"], capture_output=True, text=True)
    if result.returncode != 0:
        return None
    return result.stdout.strip() or None


def load_credentials() -> str:
    """
    Read the Higgsfield key ID and secret from .env.local, falling back to
    the macOS Keychain (services higgsfield-api-key-id / -secret).

    Returns:
        str: The Authorization header value.
    """
    env: Dict[str, str] = {}
    env_file = ROOT / ".env.local"
    if env_file.exists():
        for line in env_file.read_text().splitlines():
            m = re.match(r"\s*(?:export\s+)?(HF_API_KEY_ID|HF_API_KEY_SECRET)\s*=\s*[\"']?([^\"'\s]+)", line)
            if m:
                env[m.group(1)] = m.group(2)
    for name, service in KEYCHAIN_SERVICES.items():
        if name not in env:
            value = from_keychain(service)
            if value:
                env[name] = value
    missing = set(KEYCHAIN_SERVICES) - set(env)
    if missing:
        sys.exit(
            "Missing Higgsfield credentials: add HF_API_KEY_ID / HF_API_KEY_SECRET to .env.local, "
            "or store them in the Keychain as higgsfield-api-key-id / higgsfield-api-key-secret."
        )
    key_id, secret = env["HF_API_KEY_ID"], env["HF_API_KEY_SECRET"]
    # Reason: the console also shows the credential as one "KEY_ID:SECRET"
    # string; if that was pasted as the secret, drop the repeated ID.
    if secret.startswith(key_id + ":"):
        secret = secret[len(key_id) + 1 :]
    return f"Key {key_id}:{secret}"


def clip_prompts() -> Dict[int, str]:
    """
    Pull each shot's clip prompt out of docs/hero-film-prompts.md.

    Returns:
        dict: Shot number to clip prompt.
    """
    text = PROMPTS_DOC.read_text()
    prompts = {}
    for m in re.finditer(r"## Shot (\d+):[^\n]*\n(.*?)(?=\n## |\Z)", text, re.S):
        clip = re.search(r"### Clip[^\n]*\n```\n(.*?)\n```", m.group(2), re.S)
        if clip:
            prompts[int(m.group(1))] = clip.group(1).strip()
    return prompts


def api(method: str, path_or_url: str, auth: str, body: Optional[dict] = None) -> dict:
    """
    Call the Higgsfield API and return the JSON response.

    Args:
        method (str): HTTP method.
        path_or_url (str): API path (e.g. "/estimate/...") or a full URL
            returned by the API (status URLs).
        auth (str): Authorization header value.
        body (dict | None): JSON body.

    Returns:
        dict: Parsed JSON response.
    """
    url = path_or_url if path_or_url.startswith("https://") else API + path_or_url
    if not url.startswith(API):
        raise ValueError(f"Refusing to send credentials to {url}")
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={"Authorization": auth, "Content-Type": "application/json", "User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read().decode()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method} {url.replace(API, '')} -> HTTP {e.code}: {e.read().decode()[:300]}") from None


def find_still(n: int) -> Path:
    """
    Locate stills/shot<n>.(png|jpg|jpeg|webp).

    Args:
        n (int): Still number.

    Returns:
        Path: The still's path.
    """
    for ext in ("png", "jpg", "jpeg", "webp"):
        p = STILLS / f"shot{n}.{ext}"
        if p.exists():
            return p
    sys.exit(f"Missing still: hero-film/stills/shot{n}.png (or .jpg / .webp)")


def upload(path: Path, auth: str) -> str:
    """
    Upload a local image through a presigned URL.

    Args:
        path (Path): Image file.
        auth (str): Authorization header value.

    Returns:
        str: Public URL usable as image_url.
    """
    ctype = {"png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "webp": "image/webp"}[path.suffix[1:].lower()]
    slot = api("POST", "/files/generate-upload-url", auth, {"content_type": ctype})
    # Presigned storage URL: send the returned headers only, never the API key.
    headers = {**slot.get("upload_headers", {"Content-Type": ctype}), "User-Agent": USER_AGENT}
    req = urllib.request.Request(slot["upload_url"], data=path.read_bytes(), method="PUT", headers=headers)
    with urllib.request.urlopen(req, timeout=300):
        pass
    return slot["public_url"]


def black_frame() -> Path:
    """
    Create (once) a pure black 1920x1080 PNG for shot 13's end frame.

    Returns:
        Path: The black frame's path.
    """
    p = STILLS / "black.png"
    if not p.exists():
        import struct
        import zlib
        w, h = 1920, 1080
        raw = b"".join(b"\x00" + b"\x00\x00\x00" * w for _ in range(h))
        def chunk(tag: bytes, data: bytes) -> bytes:
            return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
        p.write_bytes(png)
    return p


# Output frame size per resolution tier for a 16:9 clip.
FRAME = {"480p": (854, 480), "720p": (1280, 720), "1080p": (1920, 1080), "4k": (3840, 2160)}


def usd_from_estimate(est: dict) -> float:
    """
    Turn an estimate response into dollars.

    Seedance returns a token-metered description instead of a number:
    tokens = seconds x width x height x 24 fps / 1024, billed per 1,000
    tokens at the rate quoted for the resolution tier.

    Args:
        est (dict): The /estimate response.

    Returns:
        float: Estimated cost in USD (before any account discount).
    """
    if "usd" in est:
        return float(est["usd"])
    text = est.get("pricing_description", "")
    tier = "4K" if CLIP_SETTINGS["resolution"] == "4k" else r"480p/720p/1080p"
    m = re.search(tier + r" \$([\d.]+)", text)
    if not m:
        raise RuntimeError(f"Unrecognised pricing: {text[:200]}")
    width, height = FRAME[CLIP_SETTINGS["resolution"]]
    tokens = -(-CLIP_SETTINGS["duration"] * width * height * 24 // 1024)
    return tokens / 1000 * float(m.group(1))


def estimate(shots: List[int], auth: str) -> float:
    """
    Print the price of each clip and the total, without generating anything.

    Args:
        shots (list[int]): Shot numbers.
        auth (str): Authorization header value.

    Returns:
        float: Total in USD.
    """
    prompts = clip_prompts()
    total = 0.0
    for n in shots:
        body = {"prompt": prompts[n], "image_url": "https://example.com/still.jpg", **CLIP_SETTINGS}
        if n in BLACK_END_SHOTS:
            body["end_image_url"] = "https://example.com/black.png"
        est = api("POST", f"/estimate/{MODEL}", auth, body)
        usd = usd_from_estimate(est)
        total += usd
        print(f"  shot {n}: ${usd:.2f}")
    print(f"  total: ${total:.2f}")
    return total


def generate(n: int, auth: str) -> Path:
    """
    Upload the start (and end) frame, submit the clip, wait, and download it.

    Args:
        n (int): Shot number.
        auth (str): Authorization header value.

    Returns:
        Path: The downloaded MP4.
    """
    body = {"prompt": clip_prompts()[n], "image_url": upload(find_still(START_STILL[n]), auth), **CLIP_SETTINGS}
    if n in BLACK_END_SHOTS:
        body["end_image_url"] = upload(black_frame(), auth)
    sub = api("POST", f"/{MODEL}", auth, body)
    print(f"  shot {n}: submitted, request {sub['request_id']}")
    delay, started, res = 2.0, time.time(), sub
    while res.get("status") not in TERMINAL:
        if time.time() - started > POLL_TIMEOUT_S:
            raise RuntimeError(f"shot {n}: timed out (request {sub['request_id']})")
        time.sleep(delay + random.uniform(0, 0.5))
        delay = min(delay * 1.5, 10.0)
        res = api("GET", sub["status_url"], auth)
    if res["status"] != "completed":
        raise RuntimeError(f"shot {n}: {res['status']} {res.get('error', '')} (not charged)")
    out = CLIPS / f"shot{n}.mp4"
    dl = urllib.request.Request(res["video"]["url"], headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(dl, timeout=300) as r:
        out.write_bytes(r.read())
    print(f"  shot {n}: saved {out.relative_to(ROOT)}")
    return out


def main() -> None:
    """Parse the command line and run estimate / run."""
    if len(sys.argv) < 2 or sys.argv[1] not in ("estimate", "run"):
        sys.exit(__doc__)
    picked = sys.argv[2:] or ["all"]
    shots = list(range(1, len(START_STILL) + 1)) if picked == ["all"] else sorted({int(s) for s in picked})
    if not all(n in START_STILL for n in shots):
        sys.exit(f"Shots must be 1-{len(START_STILL)} (or 'all').")
    auth = load_credentials()
    STILLS.mkdir(parents=True, exist_ok=True)
    CLIPS.mkdir(parents=True, exist_ok=True)
    print(f"Seedance 2.0 image to video, {CLIP_SETTINGS['resolution']}, {CLIP_SETTINGS['duration']}s, no audio")
    total = estimate(shots, auth)
    if sys.argv[1] == "estimate":
        return
    for n in shots:
        find_still(START_STILL[n])
    if input(f"Generate shots {shots} for about ${total:.2f}? Type yes: ").strip().lower() != "yes":
        sys.exit("Cancelled, nothing generated.")
    for n in shots:
        try:
            generate(n, auth)
        except RuntimeError as e:
            print(f"  {e}")
            # Reason: an empty balance fails every later shot the same way;
            # stop instead of uploading stills for requests that can't run.
            if "not_enough_credits" in str(e):
                sys.exit("Stopped: the Higgsfield API balance is too low. Top up, then re-run the shots that are missing.")


if __name__ == "__main__":
    main()

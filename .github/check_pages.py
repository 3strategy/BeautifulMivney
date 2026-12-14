"""Compare GitHub Pages responses to the exact files selected before upload."""

from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from subprocess import PIPE, run
import json
import sys
import time


# Paths are relative to the deployment URL, which can include a project prefix.
ROUTES = (
    "", "index.html", "labs/", "oop/",
    "oop/01inheritance/", "oop/01inheritance/?menu=oop", "oop/01inheritance/index.html",
    "assets/js/language-preference.js", "assets/js/custom-script.js",
    "assets/css/custom-styles.css", "assets/css/pygment_highlights.css",
    "assets/data/searchcorpus.json",
)


def manifest(root):
    hashes = {}
    for route in ROUTES:
        path = route.partition("?")[0]
        if not path or path.endswith("/"):
            path += "index.html"
        body = (root / path).read_bytes()
        if not body.strip():
            raise ValueError(f"Empty build file: {path}")
        if path.endswith(".html") and (b"<main" not in body or b'id="main-navbar"' not in body):
            raise ValueError(f"Missing lesson layout: {path}")
        if path.endswith(".json"):
            entries = json.loads(body)
            if not isinstance(entries, list) or not entries:
                raise ValueError(f"Empty or invalid search index: {path}")
        hashes[route] = sha256(body).hexdigest()
    return hashes


def check(url, encoding, expected):
    # Compare decoded bytes. Pages can return HTTP 200 with an empty cached body.
    response = run([
        "curl", "--silent", "--show-error", "--max-time", "15", "--compressed",
        "--header", f"Accept-Encoding: {encoding}", "--write-out", "%{http_code}",
        url,
    ], stdout=PIPE, stderr=PIPE)
    body, status = response.stdout[:-3], response.stdout[-3:].decode("ascii", errors="replace")
    if response.returncode:
        return f"{url} ({encoding}) {response.stderr.decode(errors='replace').strip()}"
    if status != "200" or sha256(body).hexdigest() != expected:
        return f"{url} ({encoding}) HTTP {status}, {len(body)} decoded bytes, build mismatch"


def verify(base, hashes):
    if set(hashes) != set(ROUTES):
        raise ValueError("Missing or unexpected routes in the build manifest")
    probes = [(base.rstrip("/") + "/" + route, encoding, hashes[route])
              for route in ROUTES for encoding in ("gzip", "identity")]
    # Allow one 10-minute Pages cache lifetime before reporting a persistent failure.
    with ThreadPoolExecutor(max_workers=6) as pool:
        for delay in (0, 20, 60, 120, 180, 240):
            if delay:
                print(f"Retrying in {delay}s", flush=True)
                time.sleep(delay)
            results = list(pool.map(lambda probe: check(*probe), probes))
            if not any(results):
                print(f"All {len(probes)} responses match the Pages artifact.")
                return
            for failure in filter(None, results):
                print(failure)
    raise SystemExit("Live Pages content still differs from the build.")


if __name__ == "__main__":
    if len(sys.argv) == 2:
        print(json.dumps(manifest(Path(sys.argv[1]))))
    elif len(sys.argv) == 3:
        verify(sys.argv[1], json.loads(sys.argv[2]))
    else:
        raise SystemExit("Usage: check_pages.py BUILD_DIR | PAGE_URL MANIFEST_JSON")

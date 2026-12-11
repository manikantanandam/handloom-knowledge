"""Build the static knowledge site into site/ from topics/*.md.

Usage: python3 scripts/build_site.py [--serve]
"""
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"


def build() -> None:
    if SITE.exists():
        shutil.rmtree(SITE)
    shutil.copytree(ROOT / "site_src", SITE)
    (SITE / "topics").mkdir()
    docs = []
    for p in sorted((ROOT / "topics").glob("*.md")):
        shutil.copy(p, SITE / "topics" / p.name)
        docs.append(p.name)
    (SITE / "manifest.json").write_text(json.dumps({"docs": docs}, indent=2))
    print(f"built {SITE}: {len(docs)} topics")


if __name__ == "__main__":
    build()
    if "--serve" in sys.argv:
        import functools
        import http.server

        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(SITE))
        print("http://localhost:8000")
        http.server.ThreadingHTTPServer(("", 8000), handler).serve_forever()

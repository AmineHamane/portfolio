"""Check the generated CV PDFs: pages, key text, forbidden text, links, title.

Usage: python scripts/check-cv-pdfs.py [--dir public]
Exits non-zero with a clear message per failed check.
"""
import argparse
import logging
import sys
from pathlib import Path

import pdfplumber

logging.disable(logging.WARNING)  # pdfminer FontBBox noise

FILES = {"fr": "Amine_Hamane_CV_FR.pdf", "en": "Amine_Hamane_CV_EN.pdf"}
TITLE = {
    "en": "Systems Administrator | Microsoft 365 & Azure | Automation, DevOps & AI",
    "fr": "Administrateur systèmes | Microsoft 365 et Azure | Automatisation, DevOps et IA",
}
GILDAN = {"en": "Feb 2020 – Sep 2025", "fr": "févr. 2020 – sept. 2025"}
REQUIRED = ["Amine Hamane", "Gildan", "CGI", "AZ-104"]
FORBIDDEN = ["Oct 2025", "oct. 2025", "onmicrosoft", "Python Developer ·", "Développeur Python ·"]
# Private names that must never appear are kept out of the repository: one per line in
# drafts/banned-strings.txt (git-ignored), or comma-separated in CV_BANNED_STRINGS.
_private = Path(__file__).resolve().parent.parent / "drafts" / "banned-strings.txt"
if _private.exists():
    FORBIDDEN += [line.strip() for line in _private.read_text(encoding="utf-8").splitlines() if line.strip()]
FORBIDDEN += [s.strip() for s in __import__("os").environ.get("CV_BANNED_STRINGS", "").split(",") if s.strip()]
LINKS = {
    "mailto": "mailto:aminemtlhm@gmail.com",
    "GitHub": "https://github.com/AmineHamane",
    "portfolio": "https://amine-hamane.vercel.app",
}


def norm(s: str) -> str:
    return " ".join(s.replace("\u00a0", " ").split())


def check(lang: str, path: Path) -> list[str]:
    errors: list[str] = []
    if not path.exists():
        return [f"{path}: file missing"]
    with pdfplumber.open(path) as pdf:
        pages = len(pdf.pages)
        text = norm("\n".join((pg.extract_text() or "") for pg in pdf.pages))
        uris = set()
        for pg in pdf.pages:
            for h in pg.hyperlinks:
                if h.get("uri"):
                    uris.add(h["uri"])
            for a in pg.annots:
                if a.get("uri"):
                    uris.add(a["uri"])
        title = (pdf.metadata or {}).get("Title", "")
    if pages > 2:
        errors.append(f"{path.name}: {pages} pages, expected at most 2")
    for needle in [*REQUIRED, TITLE[lang], GILDAN[lang]]:
        if norm(needle) not in text:
            errors.append(f"{path.name}: missing text {needle!r}")
    for needle in FORBIDDEN:
        if needle in text:
            errors.append(f"{path.name}: forbidden text {needle!r} present")
    found = []
    for name, uri in LINKS.items():
        if any(u.rstrip("/") == uri for u in uris):
            found.append(name)
        else:
            errors.append(f"{path.name}: no link annotation for {name} ({uri})")
    if not title.strip():
        errors.append(f"{path.name}: document Title metadata is empty")
    print(f"{path.name}: {pages} page(s), {len(text.split())} words, links: {', '.join(found) or 'none'}, title: {title!r}")
    return errors


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", default="public")
    args = ap.parse_args()
    errors: list[str] = []
    for lang, name in FILES.items():
        errors += check(lang, Path(args.dir) / name)
    if errors:
        print("\nFAILED:")
        for e in errors:
            print(" -", e)
        return 1
    print("\nAll CV checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

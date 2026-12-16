"""Render /fr/cv and /en/cv to PDF with Playwright (Edge).

Usage: python scripts/build-cv-pdfs.py [--base-url http://localhost:3210] [--out public]
The page's own CSS (@page, print media) sets the paper size and margins.
"""
import argparse
from pathlib import Path

from playwright.sync_api import sync_playwright

NAMES = {"fr": "Amine_Hamane_CV_FR.pdf", "en": "Amine_Hamane_CV_EN.pdf"}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="http://localhost:3210")
    ap.add_argument("--out", default="public")
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    base = args.base_url.rstrip("/")

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        try:
            for lang, name in NAMES.items():
                page = browser.new_page()
                page.goto(f"{base}/{lang}/cv", wait_until="networkidle")
                page.evaluate("document.fonts.ready")
                page.emulate_media(media="print")
                target = out / name
                page.pdf(path=str(target), format="Letter", print_background=True, prefer_css_page_size=True)
                page.close()
                print(f"wrote {target}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()

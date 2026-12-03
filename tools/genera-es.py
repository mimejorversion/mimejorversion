#!/usr/bin/env python3
"""Genera es/index.html (versió en castellà) a partir d'index.html.

No cal executar-lo a mà: el GitHub Action .github/workflows/genera-es.yml
el torna a executar cada cop que canvia index.html a la branca main.

Què fa:
- Treu la secció catalana (#p-cat) i mostra la castellana (#p-esp).
- Posa el títol, la descripció, l'Open Graph i el canonical en castellà.
- Ajusta les rutes relatives (assets/..., samarretes.html) perquè funcionin des de /es/.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://www.mimejorversiongrupo.com/"
ES_URL = BASE + "es/"

TITLE = "Mi Mejor Versión · Grupo de versiones para fiestas mayores y bodas en Barcelona"
DESC = ("Grupo de versiones en directo para fiestas mayores, bodas y fiestas privadas en Barcelona "
        "y toda Cataluña: 2 horas sin pausas y 66 canciones de ABBA al perreo.")
OG_TITLE = "Mi Mejor Versión · Grupo de versiones para bodas"
OG_DESC = "Grupo de versiones en directo para bodas y fiestas mayores en Barcelona y toda Cataluña."
OG_IMG_ALT = "Mi Mejor Versión saludando al público tras un concierto"


def sub1(pattern, repl, s, required=True):
    new, n = re.subn(pattern, lambda m: repl, s, count=1, flags=re.S)
    if n == 0 and required:
        sys.exit(f"genera-es: no he trobat {pattern!r} a index.html")
    return new


def build(src: str) -> str:
    s = src
    s = sub1(r'<html lang="ca"[^>]*>', '<html lang="es" data-page="esp">', s)
    s = sub1(r"<title>.*?</title>", f"<title>{TITLE}</title>", s)
    s = sub1(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{DESC}">', s)
    s = sub1(r'<meta name="keywords" content="[^"]*">\n?', "", s, required=False)
    s = sub1(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{ES_URL}">', s, False)
    s = sub1(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{OG_TITLE}">', s, False)
    s = sub1(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{OG_DESC}">', s, False)
    s = sub1(r'<meta property="og:image:alt" content="[^"]*">', f'<meta property="og:image:alt" content="{OG_IMG_ALT}">', s, False)
    s = sub1(r'<meta property="og:locale" content="ca_ES">\n<meta property="og:locale:alternate" content="es_ES">',
             '<meta property="og:locale" content="es_ES">\n<meta property="og:locale:alternate" content="ca_ES">', s, False)
    s = sub1(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{ES_URL}">', s)

    # Cos: només la versió en castellà. La secció catalana queda buida perquè el JS la troba.
    i = s.find('<section class="lw" id="p-cat"')
    j = s.find('<section class="lw" id="p-esp"')
    if i < 0 or j < i:
        sys.exit("genera-es: no he trobat les seccions #p-cat i #p-esp")
    s = s[:i] + '<section class="lw" id="p-cat" lang="ca" hidden></section>\n' + s[j:]
    s = sub1(r'<section class="lw" id="p-esp" lang="es" hidden>', '<section class="lw" id="p-esp" lang="es">', s)

    # Rutes relatives: la pàgina viu a /es/, així que pugen un nivell.
    s = re.sub(r'\b(src|href|poster)="(?![a-z][a-z0-9+.-]*:|/|#)', r'\1="../', s)

    # L'avís va després del <!doctype>, perquè el navegador no entri en mode quirks.
    note = "<!-- Fitxer generat per tools/genera-es.py a partir d'index.html. No l'editis a mà. -->\n"
    return _with_note(s, note)


def _with_note(s, note):
    m = re.match(r'(?is)\s*<!doctype html>\s*\n?', s)
    k = m.end() if m else 0
    return s[:k] + note + s[k:]


def main():
    src = (ROOT / "index.html").read_text(encoding="utf-8")
    out = ROOT / "es" / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(build(src), encoding="utf-8")
    print(f"genera-es: escrit {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

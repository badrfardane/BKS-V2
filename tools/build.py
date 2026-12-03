#!/usr/bin/env python3
"""Injecte les composants partagés (partials/) dans chaque page HTML.

Usage : python3 tools/build.py
Chaque page contient des marqueurs <!-- nom:start --> ... <!-- nom:end -->.
Le contenu entre les marqueurs est remplacé par partials/<fichier>, ce qui
garde un HTML statique complet (SEO, sans JS) tout en n'éditant
l'en-tête, le pied de page, les dialogues et les icônes qu'à un seul endroit.
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
PARTIALS = {"sprite": "sprite.svg", "header": "header.html", "footer": "footer.html", "dialogs": "dialogs.html"}
PAGES = ["index.html", "financement-immobilier.html"]

for page in PAGES:
    path = ROOT / page
    html = path.read_text(encoding="utf-8")
    for name, file in PARTIALS.items():
        content = (ROOT / "partials" / file).read_text(encoding="utf-8").strip()
        pattern = re.compile(rf"(<!-- {name}:start -->)(.*?)(<!-- {name}:end -->)", re.S)
        if not pattern.search(html):
            raise SystemExit(f"{page}: marqueur {name} introuvable")
        html = pattern.sub(lambda m: f"{m.group(1)}\n{content}\n{m.group(3)}", html)
    path.write_text(html, encoding="utf-8")
    print(f"✓ {page}")

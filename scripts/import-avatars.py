#!/usr/bin/env python3
"""Genera src/avatars/avatars.ts a partir del artboard «Avatares» del lienzo de identidad.

Uso:
    python3 scripts/import-avatars.py ruta/a/Avatares.dc.html

Cada icono del artboard es un <svg width="99" viewBox="-6 -6 76 76"> seguido de su nombre.
"""

import json
import re
import sys
import unicodedata
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "avatars" / "avatars.ts"


def slug(label: str) -> str:
    ascii_ = unicodedata.normalize("NFD", label).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", ascii_.lower()).strip("-")


def main() -> None:
    source = Path(sys.argv[1]).read_text(encoding="utf-8")
    pattern = re.compile(r'<svg aria-hidden="true" width="99"[^>]*>(.*?)</svg>(?=(.{0,300}))', re.S)
    items = []
    for match in pattern.finditer(source):
        inner, after = match.group(1), match.group(2)
        if "<div" in inner or "<span" in inner:
            sys.exit("Hay HTML dentro de un SVG: revisa el artboard.")
        if re.search(r'\bid="', inner):
            sys.exit("Un SVG tiene ids internos y chocarían al repetir avatares en pantalla.")
        # El nombre es el primer <span> con texto tras el icono (luego puede ir la jugadora de ejemplo).
        name = re.search(r"<span[^>]*>([^<]+)</span>", after)
        if not name:
            sys.exit("Un icono no tiene nombre detrás.")
        items.append([name.group(1).strip(), " ".join(inner.split())])

    if not items:
        sys.exit("No se ha encontrado ningún icono.")

    lines = [
        "// Generado con scripts/import-avatars.py a partir del artboard «Avatares». No editar a mano.",
        '// Cada SVG usa viewBox="-6 -6 76 76".',
        "",
        "export interface AvatarDef {",
        "  id: string",
        "  label: string",
        "  svg: string",
        "}",
        "",
        "export const AVATARS: AvatarDef[] = [",
    ]
    for label, inner in items:
        lines.append(
            "  { id: %s, label: %s, svg: %s },"
            % (json.dumps(slug(label)), json.dumps(label, ensure_ascii=False), json.dumps(inner, ensure_ascii=False))
        )
    lines += [
        "]",
        "",
        "export const AVATAR_BY_ID: Record<string, AvatarDef> = Object.fromEntries(AVATARS.map((a) => [a.id, a]))",
        "",
    ]
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"{len(items)} avatares:", ", ".join(label for label, _ in items))


if __name__ == "__main__":
    main()

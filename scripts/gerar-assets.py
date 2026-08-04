# -*- coding: utf-8 -*-
"""
Gera os assets canonicos do kit a partir dos vetores originais da marca.

Fonte de verdade: fontes-originais/logo-horizontal.svg e
fontes-originais/logo-quadrado-cin.svg (as pranchetas oficiais).

Toda geometria vetorial do kit sai daqui: as pecas individuais em
assets/logos/pecas/, as logos compostas e o core/logo-data.js consumido pelo
React e pelo vanilla. Nada de copiar path a mao -- foi assim que versoes
anteriores acabaram com curvas deformadas por uma virgula perdida.

Uso:  python scripts/gerar-assets.py
"""
import json
import pathlib
import re

# A raiz do repositorio e o pai de scripts/. Sem argumentos, sem ambiguidade.
DEST = pathlib.Path(__file__).resolve().parent.parent
ORIGEM = DEST / "fontes-originais"

AZUL = "#3257A4"
AMARELO = "#FAB400"

# ---------------------------------------------------------------- extracao ---

TAG_RE = re.compile(r'<(path|polygon|rect)\b([^>]*?)/?>', re.S)
ATTR_RE = re.compile(r'(\w[\w-]*)\s*=\s*"([^"]*)"')


def extrair(arquivo):
    txt = pathlib.Path(arquivo).read_text(encoding="utf-8")
    saida = []
    for tag, attrs in TAG_RE.findall(txt):
        d = dict(ATTR_RE.findall(attrs))
        saida.append({"tag": tag, **d})
    return saida


# Mapa prefixo-da-geometria -> id semantico. Ancorado no valor original,
# entao qualquer divergencia futura na prancheta falha alto em vez de passar batido.
MAPA_HORIZONTAL = [
    ("M68.36,47.4", "corner-tl"),
    ("M261.7,68.36", "corner-tr"),
    ("M47.4,240.74", "corner-bl"),
    ("M240.74,261.7", "corner-br"),
    ("M139.67,62.18", "node-top"),
    ("M139.67,246.92", "node-bottom"),
    ("M62.18,169.43", "node-left"),
    ("M246.91,169.43", "node-right"),
    ("M190.95,188.89", "sun-gear"),
    ("M397.21,149.59", "letter-s"),
    ("M483.49,111.97", "letter-u"),
    ("M570.71,142.67", "letter-a"),
    ("M630.41,111.97", "letter-p"),
    ("M729.8,134.24", "letter-e"),
]

MAPA_QUADRADO = [
    ("M463.5,295.1", "sq-blue-ribbon"),
    ("M160.86,156.52", "sq-sun-gear"),
    ("463.5 0 463.5 213.98", "sq-diag-stripe"),
    ("M296.5,416.94", "sq-letter-c"),
    ("__rect__", "sq-letter-i"),
    ("415.39 358.22", "sq-letter-n"),
]


def geometria(el):
    if el["tag"] == "path":
        return el["d"]
    if el["tag"] == "polygon":
        return el["points"]
    return "__rect__"


def identificar(elementos, mapa):
    """Casa cada elemento do SVG com seu id semantico pelo prefixo da geometria."""
    restantes = list(elementos)
    resultado = {}
    for prefixo, ident in mapa:
        achado = None
        for el in restantes:
            if geometria(el).startswith(prefixo):
                achado = el
                break
        if achado is None:
            raise SystemExit(f"ERRO: nao encontrei elemento para id '{ident}' (prefixo {prefixo!r})")
        restantes.remove(achado)
        resultado[ident] = achado
    if restantes:
        raise SystemExit(f"ERRO: elementos sem mapeamento: {[geometria(e)[:20] for e in restantes]}")
    return resultado


# ------------------------------------------------- parametros de animacao ---
# Extraidos do piloto (app.js) e preservados exatamente.

ANIM_HORIZONTAL = {
    "corner-tl":   {"diagonal": {"x": -160, "y": -120, "rotation": -90,  "scale": 0.3},  "falling": {"x": 0, "y": -480, "rotation": -25,  "scale": 0.85}},
    "corner-tr":   {"diagonal": {"x":  160, "y": -120, "rotation":  90,  "scale": 0.3},  "falling": {"x": 0, "y": -490, "rotation":  25,  "scale": 0.85}},
    "corner-bl":   {"diagonal": {"x": -160, "y":  120, "rotation": -90,  "scale": 0.3},  "falling": {"x": 0, "y": -500, "rotation": -20,  "scale": 0.85}},
    "corner-br":   {"diagonal": {"x":  160, "y":  120, "rotation":  90,  "scale": 0.3},  "falling": {"x": 0, "y": -510, "rotation":  20,  "scale": 0.85}},
    "node-top":    {"diagonal": {"x":    0, "y": -140, "rotation": -45,  "scale": 0.4},  "falling": {"x": 0, "y": -450, "rotation": -15,  "scale": 0.85}},
    "node-bottom": {"diagonal": {"x":    0, "y":  140, "rotation":  45,  "scale": 0.4},  "falling": {"x": 0, "y": -470, "rotation":  15,  "scale": 0.85}},
    "node-left":   {"diagonal": {"x": -180, "y":    0, "rotation": -45,  "scale": 0.4},  "falling": {"x": 0, "y": -460, "rotation": -18,  "scale": 0.85}},
    "node-right":  {"diagonal": {"x":  180, "y":    0, "rotation":  45,  "scale": 0.4},  "falling": {"x": 0, "y": -465, "rotation":  18,  "scale": 0.85}},
    "sun-gear":    {"diagonal": {"x":    0, "y":    0, "rotation": -360, "scale": 0.1},  "falling": {"x": 0, "y": -520, "rotation": -360, "scale": 0.5}},
    "letter-s":    {"diagonal": {"x":   60, "y":   30, "rotation":  15,  "scale": 0.5},  "falling": {"x": 0, "y": -420, "rotation": -12,  "scale": 0.85}},
    "letter-u":    {"diagonal": {"x":   60, "y":  -30, "rotation": -15,  "scale": 0.5},  "falling": {"x": 0, "y": -430, "rotation":  12,  "scale": 0.85}},
    "letter-a":    {"diagonal": {"x":   60, "y":   30, "rotation":  20,  "scale": 0.5},  "falling": {"x": 0, "y": -440, "rotation": -10,  "scale": 0.85}},
    "letter-p":    {"diagonal": {"x":   60, "y":  -30, "rotation": -20,  "scale": 0.5},  "falling": {"x": 0, "y": -450, "rotation":  10,  "scale": 0.85}},
    "letter-e":    {"diagonal": {"x":   60, "y":   30, "rotation":  10,  "scale": 0.5},  "falling": {"x": 0, "y": -460, "rotation":  -8,  "scale": 0.85}},
}

ANIM_QUADRADO = {
    "sq-blue-ribbon": {"diagonal": {"x":  120, "y":  120, "rotation":  30,  "scale": 0.4}, "falling": {"x": 0, "y": -520, "rotation":  20,  "scale": 0.85}},
    "sq-diag-stripe": {"diagonal": {"x": -140, "y":  140, "rotation": -45,  "scale": 0.3}, "falling": {"x": 0, "y": -500, "rotation": -25,  "scale": 0.85}},
    "sq-sun-gear":    {"diagonal": {"x": -100, "y": -100, "rotation": -360, "scale": 0.1}, "falling": {"x": 0, "y": -540, "rotation": -360, "scale": 0.5}},
    "sq-letter-c":    {"diagonal": {"x":    0, "y":   60, "rotation": -15,  "scale": 0.5}, "falling": {"x": 0, "y": -420, "rotation": -12,  "scale": 0.85}},
    "sq-letter-i":    {"diagonal": {"x":    0, "y":   60, "rotation":   0,  "scale": 0.5}, "falling": {"x": 0, "y": -440, "rotation":   0,  "scale": 0.85}},
    "sq-letter-n":    {"diagonal": {"x":    0, "y":   60, "rotation":  15,  "scale": 0.5}, "falling": {"x": 0, "y": -460, "rotation":  12,  "scale": 0.85}},
}


def cor_de(el):
    return AMARELO if el.get("class") == "cls-1" else AZUL


def marcacao(ident, el, cor_attr=True, indent="  "):
    """Serializa um elemento com id semantico. cor_attr=False deixa a cor para o CSS."""
    cor = f' fill="{cor_de(el)}"' if cor_attr else ""
    classe = "" if cor_attr else f' class="suape-{"amarelo" if el.get("class") == "cls-1" else "azul"}"'
    if el["tag"] == "path":
        return f'{indent}<path id="{ident}"{classe}{cor} d="{el["d"]}"/>'
    if el["tag"] == "polygon":
        return f'{indent}<polygon id="{ident}"{classe}{cor} points="{el["points"]}"/>'
    return (f'{indent}<rect id="{ident}"{classe}{cor} x="{el["x"]}" y="{el["y"]}" '
            f'width="{el["width"]}" height="{el["height"]}"/>')


def svg_wrap(viewbox, corpo, titulo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" '
            f'aria-label="{titulo}">\n{corpo}\n</svg>\n')


def escrever(caminho, conteudo):
    """Grava sempre com LF, inclusive no Windows.

    Sem newline="\\n" o Python traduz cada \\n para CRLF, e como o repositorio
    armazena LF (ver .gitattributes) todo arquivo gerado apareceria como
    modificado no git status mesmo sem ter mudado uma virgula.
    """
    caminho.write_text(conteudo, encoding="utf-8", newline="\n")


# ------------------------------------------------------------------- main ---

def main():
    horiz = identificar(extrair(ORIGEM / "logo-horizontal.svg"), MAPA_HORIZONTAL)
    quad = identificar(extrair(ORIGEM / "logo-quadrado-cin.svg"), MAPA_QUADRADO)

    VB_H = "0 0 733.91 309.1"
    VB_Q = "0 0 463.5 463.37"

    dir_svgs = DEST / "assets" / "logos" / "pecas"
    dir_logos = DEST / "assets" / "logos"
    dir_svgs.mkdir(parents=True, exist_ok=True)

    # 1. Pecas individuais -----------------------------------------------------
    for ident, el in {**horiz, **quad}.items():
        vb = VB_Q if ident.startswith("sq-") else VB_H
        conteudo = svg_wrap(vb, marcacao(ident, el), f"Peca {ident} da marca SUAPE")
        escrever(dir_svgs / f"{ident}.svg", conteudo)

    # 2. Logos compostas -------------------------------------------------------
    def compor(mapa, ids, vb, titulo):
        corpo = "\n".join(marcacao(i, mapa[i], cor_attr=False) for i in ids)
        return svg_wrap(vb, corpo, titulo)

    ids_isotipo = ["corner-tl", "corner-tr", "corner-bl", "corner-br",
                   "node-top", "node-bottom", "node-left", "node-right", "sun-gear"]
    ids_tipo = ["letter-s", "letter-u", "letter-a", "letter-p", "letter-e"]

    arquivos = {
        "logo-horizontal.svg": compor(horiz, ids_isotipo + ids_tipo, VB_H, "Logo horizontal SUAPE"),
        "isotipo.svg": compor(horiz, ids_isotipo, VB_H, "Isotipo SUAPE"),
        "tipografia.svg": compor(horiz, ids_tipo, VB_H, "Tipografia SUAPE"),
        "logo-quadrado-cin.svg": compor(
            quad, ["sq-blue-ribbon", "sq-diag-stripe", "sq-sun-gear",
                   "sq-letter-c", "sq-letter-i", "sq-letter-n"],
            VB_Q, "Logo quadrado CIN - Coordenadoria de Inovacao"),
    }
    for nome, conteudo in arquivos.items():
        escrever(dir_logos / nome, conteudo)

    # 3. logo-data canonico ----------------------------------------------------
    def serializar(mapa, anim, vb):
        elementos = []
        for ident, el in mapa.items():
            item = {
                "id": ident,
                "tag": el["tag"],
                "cor": "amarelo" if el.get("class") == "cls-1" else "azul",
            }
            if el["tag"] == "path":
                item["d"] = el["d"]
            elif el["tag"] == "polygon":
                item["points"] = el["points"]
            else:
                item.update({k: el[k] for k in ("x", "y", "width", "height")})
            item.update(anim[ident])
            elementos.append(item)
        return {"viewBox": vb, "elementos": elementos}

    dados = {
        "_fonte": "Gerado de fontes-originais/ por scripts/gerar-assets.py. Nao editar a mao.",
        "cores": {"azul": AZUL, "amarelo": AMARELO},
        "horizontal": serializar(horiz, ANIM_HORIZONTAL, VB_H),
        "quadrado": serializar(quad, ANIM_QUADRADO, VB_Q),
    }
    destino_dados = DEST / "core"
    destino_dados.mkdir(parents=True, exist_ok=True)
    escrever(destino_dados / "logo-data.json",
             json.dumps(dados, ensure_ascii=False, indent=2))

    # 4. Modulo ESM ------------------------------------------------------------
    # Fonte unica para o React e para o vanilla. Nao editar a mao: e sobrescrito.
    cabecalho = (
        "/* ARQUIVO GERADO — não edite a mão.\n"
        " * Origem: fontes-originais/ (pranchetas oficiais da marca).\n"
        " * Regenere com: python scripts/gerar-assets.py\n"
        " */\n\n"
    )
    corpo_js = (
        f"export const CORES = {json.dumps(dados['cores'], ensure_ascii=False)};\n\n"
        f"export const LOGO_HORIZONTAL = {json.dumps(dados['horizontal'], ensure_ascii=False, indent=2)};\n\n"
        f"export const LOGO_QUADRADO = {json.dumps(dados['quadrado'], ensure_ascii=False, indent=2)};\n\n"
        "export const LOGOS = { horizontal: LOGO_HORIZONTAL, quadrado: LOGO_QUADRADO };\n\n"
        "export default LOGOS;\n"
    )
    escrever(destino_dados / "logo-data.js", cabecalho + corpo_js)

    # Tipos para consumo em TypeScript
    tipos = cabecalho + """export interface ParametrosEntrada {
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export interface ElementoLogo {
  id: string;
  tag: 'path' | 'polygon' | 'rect';
  cor: 'azul' | 'amarelo';
  d?: string;
  points?: string;
  x?: string;
  y?: string;
  width?: string;
  height?: string;
  /** Estado inicial no estilo de convergência diagonal */
  diagonal: ParametrosEntrada;
  /** Estado inicial no estilo de bloquinhos caindo */
  falling: ParametrosEntrada;
}

export interface FormatoLogo {
  viewBox: string;
  elementos: ElementoLogo[];
}

export declare const CORES: { azul: string; amarelo: string };
export declare const LOGO_HORIZONTAL: FormatoLogo;
export declare const LOGO_QUADRADO: FormatoLogo;
export declare const LOGOS: { horizontal: FormatoLogo; quadrado: FormatoLogo };
declare const _default: typeof LOGOS;
export default _default;
"""
    escrever(destino_dados / "logo-data.d.ts", tipos)

    print(f"OK: {len(horiz)} pecas horizontais + {len(quad)} pecas quadradas")
    print(f"OK: {len(arquivos)} logos compostas")
    print("OK: core/logo-data.json + logo-data.js + logo-data.d.ts")


if __name__ == "__main__":
    main()

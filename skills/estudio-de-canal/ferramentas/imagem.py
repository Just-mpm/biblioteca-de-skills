"""Prepara arte gerada (pose, desenho, cenário) para entrar no pacote.

Três coisas, nesta ordem:

1. recorta a margem transparente — assim `w` de uma peça é a largura
   do desenho, e o mesmo `w` quer dizer a mesma coisa em todo desenho;
2. reduz o lado maior para o limite (padrão 900 px; pose aceita 1200);
3. quantiza para 256 cores — o PNG cai de ~580 KB para ~66 KB sem
   diferença visível, e o pacote inteiro precisa caber em 100 MB.

Uso:
    python3 ferramentas/imagem.py assets/desenhos/lua.png
    python3 ferramentas/imagem.py assets/personagem/*.png --lado 1200
    python3 ferramentas/imagem.py assets/desenhos/*.png --seco   # só mostra

Sem argumento, percorre `assets/desenhos/` e `assets/personagem/`.

O PNG entra sem fundo: se a imagem veio com fundo chapado, este script
não remove — gere de novo com fundo transparente (ver references/imagem.md).
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent
PADRAO = ("assets/desenhos", "assets/personagem")
MARGEM = 0.02  # 2% de folga em volta do conteúdo


def ler_opcoes(argv: list[str]) -> tuple[list[Path], int | None, bool]:
    alvos: list[Path] = []
    lado: int | None = None
    seco = False
    i = 0
    while i < len(argv):
        arg = argv[i]
        if arg == "--seco":
            seco = True
        elif arg in ("--lado", "-l"):
            if i + 1 >= len(argv):
                raise SystemExit("--lado precisa de um valor em px (ex.: --lado 1200)")
            i += 1
            try:
                lado = int(argv[i])
            except ValueError:
                raise SystemExit(
                    f"--lado espera um número inteiro, veio {argv[i]!r}"
                ) from None
            if lado < 64:
                raise SystemExit(
                    "--lado abaixo de 64 px não faz sentido para arte de vídeo"
                )
        elif arg.startswith("-"):
            raise SystemExit(f"opção desconhecida: {arg}")
        else:
            alvos.append(Path(arg))
        i += 1
    if not alvos:
        for pasta in PADRAO:
            alvos.extend(sorted((BASE / pasta).glob("*.png")))
    return alvos, lado, seco


def limite_de(caminho: Path, lado: int | None) -> int:
    """Pose aparece com até 860 px de altura no filme: 1200 dá folga."""
    if lado is not None:
        return lado
    return 1200 if "personagem" in caminho.parts else 900


def preparar(caminho: Path, lado: int | None, seco: bool) -> str:
    if not caminho.is_file():
        return f"{caminho}: não existe"

    limite = limite_de(caminho, lado)

    imagem = Image.open(caminho).convert("RGBA")
    antes = imagem.size

    caixa = imagem.split()[-1].getbbox()
    if caixa is None:
        return f"{caminho.name}: vazio (alpha todo transparente)"

    esquerda, topo, direita, base = caixa
    folga = round(max(base - topo, direita - esquerda) * MARGEM)
    imagem = imagem.crop(
        (
            max(0, esquerda - folga),
            max(0, topo - folga),
            min(imagem.width, direita + folga),
            min(imagem.height, base + folga),
        )
    )

    if max(imagem.size) > limite:
        fator = limite / max(imagem.size)
        imagem = imagem.resize(
            (round(imagem.width * fator), round(imagem.height * fator)),
            Image.LANCZOS,
        )

    imagem = imagem.quantize(colors=256, method=Image.Quantize.FASTOCTREE)

    if seco:
        return f"{caminho.name}: {antes} -> {imagem.size} (seco)"

    imagem.save(caminho, "PNG", optimize=True)
    kb = caminho.stat().st_size // 1024
    return f"{caminho.name}: {antes} -> {imagem.size} · {kb} KB"


def main(argv: list[str]) -> int:
    alvos, lado, seco = ler_opcoes(argv)
    if not alvos:
        print("nenhum PNG encontrado")
        return 1
    total = 0
    for caminho in alvos:
        print(preparar(caminho, lado, seco))
        if caminho.is_file() and not seco:
            total += caminho.stat().st_size
    if not seco:
        print(f"--- {len(alvos)} arquivo(s) · {total / 1048576:.2f} MB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))

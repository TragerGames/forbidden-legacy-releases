"""Capas dos packs da loja (padrao do Milenio, 2026-10-23).

Uso:  python scripts/gerar_capas_packs_loja.py <imagem> <id_do_pack> [<imagem> <id> ...]
      ex.: python scripts/gerar_capas_packs_loja.py slifer.png cosm_pacote_slifer

Para cada imagem (PNG/JPG/WebP, de preferencia 1024x1536 vinda do ChatGPT):
  - guarda o original em E:\\Projeto Forbidden Legacy\\midia\\site\\packs_loja\\pack_<id>.png
  - corta no centro para a proporcao 1000x1480 e grava Tools/img/loja/pack_<id>.webp
  - reduz em passos (Lanczos, sem serrilhar) para pack_<id>-360.webp (360x533)
    e pack_<id>-180.webp (180x266).
O card da loja (Tools/loja.html) usa a capa sozinho quando o arquivo existe.
"""
import os
import re
import sys

from PIL import Image

RAIZ_SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PASTA_LOJA = os.path.join(RAIZ_SITE, "Tools", "img", "loja")
PASTA_MIDIA = r"E:\Projeto Forbidden Legacy\midia\site\packs_loja"
TAMANHO = (1000, 1480)
REDUZIDAS = {"-360": (360, 533), "-180": (180, 266)}
ID_OK = re.compile(r"^[a-z0-9_]{2,48}$")
QUALIDADE = 85


def cortar_proporcao(img, alvo):
    """Corta no centro para a proporcao de `alvo` (sem esticar)."""
    w, h = img.size
    pa = alvo[0] / alvo[1]
    if w / h > pa:
        nw = round(h * pa)
        x = (w - nw) // 2
        return img.crop((x, 0, x + nw, h))
    nh = round(w / pa)
    y = (h - nh) // 2
    return img.crop((0, y, w, y + nh))


def reduzir_em_passos(img, alvo):
    """Metade por metade ate' perto do alvo, depois Lanczos no tamanho exato."""
    while img.size[0] >= alvo[0] * 2:
        img = img.resize((img.size[0] // 2, img.size[1] // 2), Image.LANCZOS)
    return img.resize(alvo, Image.LANCZOS)


def gerar(caminho, id_pack):
    if not ID_OK.match(id_pack):
        raise SystemExit(f"id invalido: {id_pack!r} (so' a-z, 0-9 e _)")
    original = Image.open(caminho)
    img = original.convert("RGB")
    if img.size[0] < TAMANHO[0] * 0.9:
        print(f"AVISO {id_pack}: imagem pequena ({img.size[0]}x{img.size[1]}); o ideal e' 1024x1536.")
    os.makedirs(PASTA_MIDIA, exist_ok=True)
    os.makedirs(PASTA_LOJA, exist_ok=True)
    destino_midia = os.path.join(PASTA_MIDIA, f"pack_{id_pack}.png")
    img.save(destino_midia + ".tmp.png", "PNG")
    os.replace(destino_midia + ".tmp.png", destino_midia)
    grande = cortar_proporcao(img, TAMANHO).resize(TAMANHO, Image.LANCZOS)
    saidas = {"": grande}
    for suf, tam in REDUZIDAS.items():
        saidas[suf] = reduzir_em_passos(grande, tam)
    for suf, im in saidas.items():
        arq = os.path.join(PASTA_LOJA, f"pack_{id_pack}{suf}.webp")
        im.save(arq + ".tmp.webp", "WEBP", quality=QUALIDADE, method=6)
        os.replace(arq + ".tmp.webp", arq)
        print(f"{id_pack}: {os.path.basename(arq)} {im.size[0]}x{im.size[1]} {os.path.getsize(arq) // 1024} KB")


def main(args):
    if not args or len(args) % 2:
        raise SystemExit(__doc__)
    for i in range(0, len(args), 2):
        gerar(args[i], args[i + 1])


if __name__ == "__main__":
    main(sys.argv[1:])

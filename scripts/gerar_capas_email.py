"""Capas dos e-mails de compra, a partir das capas da loja.

O Outlook do Windows nao abre webp, entao o e-mail usa JPG:
  Tools/img/email/capa_<id>.jpg   1200x600, topo do e-mail
  Tools/img/email/mini_<id>.jpg   144x144, linha do carrinho

Pacote novo na loja: rodar com o id dele e incluir o nome em FL_MAILC_PACOTES
(pagar/email_compras.php). Sem capa, o e-mail sai sem a imagem do topo.

Uso, na raiz do repo do site: python scripts/gerar_capas_email.py cosm_kit_boost [outro_id ...]
(fica em scripts/, como gerar_capas_packs_loja.py: Tools/*.py e' ignorado pelo git)
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

SITE = Path(__file__).resolve().parent.parent / "Tools"  # raiz publica do site
CARTAO = (21, 19, 24)  # FL_MAIL_CARTAO
LARG, ALT = 1200, 600


def capa(im: Image.Image) -> Image.Image:
    w, h = im.size
    borda = int(w * 0.045)
    # A parte de baixo da capa da loja e' vazia (fica atras do texto do cartao).
    arte = im.crop((borda, borda, w - borda, int(h * 0.70)))
    arte = arte.resize((int(arte.width * ALT / arte.height), ALT), Image.LANCZOS)
    alt_f = int(LARG * arte.height / arte.width)
    fundo = arte.resize((150, int(150 * arte.height / arte.width))).filter(ImageFilter.GaussianBlur(20))
    fundo = fundo.resize((LARG, alt_f), Image.BICUBIC)
    y = (alt_f - ALT) // 2
    fundo = ImageEnhance.Brightness(fundo.crop((0, y, LARG, y + ALT))).enhance(0.42)
    # As laterais da arte se misturam com o fundo desfocado.
    mascara = Image.new("L", arte.size, 255)
    d = ImageDraw.Draw(mascara)
    for i in range(90):
        v = int(255 * (i / 90) ** 1.3)
        d.line([(i, 0), (i, ALT)], fill=v)
        d.line([(arte.width - 1 - i, 0), (arte.width - 1 - i, ALT)], fill=v)
    fundo.paste(arte, ((LARG - arte.width) // 2, 0), mascara)
    # O pe' some na cor do cartao do e-mail.
    pe = Image.new("L", (1, ALT))
    for y in range(ALT):
        pe.putpixel((0, y), int(255 * max(0.0, (y - ALT * 0.72) / (ALT * 0.28)) ** 1.4))
    fundo.paste(Image.new("RGB", (LARG, ALT), CARTAO), (0, 0), pe.resize((LARG, ALT)))
    return fundo


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    saida = SITE / "img" / "email"
    saida.mkdir(parents=True, exist_ok=True)
    for pid in sys.argv[1:]:
        im = Image.open(SITE / "img" / "loja" / f"pack_{pid}.webp").convert("RGB")
        capa(im).save(saida / f"capa_{pid}.jpg", quality=80, progressive=True)
        b = int(im.width * 0.045)
        lado = im.width - 2 * b
        im.crop((b, b, b + lado, b + lado)).resize((144, 144), Image.LANCZOS).save(saida / f"mini_{pid}.jpg", quality=84)
        print("ok", pid)
    return 0


if __name__ == "__main__":
    sys.exit(main())

/* Menu do site: FONTE UNICA (2026-10-23).
   Antes cada pagina tinha uma copia do menu escrita a mao, e o celular usava
   uma faixa de links propria, com outros itens e outra ordem em cada pagina.
   Agora o menu mora so aqui: o PC (grupos com submenu) e o celular (botao que
   abre a lista) saem desta mesma lista, na mesma ordem, em todas as paginas.

   Uso na pagina: logo depois do </nav>, <script src="js/site-nav.js"></script>.
   O script roda na hora (sem defer) para os scripts da propria pagina, que
   ligam o clique dos grupos (.nav-grupo-bt), ja encontrarem os botoes prontos.

   Para mudar o menu: edite MENU abaixo. Mais nada. */
(function () {
  'use strict';

  var T = function (pt, en, es, vi) { return { pt: pt, en: en, es: es, vi: vi }; };

  var MENU = [
    { grupo: T('Jogo', 'Game', 'Juego', 'Trò chơi'), itens: [
      { href: 'conheca.html', nome: T('Conheça o jogo', 'Discover the game', 'Conoce el juego', 'Khám phá trò chơi'), dica: T('do primeiro duelo ao fim da história', 'from the first duel to the ending', 'del primer duelo al final', 'từ trận đầu đến hồi kết') },
      { href: 'features.html', nome: T('Mecânicas', 'Features', 'Mecánicas', 'Cơ chế'), dica: T('duelo, fusões, campo', 'duels, fusions, field', 'duelo, fusiones, campo', 'đấu bài, hợp thể, sân') },
      { href: 'novidades.html', nome: T('Novidades', 'Updates', 'Novedades', 'Tin mới'), dica: T('o que chegou em cada atualização', 'what came in each update', 'lo que llegó en cada actualización', 'nội dung mỗi bản cập nhật') },
      { href: 'mods.html', nome: T('Mods FM', 'FM Mods', 'Mods FM', 'Mods FM'), dica: T('mods de Forbidden Memories', 'Forbidden Memories mods', 'mods de Forbidden Memories', 'mod Forbidden Memories') }
    ] },
    { grupo: T('Modos de jogo', 'Game modes', 'Modos de juego', 'Chế độ chơi'), itens: [
      { href: 'conheca.html#egito', nome: T('Campanha', 'Campaign', 'Campaña', 'Cốt truyện'), dica: T('a história', 'the story', 'la historia', 'cốt truyện') },
      { href: 'torneio.html', nome: T('Championship', 'Championship', 'Championship', 'Championship'), dica: T('torneios e punições', 'tournaments and rules', 'torneos y castigos', 'giải đấu và luật phạt') },
      { href: 'ranking.html', nome: T('Ranking', 'Leaderboard', 'Ranking', 'Bảng xếp hạng'), dica: T('PVP e torneios, ao vivo', 'PVP and tournaments, live', 'PVP y torneos, en vivo', 'PVP và giải đấu, trực tiếp') },
      { href: 'torre.html', nome: T('Torre Infinita', 'Infinite Tower', 'Torre Infinita', 'Tháp Vô Tận'), dica: T('ranking, prêmios e regras', 'ranking, prizes and rules', 'ranking, premios y reglas', 'xếp hạng, phần thưởng, luật') },
      { href: 'conquistas.html', nome: T('Conquistas', 'Achievements', 'Logros', 'Thành tựu'), dica: T('tudo que dá para conquistar', 'everything to unlock', 'todo para desbloquear', 'mọi thành tựu') }
    ] },
    { grupo: T('Cartas', 'Cards', 'Cartas', 'Thẻ bài'), itens: [
      { href: 'catalogo.html', nome: T('Catálogo', 'Catalog', 'Catálogo', 'Danh mục'), dica: T('todas as cartas', 'every card', 'todas las cartas', 'tất cả thẻ bài') },
      { href: 'boosters.html', nome: T('Boosters', 'Boosters', 'Boosters', 'Booster'), dica: T('pacotes temáticos', 'themed packs', 'sobres temáticos', 'gói chủ đề') },
      { href: 'banlist.html', nome: T('Banlist', 'Banlist', 'Banlist', 'Banlist'), dica: T('limites por grupo', 'limits by group', 'límites por grupo', 'giới hạn theo nhóm') }
    ] },
    { grupo: T('Ferramentas', 'Tools', 'Herramientas', 'Công cụ'), itens: [
      { href: 'montar_deck.html', nome: T('Montar Deck', 'Deck Builder', 'Armar Mazo', 'Tạo bộ bài'), dica: T('monte o seu deck', 'build your deck', 'arma tu mazo', 'tạo bộ bài của bạn') },
      { href: 'ativar_dispositivo.html', nome: T('Ativar outro dispositivo', 'Activate another device', 'Activar otro dispositivo', 'Kích hoạt thiết bị khác'), dica: T('use no PC e no celular', 'use it on PC and phone', 'úsalo en PC y móvil', 'dùng trên PC và điện thoại') },
      { href: 'ajuda.html', nome: T('Ajuda', 'Help', 'Ayuda', 'Trợ giúp'), dica: T('instalar, ativar e outro aparelho', 'install, activate, other device', 'instalar, activar y otro dispositivo', 'cài đặt, kích hoạt, thiết bị khác') },
      { href: 'guia.html', nome: T('Guia do jogo', 'Game guide', 'Guía del juego', 'Hướng dẫn trò chơi'), dica: T('confira antes de perguntar', 'check before asking', 'revisa antes de preguntar', 'xem trước khi hỏi') },
      { href: 'suporte.html', nome: T('Fale com o suporte', 'Contact support', 'Contactar soporte', 'Liên hệ hỗ trợ'), dica: T('dúvida, bug ou sugestão', 'question, bug or idea', 'duda, bug o sugerencia', 'câu hỏi, lỗi hoặc góp ý') }
    ] },
    { solo: true, ouro: true, href: 'loja.html?v=p04', nome: T('Loja', 'Store', 'Tienda', 'Cửa hàng') }
  ];
  var CTA = { href: 'index.html#comprar', nome: T('☥ Founder', '☥ Founder', '☥ Founder', '☥ Founder') };

  /* Icones do menu (Ionicons, MIT), por link. Item novo sem icone aqui aparece so' com o texto. */
  var IC = {"conheca.html": "<circle cx=\"256\" cy=\"256\" r=\"24\"/><path d=\"M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48zm105.07 113.33l-46.88 117.2a64 64 0 01-35.66 35.66l-117.2 46.88a8 8 0 01-10.4-10.4l46.88-117.2a64 64 0 0135.66-35.66l117.2-46.88a8 8 0 0110.4 10.4z\"/>", "features.html": "<path d=\"M256 256c-13.47 0-26.94-2.39-37.44-7.17l-148-67.49C63.79 178.26 48 169.25 48 152.24s15.79-26 22.58-29.12l149.28-68.07c20.57-9.4 51.61-9.4 72.19 0l149.37 68.07c6.79 3.09 22.58 12.1 22.58 29.12s-15.79 26-22.58 29.11l-148 67.48C282.94 253.61 269.47 256 256 256zm176.76-100.86z\"/><path d=\"M441.36 226.81L426.27 220l-38.77 17.74-94 43c-10.5 4.8-24 7.19-37.44 7.19s-26.93-2.39-37.42-7.19l-94.07-43L85.79 220l-15.22 6.84C63.79 229.93 48 239 48 256s15.79 26.08 22.56 29.17l148 67.63C229 357.6 242.49 360 256 360s26.94-2.4 37.44-7.19l147.87-67.61c6.81-3.09 22.69-12.11 22.69-29.2s-15.77-26.07-22.64-29.19z\"/><path d=\"M441.36 330.8l-15.09-6.8-38.77 17.73-94 42.95c-10.5 4.78-24 7.18-37.44 7.18s-26.93-2.39-37.42-7.18l-94.07-43L85.79 324l-15.22 6.84C63.79 333.93 48 343 48 360s15.79 26.07 22.56 29.15l148 67.59C229 461.52 242.54 464 256 464s26.88-2.48 37.38-7.27l147.92-67.57c6.82-3.08 22.7-12.1 22.7-29.16s-15.77-26.07-22.64-29.2z\"/>", "novidades.html": "<path d=\"M208 512a24.84 24.84 0 01-23.34-16l-39.84-103.6a16.06 16.06 0 00-9.19-9.19L32 343.34a25 25 0 010-46.68l103.6-39.84a16.06 16.06 0 009.19-9.19L184.66 144a25 25 0 0146.68 0l39.84 103.6a16.06 16.06 0 009.19 9.19l103 39.63a25.49 25.49 0 0116.63 24.1 24.82 24.82 0 01-16 22.82l-103.6 39.84a16.06 16.06 0 00-9.19 9.19L231.34 496A24.84 24.84 0 01208 512zm66.85-254.84zM88 176a14.67 14.67 0 01-13.69-9.4l-16.86-43.84a7.28 7.28 0 00-4.21-4.21L9.4 101.69a14.67 14.67 0 010-27.38l43.84-16.86a7.31 7.31 0 004.21-4.21L74.16 9.79A15 15 0 0186.23.11a14.67 14.67 0 0115.46 9.29l16.86 43.84a7.31 7.31 0 004.21 4.21l43.84 16.86a14.67 14.67 0 010 27.38l-43.84 16.86a7.28 7.28 0 00-4.21 4.21l-16.86 43.84A14.67 14.67 0 0188 176zM400 256a16 16 0 01-14.93-10.26l-22.84-59.37a8 8 0 00-4.6-4.6l-59.37-22.84a16 16 0 010-29.86l59.37-22.84a8 8 0 004.6-4.6l22.67-58.95a16.45 16.45 0 0113.17-10.57 16 16 0 0116.86 10.15l22.84 59.37a8 8 0 004.6 4.6l59.37 22.84a16 16 0 010 29.86l-59.37 22.84a8 8 0 00-4.6 4.6l-22.84 59.37A16 16 0 01400 256z\"/>", "mods.html": "<path d=\"M256 176a80 80 0 1080 80 80.09 80.09 0 00-80-80zm0 112a32 32 0 1132-32 32 32 0 01-32 32z\"/><path d=\"M414.39 97.61A224 224 0 1097.61 414.39 224 224 0 10414.39 97.61zM256 368a112 112 0 11112-112 112.12 112.12 0 01-112 112z\"/>", "conheca.html#egito": "<path d=\"M202.24 74C166.11 56.75 115.61 48.3 48 48a31.36 31.36 0 00-17.92 5.33A32 32 0 0016 79.9V366c0 19.34 13.76 33.93 32 33.93 71.07 0 142.36 6.64 185.06 47a4.11 4.11 0 006.94-3V106.82a15.89 15.89 0 00-5.46-12A143 143 0 00202.24 74zM481.92 53.3A31.33 31.33 0 00464 48c-67.61.3-118.11 8.71-154.24 26a143.31 143.31 0 00-32.31 20.78 15.93 15.93 0 00-5.45 12v337.13a3.93 3.93 0 006.68 2.81c25.67-25.5 70.72-46.82 185.36-46.81a32 32 0 0032-32v-288a32 32 0 00-14.12-26.61z\"/>", "torneio.html": "<path d=\"M464 80h-60.1a4 4 0 01-4-4V63.92a32 32 0 00-32-31.92l-223.79.26a32 32 0 00-31.94 31.93V76a4 4 0 01-4 4H48a16 16 0 00-16 16v16c0 54.53 30 112.45 76.52 125.35a7.82 7.82 0 015.55 5.9c5.77 26.89 23.52 52.5 51.41 73.61 20.91 15.83 45.85 27.5 68.27 32.48a8 8 0 016.25 7.8V444a4 4 0 01-4 4h-59.55c-8.61 0-16 6.62-16.43 15.23A16 16 0 00176 480h159.55c8.61 0 16-6.62 16.43-15.23A16 16 0 00336 448h-60a4 4 0 01-4-4v-86.86a8 8 0 016.25-7.8c22.42-5 47.36-16.65 68.27-32.48 27.89-21.11 45.64-46.72 51.41-73.61a7.82 7.82 0 015.55-5.9C450 224.45 480 166.53 480 112V96a16 16 0 00-16-16zM112 198.22a4 4 0 01-6 3.45c-10.26-6.11-17.75-15.37-22.14-21.89-11.91-17.69-19-40.67-19.79-63.63a4 4 0 014-4.15h40a4 4 0 014 4c-.02 27.45-.07 58.87-.07 82.22zm316.13-18.44c-4.39 6.52-11.87 15.78-22.13 21.89a4 4 0 01-6-3.46c0-26.51 0-56.63-.05-82.21a4 4 0 014-4h40a4 4 0 014 4.15c-.79 22.96-7.9 45.94-19.81 63.63z\"/>", "ranking.html": "<path d=\"M320 32H192a32 32 0 00-32 32v412a4 4 0 004 4h184a4 4 0 004-4V64a32 32 0 00-32-32zM464 192h-72a8 8 0 00-8 8v272a8 8 0 008 8h80a24 24 0 0024-24V224a32 32 0 00-32-32zM48 128a32 32 0 00-32 32v296a24 24 0 0024 24h80a8 8 0 008-8V136a8 8 0 00-8-8z\"/>", "torre.html": "<path d=\"M256 256s-48-96-126-96c-54.12 0-98 43-98 96s43.88 96 98 96c30 0 56.45-13.18 78-32M256 256s48 96 126 96c54.12 0 98-43 98-96s-43.88-96-98-96c-29.37 0-56.66 13.75-78 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"48\"/>", "conquistas.html": "<path d=\"M269 335.61q-6.33.47-12.78.47c-5.23 0-10.4-.24-15.51-.69a176.11 176.11 0 01-127.67-72.94 4 4 0 00-6.77.35l-72 129.4c-2.74 5-3.17 11-.28 15.88A16.78 16.78 0 0048.22 416h78a15.28 15.28 0 0113.62 7.33L178.5 488a16.26 16.26 0 0013.75 8c5.94-.33 12.09-4.19 14.56-9.6l66.11-145.15a4 4 0 00-3.92-5.64zM477.64 391.88l-71.53-129.17a4 4 0 00-6.74-.36 176.5 176.5 0 01-78.31 61.42 16.09 16.09 0 00-8.72 8.25l-36.86 81.1a7.92 7.92 0 000 6.6l30.27 66.59c2.45 5.41 8.59 9.36 14.52 9.69a16.3 16.3 0 0013.7-8.12l38.53-64.58c2.89-4.85 8.13-7.33 13.78-7.3h78.77c6.67 0 11.72-3.48 14-10a16.92 16.92 0 00-1.41-14.12z\"/><ellipse cx=\"256.26\" cy=\"160\" rx=\"48.01\" ry=\"48\"/><path d=\"M256.26 16c-79.42 0-144 64.59-144 144s64.61 144 144 144 144-64.6 144-144-64.59-144-144-144zm0 224a80 80 0 1180-80 80.1 80.1 0 01-80 80z\"/>", "catalogo.html": "<path d=\"M368 96H144a16 16 0 010-32h224a16 16 0 010 32zM400 144H112a16 16 0 010-32h288a16 16 0 010 32zM419.13 448H92.87A44.92 44.92 0 0148 403.13V204.87A44.92 44.92 0 0192.87 160h326.26A44.92 44.92 0 01464 204.87v198.26A44.92 44.92 0 01419.13 448z\"/>", "boosters.html": "<path d=\"M200 144h40v-40a40 40 0 10-40 40zM352 104a40 40 0 00-80 0v40h40a40 40 0 0040-40z\" fill=\"none\"/><path d=\"M80 416a64 64 0 0064 64h92a4 4 0 004-4V292a4 4 0 00-4-4H88a8 8 0 00-8 8zM240 252V144h32v108a4 4 0 004 4h140a47.93 47.93 0 0016-2.75A48.09 48.09 0 00464 208v-16a48 48 0 00-48-48h-40.54a2 2 0 01-1.7-3A72 72 0 00256 58.82 72 72 0 00138.24 141a2 2 0 01-1.7 3H96a48 48 0 00-48 48v16a48.09 48.09 0 0032 45.25A47.93 47.93 0 0096 256h140a4 4 0 004-4zm32-148a40 40 0 1140 40h-40zm-74.86-39.9A40 40 0 01240 104v40h-40a40 40 0 01-2.86-79.89zM276 480h92a64 64 0 0064-64V296a8 8 0 00-8-8H276a4 4 0 00-4 4v184a4 4 0 004 4z\"/>", "banlist.html": "<circle fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"48\" cx=\"256\" cy=\"256\" r=\"200\"/><path stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"48\" d=\"M114.58 114.58l282.84 282.84\"/>", "montar_deck.html": "<path d=\"M503.58 126.2a16.85 16.85 0 00-27.07-4.55l-51.15 51.15a11.15 11.15 0 01-15.66 0l-22.48-22.48a11.17 11.17 0 010-15.67l50.88-50.89a16.85 16.85 0 00-5.27-27.4c-39.71-17-89.08-7.45-120 23.29-26.81 26.61-34.83 68-22 113.7a11 11 0 01-3.16 11.1L114.77 365.1a56.76 56.76 0 1080.14 80.18L357 272.08a11 11 0 0110.9-3.17c45 12 86 4 112.43-22 15.2-15 25.81-36.17 29.89-59.71 3.83-22.2 1.41-44.44-6.64-61z\"/><path d=\"M437.33 378.41c-13.94-11.59-43.72-38.4-74.07-66.22l-66.07 70.61c28.24 30 53.8 57.85 65 70.88l.07.08A30 30 0 00383.72 464h1.1a30.11 30.11 0 0021-8.62l.07-.07 33.43-33.37a29.46 29.46 0 00-2-43.53zM118.54 214.55a20.48 20.48 0 00-3-10.76 2.76 2.76 0 012.62-4.22h.06c.84.09 5.33.74 11.7 4.61 4.73 2.87 18.23 12.08 41.73 35.54a34.23 34.23 0 007.22 22.12l66.23-61.55a33.73 33.73 0 00-21.6-9.2 2.65 2.65 0 01-.21-.26l-.65-.69-24.54-33.84a28.45 28.45 0 01-4-26.11 35.23 35.23 0 0111.78-16.35c5.69-4.41 18.53-9.72 29.44-10.62a52.92 52.92 0 0115.19.94 65.57 65.57 0 017.06 2.13 15.46 15.46 0 002.15.63 16 16 0 0016.38-25.06c-.26-.35-1.32-1.79-2.89-3.73a91.85 91.85 0 00-9.6-10.36c-8.15-7.36-29.27-19.77-57-19.77a123.13 123.13 0 00-46.3 9c-38.37 15.45-63.47 36.58-75.01 47.79l-.09.09A222.14 222.14 0 0063.7 129.5a27 27 0 00-4.7 11.77 7.33 7.33 0 01-7.71 6.17H50.2a20.65 20.65 0 00-14.59 5.9L6.16 182.05l-.32.32a20.89 20.89 0 00-.24 28.72c.19.2.37.39.57.58L53.67 258a21 21 0 0014.65 6 20.65 20.65 0 0014.59-5.9l29.46-28.79a20.51 20.51 0 006.17-14.76z\"/>", "ativar_dispositivo.html": "<path d=\"M336 0H176a64 64 0 00-64 64v384a64 64 0 0064 64h160a64 64 0 0064-64V64a64 64 0 00-64-64zm32 448a32 32 0 01-32 32H176a32 32 0 01-32-32V64a32 32 0 0132-32h11.35a7.94 7.94 0 017.3 4.75A32 32 0 00224 56h64a32 32 0 0029.35-19.25 7.94 7.94 0 017.3-4.75H336a32 32 0 0132 32z\"/><path d=\"M336 48a11.88 11.88 0 00-9.53 4.69A48 48 0 01288 72h-64a48 48 0 01-38.47-19.31A11.88 11.88 0 00176 48a16 16 0 00-16 16v384a16 16 0 0016 16h160a16 16 0 0016-16V64a16 16 0 00-16-16z\"/><path d=\"M336 0H176a64 64 0 00-64 64v384a64 64 0 0064 64h160a64 64 0 0064-64V64a64 64 0 00-64-64zm32 448a32 32 0 01-32 32H176a32 32 0 01-32-32V64a32 32 0 0132-32h11.35a7.94 7.94 0 017.3 4.75A32 32 0 00224 56h64a32 32 0 0029.35-19.25 7.94 7.94 0 017.3-4.75H336a32 32 0 0132 32z\"/>", "ajuda.html": "<path d=\"M256 64C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64zm-6 304a20 20 0 1120-20 20 20 0 01-20 20zm33.44-102C267.23 276.88 265 286.85 265 296a14 14 0 01-28 0c0-21.91 10.08-39.33 30.82-53.26C287.1 229.8 298 221.6 298 203.57c0-12.26-7-21.57-21.49-28.46-3.41-1.62-11-3.2-20.34-3.09-11.72.15-20.82 2.95-27.83 8.59C215.12 191.25 214 202.83 214 203a14 14 0 11-28-1.35c.11-2.43 1.8-24.32 24.77-42.8 11.91-9.58 27.06-14.56 45-14.78 12.7-.15 24.63 2 32.72 5.82C312.7 161.34 326 180.43 326 203.57c0 33.83-22.61 49.02-42.56 62.43z\"/>", "guia.html": "<path d=\"M368 32H144a64.07 64.07 0 00-64 64v320a64.07 64.07 0 0064 64h224a64.07 64.07 0 0064-64V96a64.07 64.07 0 00-64-64zM256 304h-80a16 16 0 010-32h80a16 16 0 010 32zm80-80H176a16 16 0 010-32h160a16 16 0 010 32zm0-80H176a16 16 0 010-32h160a16 16 0 010 32z\"/>", "suporte.html": "<path d=\"M60.44 389.17c0 .07 0 .2-.08.38.03-.12.05-.25.08-.38zM439.9 405.6a26.77 26.77 0 01-9.59-2l-56.78-20.13-.42-.17a9.88 9.88 0 00-3.91-.76 10.32 10.32 0 00-3.62.66c-1.38.52-13.81 5.19-26.85 8.77-7.07 1.94-31.68 8.27-51.43 8.27-50.48 0-97.68-19.4-132.89-54.63A183.38 183.38 0 01100.3 215.1a175.9 175.9 0 014.06-37.58c8.79-40.62 32.07-77.57 65.55-104A194.76 194.76 0 01290.3 32c52.21 0 100.86 20 137 56.18 34.16 34.27 52.88 79.33 52.73 126.87a177.86 177.86 0 01-30.3 99.15l-.19.28-.74 1c-.17.23-.34.45-.5.68l-.15.27a21.63 21.63 0 00-1.08 2.09l15.74 55.94a26.42 26.42 0 011.12 7.11 24 24 0 01-24.03 24.03z\"/><path d=\"M299.87 425.39a15.74 15.74 0 00-10.29-8.1c-5.78-1.53-12.52-1.27-17.67-1.65a201.78 201.78 0 01-128.82-58.75A199.21 199.21 0 0186.4 244.16C85 234.42 85 232 85 232a16 16 0 00-28-10.58s-7.88 8.58-11.6 17.19a162.09 162.09 0 0011 150.06C59 393 59 395 58.42 399.5c-2.73 14.11-7.51 39-10 51.91a24 24 0 008 22.92l.46.39A24.34 24.34 0 0072 480a23.42 23.42 0 009-1.79l53.51-20.65a8.05 8.05 0 015.72 0c21.07 7.84 43 12 63.78 12a176 176 0 0074.91-16.66c5.46-2.56 14-5.34 19-11.12a15 15 0 001.95-16.39z\"/>", "loja": "<path d=\"M480 448h-12a4 4 0 01-4-4V273.51a4 4 0 00-5.24-3.86 104.92 104.92 0 01-28.32 4.78c-1.18 0-2.3.05-3.4.05a108.22 108.22 0 01-52.85-13.64 8.23 8.23 0 00-8 0 108.18 108.18 0 01-52.84 13.64 106.11 106.11 0 01-52.46-13.79 8.21 8.21 0 00-8.09 0 108.14 108.14 0 01-53.16 13.8 106.19 106.19 0 01-52.77-14 8.25 8.25 0 00-8.16 0 106.19 106.19 0 01-52.77 14c-1.09 0-2.19 0-3.37-.05h-.06a104.91 104.91 0 01-29.28-5.09 4 4 0 00-5.23 3.8V444a4 4 0 01-4 4H32.5c-8.64 0-16.1 6.64-16.48 15.28A16 16 0 0032 480h447.5c8.64 0 16.1-6.64 16.48-15.28A16 16 0 00480 448zm-256-68a4 4 0 01-4 4h-88a4 4 0 01-4-4v-64a12 12 0 0112-12h72a12 12 0 0112 12zm156 68h-72a4 4 0 01-4-4V316a12 12 0 0112-12h56a12 12 0 0112 12v128a4 4 0 01-4 4zM492.57 170.28l-42.92-98.49C438.41 47.62 412.74 32 384.25 32H127.7c-28.49 0-54.16 15.62-65.4 39.79l-42.92 98.49c-9 19.41 2.89 39.34 2.9 39.35l.28.45c.49.78 1.36 2 1.89 2.78.05.06.09.13.14.2l5 6.05a7.45 7.45 0 00.6.65l5 4.83.42.36a69.65 69.65 0 009.39 6.78v.05a74 74 0 0036 10.67h2.47a76.08 76.08 0 0051.89-20.31l.33-.31a7.94 7.94 0 0110.89 0l.33.31a77.3 77.3 0 00104.46 0 8 8 0 0110.87 0 77.31 77.31 0 00104.21.23 7.88 7.88 0 0110.71 0 76.81 76.81 0 0052.31 20.08h2.49a71.35 71.35 0 0035-10.7c.95-.57 1.86-1.17 2.78-1.77A71.33 71.33 0 00488 212.17l1.74-2.63q.26-.4.48-.84c1.66-3.38 10.56-20.76 2.35-38.42z\"/>", "chave": "<path d=\"M218.1 167.17c0 13 0 25.6 4.1 37.4-43.1 50.6-156.9 184.3-167.5 194.5a20.17 20.17 0 00-6.7 15c0 8.5 5.2 16.7 9.6 21.3 6.6 6.9 34.8 33 40 28 15.4-15 18.5-19 24.8-25.2 9.5-9.3-1-28.3 2.3-36s6.8-9.2 12.5-10.4 15.8 2.9 23.7 3c8.3.1 12.8-3.4 19-9.2 5-4.6 8.6-8.9 8.7-15.6.2-9-12.8-20.9-3.1-30.4s23.7 6.2 34 5 22.8-15.5 24.1-21.6-11.7-21.8-9.7-30.7c.7-3 6.8-10 11.4-11s25 6.9 29.6 5.9c5.6-1.2 12.1-7.1 17.4-10.4 15.5 6.7 29.6 9.4 47.7 9.4 68.5 0 124-53.4 124-119.2S408.5 48 340 48s-121.9 53.37-121.9 119.17zM400 144a32 32 0 11-32-32 32 32 0 0132 32z\"/>", "discord": "<path d=\"M464 66.52A50 50 0 00414.12 17L97.64 16A49.65 49.65 0 0048 65.52V392c0 27.3 22.28 48 49.64 48H368l-13-44 109 100zM324.65 329.81s-8.72-10.39-16-19.32C340.39 301.55 352.5 282 352.5 282a139 139 0 01-27.85 14.25 173.31 173.31 0 01-35.11 10.39 170.05 170.05 0 01-62.72-.24 184.45 184.45 0 01-35.59-10.4 141.46 141.46 0 01-17.68-8.21c-.73-.48-1.45-.72-2.18-1.21-.49-.24-.73-.48-1-.48-4.36-2.42-6.78-4.11-6.78-4.11s11.62 19.09 42.38 28.26c-7.27 9.18-16.23 19.81-16.23 19.81-53.51-1.69-73.85-36.47-73.85-36.47 0-77.06 34.87-139.62 34.87-139.62 34.87-25.85 67.8-25.12 67.8-25.12l2.42 2.9c-43.59 12.32-63.44 31.4-63.44 31.4s5.32-2.9 14.28-6.77c25.91-11.35 46.5-14.25 55-15.21a24 24 0 014.12-.49 205.62 205.62 0 0148.91-.48 201.62 201.62 0 0172.89 22.95s-19.13-18.15-60.3-30.45l3.39-3.86s33.17-.73 67.81 25.16c0 0 34.87 62.56 34.87 139.62 0-.28-20.35 34.5-73.86 36.19z\"/><path d=\"M212.05 218c-13.8 0-24.7 11.84-24.7 26.57s11.14 26.57 24.7 26.57c13.8 0 24.7-11.83 24.7-26.57.25-14.76-10.9-26.57-24.7-26.57zM300.43 218c-13.8 0-24.7 11.84-24.7 26.57s11.14 26.57 24.7 26.57c13.81 0 24.7-11.83 24.7-26.57S314 218 300.43 218z\"/>", "casa": "<path d=\"M261.56 101.28a8 8 0 00-11.06 0L66.4 277.15a8 8 0 00-2.47 5.79L63.9 448a32 32 0 0032 32H192a16 16 0 0016-16V328a8 8 0 018-8h80a8 8 0 018 8v136a16 16 0 0016 16h96.06a32 32 0 0032-32V282.94a8 8 0 00-2.47-5.79z\"/><path d=\"M490.91 244.15l-74.8-71.56V64a16 16 0 00-16-16h-48a16 16 0 00-16 16v32l-57.92-55.38C272.77 35.14 264.71 32 256 32c-8.68 0-16.72 3.14-22.14 8.63l-212.7 203.5c-6.22 6-7 15.87-1.34 22.37A16 16 0 0043 267.56L250.5 69.28a8 8 0 0111.06 0l207.52 198.28a16 16 0 0022.59-.44c6.14-6.36 5.63-16.86-.76-22.97z\"/>"};
  function ico(k) { return IC[k] ? '<svg class="nv-i" viewBox="0 0 512 512" aria-hidden="true">' + IC[k] + '</svg>' : ''; }

  var pagina = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (pagina === '') pagina = 'index.html';
  var naInicial = pagina === 'index.html';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function spans(t) {
    return '<span data-lang="pt">' + esc(t.pt) + '</span><span data-lang="en">' + esc(t.en) +
      '</span><span data-lang="es">' + esc(t.es) + '</span><span data-lang="vi">' + esc(t.vi) + '</span>';
  }
  /* Na inicial, "index.html#x" vira "#x" (rola sem recarregar). */
  function link(h) { return naInicial && h.indexOf('index.html#') === 0 ? h.slice(10) : h; }
  function ativo(h) {
    var arq = h.split('#')[0].split('?')[0].toLowerCase();
    return h.indexOf('#') < 0 && arq === pagina;
  }

  /* ── PC: grupos com submenu, no mesmo HTML que o CSS das paginas ja estiliza ── */
  var pc = '';
  MENU.forEach(function (m) {
    if (m.solo) {
      pc += '<a class="nav-solo' + (m.ouro ? ' nav-ouro' : '') + (ativo(m.href) ? ' ativo' : '') + '" href="' + link(m.href) + '">' + (m.ouro ? ico('loja') : '') + spans(m.nome) + '</a>';
      return;
    }
    var temAtivo = m.itens.some(function (i) { return ativo(i.href); });
    pc += '<div class="nav-grupo' + (temAtivo ? ' tem-ativo' : '') + '">' +
      '<button class="nav-grupo-bt" type="button" aria-expanded="false">' + spans(m.grupo) + '<i class="nav-caret" aria-hidden="true"></i></button>' +
      '<div class="nav-drop">';
    m.itens.forEach(function (i) {
      pc += '<a href="' + link(i.href) + '"' + (ativo(i.href) ? ' class="ativo" aria-current="page"' : '') + '>' +
        ico(i.href) + '<b>' + spans(i.nome) + '</b><small>' + spans(i.dica) + '</small></a>';
    });
    pc += '</div></div>';
  });
  var nav = document.getElementById('nav');
  var alvoPc = nav && nav.querySelector('.nav-links');
  if (alvoPc) alvoPc.innerHTML = pc;
  if (nav) {
    var cta = nav.querySelector('.nav-cta');
    if (cta) { cta.setAttribute('href', link(CTA.href)); cta.innerHTML = ico('chave') + '<span>Founder</span>'; }
    var dc = nav.querySelector('.discord-nav-badge');
    if (dc && !dc.querySelector('.nv-i')) { dc.insertAdjacentHTML('afterbegin', ico('discord')); }
  }

  /* ── Celular: botao no topo que abre a mesma lista, agrupada igual ao PC ── */
  if (!nav) return;
  var bt = document.createElement('button');
  bt.type = 'button';
  bt.className = 'fx-burger';
  bt.setAttribute('aria-label', 'Menu');
  bt.setAttribute('aria-expanded', 'false');
  bt.setAttribute('aria-controls', 'fx-gaveta');
  bt.innerHTML = '<span></span><span></span><span></span>';
  /* No grupo da direita (idioma + Founder), para nao sair da tela no celular. */
  var direita = nav.lastElementChild && nav.lastElementChild.querySelector('.lang-pick, .nav-cta') ? nav.lastElementChild : nav;
  /* Celular: a loja fica sempre a um toque, ao lado do botao do menu. */
  var lj = document.createElement('a');
  lj.className = 'nv-loja'; lj.href = 'loja.html?v=p04'; lj.innerHTML = ico('loja') + spans(T('Loja', 'Store', 'Tienda', 'Cửa hàng'));
  direita.insertBefore(lj, direita.querySelector('.lang-pick') || null);
  direita.classList.add('nv-dir');
  direita.appendChild(bt);

  var gaveta = document.createElement('div');
  gaveta.id = 'fx-gaveta';
  gaveta.className = 'fx-gaveta';
  gaveta.setAttribute('aria-hidden', 'true');
  var g = '<div class="fx-gaveta-fundo" data-fecha></div><div class="fx-gaveta-painel" role="navigation" aria-label="Menu">' +
    '<div class="fx-gaveta-topo"><img src="/img/logo-nav.webp" alt="" width="36" height="36">' +
    '<span class="fx-gaveta-tit">Forbidden Legacy</span>' +
    '<button type="button" class="fx-gaveta-x" data-fecha aria-label="Fechar">×</button></div>' +
    '<div class="nv-atalhos"><a class="nv-a1" href="' + link(CTA.href) + '">' + ico('chave') + '<span>Founder</span></a><a class="nv-a2" href="loja.html?v=p04">' + ico('loja') + spans(T('Loja', 'Store', 'Tienda', 'Cửa hàng')) + '</a></div>' +
    '<div class="fx-gaveta-lista">';
  MENU.forEach(function (m) {
    if (m.solo) {
      if (m.ouro) return; /* a loja ja' esta no alto da lista */
      g += '<a class="fx-gaveta-solo' + (m.ouro ? ' nav-ouro' : '') + (ativo(m.href) ? ' ativo' : '') + '" href="' + link(m.href) + '">' + spans(m.nome) + '</a>';
      return;
    }
    g += '<div class="fx-gaveta-grupo"><div class="fx-gaveta-rotulo">' + spans(m.grupo) + '</div>';
    m.itens.forEach(function (i) {
      g += '<a href="' + link(i.href) + '"' + (ativo(i.href) ? ' class="ativo" aria-current="page"' : '') + '>' +
        ico(i.href) + '<b>' + spans(i.nome) + '</b><small>' + spans(i.dica) + '</small></a>';
    });
    g += '</div>';
  });
  g += '</div></div>';
  gaveta.innerHTML = g;
  document.body.appendChild(gaveta);

  function abre(sim) {
    gaveta.classList.toggle('aberta', sim);
    gaveta.setAttribute('aria-hidden', sim ? 'false' : 'true');
    bt.setAttribute('aria-expanded', sim ? 'true' : 'false');
    bt.classList.toggle('aberto', sim);
    document.documentElement.classList.toggle('fx-trava-rolagem', sim);
  }
  bt.addEventListener('click', function (e) { e.stopPropagation(); abre(!gaveta.classList.contains('aberta')); });
  gaveta.addEventListener('click', function (e) {
    if (e.target.closest('[data-fecha]') || e.target.closest('a')) abre(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abre(false); });
  window.addEventListener('resize', function () { if (innerWidth > 1000) abre(false); });
})();

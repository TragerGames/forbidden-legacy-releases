/* CARTAS DO SITE (2026-12-24): dados, regras da banlist e ficha da carta, num
   lugar so para Catalogo, Boosters, Banlist e Monte seu Deck.
   Os dados saem do jogo (Tools/sincronizar_site.py no repo do jogo); aqui so se
   le. As regras abaixo sao as de Scripts/deck/deck_banlist_rules.gd e
   Scripts/pvp/pvp_formato.gd. */
(function () {
  'use strict';
  var FLC = window.FLC = { cartas: [], ban: null, orig: null, v: '' };
  var porNome = {}, porSlug = {}, pedidos = {};

  /* ── idioma ── */
  FLC.lang = function () { return document.documentElement.getAttribute('data-lang-ativo') || 'pt'; };
  FLC.il = function () { return { en: 1, es: 2, vi: 3 }[FLC.lang()] || 0; };
  FLC.t = function (a) { return a ? (a[FLC.il()] || a[1] || a[0]) : ''; };
  FLC.num = function (n) { return Number(n).toLocaleString({ pt: 'pt-BR', en: 'en-US', es: 'es-ES', vi: 'vi-VN' }[FLC.lang()] || 'pt-BR'); };
  FLC.esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var t = FLC.t, esc = FLC.esc;
  /* busca sem acento: "dragao" acha "Dragão" */
  FLC.limpo = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };

  var TIPO = { Monster: ['Monstro', 'Monster', 'Monstruo', 'Quái thú'], Spell: ['Magia', 'Spell', 'Magia', 'Phép'], Trap: ['Armadilha', 'Trap', 'Trampa', 'Bẫy'], Equip: ['Equipamento', 'Equip', 'Equipo', 'Trang bị'], Field: ['Campo', 'Field', 'Campo', 'Môi trường'] };
  /* nomes do proprio jogo (EditorDeckArte.NOMES_TIPO e NOMES_ATRIBUTO) */
  var RACA = { 'dragon': ['Dragão', 'Dragon', 'Dragón', 'Rồng'], 'spellcaster': ['Mago', 'Spellcaster', 'Lanzador de Conjuros', 'Pháp sư'], 'warrior': ['Guerreiro', 'Warrior', 'Guerrero', 'Chiến binh'], 'beast': ['Besta', 'Beast', 'Bestia', 'Thú'], 'beastwarrior': ['Besta-Guerreira', 'Beast-Warrior', 'Guerrero-Bestia', 'Thú chiến binh'], 'winged_beast': ['Besta Alada', 'Winged Beast', 'Bestia Alada', 'Thú có cánh'], 'rock': ['Rocha', 'Rock', 'Roca', 'Đá'], 'machine': ['Máquina', 'Machine', 'Máquina', 'Máy móc'], 'fiend': ['Demônio', 'Fiend', 'Demonio', 'Ác quỷ'], 'fairy': ['Fada', 'Fairy', 'Hada', 'Tiên'], 'plant': ['Planta', 'Plant', 'Planta', 'Thực vật'], 'aqua': ['Aqua', 'Aqua', 'Aqua', 'Thủy'], 'fish': ['Peixe', 'Fish', 'Pez', 'Cá'], 'seaserpent': ['Serpente Marinha', 'Sea Serpent', 'Serpiente Marina', 'Rắn biển'], 'reptile': ['Réptil', 'Reptile', 'Reptil', 'Bò sát'], 'insect': ['Inseto', 'Insect', 'Insecto', 'Côn trùng'], 'thunder': ['Trovão', 'Thunder', 'Trueno', 'Sấm sét'], 'zombie': ['Zumbi', 'Zombie', 'Zombi', 'Thây ma'], 'pyro': ['Piro', 'Pyro', 'Piro', 'Hỏa'], 'dinosaur': ['Dinossauro', 'Dinosaur', 'Dinosaurio', 'Khủng long'], 'divine-beast': ['Besta Divina', 'Divine-Beast', 'Bestia Divina', 'Thú thần'], 'spell': ['Magia', 'Spell', 'Magia', 'Phép'], 'trap': ['Armadilha', 'Trap', 'Trampa', 'Bẫy'], 'equip': ['Magia de Equipamento', 'Equip Spell', 'Magia de Equipo', 'Phép trang bị'], 'field': ['Magia de Campo', 'Field Spell', 'Magia de Campo', 'Phép môi trường'], 'ritual': ['Magia de Ritual', 'Ritual Spell', 'Magia de Ritual', 'Phép nghi thức'] };
  var ATRIB = { 'DARK': ['Trevas', 'Dark', 'Oscuridad', 'Bóng tối'], 'LIGHT': ['Luz', 'Light', 'Luz', 'Ánh sáng'], 'EARTH': ['Terra', 'Earth', 'Tierra', 'Đất'], 'WATER': ['Água', 'Water', 'Agua', 'Nước'], 'FIRE': ['Fogo', 'Fire', 'Fuego', 'Lửa'], 'WIND': ['Vento', 'Wind', 'Viento', 'Gió'], 'DIVINE': ['Divino', 'Divine', 'Divino', 'Thần'] };
  FLC.TIPO = TIPO; FLC.RACA = RACA; FLC.ATRIB = ATRIB;
  FLC.ICO_TIPO = { Monster: 'ed_espadas', Spell: 'ed_magia', Trap: 'ed_armadilha', Equip: 'ed_equip', Field: 'ed_campo' };
  FLC.FAMILIAS = [['divino', ['Divinos', 'Divine', 'Divinos', 'Thần']], ['ataque', ['Ataque', 'Attack', 'Ataque', 'Tấn công']], ['burn', ['Dano direto', 'Direct damage', 'Daño directo', 'Sát thương trực tiếp']], ['remocao', ['Remoção', 'Removal', 'Remoción', 'Loại bỏ']], ['protecao', ['Proteção', 'Protection', 'Protección', 'Bảo vệ']], ['trava', ['Negação e trava', 'Negation and lock', 'Negación y bloqueo', 'Vô hiệu và khóa']], ['forca', ['Força', 'Power', 'Fuerza', 'Sức mạnh']], ['acel', ['Aceleração', 'Acceleration', 'Aceleración', 'Tăng tốc']], ['vida', ['Vida', 'Life', 'Vida', 'Sinh lực']], ['especial', ['Especiais', 'Special', 'Especiales', 'Đặc biệt']]];
  var S = {
    copias: [['Até %n cópia', 'Até %n cópias'], ['Up to %n copy', 'Up to %n copies'], ['Hasta %n copia', 'Hasta %n copias'], ['Tối đa %n bản', 'Tối đa %n bản']],
    monstros: [['%n monstro', '%n monstros'], ['%n monster', '%n monsters'], ['%n monstruo', '%n monstruos'], ['%n quái thú', '%n quái thú']],
    suportes: [['%n magia ou armadilha', '%n magias e armadilhas'], ['%n spell or trap', '%n spells and traps'], ['%n magia o trampa', '%n magias y trampas'], ['%n phép hoặc bẫy', '%n phép và bẫy']],
    cartas: [['%n carta', '%n cartas'], ['%n card', '%n cards'], ['%n carta', '%n cartas'], ['%n lá', '%n lá']]
  };
  FLC.pl = function (k, n) { var a = S[k][FLC.il()] || S[k][1]; return a[n === 1 ? 0 : 1].replace('%n', FLC.num(n)); };

  /* ── dados ── */
  function json(nome) {
    if (!pedidos[nome]) pedidos[nome] = fetch('data/' + nome + '.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(nome); return r.json(); }).catch(function (e) { delete pedidos[nome]; throw e; });
    return pedidos[nome];
  }
  FLC.json = json;
  /* a banlist do PvP muda no servidor sem build nova: le a que ele aplica agora;
     sem resposta em 2 s, vale a copia de data/deckbuilder.json */
  function pvpNoAr() {
    return new Promise(function (ok) {
      var fim = setTimeout(function () { ok(null); }, 2000), feito = function (v) { clearTimeout(fim); ok(v); };
      fetch('https://pvp.forbiddenlegacy.com.br/formato/pvp_formato.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        var c = d && d.limites_cartas; if (!c || typeof c !== 'object' || !Object.keys(c).length) return feito(null);
        feito({ proibidas: Array.isArray(d.proibidas) ? d.proibidas : [], limites: c, limites_grupos: d.limites_grupos || {} });
      }).catch(function () { feito(null); });
    });
  }
  FLC.pronto = Promise.all([json('catalogo'), json('deckbuilder'), json('origens').catch(function () { return null; }), pvpNoAr()]).then(function (r) {
    FLC.cartas = r[0].cartas || []; FLC.v = r[0].versao || ''; FLC.ban = r[1]; FLC.orig = r[2]; if (r[3]) FLC.ban.pvp = Object.assign({}, FLC.ban.pvp, r[3]);
    FLC.cartas.forEach(function (c) { porNome[c.nome] = c; porSlug[c.slug] = c; c._n = FLC.limpo(c.nome + ' ' + (c.nome_pt || '')); });
    return FLC;
  });
  FLC.carta = function (nome) { return porNome[nome]; };
  FLC.porSlug = function (slug) { return porSlug[slug]; };
  FLC.nome = function (c) { return FLC.lang() === 'pt' ? (c.nome_pt || c.nome) : c.nome; };
  FLC.efeito = function (c) { return String(c['desc_' + FLC.lang()] || c.desc_en || c.desc_pt || '').trim().replace(/^(EFEITO|EFFECT|EFECTO|HIỆU ỨNG)\s*:\s*/i, ''); };
  FLC.atributo = function (c) { return String(c.atributo || '').toUpperCase(); };
  FLC.monstro = function (c) { return c.card_type === 'Monster'; };
  FLC.linha = function (c) {
    if (!FLC.monstro(c)) return t(TIPO[c.card_type] || [c.card_type]) + (/continu/i.test(c.tipo || '') ? ' · ' + t(['Contínua', 'Continuous', 'Continua', 'Liên tục']) : '');
    return t(RACA[c.icone_tipo] || [c.tipo]);
  };

  /* ── regras da banlist ── */
  var SUP = ['spell', 'magic', 'trap', 'equip', 'support', 'backrow'];
  var R = FLC.regras = {
    lado: function (nome) { var c = porNome[nome]; return c && c.card_type === 'Monster' ? 'monster' : 'support'; },
    grupos: function (nome) {
      var r = FLC.ban.cartas[nome]; if (!r || !r.grupos) return [];
      return r.grupos.map(function (id) { var g = FLC.ban.grupos[id]; return g ? Object.assign({ id: id }, g) : null; }).filter(Boolean);
    },
    chave: function (g, nome) { var s = String(g.scope || 'effect').toLowerCase(); return g.id + '|' + (s === 'monster' ? 'monster' : SUP.indexOf(s) >= 0 ? 'support' : R.lado(nome)); },
    /* max_in_deck_support so existe quando o lado magia/armadilha tem teto proprio */
    teto: function (g, chave) {
      var m = typeof g.max_in_deck === 'number' ? g.max_in_deck : 3;
      if (String(chave).split('|').pop() !== 'support') return m;
      return g.max_in_deck_support > 0 ? g.max_in_deck_support : m;
    },
    /* versao Toon divide o limite de copias com a original */
    copia: function (nome) { var r = FLC.ban.cartas[nome]; return r && r.conta_como ? r.conta_como : nome; },
    limite: function (nome) {
      var r = FLC.ban.cartas[nome], o = FLC.ban.cartas[R.copia(nome)];
      if (r && typeof r.limite === 'number') return r.limite;
      if (o && typeof o.limite === 'number') return o.limite;
      return FLC.ban.limite_padrao || 3;
    },
    /* PvP: vale o menor entre o limite normal e o do PvP */
    limitePvp: function (nome) {
      var p = FLC.ban.pvp; if (!p) return R.limite(nome);
      if ((p.proibidas || []).indexOf(nome) >= 0) return 0;
      return [nome, R.copia(nome)].reduce(function (m, n) { var v = p.limites[n]; return typeof v === 'number' ? Math.min(m, v) : m; }, R.limite(nome));
    }
  };
  /* chave de contagem do grupo no modo: no PvP so valem os grupos proprios dele */
  R.contas = function (nome, modo) {
    var pg = modo === 'pvp' ? (FLC.ban.pvp && FLC.ban.pvp.limites_grupos) || {} : null;
    return R.grupos(nome).filter(function (g) { return !pg || pg[g.id]; }).map(function (g) { var k = R.chave(g, nome); return { grupo: g, chave: k, max: pg ? pg[g.id] : R.teto(g, k) }; });
  };
  R.maxCopias = function (nome, modo) { return modo === 'pvp' ? R.limitePvp(nome) : R.limite(nome); };
  R.copias = function (deck, nome) { var k = R.copia(nome); return deck.filter(function (n) { return R.copia(n) === k; }).length; };
  R.contar = function (deck, modo) { var c = {}; deck.forEach(function (n) { R.contas(n, modo).forEach(function (x) { c[x.chave] = (c[x.chave] || 0) + 1; }); }); return c; };
  /* null = pode; senao diz qual limite barrou (mesma ordem do jogo: copias, depois grupos) */
  R.barra = function (deck, nome, modo) {
    var lim = R.maxCopias(nome, modo); if (R.copias(deck, nome) >= lim) return { tipo: 'carta', max: lim };
    var c = R.contar(deck, modo), x = R.contas(nome, modo).filter(function (x) { return (c[x.chave] || 0) >= x.max; })[0];
    return x ? { tipo: 'grupo', grupo: x.grupo, max: x.max, lado: x.chave.split('|').pop() } : null;
  };
  FLC.familia = function (g) { return g.familia || 'especial'; };
  FLC.nomeGrupo = function (g) { return (g.nome && (g.nome[FLC.lang()] || g.nome.en)) || g.label || g.id; };
  FLC.descGrupo = function (g) { return (g.desc && (g.desc[FLC.lang()] || g.desc.en)) || ''; };
  FLC.icoGrupo = function (g) { return '<img src="img/ui/ed_ban_' + FLC.familia(g) + '.webp" alt="" width="96" height="96">'; };

  /* ── pecas de tela ── */
  FLC.img = function (c, larg, extra) {
    var v = '?v=' + FLC.v;
    return '<img src="img/cartas_grande/' + c.slug + '.webp' + v + '" srcset="img/cartas/' + c.slug + '.webp' + v + ' 110w, img/cartas_grande/' + c.slug + '.webp' + v + ' 256w" sizes="' + larg + 'px" width="256" height="374" alt="' + esc(FLC.nome(c)) + '" loading="lazy" decoding="async"' + (extra || '') + '>';
  };
  FLC.selo = function (c) { return '<img class="cv-rar" src="img/raridade/rarity_' + (c.raridade_arquivo || (c.raridade === 'N' ? 'C' : c.raridade)) + '.webp?v=7" alt="' + esc(c.raridade) + '">'; };
  FLC.cartao = function (c, op) {
    op = op || {};
    var n = FLC.nome(c), m = FLC.monstro(c);
    return '<button type="button" class="cv-c" data-r="' + esc(c.raridade) + '" data-carta="' + esc(c.slug) + '"><span class="cv-img">' + (op.arte || FLC.img(c, op.larg || 160)) + (op.selo || '') + '</span><span class="cv-c-t"><b title="' + esc(n) + '">' + esc(n) + '</b><span class="cv-c-l">' + FLC.selo(c) + (op.linha || (m ? '<i>' + esc(c.atk || 0) + '</i><i class="d">' + esc(c.def || 0) + '</i>' : '<em>' + esc(FLC.linha(c)) + '</em>')) + '</span></span></button>';
  };
  FLC.seloCopias = function (n) { return '<span class="cv-lim l' + n + '">' + n + '</span>'; };
  /* limites do grupo que tem carta: [["monster", 4], ["support", 3]] */
  FLC.tetos = function (id) {
    var g = Object.assign({ id: id }, FLC.ban.grupos[id]), l = FLC.membros(id), lados = {};
    l.forEach(function (c) { lados[R.chave(g, c.nome).split('|').pop()] = 1; });
    return ['monster', 'support'].filter(function (x) { return lados[x]; }).map(function (x) { return [x, R.teto(g, id + '|' + x)]; });
  };
  var membros = null;
  FLC.membros = function (id) {
    if (!membros) { membros = {}; FLC.cartas.forEach(function (c) { R.grupos(c.nome).forEach(function (g) { (membros[g.id] = membros[g.id] || []).push(c); }); }); var P = { UR: 0, SR: 1, R: 2, N: 3 }; Object.keys(membros).forEach(function (k) { membros[k].sort(function (a, b) { return P[a.raridade] - P[b.raridade] || (Number(b.atk) || 0) - (Number(a.atk) || 0) || a.nome.localeCompare(b.nome); }); }); }
    return membros[id] || [];
  };

  /* ── ficha da carta ── */
  var F = {
    ban: ['Na banlist', 'On the banlist', 'En la banlist', 'Trong banlist'], normal: ['Duelos normais', 'Normal duels', 'Duelos normales', 'Đấu thường'], pvp: ['No PvP', 'In PvP', 'En PvP', 'Trong PvP'],
    toon: ['Divide o limite de cópias com %o.', 'Shares the copy limit with %o.', 'Comparte el límite de copias con %o.', 'Dùng chung giới hạn bản sao với %o.'],
    proibida: ['Proibida', 'Forbidden', 'Prohibida', 'Bị cấm'], grupo: ['O grupo aceita até', 'The group allows up to', 'El grupo admite hasta', 'Nhóm cho phép tối đa'], semgrupo: ['Sem grupo na banlist.', 'No banlist group.', 'Sin grupo en la banlist.', 'Không thuộc nhóm banlist nào.'],
    onde: ['Onde conseguir', 'Where to get it', 'Dónde conseguirla', 'Nhận ở đâu'], boosters: ['Boosters', 'Boosters', 'Boosters', 'Booster'], drops: ['Duelistas que soltam', 'Duelists who drop it', 'Duelistas que la sueltan', 'Đấu thủ rơi ra'], sombrio: ['Torneio Sombrio', 'Shadow Tournament', 'Torneo Sombrío', 'Giải Bóng Tối'], evento: ['Duelistas de evento e da Torre', 'Event and Tower duelists', 'Duelistas de evento y de la Torre', 'Đấu thủ sự kiện và Tháp'],
    notaEv: ['Eles soltam a carta no Free Duel quando um evento os libera, e na Torre Infinita sempre.', 'They drop the card in Free Duel when an event unlocks them, and in the Infinite Tower at any time.', 'Sueltan la carta en el Free Duel cuando un evento los libera, y en la Torre Infinita siempre.', 'Họ rơi thẻ trong Free Duel khi sự kiện mở khóa, và luôn rơi trong Tháp Vô Tận.'],
    fusao: ['Também sai por fusão no duelo.', 'You can also make it by fusion in a duel.', 'También sale por fusión en el duelo.', 'Cũng có thể tạo bằng dung hợp trong trận đấu.'], soFusao: ['Só sai por fusão no duelo.', 'Only made by fusion in a duel.', 'Solo sale por fusión en el duelo.', 'Chỉ có thể tạo bằng dung hợp trong trận đấu.'],
    exSombrio: ['Exclusiva do Torneio Sombrio: não sai em booster da loja.', 'Shadow Tournament exclusive: not in shop boosters.', 'Exclusiva del Torneo Sombrío: no sale en boosters de la tienda.', 'Độc quyền Giải Bóng Tối: không có trong booster cửa hàng.'],
    travada: ['Bloqueada até você vencer o duelista dela na campanha.', 'Locked until you beat its duelist in the campaign.', 'Bloqueada hasta vencer a su duelista en la campaña.', 'Khóa đến khi bạn thắng đấu thủ của nó trong chiến dịch.'], custom: ['Carta criada para o Forbidden Legacy. Pode vir no Booster Sombrio.', 'Card created for Forbidden Legacy. It can come from the Shadow Booster.', 'Carta creada para Forbidden Legacy. Puede salir en el Booster Sombrío.', 'Lá bài được tạo cho Forbidden Legacy. Có thể ra từ Booster Bóng Tối.'],
    sem: ['Não sai em booster nem de duelista. Costuma ser prêmio ou carta de evento encerrado.', 'Not in boosters or duelist drops. Usually a prize or a card from a past event.', 'No sale en boosters ni la sueltan duelistas. Suele ser premio o carta de un evento pasado.', 'Không có trong booster hay từ đấu thủ. Thường là phần thưởng hoặc thẻ của sự kiện đã qua.'],
    semEfeito: ['Monstro sem efeito.', 'Monster without an effect.', 'Monstruo sin efecto.', 'Quái thú không có hiệu ứng.'], arteN: ['Normal', 'Normal', 'Normal', 'Thường'], alt: ['Arte alternativa', 'Alternate art', 'Arte alternativa', 'Tranh thay thế'], altFull: ['Full Art alternativa', 'Alternate Full Art', 'Full Art alternativa', 'Full Art thay thế'],
    nivel: ['Nível', 'Level', 'Nivel', 'Cấp'], por: ['Colocar no Monte seu Deck', 'Add to the Deck Builder', 'Añadir al Arma tu Mazo', 'Thêm vào Tạo bộ bài'], fechar: ['Fechar', 'Close', 'Cerrar', 'Đóng'], ant: ['Carta anterior', 'Previous card', 'Carta anterior', 'Thẻ trước'], prox: ['Próxima carta', 'Next card', 'Carta siguiente', 'Thẻ sau']
  };
  FLC.F = F;
  var dlg = null, aberta = null, listaAberta = null, arte = 'n', aoFechar = null, voltar = null;
  function banHtml(c) {
    var gs = R.grupos(c.nome), lim = R.limite(c.nome), pv = R.limitePvp(c.nome), o = R.copia(c.nome), h = '<div class="cv-f-b"><h3>' + t(F.ban) + '</h3><div class="cv-f-lims"><div><span>' + t(F.normal) + '</span><b class="l' + lim + '">' + FLC.pl('copias', lim) + '</b></div><div><span>' + t(F.pvp) + '</span><b class="l' + pv + '">' + (pv ? FLC.pl('copias', pv) : t(F.proibida)) + '</b></div></div>';
    if (o !== c.nome) h += '<p>' + t(F.toon).replace('%o', '<b>' + esc(o) + '</b>') + '</p>';
    h += gs.map(function (g) { var k = R.chave(g, c.nome), lado = k.split('|').pop(); return '<a class="cv-f-g" style="--c:' + esc(g.cor) + '" href="banlist.html#grupo-' + g.id + '">' + FLC.icoGrupo(g) + '<span><b><em>' + esc(g.short) + '</em> ' + esc(FLC.nomeGrupo(g)) + '</b><small>' + t(F.grupo) + ' ' + FLC.pl(lado === 'monster' ? 'monstros' : 'suportes', R.teto(g, k)) + '</small></span></a>'; }).join('') || '<p>' + t(F.semgrupo) + '</p>';
    return h + '</div>';
  }
  FLC.ladoTxt = function (lado, n) { return FLC.pl(lado === 'monster' ? 'monstros' : 'suportes', n); };
  function ondeHtml(c) {
    if (!FLC.orig) return '';
    var o = FLC.orig.cartas[c.nome], h = '<div class="cv-f-b"><h3>' + t(F.onde) + '</h3>', LG = FLC.lang();
    if (!o) return h + '<p>' + t(F.sem) + '</p></div>';
    function lista(tit, itens) { return itens.length ? '<h4>' + tit + '</h4><div class="cv-f-tags">' + itens.join('') + '</div>' : ''; }
    function npc(i) { var p = FLC.orig.npcs[i]; return p ? '<a href="catalogo.html#duelista-' + p.id + '">' + esc(p.nome) + '</a>' : ''; }
    if (o.x === 'sombrio') h += '<p>' + t(F.exSombrio) + '</p>'; else if (o.x && o.x.indexOf('npc:') === 0) h += '<p>' + t(F.travada) + '</p>';
    h += lista(t(F.boosters), (o.b || []).map(function (i) { var b = FLC.orig.boosters[i]; return b ? '<a href="catalogo.html#booster-' + b.id + '">' + esc(b[LG] || b.en) + '</a>' : ''; }));
    h += lista(t(F.drops), (o.n || []).map(npc));
    var ev = (o.e || []).filter(function (i) { return FLC.orig.npcs[i]; });
    h += lista(t(F.sombrio), ev.filter(function (i) { return FLC.orig.npcs[i].sb; }).map(npc)) + lista(t(F.evento), ev.filter(function (i) { return !FLC.orig.npcs[i].sb; }).map(npc));
    if (ev.length) h += '<p>' + t(F.notaEv) + '</p>';
    if (o.cs) h += '<p>' + t(F.custom) + '</p>';
    if (o.f) h += '<p>' + t(o.b || o.n || o.e || o.cs ? F.fusao : F.soFusao) + '</p>';
    return h + '</div>';
  }
  function arteSrc(c) { var v = '?v=' + FLC.v; return arte === 'f' ? 'img/cartas_full_grande/' + c.slug + '.webp' + v : arte === 'n' ? 'img/cartas_grande/' + c.slug + '.webp' + v : 'img/cartas_alt_grande/' + arte + '.webp' + v; }
  function versoes(c) {
    var l = [['n', t(F.arteN)]]; if (c.full_art) l.push(['f', 'Full Art']);
    var varias = (c.artes_alt || []).filter(function (a) { return !a.full; }).length > 1, k = 0;
    (c.artes_alt || []).forEach(function (a) { l.push([a.id, t(a.full ? F.altFull : F.alt) + (varias && !a.full ? ' ' + (++k) : '')]); });
    return l.length < 2 ? '' : '<div class="cv-f-v">' + l.map(function (x) { return '<button type="button" data-arte="' + esc(x[0]) + '" aria-pressed="' + (x[0] === arte) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
  }
  function desenhar() {
    var c = aberta, m = FLC.monstro(c), at = FLC.atributo(c), k = listaAberta ? listaAberta.indexOf(c.slug) : -1;
    dlg.setAttribute('aria-label', FLC.nome(c));
    dlg.innerHTML = '<div class="cv-f"><div class="cv-f-topo"><button type="button" data-anda="-1" aria-label="' + t(F.ant) + '"' + (k > 0 ? '' : ' disabled') + '>‹</button><button type="button" data-anda="1" aria-label="' + t(F.prox) + '"' + (k >= 0 && k < listaAberta.length - 1 ? '' : ' disabled') + '>›</button><button type="button" class="x" data-fecha aria-label="' + t(F.fechar) + '">✕</button></div>'
      + '<div class="cv-f-arte" data-r="' + esc(c.raridade) + '"><img src="' + arteSrc(c) + '" width="256" height="374" alt="' + esc(FLC.nome(c)) + '">' + versoes(c) + '</div>'
      + '<div class="cv-f-t"><h2>' + esc(FLC.nome(c)) + '</h2><div class="cv-f-l">' + FLC.selo(c)
      + (m ? (c.icone_atributo ? '<span><img src="img/atributos/' + c.icone_atributo + '.webp" alt="">' + t(ATRIB[at] || [at]) + '</span>' : '') + '<span><img src="img/tipos/' + c.icone_tipo + '.webp" alt="">' + esc(FLC.linha(c)) + '</span><span>' + t(F.nivel) + ' ' + esc(c.nivel) + '</span>' : '<span><img src="img/ui/' + FLC.ICO_TIPO[c.card_type] + '.webp" alt="">' + esc(FLC.linha(c)) + '</span>') + '</div>'
      + (m ? '<div class="cv-f-s"><span>ATK <b>' + esc(c.atk || 0) + '</b></span><span>DEF <b>' + esc(c.def || 0) + '</b></span></div>' : '')
      + '<p class="cv-f-e">' + esc(FLC.efeito(c) || t(F.semEfeito)) + '</p>' + banHtml(c) + ondeHtml(c)
      + (window.FL_MONTAR ? window.FL_MONTAR(c) : '<a class="bt bt-n" href="montar_deck.html?carta=' + encodeURIComponent(c.slug) + '">' + t(F.por) + '</a>') + '</div></div>';
  }
  function criar() {
    dlg = document.createElement('dialog'); dlg.className = 'cv-dlg'; document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-fecha]')) return FLC.fechar();
      var a = e.target.closest('[data-arte]'), n = e.target.closest('[data-anda]'), l = e.target.closest('a[href]');
      if (a) { arte = a.dataset.arte; desenhar(); foco('[data-arte="' + arte + '"]'); }
      else if (n) FLC.andar(Number(n.dataset.anda));
      else if (l && l.pathname === location.pathname && l.hash) FLC.fechar(true);
    });
    dlg.addEventListener('close', function () { document.documentElement.classList.remove('cv-trava'); var f = aoFechar; aoFechar = null; aberta = null; if (f) f(); if (voltar && voltar.isConnected) voltar.focus({ preventScroll: true }); });
    document.addEventListener('keydown', function (e) { if (!aberta) return; if (e.key === 'ArrowRight') FLC.andar(1); if (e.key === 'ArrowLeft') FLC.andar(-1); });
  }
  function foco(q) { var b = dlg.querySelector(q); if (b) b.focus({ preventScroll: true }); }
  /* lista = slugs vizinhos (as setas andam por eles); op.arte abre numa versao; op.fechou roda ao fechar */
  FLC.abrir = function (slug, lista, op) {
    var c = porSlug[slug]; if (!c) return false;
    op = op || {}; if (!dlg) criar();
    aberta = c; listaAberta = lista || null; arte = op.arte || 'n'; aoFechar = op.fechou || null; FLC.aoAndar = op.andou || null;
    desenhar(); if (!dlg.open) { voltar = document.activeElement; dlg.showModal(); document.documentElement.classList.add('cv-trava'); }
    dlg.scrollTop = 0; foco('[data-fecha]'); return true;
  };
  FLC.redesenhar = function () { if (aberta) { var y = dlg.scrollTop; desenhar(); dlg.scrollTop = y; } };
  FLC.andar = function (d) {
    if (!listaAberta) return; var k = listaAberta.indexOf(aberta.slug) + d; if (k < 0 || k >= listaAberta.length) return;
    aberta = porSlug[listaAberta[k]]; arte = 'n'; desenhar(); dlg.scrollTop = 0; foco('[data-anda="' + d + '"]:not(:disabled)'); if (FLC.aoAndar) FLC.aoAndar(aberta.slug);
  };
  FLC.fechar = function (semVolta) { if (semVolta) { aoFechar = null; voltar = null; } if (dlg && dlg.open) dlg.close(); };
  /* clique em qualquer cartao da pagina abre a ficha com os vizinhos do mesmo bloco */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-carta]'); if (!b || (dlg && dlg.contains(b))) return;
    var bloco = b.closest('[data-cartas]') || b.parentNode;
    FLC.abrir(b.dataset.carta, Array.prototype.map.call(bloco.querySelectorAll('[data-carta]'), function (x) { return x.dataset.carta; }), window.FLC_OP ? window.FLC_OP(b.dataset.carta) : null);
  });
  /* ── filtros (Catalogo e Monte seu Deck) ── */
  var X = {
    busca: ['Nome da carta', 'Card name', 'Nombre de la carta', 'Tên lá bài'], buscaEf: ['Nome ou palavra do efeito', 'Name or effect word', 'Nombre o palabra del efecto', 'Tên hoặc từ trong hiệu ứng'], noEfeito: ['Buscar também no efeito', 'Search the effect text too', 'Buscar también en el efecto', 'Tìm cả trong hiệu ứng'],
    raridade: ['Raridade', 'Rarity', 'Rareza', 'Độ hiếm'], tipo: ['Tipo de carta', 'Card type', 'Tipo de carta', 'Loại lá bài'], raca: ['Raça', 'Monster type', 'Raza', 'Chủng tộc'], atr: ['Atributo', 'Attribute', 'Atributo', 'Thuộc tính'], nivel: ['Nível', 'Level', 'Nivel', 'Cấp'],
    grupo: ['Grupo da banlist', 'Banlist group', 'Grupo de la banlist', 'Nhóm banlist'], origem: ['Onde conseguir', 'Where to get it', 'Dónde conseguirla', 'Nhận ở đâu'], extra: ['Versões', 'Versions', 'Versiones', 'Phiên bản'], ordem: ['Ordenar por', 'Sort by', 'Ordenar por', 'Sắp xếp theo'],
    todas: ['Todas', 'All', 'Todas', 'Tất cả'], todos: ['Todos', 'All', 'Todos', 'Tất cả'], limpar: ['Limpar filtros', 'Clear filters', 'Quitar filtros', 'Xóa bộ lọc'], tirar: ['Tirar filtro', 'Remove filter', 'Quitar filtro', 'Bỏ lọc'],
    full: ['Full Art', 'Full Art', 'Full Art', 'Full Art'], alt: ['Arte alternativa', 'Alternate art', 'Arte alternativa', 'Tranh thay thế'], custom: ['Custom', 'Custom', 'Custom', 'Custom'], fusao: ['Sai por fusão', 'Made by fusion', 'Sale por fusión', 'Tạo bằng dung hợp'],
    limitada: ['Com limite próprio', 'With its own limit', 'Con límite propio', 'Có giới hạn riêng'], boosters: ['Boosters', 'Boosters', 'Boosters', 'Booster'], duelistas: ['Duelistas', 'Duelists', 'Duelistas', 'Đấu thủ'], eventos: ['Duelistas de evento e da Torre', 'Event and Tower duelists', 'Duelistas de evento y de la Torre', 'Đấu thủ sự kiện và Tháp'],
    oRar: ['Raridade', 'Rarity', 'Rareza', 'Độ hiếm'], oNome: ['Nome', 'Name', 'Nombre', 'Tên'], oAtk: ['Maior ATK', 'Highest ATK', 'Mayor ATK', 'ATK cao nhất'], oDef: ['Maior DEF', 'Highest DEF', 'Mayor DEF', 'DEF cao nhất'], oNiv: ['Maior nível', 'Highest level', 'Mayor nivel', 'Cấp cao nhất']
  };
  X.rar = X.raridade; FLC.X = X;
  FLC.filtroVazio = function () { return { q: '', ef: false, rar: '', tipo: '', raca: '', atr: '', nivel: '', grupo: '', origem: '', extra: '', ordem: 'oRar' }; };
  var PR = { UR: 0, SR: 1, R: 2, N: 3 }, nu = function (v) { return parseInt(v, 10) || 0; };
  function origemTem(c, o) {
    var r = FLC.orig && FLC.orig.cartas[c.nome], k = o.slice(0, 2), id = o.slice(2); if (!r) return false;
    if (k === 'b:') return (r.b || []).some(function (i) { return FLC.orig.boosters[i] && FLC.orig.boosters[i].id === id; });
    return (r.n || []).concat(r.e || []).some(function (i) { return FLC.orig.npcs[i] && FLC.orig.npcs[i].id === id; });
  }
  FLC.filtrar = function (f) {
    var q = FLC.limpo(f.q).trim().split(/\s+/).filter(Boolean), so = f.raca || f.atr || f.nivel;
    var l = FLC.cartas.filter(function (c) {
      if (f.rar && c.raridade !== f.rar) return false;
      if (f.tipo && c.card_type !== f.tipo) return false;
      if (so && c.card_type !== 'Monster') return false;
      if (f.raca && c.icone_tipo !== f.raca) return false;
      if (f.atr && FLC.atributo(c) !== f.atr) return false;
      if (f.nivel && String(c.nivel) !== f.nivel) return false;
      if (f.grupo && !R.grupos(c.nome).some(function (g) { return g.id === f.grupo; })) return false;
      if (f.origem && !origemTem(c, f.origem)) return false;
      if (f.extra === 'full' && !c.full_art) return false;
      if (f.extra === 'alt' && !(c.artes_alt || []).length) return false;
      if (f.extra === 'custom' && !c.custom) return false;
      if (f.extra === 'limitada' && R.limite(c.nome) >= (FLC.ban.limite_padrao || 3)) return false;
      if (f.extra === 'fusao' && !(FLC.orig && FLC.orig.cartas[c.nome] && FLC.orig.cartas[c.nome].f)) return false;
      if (!q.length) return true;
      var txt = c._n; if (f.ef) txt += ' ' + FLC.limpo(FLC.efeito(c));
      return q.every(function (p) { return txt.indexOf(p) >= 0; });
    });
    var nome = function (a, b) { return FLC.nome(a).localeCompare(FLC.nome(b)); }, o = f.ordem, qq = q.join(' ');
    return l.sort(function (a, b) {
      /* quem comeca com o texto digitado vem primeiro */
      if (qq) { var x = a._n.indexOf(qq) === 0 ? 0 : 1, y = b._n.indexOf(qq) === 0 ? 0 : 1; if (x !== y) return x - y; }
      if (o === 'oNome') return nome(a, b);
      if (o === 'oAtk') return nu(b.atk) - nu(a.atk) || nome(a, b);
      if (o === 'oDef') return nu(b.def) - nu(a.def) || nome(a, b);
      if (o === 'oNiv') return nu(b.nivel) - nu(a.nivel) || nu(b.atk) - nu(a.atk) || nome(a, b);
      return PR[a.raridade] - PR[b.raridade] || nu(b.atk) - nu(a.atk) || nome(a, b);
    });
  };
  /* desenha os controles em `cx`; `mudou` roda a cada troca */
  FLC.montarFiltros = function (cx, f, mudou, pula) {
    pula = pula || [];
    function ops(l, v) { return l.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === v ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join(''); }
    function chips(k, l) { return pula.indexOf(k) >= 0 ? '' : '<fieldset class="cv-fi cv-fi-' + k + '"><legend>' + t(X[k]) + '</legend><div>' + l.map(function (x) { return '<button type="button" data-f="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (f[k] === x[0]) + '"' + (x[3] ? ' data-r="' + x[0] + '"' : '') + ' title="' + esc(x[1]) + '">' + (x[2] ? '<img src="' + x[2] + '" alt="' + (x[4] ? esc(x[1]) : '') + '">' : '') + (x[4] ? '' : '<span>' + esc(x[1]) + '</span>') + '</button>'; }).join('') + '</div></fieldset>'; }
    function sel(k, miolo) { return pula.indexOf(k) >= 0 ? '' : '<label class="cv-fi cv-fi-s"><span>' + t(X[k]) + '</span><select data-f="' + k + '"' + (f[k] && k !== 'ordem' ? ' class="on"' : '') + '>' + miolo + '</select></label>'; }
    var az = function (a, b) { return a[1].localeCompare(b[1]); }, LG = FLC.lang();
    var racas = Object.keys(RACA).filter(function (k) { return FLC.cartas.some(function (c) { return c.icone_tipo === k; }); }).map(function (k) { return [k, t(RACA[k])]; }).sort(az);
    var grupos = FLC.FAMILIAS.map(function (fa) { var g = Object.keys(FLC.ban.grupos).filter(function (id) { return FLC.familia(FLC.ban.grupos[id]) === fa[0]; }).map(function (id) { return [id, FLC.ban.grupos[id].short + ' · ' + FLC.nomeGrupo(FLC.ban.grupos[id])]; }); return g.length ? '<optgroup label="' + esc(t(fa[1])) + '">' + ops(g, f.grupo) + '</optgroup>' : ''; }).join('');
    var orig = '';
    if (FLC.orig) {
      var np = FLC.orig.npcs.map(function (n) { return ['n:' + n.id, n.nome, n.ev || n.sb]; }).sort(az);
      orig = '<optgroup label="' + t(X.boosters) + '">' + ops(FLC.orig.boosters.map(function (b) { return ['b:' + b.id, b[LG] || b.en]; }).sort(az), f.origem) + '</optgroup><optgroup label="' + t(X.duelistas) + '">' + ops(np.filter(function (n) { return !n[2]; }), f.origem) + '</optgroup><optgroup label="' + t(X.eventos) + '">' + ops(np.filter(function (n) { return n[2]; }), f.origem) + '</optgroup>';
    }
    cx.innerHTML = chips('rar', ['UR', 'SR', 'R', 'N'].map(function (r) { return [r, r, 'img/raridade/rarity_' + (r === 'N' ? 'C' : r) + '.webp?v=7', 1, 1]; }))
      + chips('tipo', Object.keys(TIPO).map(function (k) { return [k, t(TIPO[k]), 'img/ui/' + FLC.ICO_TIPO[k] + '.webp']; }))
      + chips('atr', ['LIGHT', 'DARK', 'FIRE', 'WATER', 'EARTH', 'WIND', 'DIVINE'].map(function (k) { var c = FLC.cartas.filter(function (c) { return FLC.atributo(c) === k && c.icone_atributo; })[0]; return c && [k, t(ATRIB[k] || [k]), 'img/atributos/' + c.icone_atributo + '.webp', 0, 1]; }).filter(Boolean))
      + sel('raca', '<option value="">' + t(X.todas) + '</option>' + ops(racas, f.raca))
      + sel('nivel', '<option value="">' + t(X.todos) + '</option>' + ops([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return [String(n), t(X.nivel) + ' ' + n]; }), f.nivel))
      + sel('grupo', '<option value="">' + t(X.todos) + '</option>' + grupos)
      + sel('origem', '<option value="">' + t(X.todas) + '</option>' + orig)
      + sel('extra', '<option value="">' + t(X.todas) + '</option>' + ops(['full', 'alt', 'custom', 'fusao', 'limitada'].map(function (k) { return [k, t(X[k])]; }), f.extra))
      + sel('ordem', ops(['oRar', 'oNome', 'oAtk', 'oDef', 'oNiv'].map(function (k) { return [k, t(X[k])]; }), f.ordem));
    cx.onclick = function (e) { var b = e.target.closest('[data-v]'); if (!b) return; var k = b.dataset.f; f[k] = f[k] === b.dataset.v ? '' : b.dataset.v; cx.querySelectorAll('[data-f="' + k + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === f[k]); }); mudou(); };
    cx.onchange = function (e) { var s = e.target; if (s.tagName !== 'SELECT') return; f[s.dataset.f] = s.value; s.classList.toggle('on', !!s.value && s.dataset.f !== 'ordem'); mudou(); };
  };
  /* filtros ligados, para as etiquetas que a pessoa tira com um toque */
  FLC.ligados = function (f) {
    var l = [], o = f.origem.slice(2), LG = FLC.lang();
    if (f.rar) l.push(['rar', f.rar]); if (f.tipo) l.push(['tipo', t(TIPO[f.tipo])]); if (f.atr) l.push(['atr', t(ATRIB[f.atr] || [f.atr])]); if (f.raca) l.push(['raca', t(RACA[f.raca])]); if (f.nivel) l.push(['nivel', t(X.nivel) + ' ' + f.nivel]);
    if (f.grupo) l.push(['grupo', FLC.nomeGrupo(FLC.ban.grupos[f.grupo] || {})]); if (f.extra) l.push(['extra', t(X[f.extra])]);
    if (f.origem) { var x = (f.origem[0] === 'b' ? FLC.orig.boosters : FLC.orig.npcs).filter(function (y) { return y.id === o; })[0]; l.push(['origem', x ? x.nome || x[LG] || x.en : o]); }
    return l;
  };
  FLC.etiquetas = function (cx, f, tirou) {
    var l = FLC.ligados(f);
    cx.innerHTML = l.map(function (x) { return '<button type="button" data-tira="' + x[0] + '" aria-label="' + t(X.tirar) + ': ' + esc(x[1]) + '">' + esc(x[1]) + '<i aria-hidden="true">✕</i></button>'; }).join('') + (l.length > 1 ? '<button type="button" class="tudo" data-tira="*">' + t(X.limpar) + '</button>' : '');
    cx.onclick = function (e) { var b = e.target.closest('[data-tira]'); if (!b) return; if (b.dataset.tira === '*') Object.assign(f, FLC.filtroVazio(), { q: f.q, ef: f.ef, ordem: f.ordem }); else f[b.dataset.tira] = ''; tirou(); };
  };

  /* paginas registram o desenho delas aqui; roda ao carregar e ao trocar de idioma */
  FLC.pagina = function (desenha, falhou) {
    FLC.pronto.then(function () { window.flRedesenhar = function () { desenha(true); if (aberta) desenhar(); }; desenha(false); }).catch(function (e) { if (window.console) console.error(e); if (falhou) falhou(); });
  };
})();

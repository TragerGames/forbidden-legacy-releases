/* Guia do jogo (2026-12-24). Texto em data/guia.json, gerado do proprio jogo
   (Scripts/UI/guia_inicial_conteudo.gd). Nao editar o texto aqui.
   Link direto: guia.html#nuvem, guia.html#founder... */
(function () {
  var GRUPOS = [
    { t: { pt: 'Começar e conta', en: 'Getting started and account', es: 'Empezar y cuenta', vi: 'Bắt đầu và tài khoản' }, i: ['inicio', 'founder', 'codigos', 'nuvem', 'trocar_nome', 'android'] },
    { t: { pt: 'Duelos e cartas', en: 'Duels and cards', es: 'Duelos y cartas', vi: 'Trận đấu và lá bài' }, i: ['gatilhos', 'drops', 'boosters', 'auto_duel', 'arenas'] },
    { t: { pt: 'Modos e eventos', en: 'Modes and events', es: 'Modos y eventos', vi: 'Chế độ và sự kiện' }, i: ['torneios', 'torre', 'desafios', 'cacadas', 'eventos'] },
    { t: { pt: 'Souls, tickets e prêmios', en: 'Souls, tickets and prizes', es: 'Souls, tickets y premios', vi: 'Souls, vé và phần thưởng' }, i: ['souls_stars', 'tickets', 'roleta', 'boosts', 'cosmeticos', 'leilao'] }
  ];
  /* No jogo alguns topicos dividem o mesmo icone; aqui cada um tem o seu. */
  var ICONE = { gatilhos: 'icones_jogo/carta_especial', leilao: 'icones_jogo/gema_rubi', desafios: 'icones_jogo/caveira', arenas: 'icones_jogo/ankh', torneios: 'icones_jogo/trofeu' };
  var RAPIDOS = [
    ['founder', '', { pt: 'Ativar o Founder', en: 'Activate Founder', es: 'Activar Founder', vi: 'Kích hoạt Founder' }],
    ['codigos', '', { pt: 'Resgatar um código', en: 'Redeem a code', es: 'Canjear un código', vi: 'Đổi mã' }],
    ['nuvem', '', { pt: 'Passar o save para outro aparelho', en: 'Move the save to another device', es: 'Pasar la partida a otro dispositivo', vi: 'Chuyển bản lưu sang máy khác' }],
    ['founder', 4, { pt: 'Liberar uma vaga de aparelho', en: 'Free a device slot', es: 'Liberar un cupo de dispositivo', vi: 'Giải phóng một suất thiết bị' }],
    ['desafios', '', { pt: 'Usar o Ticket de Desafio', en: 'Use the Challenge Ticket', es: 'Usar el Ticket de Desafío', vi: 'Dùng Vé Thử thách' }],
    ['souls_stars', '', { pt: 'Conseguir mais Souls', en: 'Get more Souls', es: 'Conseguir más Souls', vi: 'Kiếm thêm Souls' }]
  ];
  var L = {
    cat: ['catalogo.html', 'albums', { pt: 'Catálogo de cartas', en: 'Card catalog', es: 'Catálogo de cartas', vi: 'Danh mục lá bài' }],
    bo: ['boosters.html', 'cube', { pt: 'Ver os boosters', en: 'See the boosters', es: 'Ver los boosters', vi: 'Xem booster' }],
    ban: ['banlist.html', 'ban', { pt: 'Banlist', en: 'Banlist', es: 'Banlist', vi: 'Banlist' }],
    disp: ['ativar_dispositivo.html', 'phone-portrait', { pt: 'Ativar outro aparelho', en: 'Activate another device', es: 'Activar otro dispositivo', vi: 'Kích hoạt thiết bị khác' }],
    baixar: ['ajuda.html#instalar', 'download', { pt: 'Baixar o jogo', en: 'Download the game', es: 'Descargar el juego', vi: 'Tải trò chơi' }, 'bt-o'],
    torre: ['torre.html', 'trophy', { pt: 'Ranking da Torre', en: 'Tower ranking', es: 'Ranking de la Torre', vi: 'Xếp hạng Tháp' }],
    mec: ['features.html', 'flash', { pt: 'Mecânicas do jogo', en: 'Game mechanics', es: 'Mecánicas del juego', vi: 'Cơ chế trò chơi' }],
    souls: ['loja.html?v=p04#souls', 'storefront', { pt: 'Comprar Souls', en: 'Buy Souls', es: 'Comprar Souls', vi: 'Mua Souls' }],
    loja: ['loja.html?v=p04', 'storefront', { pt: 'Abrir a loja', en: 'Open the store', es: 'Abrir la tienda', vi: 'Mở cửa hàng' }],
    fou: ['index.html#comprar', 'key', { pt: 'Comprar o Founder', en: 'Buy Founder', es: 'Comprar el Founder', vi: 'Mua Founder' }, 'bt-v']
  };
  var LIGA = { inicio: ['baixar', 'mec'], founder: ['fou', 'disp'], codigos: ['souls'], nuvem: ['fou', 'disp'], gatilhos: ['mec', 'cat'], drops: ['cat'], boosters: ['bo', 'souls'], auto_duel: ['fou'], arenas: ['mec'], torneios: ['loja', 'ban'], torre: ['torre', 'loja'], desafios: ['loja'], cacadas: ['loja'], eventos: ['bo'], souls_stars: ['souls'], tickets: ['loja'], roleta: ['loja'], boosts: ['loja'], cosmeticos: ['loja'], leilao: ['souls'], trocar_nome: ['souls'] };
  var TX = {
    pt: { busca: 'O que você quer saber?', quer: 'Mais procurados', todos: 'Todos os assuntos', neste: 'Neste assunto', antes: 'Anterior', depois: 'Próximo', nada: 'Nada encontrado para “{q}”. Tente outra palavra ou pergunte para a equipe.', achei: '{n} assuntos com “{q}”', achei1: '1 assunto com “{q}”', limpa: 'Limpar a busca', erro: 'O guia não abriu agora. Recarregue a página.', vit: 'Vitórias' },
    en: { busca: 'What do you want to know?', quer: 'Most searched', todos: 'All topics', neste: 'In this topic', antes: 'Previous', depois: 'Next', nada: 'Nothing found for “{q}”. Try another word or ask the team.', achei: '{n} topics with “{q}”', achei1: '1 topic with “{q}”', limpa: 'Clear search', erro: 'The guide did not load. Please reload the page.', vit: 'Wins' },
    es: { busca: '¿Qué quieres saber?', quer: 'Lo más buscado', todos: 'Todos los temas', neste: 'En este tema', antes: 'Anterior', depois: 'Siguiente', nada: 'No se encontró nada para “{q}”. Prueba otra palabra o pregunta al equipo.', achei: '{n} temas con “{q}”', achei1: '1 tema con “{q}”', limpa: 'Borrar la búsqueda', erro: 'La guía no se abrió. Recarga la página.', vit: 'Victorias' },
    vi: { busca: 'Bạn muốn biết điều gì?', quer: 'Tìm nhiều nhất', todos: 'Tất cả chủ đề', neste: 'Trong chủ đề này', antes: 'Trước', depois: 'Tiếp', nada: 'Không tìm thấy “{q}”. Hãy thử từ khác hoặc hỏi đội ngũ.', achei: '{n} chủ đề có “{q}”', achei1: '1 chủ đề có “{q}”', limpa: 'Xóa tìm kiếm', erro: 'Chưa mở được hướng dẫn. Hãy tải lại trang.', vit: 'Trận thắng' }
  };
  var T = [], erro = false, atual = '', q = '';
  var campo = document.getElementById('gj-q'), tela = document.getElementById('gj-tela');
  var esc = FLG.esc, i = FLG.i;
  function t(k, v) { var s = (TX[FLG.lang()] || TX.en)[k]; Object.keys(v || {}).forEach(function (a) { s = s.replace('{' + a + '}', v[a]); }); return s; }
  function texto(o) { return FLG.troca(FLG.tx(o)); }
  function de(id) { return T.filter(function (x) { return x.id === id; })[0]; }
  function img(x) { return 'img/' + (ICONE[x.id] || 'guia/' + x.icone) + '.webp'; }
  /* Busca sem acento e sem maiuscula: "codigo" acha "Código". */
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function marca(raw) {
    var alvo = norm(q.trim()), cs = Array.from(String(raw)), out = '', k = 0;
    if (!alvo) return esc(raw).replace(/\p{Lu}[\p{Lu}\d]+(?:[ -]\p{Lu}[\p{Lu}\d]*)*/gu, function (m) { return m.replace(/[^\p{Lu}]/gu, '').length > 3 ? '<b>' + m + '</b>' : m; });
    var ns = cs.map(norm);
    while (k < cs.length) {
      var a = '', j = k;
      while (j < cs.length && a.length < alvo.length) a += ns[j++];
      if (a === alvo) { out += '<mark>' + esc(cs.slice(k, j).join('')) + '</mark>'; k = j; } else out += esc(cs[k++]);
    }
    return out;
  }
  function secoes(x) {
    var S = [];
    texto(x.corpo).split('\n').forEach(function (l) {
      l = l.trim(); if (!l) return;
      if (l.charAt(0) === '#') S.push({ h: l.replace(/^#+\s*/, ''), l: [] }); else { if (!S.length) S.push({ h: '', l: [] }); S[S.length - 1].l.push(l); }
    });
    return S;
  }
  function corpo(linhas) {
    var h = '', li = '', tier = [];
    function fecha() {
      if (li) h += '<ol>' + li + '</ol>';
      if (tier.length) h += '<div class="gj-tab"><table><thead><tr><th>Tier</th><th>' + t('vit') + '</th>' + ['N', 'R', 'SR', 'UR'].map(function (r) { return '<th><img src="img/raridade/rarity_' + (r === 'N' ? 'C' : r) + '.webp?v=7" alt="' + r + '"></th>'; }).join('') + '</tr></thead><tbody>' + tier.join('') + '</tbody></table></div>';
      li = ''; tier = [];
    }
    linhas.forEach(function (l) {
      var m = l.match(/^\d+\.\s*(.*)$/), r = m && m[1].match(/^TIER ([IV]+) \(([\d.]+)[^)]*\): N (\d+%), R (\d+%), SR (\d+%), UR (\d+%)\.?$/);
      if (r && !q) tier.push('<tr><td><b>' + r[1] + '</b></td><td>' + r[2] + (r[2] === '0' ? '' : '+') + '</td><td>' + r.slice(3).join('</td><td>') + '</td></tr>');
      else if (m) li += '<li><span>' + marca(m[1]) + '</span></li>'; else { fecha(); h += '<p>' + marca(l) + '</p>'; }
    });
    fecha(); return h;
  }
  function resumo(x) { var s = secoes(x).filter(function (y) { return y.l.length; })[0]; return s ? s.l[0].replace(/^\d+\.\s*/, '').split(/[.!?] /)[0].replace(/[.:]$/, '') : ''; }
  function cartao(x) { return '<a class="gj-c" href="#' + x.id + '"><img src="' + img(x) + '" alt="" width="52" height="52"><span><b>' + esc(texto(x.titulo)) + '</b><small>' + esc(resumo(x)) + '</small></span></a>'; }
  function grupos() {
    var usados = {}, G = GRUPOS.map(function (g) { return { t: g.t, i: g.i.map(function (id) { usados[id] = 1; return de(id); }).filter(Boolean) }; });
    T.forEach(function (x) { if (!usados[x.id]) G[0].i.push(x); });
    return G;
  }
  function inicio() {
    return '<section class="gj-rap"><h2>' + t('quer') + '</h2><div>' + RAPIDOS.filter(function (r) { return de(r[0]); }).map(function (r) {
      return '<a href="#' + r[0] + (r[1] ? '/' + r[1] : '') + '">' + esc(FLG.tx(r[2])) + i('chevron-forward') + '</a>'; }).join('') + '</div></section>' +
      grupos().map(function (g) { return '<section class="gj-g"><h2>' + esc(FLG.tx(g.t)) + '</h2><div class="gj-gr">' + g.i.map(cartao).join('') + '</div></section>'; }).join('');
  }
  function topico(x) {
    var S = secoes(x), longo = S.length > 8, G = grupos(), ordem = [].concat.apply([], G.map(function (g) { return g.i; })), n = ordem.indexOf(x), ant = ordem[n - 1], prox = ordem[n + 1];
    var lado = '<aside class="gj-lado">' + G.map(function (g) { return '<h3>' + esc(FLG.tx(g.t)) + '</h3>' + g.i.map(function (y) { return '<a href="#' + y.id + '"' + (y === x ? ' aria-current="page"' : '') + '><img src="' + img(y) + '" alt="" width="28" height="28">' + esc(texto(y.titulo)) + '</a>'; }).join(''); }).join('') + '</aside>';
    var ind = S.length > 3 ? '<div class="gj-ind"><b>' + t('neste') + '</b><div>' + S.map(function (s, k) { return s.h ? '<a href="#' + x.id + '/' + (k + 1) + '">' + esc(s.h) + '</a>' : ''; }).join('') + '</div></div>' : '';
    var liga = (LIGA[x.id] || []).map(function (k) { var a = L[k]; return '<a class="bt ' + (a[3] || 'bt-n') + '" href="' + a[0] + '">' + i(a[1]) + esc(FLG.tx(a[2])) + '</a>'; }).join('');
    function passo(y, k) { return y ? '<a class="gj-' + k + '" href="#' + y.id + '"><small>' + t(k) + '</small><b>' + esc(texto(y.titulo)) + '</b></a>' : '<span></span>'; }
    return '<div class="gj-dois">' + lado + '<article class="gj-art"><a class="gj-volta" href="#todos">' + i('arrow-back') + t('todos') + '</a>' +
      '<div class="gj-cab"><img src="' + img(x) + '" alt="" width="72" height="72"><h2 tabindex="-1">' + esc(texto(x.titulo)) + '</h2></div>' + ind +
      S.map(function (s, k) {
        var id = ' id="gj-s' + (k + 1) + '"';
        if (longo && s.h) return '<details class="gj-s"' + id + (k < 3 ? ' open' : '') + '><summary><h3>' + marca(s.h) + '</h3>' + i('chevron-down') + '</summary>' + corpo(s.l) + '</details>';
        return '<section class="gj-s"' + id + '>' + (s.h ? '<h3>' + marca(s.h) + '</h3>' : '') + corpo(s.l) + '</section>';
      }).join('') + (liga ? '<div class="gj-liga">' + liga + '</div>' : '') + '<div class="gj-pn">' + passo(ant, 'antes') + passo(prox, 'depois') + '</div></article></div>';
  }
  function busca() {
    var alvo = norm(q.trim()), A = [];
    T.forEach(function (x) {
      var tit = texto(x.titulo), noTit = norm(tit).indexOf(alvo) >= 0, S = [];
      secoes(x).forEach(function (s, k) { if (norm(s.h + '\n' + s.l.join('\n')).indexOf(alvo) >= 0) S.push([k, s]); });
      if (noTit || S.length) A.push({ x: x, tit: tit, S: S, n: (noTit ? 100 : 0) + S.reduce(function (n, s) { return n + (norm(s[1].h).indexOf(alvo) >= 0 ? 10 : 1); }, 0) });
    });
    A.sort(function (a, b) { return b.n - a.n; });
    if (!A.length) return '<p class="gj-nada">' + esc(t('nada', { q: q.trim() })) + '</p>';
    return '<div class="gj-achei"><b aria-live="polite">' + esc(t(A.length === 1 ? 'achei1' : 'achei', { n: A.length, q: q.trim() })) + '</b><button type="button" id="gj-limpa">' + i('close') + t('limpa') + '</button></div>' +
      A.map(function (a) {
        return '<section class="gj-r"><a class="gj-r-t" href="#' + a.x.id + '"><img src="' + img(a.x) + '" alt="" width="40" height="40"><b>' + marca(a.tit) + '</b></a>' + a.S.slice(0, 3).map(function (s) {
          var l = s[1].l.filter(function (y) { return norm(y).indexOf(alvo) >= 0; })[0] || s[1].l[0] || '';
          return '<a class="gj-r-s" href="#' + a.x.id + '/' + (s[0] + 1) + '"><b>' + marca(s[1].h) + '</b><span>' + marca(l.replace(/^\d+\.\s*/, '')) + '</span></a>';
        }).join('') + '</section>';
      }).join('');
  }
  function desenha() {
    campo.placeholder = t('busca'); campo.setAttribute('aria-label', t('busca'));
    if (erro) { tela.innerHTML = '<p class="gj-nada">' + t('erro') + '</p>'; return; }
    if (!T.length) return;
    var x = de(atual);
    document.body.classList.toggle('gj-lendo', !!x && !q.trim());
    tela.innerHTML = q.trim().length > 1 ? busca() : x ? topico(x) : inicio();
  }
  function vai(pos) {
    var p = decodeURIComponent(location.hash.slice(1)).split('/');
    atual = de(p[0]) ? p[0] : ''; q = ''; campo.value = ''; desenha();
    var s = p[1] && document.getElementById('gj-s' + p[1]);
    if (s) { if (s.tagName === 'DETAILS') s.open = true; s.scrollIntoView({ block: 'start' }); }
    else if (pos) tela.scrollIntoView({ block: 'start' });
  }
  window.flRedesenhar = desenha;
  campo.addEventListener('input', function () { q = campo.value; desenha(); });
  campo.form.addEventListener('submit', function (e) { e.preventDefault(); campo.blur(); if (q.trim()) tela.scrollIntoView({ block: 'start' }); });
  window.addEventListener('hashchange', function () { vai(true); });
  /* tocar de novo no mesmo endereco nao muda o hash: abre assim mesmo */
  tela.addEventListener('click', function (e) {
    if (e.target.closest('#gj-limpa')) { q = campo.value = ''; desenha(); campo.focus(); return; }
    var a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); vai(true); }
  });
  fetch('data/guia.json?v=20261224i').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (d) {
    FLG.guarda(d.numeros); T = d.topicos || []; vai(!!location.hash);
    FLG.doServidor().then(function (ok) { if (ok && !campo.value) { var y = scrollY; desenha(); scrollTo(0, y); } });
  }).catch(function () { erro = true; desenha(); });
  desenha();
})();

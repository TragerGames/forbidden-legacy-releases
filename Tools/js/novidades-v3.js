/* Novidades (2026-12-24). data/novidades.json sai do changelog publicado e do
   texto do jogo (Tools/sincronizar_site.py). REGRA (Felipe, 23/10): so' a build
   atual e os patches dela, o mais novo primeiro. */
(function () {
  var TX = {
    pt: { novo: 'O que chegou', correcao: 'O que foi corrigido', ja: 'No ar agora', hoje: 'Como funciona hoje', base: 'Lançamento', patch: 'Patch ', erro: 'As novidades não abriram agora. Recarregue a página.', conta: function (a, b) { return a + (a === 1 ? ' novidade' : ' novidades') + ' e ' + b + (b === 1 ? ' correção' : ' correções'); } },
    en: { novo: 'What is new', correcao: 'What was fixed', ja: 'Live now', hoje: 'How it works today', base: 'Release', patch: 'Patch ', erro: 'The news did not load. Please reload the page.', conta: function (a, b) { return a + ' new and ' + b + (b === 1 ? ' fix' : ' fixes'); } },
    es: { novo: 'Lo nuevo', correcao: 'Lo que se corrigió', ja: 'Disponible ahora', hoje: 'Cómo funciona hoy', base: 'Lanzamiento', patch: 'Parche ', erro: 'Las novedades no se abrieron. Recarga la página.', conta: function (a, b) { return a + (a === 1 ? ' novedad' : ' novedades') + ' y ' + b + (b === 1 ? ' corrección' : ' correcciones'); } },
    vi: { novo: 'Có gì mới', correcao: 'Đã sửa', ja: 'Đang có mặt', hoje: 'Cách hoạt động hiện nay', base: 'Ra mắt', patch: 'Bản vá ', erro: 'Chưa mở được tin mới. Hãy tải lại trang.', conta: function (a, b) { return a + ' điểm mới và ' + b + ' sửa lỗi'; } }
  };
  var LOC = { pt: 'pt-BR', en: 'en-US', es: 'es', vi: 'vi' };
  /* icone e link pelo assunto, lido no texto em portugues */
  var ASS = [[/^Login/, 'calendar'], [/^Leilão/, 'hammer', 'leilao'], [/^(Desafios|Ticket de Desafio|Caçada)/, 'skull', 'desafios'], [/Boost/, 'flash', 'boosts'], [/^(Painel|Painéis|Versos|Avatar|Arte)/, 'color-palette', 'cosmeticos'], [/^Falas/, 'chatbubbles'], [/^Cartas de Natal/, 'gift'], [/^Roleta/, 'sync', 'roleta'], [/^Perfil/, 'person'], [/^Torre/, 'trophy', 'torre'], [/^Save/, 'cloud-done', 'nuvem'], [/^Celular/, 'phone-portrait'], [/^Chefes/, 'skull'], [/^(Duelo|Fusões)/, 'flash']];
  var D = null, erro = false, aberta = '', tela = document.getElementById('nv-tela');
  function t(k) { return (TX[FLG.lang()] || TX.en)[k]; }
  function item(x) {
    var s = FLG.troca(FLG.tx(x)), k = s.indexOf(': '), ti = k > 0 && k < 130 ? s.slice(0, k) : '', re = ti ? s.slice(k + 2) : s;
    var a = ASS.filter(function (y) { return y[0].test(x.pt); })[0] || [0, x.tipo === 'novo' ? 'star' : 'albums'];
    re = re.charAt(0).toUpperCase() + re.slice(1);
    return '<li><i>' + FLG.i(a[1]) + '</i><div>' + (ti ? '<h4>' + FLG.esc(ti) + '</h4>' : '') + '<p>' + FLG.esc(re) + '</p>' + (a[2] && x.tipo === 'novo' ? '<a href="guia.html#' + a[2] + '">' + t('hoje') + FLG.i('chevron-forward') + '</a>' : '') + '</div></li>';
  }
  function nome(v) { return v.id === 'base' ? 'v' + D.versao : t('patch') + parseInt(v.id.slice(1), 10); }
  function dia(v) { return new Date(v.data + 'T12:00:00').toLocaleDateString(LOC[FLG.lang()], { day: 'numeric', month: 'long', year: 'numeric' }); }
  /* O topo e os 3 destaques foram feitos para a 4.2. Numa build nova o numero acompanha o
     data/novidades.json sozinho e os destaques dela saem, ate alguem montar os novos
     (textos no HTML + a versao em DESTAQUES_DE). */
  var DESTAQUES_DE = '4.2';
  var SUB = { pt: 'Tudo o que chegou e o que foi corrigido nesta versão.', en: 'Everything new and everything fixed in this version.', es: 'Todo lo que llegó y todo lo que se corrigió en esta versión.', vi: 'Mọi điểm mới và mọi lỗi đã sửa trong phiên bản này.' };
  function topo() {
    if (D.versao === DESTAQUES_DE) return;
    document.querySelectorAll('.ph-nov h1, .ph-nov .bt-o [data-lang]').forEach(function (e) { e.textContent = e.textContent.replace(DESTAQUES_DE, D.versao); });
    document.querySelectorAll('.ph-nov .ph-in > p[data-lang]').forEach(function (e) { e.textContent = SUB[e.getAttribute('data-lang')]; });
    var d = document.querySelector('.nv-dest'); if (d) d.hidden = true;
    document.title = document.title.replace(DESTAQUES_DE, D.versao);
  }
  window.flRedesenhar = function () {
    if (erro) { tela.innerHTML = '<p class="gj-nada">' + t('erro') + '</p>'; return; }
    if (!D) return;
    tela.innerHTML = '<div class="nv-abas">' + D.versoes.map(function (v, k) { return '<a href="#' + v.id + '"' + (v.id === aberta ? ' aria-current="true"' : '') + '><b>' + nome(v) + '</b><small>' + (k ? dia(v) : t('ja')) + '</small></a>'; }).join('') + '</div><div class="nv-lista">' + D.versoes.map(function (v, k) {
      if (v.id !== aberta) return '';
      var n = v.itens.filter(function (x) { return x.tipo === 'novo'; }), c = v.itens.filter(function (x) { return x.tipo !== 'novo'; });
      return '<section class="nv-v" id="' + v.id + '"><div class="nv-cab"><h2>' + (v.id === 'base' ? nome(v) : 'v' + D.versao + ' · ' + nome(v)) + '</h2>' + (k ? '' : '<em>' + t('ja') + '</em>') + '<p>' + dia(v) + ' · ' + t('conta')(n.length, c.length).replace(/^0 .*? (e|and|y|và) /, '').replace(/ (e|and|y|và) 0 .*$/, '') + '</p></div>' +
        (n.length ? '<h3>' + t('novo') + '</h3><ul class="nv-n">' + n.map(item).join('') + '</ul>' : '') + (c.length ? '<h3>' + t('correcao') + '</h3><ul class="nv-c">' + c.map(item).join('') + '</ul>' : '') + '</section>';
    }).join('') + '</div>';
  };
  /* Uma versao por vez; o endereco guarda qual (novidades.html#p01). */
  function abre(rola) {
    var h = location.hash.slice(1), v = D.versoes.filter(function (x) { return x.id === h; })[0];
    aberta = (v || D.versoes[0]).id; flRedesenhar();
    if (v || rola) tela.scrollIntoView();
  }
  window.addEventListener('hashchange', function () { if (D && D.versoes.some(function (x) { return '#' + x.id === location.hash; })) abre(true); });
  fetch('data/novidades.json?v=20261224i').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (d) {
    FLG.guarda(d.numeros); D = d; topo(); abre();
    FLG.doServidor().then(function (ok) { if (ok) flRedesenhar(); });
  }).catch(function () { erro = true; flRedesenhar(); });
})();

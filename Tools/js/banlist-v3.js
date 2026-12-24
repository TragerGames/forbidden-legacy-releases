/* Banlist (2026-12-24): tudo sai de data/deckbuilder.json, o mesmo arquivo do Monte seu Deck. */
(function () {
  'use strict';
  var t = FLC.t, esc = FLC.esc, R = FLC.regras, $ = function (i) { return document.getElementById(i); }, aberto = {};
  var S = { ver: ['Ver as %n cartas', 'See all %n cards', 'Ver las %n cartas', 'Xem %n lá'], fecha: ['Recolher', 'Collapse', 'Contraer', 'Thu gọn'], um: ['1 cópia por deck', '1 copy per deck', '1 copia por mazo', '1 bản mỗi bộ bài'], dois: ['2 cópias por deck', '2 copies per deck', '2 copias por mazo', '2 bản mỗi bộ bài'], zero: ['Proibidas', 'Forbidden', 'Prohibidas', 'Bị cấm'],
    nada: ['Nenhuma carta com esse nome.', 'No card with that name.', 'Ninguna carta con ese nombre.', 'Không có lá bài nào tên như vậy.'], normal: ['Normal', 'Normal', 'Normal', 'Thường'], busca: ['Procure uma carta', 'Search for a card', 'Busca una carta', 'Tìm một lá bài'], juntos: ['no total', 'in total', 'en total', 'tổng cộng'], livre: ['Sem grupo', 'No group', 'Sin grupo', 'Không nhóm'], erro: ['A banlist não carregou. Recarregue a página.', 'The banlist did not load. Reload the page.', 'La banlist no cargó. Recarga la página.', 'Không tải được banlist. Hãy tải lại trang.'], catalogo: ['Abrir no catálogo', 'Open in the catalog', 'Abrir en el catálogo', 'Mở trong danh mục'] };
  function cartas(l) { return '<div class="cv-grade" data-cartas>' + l.map(function (c) { return FLC.cartao(c); }).join('') + '</div>'; }
  function grupoHtml(id) {
    var g = FLC.ban.grupos[id], l = FLC.membros(id), ab = aberto[id];
    return '<article class="bl-g' + (ab ? ' aberto' : '') + '" id="grupo-' + id + '" style="--c:' + esc(g.cor) + '"><div class="bl-g-c">' + FLC.icoGrupo(g) + '<div><h3><em>' + esc(g.short) + '</em> ' + esc(FLC.nomeGrupo(g)) + '</h3><p>' + esc(FLC.descGrupo(g)) + '</p></div><div class="bl-g-l">' + FLC.tetos(id).map(function (x) { var s = FLC.ladoTxt(x[0], x[1]); return '<span><b>' + x[1] + '</b>' + esc(s.replace(/^\S+\s/, '')) + '</span>'; }).join('') + '</div></div>'
      + (ab ? cartas(l) : '<div class="bl-tiras" data-cartas>' + l.slice(0, 8).map(function (c) { return '<button type="button" data-carta="' + c.slug + '" aria-label="' + esc(FLC.nome(c)) + '">' + FLC.img(c, 74) + '</button>'; }).join('') + '</div>')
      + (l.length > 8 || ab ? '<button type="button" class="bl-ver" data-abre="' + id + '" aria-expanded="' + !!ab + '">' + (ab ? t(S.fecha) : t(S.ver).replace('%n', l.length)) + '</button>' : '') + '</article>';
  }
  function grupos() {
    var h = '', nav = '';
    FLC.FAMILIAS.forEach(function (f) {
      var ids = Object.keys(FLC.ban.grupos).filter(function (id) { return FLC.familia(FLC.ban.grupos[id]) === f[0] && FLC.membros(id).length; }).sort(function (a, b) { return FLC.ban.grupos[a].prioridade - FLC.ban.grupos[b].prioridade; });
      if (!ids.length) return;
      var ic = '<img src="img/ui/ed_ban_' + f[0] + '.webp" alt="" width="96" height="96">';
      nav += '<a href="#familia-' + f[0] + '">' + ic + '<span>' + esc(t(f[1])) + '</span><em>' + ids.length + '</em></a>';
      h += '<section class="bl-f" id="familia-' + f[0] + '"><h2>' + ic + esc(t(f[1])) + '</h2>' + ids.map(grupoHtml).join('') + '</section>';
    });
    $('bl-nav').innerHTML = nav; $('bl-lista').innerHTML = h; observa();
  }
  function porLimite(cx, lim, so) {
    var P = { UR: 0, SR: 1, R: 2, N: 3 };
    cx.innerHTML = [[0, S.zero], [1, S.um], [2, S.dois]].map(function (x) {
      var l = FLC.cartas.filter(function (c) { return lim(c.nome) === x[0]; }).sort(function (a, b) { return P[a.raridade] - P[b.raridade] || FLC.nome(a).localeCompare(FLC.nome(b)); });
      return l.length ? '<section class="bl-lim"><h2>' + FLC.seloCopias(x[0]) + t(x[1]) + '<em>' + FLC.pl('cartas', l.length) + '</em></h2>' + cartas(l) + '</section>' : '';
    }).join('');
  }
  var feito = {};
  function aba(k, foca) {
    var b = document.querySelector('[data-aba="' + k + '"]'); if (!b) return false;
    document.querySelectorAll('[data-aba]').forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('bl-' + x.dataset.aba).hidden = !on; });
    if (!feito[k]) { feito[k] = 1; if (k === 'cartas') porLimite($('bl-cartas-l'), R.limite); if (k === 'pvp') porLimite($('bl-pvp-l'), R.limitePvp); }
    if (foca) b.focus({ preventScroll: true }); return true;
  }
  function busca() {
    var q = $('cv-q').value.trim(), cx = $('bl-res'); cx.hidden = !q; if (!q) { cx.innerHTML = ''; return; }
    var f = FLC.filtroVazio(); f.q = q; var l = FLC.filtrar(f);
    cx.innerHTML = l.slice(0, 12).map(function (c) {
      var g = R.grupos(c.nome), a = R.limite(c.nome), p = R.limitePvp(c.nome);
      return '<button type="button" class="bl-r" data-carta="' + c.slug + '">' + FLC.img(c, 52) + '<span class="bl-r-t"><b>' + esc(FLC.nome(c)) + '</b><span>' + (g.map(function (x) { return '<i style="--c:' + esc(x.cor) + '"><em>' + esc(x.short) + '</em>' + esc(FLC.nomeGrupo(x)) + '</i>'; }).join('') || t(S.livre)) + '</span></span><span class="bl-r-l"><span>' + t(S.normal) + '<b class="l' + a + '">' + a + '</b></span><span>PvP<b class="l' + p + '">' + p + '</b></span></span></button>';
    }).join('') + (l.length > 12 ? '<a class="bl-r-m" href="catalogo.html">' + FLC.pl('cartas', l.length) + ' · ' + t(S.catalogo) + '</a>' : '') || '<p class="cv-nada">' + t(S.nada) + '</p>';
  }
  function doEndereco() {
    var h = decodeURIComponent(location.hash.slice(1)); if (!h) return;
    if (aba(h)) { $('bl-abas').scrollIntoView(); return; }
    var id = h.replace(/^grupo-/, '');
    if (h !== id && FLC.ban.grupos[id]) { aba('grupos'); aberto[id] = 1; $('grupo-' + id).outerHTML = grupoHtml(id); $('grupo-' + id).scrollIntoView(); }
    else if (/^familia-/.test(h) && $(h)) { aba('grupos'); $(h).scrollIntoView(); }
  }
  var io; function observa() {
    if (io) io.disconnect(); if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; document.querySelectorAll('#bl-nav a').forEach(function (a) { var on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('on', on); if (on && innerWidth <= 900) { var n = $('bl-nav'); n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; } }); }); }, { rootMargin: '-22% 0px -70% 0px' });
    document.querySelectorAll('.bl-f').forEach(function (s) { io.observe(s); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-aba]'), v = e.target.closest('[data-abre]');
    if (a) { aba(a.dataset.aba); try { history.replaceState(null, '', a.dataset.aba === 'grupos' ? location.pathname : '#' + a.dataset.aba); } catch (x) {} var y = $('bl-abas').getBoundingClientRect().top + scrollY - (innerWidth > 900 ? 76 : 62); if (scrollY > y) scrollTo(0, y); }
    if (v) { var id = v.dataset.abre; aberto[id] = !aberto[id]; $('grupo-' + id).outerHTML = grupoHtml(id); var g = $('grupo-' + id); g.querySelector('[data-abre]').focus({ preventScroll: true }); if (!aberto[id] && g.getBoundingClientRect().top < 80) g.scrollIntoView(); }
  });
  $('bl-abas').addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; var l = [].slice.call(document.querySelectorAll('[data-aba]')), i = l.indexOf(document.activeElement); if (i >= 0) aba(l[(i + d + l.length) % l.length].dataset.aba, true); });
  var espera; $('cv-q').addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(busca, 120); });
  document.querySelector('.cv-busca').addEventListener('submit', function (e) { e.preventDefault(); busca(); });
  FLC.pagina(function (deNovo) {
    $('cv-q').placeholder = t(S.busca); grupos(); feito = {}; aba((document.querySelector('[data-aba][aria-selected="true"]') || {}).dataset.aba || 'grupos'); busca();
    if (!deNovo) { doEndereco(); window.addEventListener('hashchange', doEndereco); }
  }, function () { $('bl-lista').innerHTML = '<p class="cv-nada">' + t(S.erro) + '</p>'; });
})();

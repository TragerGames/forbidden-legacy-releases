/* Catalogo de cartas (2026-12-24): lista, filtros e links. Dados e ficha em cartas-v3.js. */
(function () {
  'use strict';
  var t = FLC.t, f = FLC.filtroVazio(), POR_VEZ = 60, mostra = POR_VEZ, lista = [], $ = function (i) { return document.getElementById(i); };
  var S = { achou: [['%n carta', '%n cartas'], ['%n card', '%n cards'], ['%n carta', '%n cartas'], ['%n lá', '%n lá']], mais: ['Mostrar mais %n', 'Show %n more', 'Mostrar %n más', 'Xem thêm %n'], nada: ['Nenhuma carta com esses filtros.', 'No cards match these filters.', 'Ninguna carta con esos filtros.', 'Không có lá bài nào khớp bộ lọc.'], filtros: ['Filtros', 'Filters', 'Filtros', 'Bộ lọc'], erro: ['As cartas não carregaram. Recarregue a página.', 'The cards did not load. Reload the page.', 'Las cartas no cargaron. Recarga la página.', 'Không tải được thẻ. Hãy tải lại trang.'] };
  function pinta() {
    var g = $('cv-grade');
    g.innerHTML = lista.slice(0, mostra).map(function (c) { var l = FLC.regras.limite(c.nome); return FLC.cartao(c, { selo: l < 3 ? FLC.seloCopias(l) : '' }); }).join('') || '<p class="cv-nada">' + t(S.nada) + '</p>';
    var m = $('cv-mais'), falta = lista.length - mostra; m.hidden = falta <= 0; m.textContent = t(S.mais).replace('%n', Math.min(POR_VEZ, falta));
  }
  function atualiza() {
    lista = FLC.filtrar(f); mostra = POR_VEZ; pinta(); FLC.etiquetas($('cv-tags'), f, function () { FLC.montarFiltros($('cv-filtros'), f, mudou); mudou(); });
    var n = lista.length; $('cv-conta').textContent = S.achou[FLC.il()][n === 1 ? 0 : 1].replace('%n', FLC.num(n));
    $('cv-ver').textContent = $('cv-conta').textContent;
    var k = FLC.ligados(f).length; $('cv-abre-n').textContent = k || ''; $('cv-abre-n').hidden = !k;
  }
  function mudou() {
    atualiza();
    var h = f.origem ? (f.origem[0] === 'b' ? '#booster-' : '#duelista-') + f.origem.slice(2) : f.grupo ? '#grupo-' + f.grupo : '';
    try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) {}
    var y = $('cv-topo').getBoundingClientRect().top + scrollY - (innerWidth > 900 ? 92 : 64); if (scrollY > y) scrollTo(0, y);
  }
  function limpaHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  /* #<carta>, #booster-<id>, #duelista-<id>, #grupo-<id> */
  function doEndereco() {
    var h = decodeURIComponent(location.hash.slice(1)), m = /^(booster|duelista|grupo)-(.+)$/.exec(h);
    if (!h) return;
    if (FLC.porSlug(h)) { FLC.abrir(h, null, window.FLC_OP(h)); return; }
    if (!m) return;
    f = FLC.filtroVazio(); if (m[1] === 'grupo') { if (!FLC.ban.grupos[m[2]]) return; f.grupo = m[2]; } else { if (!FLC.orig) return; f.origem = (m[1] === 'booster' ? 'b:' : 'n:') + m[2]; }
    $('cv-q').value = ''; $('cv-ef').checked = false; FLC.montarFiltros($('cv-filtros'), f, mudou); atualiza(); $('cv-topo').scrollIntoView();
  }
  window.FLC_OP = function () {
    var antes = location.hash, vai = function (s) { try { history.replaceState(null, '', '#' + s); } catch (e) {} };
    return { fechou: function () { if (FLC.porSlug(antes.slice(1)) || !antes) limpaHash(); else vai(antes.slice(1)); }, andou: vai };
  };
  FLC.pagina(function (deNovo) {
    $('cv-q').placeholder = t(f.ef ? FLC.X.buscaEf : FLC.X.busca); FLC.montarFiltros($('cv-filtros'), f, mudou);
    if (deNovo) { var m = mostra; atualiza(); mostra = m; pinta(); return; }
    atualiza(); doEndereco(); window.addEventListener('hashchange', doEndereco);
  }, function () { $('cv-grade').innerHTML = '<p class="cv-nada">' + t(S.erro) + '</p>'; });
  var espera; $('cv-q').addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(function () { f.q = $('cv-q').value; atualiza(); }, 120); });
  $('cv-ef').addEventListener('change', function () { f.ef = this.checked; $('cv-q').placeholder = t(f.ef ? FLC.X.buscaEf : FLC.X.busca); atualiza(); });
  $('cv-mais').addEventListener('click', function () { var n = mostra; mostra += POR_VEZ; pinta(); var c = $('cv-grade').children[n]; if (c) c.focus({ preventScroll: true }); });
  document.querySelector('.cv-busca').addEventListener('submit', function (e) { e.preventDefault(); $('cv-q').blur(); });
  /* no celular os filtros sobem numa folha */
  var fo = $('cv-lado'); function folha(sim) { fo.classList.toggle('aberta', sim); document.documentElement.classList.toggle('cv-trava', sim); (sim ? $('cv-fecha') : $('cv-abre')).focus({ preventScroll: true }); }
  $('cv-abre').addEventListener('click', function () { folha(true); }); $('cv-fecha').addEventListener('click', function () { folha(false); }); $('cv-ver').addEventListener('click', function () { folha(false); });
  fo.addEventListener('click', function (e) { if (e.target === fo) folha(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && fo.classList.contains('aberta')) folha(false); });
})();

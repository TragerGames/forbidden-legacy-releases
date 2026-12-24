/* Monte seu Deck (2026-12-24). As regras de limite sao FLC.regras (cartas-v3.js),
   as mesmas do jogo. O codigo FL1 e os decks salvos seguem o formato de sempre. */
(function () {
  'use strict';
  var t = FLC.t, esc = FLC.esc, R = FLC.regras, MAX = 40, $ = function (i) { return document.getElementById(i); };
  var deck = [], modo = 'normal', f = FLC.filtroVazio(), lista = [], mostra = 60, POR_VEZ = 60, ids = {}, porId = {}, noAltar = null, acende = [];
  var S = {
    busca: FLC.X.busca, nada: ['Nenhuma carta com esses filtros.', 'No cards match these filters.', 'Ninguna carta con esos filtros.', 'Không có lá bài nào khớp bộ lọc.'], mais: ['Mostrar mais %n', 'Show %n more', 'Mostrar %n más', 'Xem thêm %n'],
    por: ['Colocar no deck', 'Add to deck', 'Añadir al mazo', 'Thêm vào bộ bài'], tirar: ['Tirar uma', 'Remove one', 'Quitar una', 'Bỏ một lá'], tem: ['%n de %m no deck', '%n of %m in deck', '%n de %m en el mazo', '%n trên %m trong bộ bài'], ficha: ['Ver a carta', 'View card', 'Ver la carta', 'Xem lá bài'],
    vazio: ['Seu deck está vazio. Escolha cartas na lista para começar.', 'Your deck is empty. Pick cards from the list to start.', 'Tu mazo está vacío. Elige cartas de la lista para empezar.', 'Bộ bài đang trống. Chọn lá bài trong danh sách để bắt đầu.'], 
    cheio: ['O deck já tem 40 cartas.', 'The deck already has 40 cards.', 'El mazo ya tiene 40 cartas.', 'Bộ bài đã có 40 lá.'], bCarta: ['%c: limite de %l atingido.', '%c: limit of %l reached.', '%c: límite de %l alcanzado.', '%c: đã đạt giới hạn %l.'], bToon: ['%c divide o limite de cópias com %o.', '%c shares the copy limit with %o.', '%c comparte el límite de copias con %o.', '%c dùng chung giới hạn bản sao với %o.'], bGrupo: ['Grupo %g cheio: %l.', 'Group %g is full: %l.', 'Grupo %g lleno: %l.', 'Nhóm %g đã đầy: %l.'], bProib: ['%c é proibida no PvP.', '%c is forbidden in PvP.', '%c está prohibida en PvP.', '%c bị cấm trong PvP.'],
    passa: ['Este deck passa do limite:', 'This deck breaks a limit:', 'Este mazo supera un límite:', 'Bộ bài này vượt giới hạn:'], semGrupo: ['Nenhum grupo em uso.', 'No groups in use.', 'Ningún grupo en uso.', 'Chưa dùng nhóm nào.'],
    copiado: ['Código copiado. No jogo, abra o Editor de Deck e toque em CÓDIGO.', 'Code copied. In the game, open the Deck Editor and tap DECK CODE.', 'Código copiado. En el juego, abre el Editor de Mazos y toca CÓDIGO.', 'Đã sao chép mã. Trong trò chơi, mở Trình sửa bộ bài và chạm MÃ BỘ BÀI.'], sel: ['Selecione o código acima e copie.', 'Select the code above and copy it.', 'Selecciona el código de arriba y cópialo.', 'Hãy chọn mã ở trên và sao chép.'],
    prefixo: ['O código precisa começar com FL1-.', 'The code must start with FL1-.', 'El código debe empezar con FL1-.', 'Mã phải bắt đầu bằng FL1-.'], quebrado: ['Código incompleto. Confira se copiou inteiro.', 'Incomplete code. Check that you copied all of it.', 'Código incompleto. Verifica que lo copiaste entero.', 'Mã không đầy đủ. Kiểm tra xem bạn đã sao chép hết chưa.'], versao: ['Este código é de outra versão do formato.', 'This code is from another format version.', 'Este código es de otra versión del formato.', 'Mã này thuộc phiên bản định dạng khác.'],
    carregou: ['Deck de %n cartas carregado.', 'Deck of %n cards loaded.', 'Mazo de %n cartas cargado.', 'Đã tải bộ bài %n lá.'], fora: ['Carregadas %n cartas. %f ficaram de fora pelos limites.', 'Loaded %n cards. %f were left out by the limits.', 'Cargadas %n cartas. %f quedaron fuera por los límites.', 'Đã tải %n lá. %f lá bị loại do giới hạn.'], pvp: ['Banlist do PvP ligada para este deck.', 'PvP banlist turned on for this deck.', 'Banlist de PvP activada para este mazo.', 'Đã bật banlist PvP cho bộ bài này.'],
    salvo: ['Deck salvo neste navegador.', 'Deck saved in this browser.', 'Mazo guardado en este navegador.', 'Đã lưu bộ bài trong trình duyệt này.'], nome: ['Nome do deck', 'Deck name', 'Nombre del mazo', 'Tên bộ bài'], deNome: ['Dê um nome ao deck.', 'Give the deck a name.', 'Ponle un nombre al mazo.', 'Hãy đặt tên cho bộ bài.'], monte: ['Coloque cartas no deck primeiro.', 'Add cards to the deck first.', 'Añade cartas al mazo primero.', 'Hãy thêm lá bài trước.'], dez: ['Você já tem 10 decks salvos. Apague um antes.', 'You already have 10 saved decks. Delete one first.', 'Ya tienes 10 mazos guardados. Borra uno antes.', 'Bạn đã có 10 bộ bài. Hãy xóa bớt một bộ.'], semGravar: ['Este navegador não deixou salvar.', 'This browser did not allow saving.', 'Este navegador no permitió guardar.', 'Trình duyệt không cho phép lưu.'], semSalvos: ['Nenhum deck salvo.', 'No saved decks.', 'Ningún mazo guardado.', 'Chưa lưu bộ bài nào.'], abrir: ['Abrir', 'Open', 'Abrir', 'Mở'], apagar: ['Apagar', 'Delete', 'Borrar', 'Xóa'], apagado: ['Deck apagado.', 'Deck deleted.', 'Mazo borrado.', 'Đã xóa bộ bài.'], limpo: ['Deck limpo.', 'Deck cleared.', 'Mazo vaciado.', 'Đã xóa hết bộ bài.'], desfaz: ['Desfazer', 'Undo', 'Deshacer', 'Hoàn tác'],
    gerando: ['Gerando a imagem', 'Creating the image', 'Generando la imagen', 'Đang tạo ảnh'], imgOk: ['Imagem do deck baixada.', 'Deck image downloaded.', 'Imagen del mazo descargada.', 'Đã tải ảnh bộ bài.'], imgErro: ['A imagem não pôde ser criada.', 'The image could not be created.', 'No se pudo crear la imagen.', 'Không thể tạo ảnh.'],
    fusLendo: ['Calculando as fusões', 'Working out the fusions', 'Calculando las fusiones', 'Đang tính dung hợp'], fusErro: ['As fusões não carregaram.', 'The fusions did not load.', 'Las fusiones no cargaron.', 'Không tải được dung hợp.'], fusNada: ['Nenhuma fusão entre os monstros deste deck.', 'No fusions among the monsters in this deck.', 'Ninguna fusión entre los monstruos de este mazo.', 'Không có dung hợp giữa các quái thú trong bộ bài này.'], fusTem: ['%n fusões possíveis. As mais fortes:', '%n possible fusions. The strongest:', '%n fusiones posibles. Las más fuertes:', '%n dung hợp khả thi. Mạnh nhất:'], erro: ['As cartas não carregaram. Recarregue a página.', 'The cards did not load. Reload the page.', 'Las cartas no cargaron. Recarga la página.', 'Không tải được thẻ. Hãy tải lại trang.']
  };
  function rot(s, o) { return Object.keys(o).reduce(function (a, k) { return a.split('%' + k).join(o[k]); }, t(s)); }

  /* ── regras ── */
  function porQue(nome) {
    if (deck.length >= MAX) return t(S.cheio);
    var b = R.barra(deck, nome, modo); if (!b) return '';
    var c = FLC.carta(nome), n = c ? FLC.nome(c) : nome, o = FLC.carta(R.copia(nome));
    if (b.tipo === 'grupo') return rot(S.bGrupo, { g: b.grupo.short + ' ' + FLC.nomeGrupo(b.grupo), l: FLC.ladoTxt(b.lado, b.max) });
    if (!b.max) return rot(S.bProib, { c: n });
    return rot(S.bCarta, { c: n, l: b.max }) + (R.copia(nome) !== nome && o ? ' ' + rot(S.bToon, { c: n, o: FLC.nome(o) }) : '');
  }
  function por(nome) { var m = porQue(nome); if (m) { aviso(m, 1); return false; } deck.push(nome); mudouDeck(); return true; }
  function tirar(nome) { var i = deck.lastIndexOf(nome); if (i < 0) return; deck.splice(i, 1); mudouDeck(); }
  /* o que passa do limite no modo atual (acontece ao trocar Normal/PvP) */
  function problemas() {
    var v = {}, r = [], c = R.contar(deck, modo), marca = {};
    deck.forEach(function (n) {
      var k = R.copia(n), q = R.copias(deck, n), m = R.maxCopias(n, modo);
      if (q > m) { marca[n] = 1; if (!v[k]) { v[k] = 1; r.push(esc(FLC.nome(FLC.carta(n))) + ' ' + q + '/' + m); } }
      R.contas(n, modo).forEach(function (x) { if (c[x.chave] > x.max) { marca[n] = 1; if (!v[x.chave]) { v[x.chave] = 1; r.push(esc(x.grupo.short + ' ' + FLC.nomeGrupo(x.grupo)) + ' ' + c[x.chave] + '/' + x.max); } } });
    });
    return { txt: r, marca: marca };
  }

  /* ── lista de cartas ── */
  function linha(c) {
    var q = deck.filter(function (n) { return n === c.nome; }).length, m = R.maxCopias(c.nome, modo), g = R.contas(c.nome, modo)[0], mo = FLC.monstro(c), nao = porQue(c.nome), n = esc(FLC.nome(c));
    return '<li class="md-c' + (nao ? ' nao' : '') + (q ? ' tem' : '') + '" data-n="' + esc(c.nome) + '" data-r="' + c.raridade + '"><button type="button" class="md-c-b" data-ver>' + FLC.img(c, 46) + '<span class="md-c-t"><b>' + n + '</b><span>' + FLC.selo(c) + (mo ? '<i>' + esc(c.atk || 0) + '/' + esc(c.def || 0) + '</i>' : '<i>' + esc(FLC.linha(c)) + '</i>') + (g ? '<em style="--c:' + esc(g.grupo.cor) + '" title="' + esc(FLC.nomeGrupo(g.grupo)) + '">' + esc(g.grupo.short) + '</em>' : '') + '</span></span></button><span class="md-c-q"><b>' + q + '</b>/' + m + '</span><button type="button" class="md-mais" data-mais aria-disabled="' + !!nao + '" aria-label="' + t(S.por) + ': ' + n + '">+</button></li>';
  }
  function pintaLista(zera) {
    if (zera) mostra = POR_VEZ;
    $('md-lista').innerHTML = lista.slice(0, mostra).map(linha).join('') || '<li class="cv-nada">' + t(S.nada) + '</li>';
    var falta = lista.length - mostra, m = $('md-mais'); m.hidden = falta <= 0; m.textContent = rot(S.mais, { n: Math.min(POR_VEZ, falta) });
    $('cv-conta').textContent = FLC.pl('cartas', lista.length);
  }
  function filtra() { lista = FLC.filtrar(f); if (!noAltar && lista[0]) altar(lista[0]); pintaLista(true); $('md-lista').scrollTop = 0; FLC.etiquetas($('cv-tags'), f, function () { FLC.montarFiltros($('cv-filtros'), f, filtra); filtra(); }); }

  /* ── altar (so onde ha mouse e largura) ── */
  function temAltar() { return $('md-altar').offsetParent !== null; }
  function altar(c) {
    noAltar = c; if (!temAltar()) return;
    if (!c) return;
    $('md-altar').innerHTML = '<button type="button" data-carta="' + c.slug + '" aria-label="' + t(S.ficha) + '">' + FLC.img(c, 220) + '</button><h3>' + esc(FLC.nome(c)) + '</h3><p>' + esc(FLC.efeito(c) || t(FLC.F.semEfeito)) + '</p>' + R.contas(c.nome, modo).map(function (x) { return '<span class="md-al-g" style="--c:' + esc(x.grupo.cor) + '">' + FLC.icoGrupo(x.grupo) + esc(FLC.nomeGrupo(x.grupo)) + '</span>'; }).join('');
  }

  /* ── deck ── */
  var PR = { UR: 0, SR: 1, R: 2, N: 3 }, PT = { Monster: 0, Spell: 1, Trap: 2, Equip: 3, Field: 4 };
  function unicas() { return deck.filter(function (n, i) { return deck.indexOf(n) === i; }).sort(function (a, b) { var x = FLC.carta(a), y = FLC.carta(b); return PT[x.card_type] - PT[y.card_type] || PR[x.raridade] - PR[y.raridade] || (Number(y.atk) || 0) - (Number(x.atk) || 0) || a.localeCompare(b); }); }
  function pintaDeck() {
    var p = problemas(), tipos = {}, c = R.contar(deck, modo), inf = {};
    deck.forEach(function (n) { var k = FLC.carta(n).card_type; tipos[k] = (tipos[k] || 0) + 1; R.contas(n, modo).forEach(function (x) { inf[x.chave] = x; }); });
    document.querySelectorAll('[data-qtd]').forEach(function (e) { e.textContent = deck.length; });
    $('md-barra').style.width = deck.length / MAX * 100 + '%'; $('md-painel').classList.toggle('cheio', deck.length === MAX);
    $('md-tipos').innerHTML = Object.keys(FLC.TIPO).map(function (k) { return '<span class="' + (tipos[k] ? '' : 'zero') + '" title="' + t(FLC.TIPO[k]) + '"><img src="img/ui/' + FLC.ICO_TIPO[k] + '.webp" alt="' + t(FLC.TIPO[k]) + '">' + (tipos[k] || 0) + '</span>'; }).join('');
    $('md-passa').hidden = !p.txt.length; $('md-passa').innerHTML = '<b>' + t(S.passa) + '</b> ' + p.txt.join(', ');
    var dois = function (x) { var id = x.grupo.id; return inf[id + '|monster'] && inf[id + '|support']; };
    $('md-grupos').innerHTML = Object.keys(inf).sort(function (a, b) { return c[b] / inf[b].max - c[a] / inf[a].max || a.localeCompare(b); }).map(function (k) {
      var x = inf[k], n = c[k], ch = n >= x.max; return '<div class="md-g' + (ch ? ' cheio' : '') + (n > x.max ? ' passa' : '') + '" style="--c:' + esc(x.grupo.cor) + '" title="' + esc(FLC.nomeGrupo(x.grupo)) + '">' + FLC.icoGrupo(x.grupo) + '<span><b>' + esc(x.grupo.short) + '</b> ' + esc(FLC.nomeGrupo(x.grupo)) + (dois(x) ? ' (' + esc(FLC.ladoTxt(k.split('|').pop(), 2).replace(/^\S+\s/, '')) + ')' : '') + '</span><em>' + n + '/' + x.max + '</em><i style="width:' + Math.min(100, n / x.max * 100) + '%"></i></div>'; }).join('') || '<p>' + t(S.semGrupo) + '</p>';
    $('md-deck').innerHTML = unicas().map(function (n) {
      var c = FLC.carta(n), q = deck.filter(function (x) { return x === n; }).length, no = esc(FLC.nome(c));
      return '<li class="md-d' + (p.marca[n] ? ' ruim' : '') + (acende.indexOf(n) >= 0 ? ' acesa' : '') + '" data-n="' + esc(n) + '" data-r="' + c.raridade + '"><button type="button" class="md-d-b" data-carta="' + c.slug + '" aria-label="' + no + '">' + FLC.img(c, 90) + '</button><b class="md-d-n">' + no + '</b><span class="md-d-q">' + q + '</span><span class="md-d-a"><button type="button" data-menos aria-label="' + t(S.tirar) + ': ' + no + '">−</button><button type="button" data-mais aria-disabled="' + !!porQue(n) + '" aria-label="' + t(S.por) + ': ' + no + '">+</button></span></li>';
    }).join('') || '<li class="md-vazio">' + t(S.vazio) + '</li>';
    document.querySelectorAll('[data-precisa]').forEach(function (b) { b.disabled = !deck.length; });
    document.querySelectorAll('[data-modo]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.modo === modo); });
    if (!$('md-codigo').hidden && $('md-codigo').dataset.de === 'gera') $('md-seed').value = gerar();
    if ($('md-fus').open) fusoes();
  }
  function mudouDeck() {
    var y = $('md-lista').scrollTop, a = document.activeElement, li = a && a.closest && a.closest('[data-n]'), qual = li && [li.parentNode.id, li.dataset.n, a.hasAttribute('data-mais') ? 'data-mais' : a.hasAttribute('data-menos') ? 'data-menos' : ''];
    pintaLista(); $('md-lista').scrollTop = y; pintaDeck(); if (noAltar) altar(noAltar); FLC.redesenhar();
    /* a lista foi refeita: o foco do teclado volta para o mesmo botao */
    if (qual && qual[2] && !document.querySelector('.cv-dlg[open]')) { var alvo = [].filter.call($(qual[0]).children, function (x) { return x.dataset.n === qual[1]; })[0]; if (alvo) alvo.querySelector('[' + qual[2] + ']').focus({ preventScroll: true }); }
    try { localStorage.setItem('fl_deck_rascunho', JSON.stringify({ c: deck.length ? gerar() : '', m: modo })); } catch (e) {}
  }
  /* botoes dentro da ficha */
  window.FL_MONTAR = function (c) {
    var q = deck.filter(function (n) { return n === c.nome; }).length, m = porQue(c.nome);
    return '<div class="md-f" data-n="' + esc(c.nome) + '"><button type="button" class="bt bt-n" data-menos' + (q ? '' : ' disabled') + ' aria-label="' + t(S.tirar) + '">−</button><b>' + rot(S.tem, { n: q, m: R.maxCopias(c.nome, modo) }) + '</b><button type="button" class="bt bt-o" data-mais' + (m ? ' disabled' : '') + '>' + t(S.por) + '</button>' + (m ? '<p>' + esc(m) + '</p>' : '') + '</div>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mais],[data-menos],[data-ver]'), li = b && b.closest('[data-n]'); if (!li) return;
    var n = li.dataset.n;
    if (b.hasAttribute('data-menos')) tirar(n); else if (b.hasAttribute('data-mais')) por(n);
    /* com o altar a vista, clicar na carta ja coloca; sem ele, abre a ficha */
    else if (temAltar()) por(n); else FLC.abrir(FLC.carta(n).slug, [].map.call($('md-lista').querySelectorAll('[data-n]'), function (x) { return FLC.carta(x.dataset.n).slug; }));
  });
  ['mouseover', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { var li = e.target.closest && e.target.closest('#md-lista [data-n],#md-deck [data-n]'); if (li && (!noAltar || noAltar.nome !== li.dataset.n)) altar(FLC.carta(li.dataset.n)); }); });

  /* ── avisos ── */
  var tAviso, tDesfaz = null;
  function aviso(txt, ruim, desfaz) { var a = $('md-aviso'); tDesfaz = desfaz || null; a.innerHTML = '<span>' + esc(txt) + '</span>' + (desfaz ? '<button type="button">' + t(S.desfaz) + '</button>' : ''); a.className = 'md-aviso on' + (ruim ? ' ruim' : ''); clearTimeout(tAviso); tAviso = setTimeout(function () { a.className = 'md-aviso'; }, desfaz ? 7000 : 4500); }
  $('md-aviso').addEventListener('click', function (e) { if (e.target.tagName === 'BUTTON' && tDesfaz) { var d = tDesfaz; tDesfaz = null; d(); $('md-aviso').className = 'md-aviso'; } });

  /* ── codigo FL1: versao(1B) + entradas de 2B (12 bits de id, 4 de quantidade) + soma ── */
  function gerar() {
    var c = {}, by = [1], so = 1; deck.forEach(function (n) { c[n] = (c[n] || 0) + 1; });
    Object.keys(c).forEach(function (n) { var i = ids[n]; if (!i) return; var a = (i >> 4) & 255, b = ((i & 15) << 4) | Math.min(15, c[n]); by.push(a, b); so = (so + a + b) & 255; });
    by.push(so); return 'FL1-' + btoa(String.fromCharCode.apply(null, by)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function ler(x) {
    x = String(x || '').trim(); if (x.indexOf('FL1-') !== 0) throw new Error(t(S.prefixo));
    var a, i, so, r = []; try { a = atob(x.slice(4).replace(/-/g, '+').replace(/_/g, '/')).split('').map(function (k) { return k.charCodeAt(0); }); } catch (e) { throw new Error(t(S.quebrado)); }
    if (a.length < 4 || a.length % 2) throw new Error(t(S.quebrado)); if (a[0] !== 1) throw new Error(t(S.versao));
    for (so = 0, i = 0; i < a.length - 1; i++) so = (so + a[i]) & 255; if (so !== a[a.length - 1]) throw new Error(t(S.quebrado));
    for (i = 1; i < a.length - 1; i += 2) { var n = porId[(a[i] << 4) | (a[i + 1] >> 4)]; if (n && FLC.carta(n)) for (var q = a[i + 1] & 15; q > 0; q--) r.push(n); }
    if (!r.length) throw new Error(t(S.quebrado)); return r;
  }
  function cabe(l, m) { var d = []; l.forEach(function (n) { if (d.length < MAX && !R.barra(d, n, m)) d.push(n); }); return d; }
  /* deck que so cabe inteiro na banlist do PvP liga o PvP sozinho */
  function carregar(l, m) {
    var o = m === 'pvp' ? 'normal' : 'pvp', a = cabe(l, m), b = a.length < l.length ? cabe(l, o) : a, troca = b.length === l.length && a.length < l.length;
    deck = troca ? b : a; modo = troca ? o : m; mudouDeck();
    var fora = l.length - deck.length; aviso((fora ? rot(S.fora, { n: deck.length, f: fora }) : rot(S.carregou, { n: deck.length })) + (troca && modo === 'pvp' ? ' ' + t(S.pvp) : ''), fora);
  }
  function caixa(de) { var c = $('md-codigo'); if (!c.hidden && c.dataset.de === de) { c.hidden = true; return; } c.hidden = false; c.dataset.de = de; $('md-seed').readOnly = de === 'gera'; $('md-seed').value = de === 'gera' ? gerar() : ''; $('md-carrega').hidden = de === 'gera'; $('md-rec').hidden = de !== 'gera'; $('md-seed').focus(); }
  function copiar() { var c = $('md-seed'); function mao() { c.focus(); c.select(); aviso(t(S.sel)); } if (navigator.clipboard) navigator.clipboard.writeText(c.value).then(function () { aviso(t(S.copiado)); }, mao); else mao(); }
  $('md-gera').addEventListener('click', function () { if ($('md-codigo').hidden || $('md-codigo').dataset.de !== 'gera') caixa('gera'); $('md-seed').select(); copiar(); });
  $('md-le').addEventListener('click', function () { caixa('le'); });
  $('md-rec').addEventListener('click', copiar);
  $('md-carrega').addEventListener('click', function () { try { carregar(ler($('md-seed').value), modo); $('md-codigo').hidden = true; } catch (e) { aviso(e.message, 1); } });
  $('md-limpa').addEventListener('click', function () { var antes = deck.slice(); deck = []; mudouDeck(); aviso(t(S.limpo), 0, function () { deck = antes; mudouDeck(); }); });
  document.querySelectorAll('[data-modo]').forEach(function (b) { b.addEventListener('click', function () { modo = b.dataset.modo; mudouDeck(); }); });

  /* ── decks salvos neste navegador ── */
  function salvos() { try { return JSON.parse(localStorage.getItem('fl_decks_v1') || '[]'); } catch (e) { return []; } }
  function gravar(l) { try { localStorage.setItem('fl_decks_v1', JSON.stringify(l)); return true; } catch (e) { aviso(t(S.semGravar), 1); return false; } }
  function pintaSalvos() { var l = salvos(); $('md-sn').textContent = l.length + '/10'; $('md-salvos').innerHTML = l.map(function (d, i) { return '<li><button type="button" data-abre="' + i + '" aria-label="' + t(S.abrir) + ': ' + esc(d.nome) + '"><b>' + esc(d.nome) + '</b><span>' + (d.modo === 'pvp' ? 'PvP · ' : '') + FLC.pl('cartas', d.n) + '</span></button><button type="button" class="x" data-apaga="' + i + '" aria-label="' + t(S.apagar) + ': ' + esc(d.nome) + '">✕</button></li>'; }).join('') || '<li class="nada">' + t(S.semSalvos) + '</li>'; }
  $('md-salvos').addEventListener('click', function (e) {
    var a = e.target.closest('[data-abre]'), x = e.target.closest('[data-apaga]'), l = salvos();
    if (a) { var d = l[a.dataset.abre]; try { carregar(ler(d.codigo), d.modo === 'pvp' ? 'pvp' : 'normal'); $('md-nome').value = d.nome; } catch (er) { aviso(er.message, 1); } }
    if (x) { var antes = l.slice(); l.splice(x.dataset.apaga, 1); if (gravar(l)) { pintaSalvos(); aviso(t(S.apagado), 0, function () { gravar(antes); pintaSalvos(); }); } }
  });
  $('md-salvar').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('md-nome').value.trim(), l = salvos(), i = l.findIndex(function (d) { return d.nome === n; });
    if (!deck.length) return aviso(t(S.monte), 1); if (!n) return aviso(t(S.deNome), 1); if (i < 0 && l.length >= 10) return aviso(t(S.dez), 1);
    var d = { nome: n, n: deck.length, codigo: gerar(), em: Date.now(), modo: modo }; if (i < 0) l.push(d); else l[i] = d; if (gravar(l)) { pintaSalvos(); aviso(t(S.salvo)); }
  });

  /* ── fusoes: data/fusoes.json traz o resultado de cada par, feito pelo motor do jogo ── */
  var FU = null, fuPed = null;
  function lerFusoes() {
    return fuPed = fuPed || FLC.json('fusoes').then(function (d) { var m = d.monstros || [], D = d.digitos || 2, ix = {}, mp = new Map(); m.forEach(function (n, i) { ix[n] = i; }); (d.linhas || []).forEach(function (s, a) { for (var k = 0; k + 2 * D <= s.length; k += 2 * D) mp.set(a * 65536 + parseInt(s.substr(k, D), 36), parseInt(s.substr(k + D, D), 36)); }); FU = { m: m, ix: ix, mp: mp }; }).catch(function (e) { fuPed = null; throw e; });
  }
  FLC.lerFusoes = lerFusoes; FLC.funde = funde;
  function funde(a, b) { var i = FU.ix[a], j = FU.ix[b]; if (i === undefined || j === undefined) return ''; var r = FU.mp.get(Math.min(i, j) * 65536 + Math.max(i, j)); return r === undefined ? '' : FU.m[r]; }
  function atk(n) { var c = FLC.carta(n); return parseInt(c && c.atk, 10) || 0; }
  /* mesma leitura da aba FUSOES do jogo: pares, cadeias de 3 e a melhor receita de cada resultado */
  function analisa(l) {
    var q = {}, pares = [], melhor = {}, vi = {}, cad = []; l.forEach(function (n) { q[n] = (q[n] || 0) + 1; }); var m = Object.keys(q).filter(function (n) { return FU.ix[n] !== undefined; }).sort();
    m.forEach(function (a, i) { for (var j = i; j < m.length; j++) { var b = m[j]; if (i === j && q[a] < 2) continue; var r = funde(a, b); if (r && r !== a && r !== b) pares.push({ m: [a, b], r: r }); } });
    pares.forEach(function (p) { melhor[p.r] = melhor[p.r] || p; });
    pares.forEach(function (p) { if (vi[p.r]) return; vi[p.r] = 1; var s = Object.assign({}, q); p.m.forEach(function (x) { s[x]--; }); m.forEach(function (d) { if (s[d] <= 0) return; var r = funde(p.r, d); if (r && r !== p.r && r !== d) cad.push({ m: p.m.concat([d]), r: r }); }); });
    cad.forEach(function (c) { melhor[c.r] = melhor[c.r] || c; });
    return { total: pares.length, top: Object.keys(melhor).map(function (k) { return melhor[k]; }).sort(function (x, y) { return atk(y.r) - atk(x.r) || x.m.length - y.m.length || (x.r < y.r ? -1 : 1); }).slice(0, 5) };
  }
  function fusoes() {
    var cx = $('md-fus-c'); if (!FU) { cx.innerHTML = '<p>' + t(S.fusLendo) + '</p>'; lerFusoes().then(fusoes, function () { cx.innerHTML = '<p>' + t(S.fusErro) + '</p>'; }); return; }
    var a = analisa(deck); if (!a.total) { cx.innerHTML = '<p>' + t(S.fusNada) + '</p>'; return; }
    var mini = function (n) { var c = FLC.carta(n); return c ? FLC.img(c, 46) : ''; };
    cx.innerHTML = '<p>' + rot(S.fusTem, { n: FLC.num(a.total) }) + '</p>' + a.top.map(function (x) { var c = FLC.carta(x.r); return '<button type="button" data-fus="' + esc(JSON.stringify(x.m)) + '"><span>' + x.m.map(mini).join('<i>+</i>') + '<i>=</i>' + mini(x.r) + '</span><span class="md-fu-t"><b>' + esc(c ? FLC.nome(c) : x.r) + '</b>ATK ' + atk(x.r) + '</span></button>'; }).join('');
  }
  $('md-fus').addEventListener('toggle', function () { if (this.open) fusoes(); });
  $('md-fus-c').addEventListener('click', function (e) { var b = e.target.closest('[data-fus]'); if (!b) return; acende = JSON.parse(b.dataset.fus); pintaDeckSo(); var x = $('md-deck').querySelector('.acesa'); if (x) x.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { acende = []; pintaDeckSo(); }, 3500); });
  function pintaDeckSo() { [].forEach.call($('md-deck').children, function (x) { x.classList.toggle('acesa', acende.indexOf(x.dataset.n) >= 0); }); }

  /* ── imagem do deck ── */
  function foto(src) { return new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = src; }); }
  $('md-img').addEventListener('click', function () {
    var bt = this; bt.disabled = true; aviso(t(S.gerando)); var u = unicas(), COL = 8, CW = 165, CH = 241, G = 14, P = 40, TO = 132, W = P * 2 + COL * CW + (COL - 1) * G, li = Math.ceil(u.length / COL), H = TO + li * CH + (li - 1) * G + 84;
    var nome = $('md-nome').value.trim() || 'Forbidden Legacy';
    Promise.all(u.map(function (n) { return foto('img/cartas_grande/' + FLC.carta(n).slug + '.webp?v=' + FLC.v); }).concat([document.fonts ? document.fonts.load('700 48px Sora') : 0])).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#241a10'); gr.addColorStop(.45, '#09080b'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = '#fff'; g.font = '700 48px Sora, sans-serif'; g.fillText(nome, P, 74, W - P * 2 - 220); g.textAlign = 'right'; g.fillStyle = '#ffd98a'; g.fillText(deck.length + '/40', W - P, 74); g.textAlign = 'left';
      var tp = {}; deck.forEach(function (n) { var k = FLC.carta(n).card_type; tp[k] = (tp[k] || 0) + 1; }); g.fillStyle = '#cfc4b2'; g.font = '500 23px Manrope, sans-serif'; g.fillText(Object.keys(FLC.TIPO).filter(function (k) { return tp[k]; }).map(function (k) { return t(FLC.TIPO[k]) + ' ' + tp[k]; }).join('   ') + (modo === 'pvp' ? '   PvP' : ''), P, 109);
      u.forEach(function (n, i) { var x = P + i % COL * (CW + G), y = TO + Math.floor(i / COL) * (CH + G), q = deck.filter(function (k) { return k === n; }).length; if (im[i]) g.drawImage(im[i], x, y, CW, CH); else { g.fillStyle = '#1b161e'; g.fillRect(x, y, CW, CH); } if (q > 1) { g.fillStyle = '#e9b949'; g.fillRect(x + CW - 48, y + CH - 44, 48, 44); g.fillStyle = '#1c1204'; g.font = '700 28px Sora, sans-serif'; g.textAlign = 'center'; g.fillText('x' + q, x + CW - 24, y + CH - 12); g.textAlign = 'left'; } });
      g.fillStyle = '#a89d8b'; g.font = '500 21px Manrope, sans-serif'; g.fillText('forbiddenlegacy.com.br', P, H - 32);
      cv.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = (FLC.limpo(nome).replace(/[^\w-]+/g, '_') || 'deck') + '.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4e3); aviso(t(S.imgOk)); }, 'image/png');
    }).catch(function () { aviso(t(S.imgErro), 1); }).then(function () { bt.disabled = !deck.length; });
  });

  /* ── celular: lista e deck em abas; filtros numa folha ── */
  function vista(v) { document.body.dataset.vista = v; document.querySelectorAll('[data-vista-b]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.vistaB === v); }); var y = $('md').getBoundingClientRect().top + scrollY - 62; if (scrollY > y) scrollTo(0, y); }
  document.querySelectorAll('[data-vista-b]').forEach(function (b) { b.addEventListener('click', function () { vista(b.dataset.vistaB); }); });
  $('md-abre-f').addEventListener('click', function () { var a = $('cv-lado').hidden; $('cv-lado').hidden = !a; this.setAttribute('aria-expanded', a); });
  var espera; $('cv-q').addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(function () { f.q = $('cv-q').value; filtra(); }, 120); });
  $('cv-ef').addEventListener('change', function () { f.ef = this.checked; $('cv-q').placeholder = t(f.ef ? FLC.X.buscaEf : FLC.X.busca); filtra(); });
  document.querySelector('.cv-busca').addEventListener('submit', function (e) { e.preventDefault(); $('cv-q').blur(); });
  $('md-mais').addEventListener('click', function () { var n = mostra, y = $('md-lista').scrollTop; mostra += POR_VEZ; pintaLista(); $('md-lista').scrollTop = y; var x = $('md-lista').children[n]; if (x) x.querySelector('button').focus({ preventScroll: true }); });

  Promise.all([FLC.pronto, FLC.json('card_ids')]).then(function (r) {
    ids = r[1].ids || {}; Object.keys(ids).forEach(function (n) { porId[ids[n]] = n; });
    function tudo() { $('cv-q').placeholder = t(f.ef ? FLC.X.buscaEf : FLC.X.busca); $('md-nome').placeholder = t(S.nome); FLC.montarFiltros($('cv-filtros'), f, filtra); filtra(); pintaDeck(); pintaSalvos(); altar(noAltar); FLC.redesenhar(); }
    try { var d = JSON.parse(localStorage.getItem('fl_deck_rascunho') || 'null'); if (d && d.c) { modo = d.m === 'pvp' ? 'pvp' : 'normal'; deck = ler(d.c).slice(0, MAX); } } catch (e) {}
    window.flRedesenhar = tudo; tudo();
    /* montar_deck.html?carta=<slug>: botao da ficha no catalogo */
    var c = FLC.porSlug(new URLSearchParams(location.search).get('carta') || ''); if (c) { try { history.replaceState(null, '', location.pathname); } catch (e) {} por(c.nome); if (!temAltar()) vista('deck'); else altar(c); }
    window.addEventListener('resize', function () { if (temAltar() && !$('md-altar').innerHTML) altar(noAltar); });
  }).catch(function (e) { if (window.console) console.error(e); $('md-lista').innerHTML = '<li class="cv-nada">' + t(S.erro) + '</li>'; });
})();

/* Boosters (2026-12-24): quem esta na loja, contagem e preco com desconto saem do
   painel de eventos (pagar/eventos_ativos.php), o mesmo endereco que o jogo le. */
(function () {
  'use strict';
  var t = FLC.t, esc = FLC.esc, $ = function (i) { return document.getElementById(i); }, packs = [], ev = null, relogio = 0, aberto = '', marca = '';
  var S = {
    limitado: ['Por tempo limitado', 'Limited time', 'Por tiempo limitado', 'Thời gian giới hạn'], breve: ['Em breve', 'Coming soon', 'Próximamente', 'Sắp ra mắt'], sempre: ['Sempre na loja', 'Always in the shop', 'Siempre en la tienda', 'Luôn có trong cửa hàng'], fim: ['Já encerrados', 'Ended', 'Finalizados', 'Đã kết thúc'], evento: ['Pacotes de evento', 'Event packs', 'Paquetes de evento', 'Gói sự kiện'],
    fimP: ['Voltam quando um evento os reabre.', 'They return when an event reopens them.', 'Vuelven cuando un evento los reabre.', 'Sẽ trở lại khi một sự kiện mở lại.'],
    acaba: ['Termina em %t', 'Ends in %t', 'Termina en %t', 'Kết thúc sau %t'], abre: ['Abre em %t', 'Opens in %t', 'Abre en %t', 'Mở sau %t'], ver: ['Ver as cartas', 'See the cards', 'Ver las cartas', 'Xem các lá bài'], voltar: ['Todos os boosters', 'All boosters', 'Todos los boosters', 'Tất cả booster'],
    promo: ['%d% de desconto em todos os boosters', '%d% off every booster', '%d% de descuento en todos los boosters', 'Giảm %d% mọi booster'], ate: ['Até %q, horário de Brasília', 'Until %q, Brasília time', 'Hasta %q, hora de Brasilia', 'Đến %q, giờ Brasília'],
    tema: ['%n cartas do tema', '%n theme cards', '%n cartas del tema', '%n lá theo chủ đề'], garantia: ['A cada %n aberturas sem UR do tema, a última garante uma.', 'Every %n openings without a theme UR, the last one guarantees it.', 'Cada %n aperturas sin UR del tema, la última garantiza una.', 'Cứ %n lần mở không có UR theo chủ đề, lần cuối chắc chắn có một lá.'],
    c4: ['cartas deste tema', 'cards from this theme', 'cartas de este tema', 'lá theo chủ đề này'], c3: ['monstros de outros tipos', 'monsters of other types', 'monstruos de otros tipos', 'quái thú loại khác'], s3: ['magias, armadilhas, equipamentos ou campos', 'spells, traps, equips or fields', 'magias, trampas, equipos o campos', 'phép, bẫy, trang bị hoặc môi trường'],
    souls: ['Conseguir Souls', 'Get Souls', 'Conseguir Souls', 'Nhận Souls'], onde: ['Abra no Card Shop, dentro do jogo.', 'Open it in the Card Shop, inside the game.', 'Ábrelo en el Card Shop, dentro del juego.', 'Mở tại Card Shop trong trò chơi.'], erro: ['Os boosters não carregaram. Recarregue a página.', 'The boosters did not load. Reload the page.', 'Los boosters no cargaron. Recarga la página.', 'Không tải được booster. Hãy tải lại trang.'], cada: ['cada abertura', 'per opening', 'por apertura', 'mỗi lần mở']
  };
  function agora() { return Date.now() + relogio; }
  function nome(b) { return b['nome_' + FLC.lang()] || b.nome_en; }
  function lerEventos() {
    return fetch('pagar/eventos_ativos.php?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !Array.isArray(d.eventos)) return;
      if (d.servidor_utc) relogio = d.servidor_utc * 1000 - Date.now();
      ev = d.eventos.concat(d.eventos_agendados || []).map(function (e) { return { ini: (e.inicio_utc || 0) * 1000, fim: (e.fim_utc || 0) * 1000, ef: e.efeitos || [] }; });
    }).catch(function () {}); /* sem resposta nao se afirma que um pacote acabou */
  }
  function valendo(e) { return e.ini <= agora() && e.fim > agora(); }
  function estado(b) {
    var a = agora(), e;
    if (b.em_breve) { e = String(b.estreia_utc || '').trim().replace(' ', 'T'); e = Date.parse(e + (/z$/i.test(e) ? '' : 'Z')); return { k: 'breve', alvo: e > a ? e : 0 }; }
    if (!b.evento) return { k: 'sempre' };
    if (!ev) return { k: 'evento' };
    var meus = ev.filter(function (e) { return e.fim > a && e.ef.some(function (x) { return x.token === 'BOOSTER_EVENTO_ATIVO' && String(x.booster_id || '').trim() === b.id; }); });
    var on = meus.filter(valendo); if (on.length) return { k: 'limitado', alvo: Math.max.apply(null, on.map(function (e) { return e.fim; })), on: on };
    if (meus.length) return { k: 'breve', alvo: Math.min.apply(null, meus.map(function (e) { return e.ini; })) };
    return { k: 'fim' };
  }
  function desconto() { var s = 0, ate = 0; (ev || []).filter(valendo).forEach(function (e) { e.ef.forEach(function (x) { if (x.token === 'PRECO_LOJA_DESCONTO') { s += Number(x.valor) || 0; ate = ate ? Math.min(ate, e.fim) : e.fim; } }); }); return { v: Math.max(0, Math.min(0.9, s)), ate: ate }; }
  /* mesmo calculo da loja do jogo: preco do evento, se houver, e depois o desconto */
  function preco(b, st) {
    var base = b.custo_souls, p = [];
    (st.on || []).forEach(function (e) { e.ef.forEach(function (x) { if (x.token === 'BOOSTER_EVENTO_ATIVO' && String(x.booster_id || '').trim() === b.id && Number(x.custo_souls) > 0) p.push(Number(x.custo_souls)); }); });
    if (p.length) base = Math.min.apply(null, p);
    return { de: b.custo_souls, por: Math.max(1, Math.round(base * (1 - desconto().v))) };
  }
  function falta(ms) { var m = Math.max(0, Math.floor(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? d + 'd ' + h + 'h' : h ? h + 'h ' + m % 60 + 'min' : m % 60 + 'min'; }
  function tempo(st) { return st.alvo ? t(st.k === 'breve' ? S.abre : S.acaba).replace('%t', falta(st.alvo - agora())) : ''; }
  function precoHtml(b, st) { var p = preco(b, st); return '<span class="bo-preco"><img src="img/ui/souls.webp" alt="">' + (p.por < p.de ? '<s>' + p.de + '</s>' : '') + '<b>' + p.por + ' Souls</b></span>'; }
  function cartao(b) {
    var st = estado(b), fecha = st.k === 'breve' || st.k === 'fim', q = tempo(st), tag = fecha ? 'div' : 'button';
    return '<' + tag + (fecha ? '' : ' type="button" data-pack="' + esc(b.id) + '"') + ' class="bo-p' + (fecha ? ' off' : '') + '" style="--c:' + esc(b.cor) + '"><span class="bo-img"><img src="' + esc(b.imagem) + '" alt="" loading="lazy" decoding="async"></span><span class="bo-t"><b>' + esc(nome(b)) + '</b>' + (st.k === 'fim' ? '' : precoHtml(b, st)) + (q ? '<span class="bo-q" data-q="' + esc(b.id) + '">' + q + '</span>' : '') + '</span></' + tag + '>';
  }
  function secao(k, p) { var l = packs.filter(function (b) { return estado(b).k === k; }); return l.length ? '<section class="bo-s bo-s-' + k + '"><h2>' + t(S[k]) + '</h2>' + (p ? '<p>' + t(p) + '</p>' : '') + '<div class="bo-g">' + l.map(cartao).join('') + '</div></section>' : ''; }
  function promoHtml() {
    var d = desconto(); if (!d.v) return '';
    var q = new Intl.DateTimeFormat({ pt: 'pt-BR', en: 'en-GB', es: 'es-ES', vi: 'vi-VN' }[FLC.lang()], { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(d.ate));
    return '<div class="bo-promo"><img src="img/ui/souls.webp" alt=""><div><b>' + t(S.promo).replace('%d', Math.round(d.v * 100)) + '</b><span>' + t(S.ate).replace('%q', q) + '</span></div></div>';
  }
  function detalhe(b) {
    var st = estado(b), por = { UR: [], SR: [], R: [], N: [] }, q = tempo(st);
    b.cartas_tema.forEach(function (c) { var x = FLC.porSlug(c.slug); if (x) por[x.raridade].push(x); });
    return '<button type="button" class="bo-volta" data-volta>‹ ' + t(S.voltar) + '</button><section class="bo-d" style="--c:' + esc(b.cor) + '"><img class="bo-d-img" src="' + esc(b.imagem) + '" alt=""><div class="bo-d-t"><h2 tabindex="-1">' + esc(nome(b)) + '</h2><p>' + esc(b['desc_' + FLC.lang()] || b.desc_en) + '</p><div class="bo-d-p">' + precoHtml(b, st) + '<span>' + t(S.cada) + '</span>' + (q ? '<span class="bo-q" data-q="' + esc(b.id) + '">' + q + '</span>' : '') + '</div>'
      + '<ul class="bo-dez"><li style="flex:4"><b>4</b>' + t(S.c4) + '</li><li style="flex:3"><b>3</b>' + t(S.c3) + '</li><li style="flex:3"><b>3</b>' + t(S.s3) + '</li></ul>'
      + (b.garantia_ur_aberturas ? '<p class="bo-gar"><img src="img/raridade/rarity_UR.webp?v=7" alt="">' + t(S.garantia).replace('%n', b.garantia_ur_aberturas) + '</p>' : '')
      + '<div class="bo-d-b"><a class="bt bt-n" href="loja.html?v=p04#souls">' + t(S.souls) + '</a><span>' + t(S.onde) + '</span></div></div></section><div data-cartas>'
      + ['UR', 'SR', 'R', 'N'].map(function (r) { return por[r].length ? '<section class="bo-r"><h3><img src="img/raridade/rarity_' + (r === 'N' ? 'C' : r) + '.webp?v=7" alt="' + r + '"><span>' + FLC.pl('cartas', por[r].length) + '</span></h3><div class="cv-grade">' + por[r].sort(function (a, c) { return (c.atk || 0) - (a.atk || 0); }).map(function (c) { return FLC.cartao(c); }).join('') + '</div></section>' : ''; }).join('') + '</div>';
  }
  function assinatura() { return packs.map(function (b) { var e = estado(b); return e.k + preco(b, e).por; }).join() + desconto().v; }
  function desenha() {
    marca = assinatura(); var b = packs.filter(function (x) { return x.id === aberto; })[0];
    if (b && /breve|fim/.test(estado(b).k)) { b = null; aberto = ''; }
    $('bo-tela').innerHTML = b ? detalhe(b) : promoHtml() + secao('limitado') + secao('breve') + secao('evento') + secao('sempre') + secao('fim', S.fimP);
    $('bo-tela').classList.toggle('det', !!b); $('bo-como').hidden = !!b;
  }
  function abre(id, foca) {
    var veio = aberto; aberto = id; desenha();
    $('bo-topo').scrollIntoView(); if (!foca) return;
    var a = id ? $('bo-tela').querySelector('h2') : $('bo-tela').querySelector('[data-pack="' + veio + '"]'); if (a) { a.focus({ preventScroll: true }); if (!id) a.scrollIntoView({ block: 'center' }); }
  }
  /* boosters.html#<id>: o pop-up de novidades do jogo usa este link */
  function doEndereco(ini) { var h = decodeURIComponent(location.hash.slice(1)), tem = packs.some(function (b) { return b.id === h; }); if (tem) abre(h, !ini); else if (aberto) abre('', true); }
  $('bo-tela').addEventListener('click', function (e) {
    var p = e.target.closest('[data-pack]'), v = e.target.closest('[data-volta]');
    if (p) location.hash = p.dataset.pack; else if (v) { try { history.pushState(null, '', location.pathname + location.search); } catch (x) {} abre('', true); }
  });
  var dados = fetch('data/boosters.json', { cache: 'no-cache' }).then(function (r) { return r.json(); });
  Promise.all([dados, FLC.pronto, lerEventos()]).then(function (r) {
    packs = r[0].boosters || []; window.flRedesenhar = function () { desenha(); FLC.redesenhar(); }; desenha(); doEndereco(true);
    window.addEventListener('hashchange', function () { doEndereco(); }); window.addEventListener('popstate', function () { if (!location.hash && aberto) abre('', true); });
    setInterval(lerEventos, 3e5);
    setInterval(function () { if (assinatura() !== marca) return desenha(); document.querySelectorAll('[data-q]').forEach(function (s) { s.textContent = tempo(estado(packs.filter(function (b) { return b.id === s.dataset.q; })[0])); }); }, 2e4);
  }).catch(function (e) { if (window.console) console.error(e); $('bo-tela').innerHTML = '<p class="cv-nada">' + t(S.erro) + '</p>'; });
})();

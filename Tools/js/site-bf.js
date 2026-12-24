/* Promocao no Founder (2026-11-18, Trager; nasceu como Black Friday). O nome
   da promocao vem do painel (bf.nome, por idioma; 2026-12-15, Trager: promocoes
   que se repetem de tempos em tempos, cada uma com seu nome). Liga pela caixinha "Founder" da
   pagina "Promoção" do painel (pagar/admin_black_friday.php); o servidor diz
   o que vale em pagar/black_friday.php e o checkout cobra o mesmo valor.
   Aqui so se pinta o preco: R$ 39,90 / US$ 20 viram "riscado + novo" onde quer
   que aparecam (cartao do Founder, metodos de pagamento, janela do Pix, barras
   de oferta) e um selo com o nome da promocao entra no cartao do Founder. O desenho e
   refeito a cada segundo porque as barras repintam o preco sozinhas; no fim
   da promocao tudo volta ao texto original. A conta repete
   fl_bf_total_centavos(): total - round(total * X / 100), em centavos. */
(function () {
  'use strict';
  if (window.__flBfFounder) return;
  window.__flBfFounder = true;

  var BRL = 39.90, USD = 20;
  var ALVOS = '.fl-preco-br,.fl-preco-int,.price-amount,.pay-method-price,.pay-method-desc,.pix-amount,#offer-bar-price,.fl-oferta-preco,.pay-stripe-price';
  var bf = null, dif = 0, timer = null;

  /* Nome da promocao no idioma da pagina (o servidor ja manda o padrao generico
     no idioma que ficou em branco). */
  function nomePromo() {
    var l = document.documentElement.getAttribute('data-lang-ativo') || 'pt';
    var n = (bf && bf.nome) || {};
    return String(n[l] || n.pt || { pt: 'PROMOÇÃO', en: 'SALE', es: 'PROMOCIÓN', vi: 'KHUYẾN MÃI' }[l] || 'PROMOÇÃO');
  }
  function esc(t) { return t.replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  /* relogio da promocao em casas (dias, horas, minutos, segundos), nos 4 idiomas */
  var CASAS = { pt: ['dias', 'horas', 'min', 'seg'], en: ['days', 'hours', 'min', 'sec'], es: ['días', 'horas', 'min', 'seg'], vi: ['ngày', 'giờ', 'phút', 'giây'] };
  function casas(f) {
    var n = CASAS[document.documentElement.getAttribute('data-lang-ativo') || 'pt'] || CASAS.pt;
    var v = [Math.floor(f / 86400), Math.floor(f % 86400 / 3600), Math.floor(f % 3600 / 60), f % 60];
    return v.map(function (x, i) { return i === 0 && !x ? '' : '<em>' + (x < 10 ? '0' : '') + x + '<small>' + n[i] + '</small></em>'; }).join('');
  }

  function agora() { return Math.floor(Date.now() / 1000) + dif; }
  function noAr() {
    if (!bf || !bf.founder || !(bf.pct > 0)) return false;
    var a = agora();
    return !(bf.fim_utc && a >= bf.fim_utc) && !(bf.inicio_utc && a < bf.inicio_utc);
  }
  function desconto(v) { var t = Math.round(v * 100); return (t - Math.round(t * bf.pct / 100)) / 100; }
  function brl(v) { return 'R$&nbsp;' + v.toFixed(2).replace('.', ','); }
  function usd(v) { var s = v.toFixed(2); return 'US$&nbsp;' + (s.slice(-3) === '.00' ? s.slice(0, -3) : s); }

  /* R$ 39,90 (com espaco, &nbsp; ou &thinsp;), R$ 39.90 em ingles, US$ 20 e $20 USD */
  var RE_BRL = /R\$(?:\s|&nbsp;|&thinsp;| | )*39[,.]90/g;
  var RE_USD = /US\$(?:\s|&nbsp;| )*20(?![.,\d])|\$(?:\s|&nbsp;| )*20(?:\.00)?(?:(?:\s|&nbsp;| )*USD)?(?![.,\d])/g;

  function pintar() {
    var on = noAr();
    document.querySelectorAll(ALVOS).forEach(function (el) {
      if (on) {
        if (el.querySelector('s.fl-bf-de')) return;
        var html = el.innerHTML;
        if (!RE_BRL.test(html) && !RE_USD.test(html)) { RE_BRL.lastIndex = 0; RE_USD.lastIndex = 0; return; }
        RE_BRL.lastIndex = 0; RE_USD.lastIndex = 0;
        el.dataset.flBfOrig = html;
        el.innerHTML = html
          /* funcao, nao texto: "R$&nbsp;" no texto de troca seria lido como "$&" */
          .replace(RE_BRL, function () { return '<s class="fl-bf-de">' + brl(BRL) + '</s> ' + brl(desconto(BRL)); })
          .replace(RE_USD, function () { return '<s class="fl-bf-de">' + usd(USD) + '</s> ' + usd(desconto(USD)); });
      } else if (el.dataset.flBfOrig !== undefined) {
        if (el.querySelector('s.fl-bf-de')) el.innerHTML = el.dataset.flBfOrig;
        delete el.dataset.flBfOrig;
      }
    });
    /* o cartao do Founder (o primeiro .fl-preco da pagina e o do Gratis) */
    var pb = document.querySelector('.fl-preco-br'), preco = pb ? pb.closest('.fl-preco') : null;
    var selo = document.getElementById('fl-bf-selo');
    if (on && preco && !selo) {
      selo = document.createElement('div');
      selo.id = 'fl-bf-selo';
      selo.className = 'fl-bf-selo';
      preco.parentNode.insertBefore(selo, preco);
    }
    /* selos marcados na pagina: <div class="fl-bf-selo" data-bf-selo hidden> */
    document.querySelectorAll('[data-bf-selo]').forEach(function (el) {
      if (!on) { if (!el.hidden) el.hidden = true; return; }
      var x = '<b>' + esc(nomePromo()) + '</b><i>-' + bf.pct + '%</i>' + (bf.fim_utc ? '<span>' + casas(Math.max(0, bf.fim_utc - agora())) + '</span>' : '');
      if (el.dataset.html !== x) { el.dataset.html = x; el.innerHTML = x; }
      if (el.hidden) el.hidden = false;
    });
    if (selo) {
      if (!on) { selo.remove(); }
      else {
        var f = bf.fim_utc ? Math.max(0, bf.fim_utc - agora()) : 0;
        var d = Math.floor(f / 86400), h = Math.floor(f % 86400 / 3600), m = Math.floor(f % 3600 / 60), s = f % 60;
        var dd = function (n) { return (n < 10 ? '0' : '') + n; };
        var htmlSelo = '<b>' + esc(nomePromo().toUpperCase()) + '</b><i>-' + bf.pct + '%</i>' +
          (bf.fim_utc ? '<span>' + (d > 0 ? d + 'd ' : '') + dd(h) + ':' + dd(m) + ':' + dd(s) + '</span>' : '');
        /* so mexe no DOM quando muda: o observador de mutacoes chama pintar() */
        if (selo.dataset.html !== htmlSelo) { selo.dataset.html = htmlSelo; selo.innerHTML = htmlSelo; }
      }
    }
    if (!on && bf && bf.fim_utc && agora() >= bf.fim_utc) { bf = null; clearInterval(timer); timer = null; }
  }

  var css = document.createElement('style');
  css.textContent =
    's.fl-bf-de{opacity:.55;font-size:.72em;text-decoration-thickness:2px;text-decoration-color:#ff5a4e;margin-right:.25em;white-space:nowrap}' +
    '.fl-bf-selo{display:flex;align-items:center;justify-content:flex-start;gap:8px;flex-wrap:wrap;margin:4px 0 8px;font-family:"Bebas Neue",Impact,sans-serif;letter-spacing:.06em}' +
    '.fl-bf-selo b{font-weight:400;font-size:18px;color:#0b0b0d;background:linear-gradient(90deg,#f0c35a,#ffe8a8);padding:3px 8px 1px;border-radius:5px}' +
    '.fl-bf-selo i{font-style:normal;font-size:24px;color:#ff5a4e}' +
    '.fl-bf-selo span{font-size:16px;color:#ffe8a8;font-variant-numeric:tabular-nums}';
  document.head.appendChild(css);


  /* ── AVISO AO ENTRAR (2026-11-18, Trager): janela da promocao com X para
     fechar, nos 4 idiomas (segue o idioma escolhido no site). Aparece uma vez
     por visita (sessao do navegador) enquanto a promocao estiver no ar.
     Imagem: a mesma do pop-up do jogo (pagar/promo_popup.php), se houver. */
  var BANNER_TXT = {
    pt: { t: 'em todo o site', s: '{O} com {P}% de desconto até {D}. Souls, Stars, Tickets e cartas UR continuam iguais: só o preço cai.', souls: 'Ver pacotes de Souls', founder: 'Quero o Founder', fim: 'Termina em', fechar: 'Fechar' },
    en: { t: 'sitewide', s: '{O}: {P}% off until {D}. Souls, Stars, Tickets and UR cards stay the same: only the price drops.', souls: 'See Souls packs', founder: 'Get Founder', fim: 'Ends in', fechar: 'Close' },
    es: { t: 'en todo el sitio', s: '{O} con {P}% de descuento hasta {D}. Las Souls, Stars, Tickets y cartas UR siguen iguales: solo baja el precio.', souls: 'Ver paquetes de Souls', founder: 'Quiero el Founder', fim: 'Termina en', fechar: 'Cerrar' },
    vi: { t: 'toàn trang', s: '{O} giảm {P}% đến {D}. Souls, Stars, Vé và thẻ UR giữ nguyên: chỉ giá giảm.', souls: 'Xem gói Souls', founder: 'Nhận Founder', fim: 'Kết thúc sau', fechar: 'Đóng' }
  };
  var BANNER_LIGADO = true; // aviso ao entrar (ok do Trager em 2026-11-18)
  var banner = null, bannerImg = '';

  function bfAtiva() {
    if (!bf || !(bf.pct > 0)) return false;
    var a = agora();
    return !(bf.fim_utc && a >= bf.fim_utc) && !(bf.inicio_utc && a < bf.inicio_utc);
  }
  function idioma() {
    var l = document.documentElement.getAttribute('data-lang-ativo') || '';
    if (!BANNER_TXT[l]) { try { l = localStorage.getItem('fl_lang') || ''; } catch (e) {} }
    return BANNER_TXT[l] ? l : 'pt';
  }
  function dataFim(l) {
    if (!bf.fim_utc) return '';
    try {
      var loc = { pt: 'pt-BR', en: 'en-US', es: 'es-ES', vi: 'vi-VN' }[l];
      var f = new Intl.DateTimeFormat(loc, { timeZone: 'America/Sao_Paulo', day: 'numeric', month: l === 'en' ? 'short' : '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
      return f.format(new Date(bf.fim_utc * 1000)) + ' (' + { pt: 'horário de Brasília', en: 'Brasília time', es: 'hora de Brasilia', vi: 'giờ Brasília' }[l] + ')';
    } catch (e) { return ''; }
  }
  /* O que entra: "todos os pacotes" so quando a lista do painel esta vazia. */
  function oQue(l) {
    var todos = !(bf.pacotes && bf.pacotes.length), f = !!bf.founder;
    var T = {
      pt: [todos ? 'Todos os pacotes de Souls' : 'Pacotes de Souls selecionados', ' e a versão Founder'],
      en: [todos ? 'Every Souls pack' : 'Selected Souls packs', ' and the Founder version'],
      es: [todos ? 'Todos los paquetes de Souls' : 'Paquetes de Souls seleccionados', ' y la versión Founder'],
      vi: [todos ? 'Mọi gói Souls' : 'Các gói Souls được chọn', ' và bản Founder']
    }[l];
    return T[0] + (f ? T[1] : '');
  }
  function chaveFechado() { return 'fl_bf_banner_off_' + (bf ? bf.fim_utc : ''); }
  function fecharBanner() {
    try { sessionStorage.setItem(chaveFechado(), '1'); } catch (e) {}
    if (banner) { banner.classList.remove('on'); var b = banner; banner = null; setTimeout(function () { b.remove(); }, 300); }
    document.removeEventListener('keydown', escBanner);
  }
  function escBanner(e) { if (e.key === 'Escape') fecharBanner(); }
  function desenharBanner() {
    if (!banner) return;
    var l = idioma(), x = BANNER_TXT[l], naLoja = /loja\.html$/.test(location.pathname);
    banner.querySelector('.fl-bfb-caixa').innerHTML =
      '<button type="button" class="fl-bfb-x" aria-label="' + x.fechar + '">✕</button>' +
      (bannerImg ? '<img class="fl-bfb-img" src="' + bannerImg + '" alt="" width="600" height="760">' : '') +
      '<div class="fl-bfb-corpo"><div class="fl-bfb-selo">' + esc(nomePromo()) + '</div>' +
      '<div class="fl-bfb-tit"><b>-' + bf.pct + '%</b> ' + x.t + '</div>' +
      '<p>' + x.s.replace('{O}', oQue(l)).replace('{P}', bf.pct).replace('{D}', dataFim(l)) + '</p>' +
      '<div class="fl-bfb-relogio"><small>' + x.fim + '</small><span></span></div>' +
      '<div class="fl-bfb-bts">' +
        (naLoja ? '' : '<a class="fl-bfb-bt" href="loja.html">' + x.souls + '</a>') +
        (bf.founder ? '<a class="fl-bfb-bt fl-bfb-bt2" href="index.html#comprar">' + x.founder + '</a>' : '') +
      '</div></div>';
    banner.querySelector('.fl-bfb-x').addEventListener('click', fecharBanner);
    banner.querySelectorAll('.fl-bfb-bt').forEach(function (a) { a.addEventListener('click', function () { try { sessionStorage.setItem(chaveFechado(), '1'); } catch (e) {} if (a.getAttribute('href').indexOf('#comprar') >= 0 && /(^\/$|index\.html$)/.test(location.pathname)) fecharBanner(); }); });
    relogioBanner();
  }
  function relogioBanner() {
    if (!banner) return;
    if (!bfAtiva()) { fecharBanner(); return; }
    var el = banner.querySelector('.fl-bfb-relogio span');
    if (!el || !bf.fim_utc) return;
    el.innerHTML = casas(Math.max(0, bf.fim_utc - agora()));
  }
  function abrirBanner() {
    if (banner || !bfAtiva()) return;
    try { if (sessionStorage.getItem(chaveFechado())) return; } catch (e) {}
    var css2 = document.createElement('style');
    css2.textContent =
      ".fl-bfb{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(5,3,6,.8);opacity:0;transition:opacity .25s;color-scheme:dark}" +
      ".fl-bfb.on{opacity:1}" +
      ".fl-bfb-caixa{position:relative;display:flex;align-items:stretch;max-width:820px;width:100%;max-height:calc(100vh - 32px);overflow:auto;border-radius:22px;background:linear-gradient(150deg,#231014,#110c10 55%);border:1px solid rgba(240,195,90,.7);box-shadow:0 30px 90px rgba(0,0,0,.75);color:#f4f1ea;font-family:Manrope,system-ui,sans-serif}" +
      ".fl-bfb-img{width:330px;height:auto;min-height:430px;object-fit:cover;object-position:50% 40%;flex-shrink:0;clip-path:inset(7px 0 7px 7px round 15px 0 0 15px);margin:-7px 0 -7px -7px}" +
      ".fl-bfb-corpo{flex:1;min-width:0;padding:38px 36px 34px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}" +
      ".fl-bfb-selo{font:600 17px/1.2 Sora,system-ui,sans-serif;color:#ffd98a}" +
      ".fl-bfb-tit{margin:4px 0 12px;font:700 27px/1.08 Sora,system-ui,sans-serif;letter-spacing:-.02em;color:#fff}" +
      ".fl-bfb-tit b{display:block;font-weight:800;font-size:76px;line-height:1;letter-spacing:-.05em;color:#fff}" +
      ".fl-bfb p{margin:0 0 18px;font-size:15.5px;line-height:1.55;color:#ddd3c4}" +
      ".fl-bfb-relogio{margin-bottom:22px;color:#fff}" +
      ".fl-bfb-relogio>small{display:block;margin-bottom:7px;font-size:13.5px;color:#c9bda8}" +
      ".fl-bfb-relogio span{display:flex;gap:7px}" +
      ".fl-bfb-relogio em{font:700 22px/1 Sora,system-ui,sans-serif;font-style:normal;font-variant-numeric:tabular-nums;text-align:center;min-width:56px;padding:9px 6px 7px;border-radius:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}" +
      ".fl-bfb-relogio em small{display:block;margin-top:4px;font:500 12px/1 Manrope,system-ui,sans-serif;color:#c9bda8}" +
      ".fl-bfb-bts{display:flex;gap:10px;flex-wrap:wrap;align-self:stretch}" +
      ".fl-bfb-bt{flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:52px;padding:0 20px;text-decoration:none;font:700 16px/1.2 Sora,system-ui,sans-serif;color:#1c1204;background:linear-gradient(180deg,#ffe7ae,#e9b949 58%,#cf9a2e);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)}" +
      ".fl-bfb-bt:hover{filter:brightness(1.08)}" +
      ".fl-bfb-bt2{order:-1;color:#fff;background:linear-gradient(180deg,#d8323a,#a3141f 60%,#7d0d17)}" +
      ".fl-bfb-x{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:12px;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:17px;cursor:pointer;z-index:2}" +
      ".fl-bfb-x:hover{background:rgba(255,255,255,.16)}" +
      "@media (max-width:700px){.fl-bfb-caixa{flex-direction:column}.fl-bfb-img{width:calc(100% + 14px);min-height:0;height:236px;object-position:50% 12%;margin:-7px -7px 0;clip-path:inset(7px 7px 0 7px round 15px 15px 0 0)}.fl-bfb-corpo{padding:18px 18px 18px;align-items:stretch}.fl-bfb-tit{font-size:21px}.fl-bfb-tit b{font-size:54px}.fl-bfb p{font-size:14.5px;margin-bottom:14px}.fl-bfb-relogio{margin-bottom:16px}.fl-bfb-relogio em{flex:1;min-width:0}.fl-bfb-bts{flex-direction:column}.fl-bfb-bt{flex:none}}" +
      "@media (prefers-reduced-motion:reduce){.fl-bfb{transition:none}}";
    document.head.appendChild(css2);
    banner = document.createElement('div');
    banner.className = 'fl-bfb';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'true');
    banner.setAttribute('aria-label', nomePromo());
    banner.innerHTML = '<div class="fl-bfb-caixa"></div>';
    banner.addEventListener('click', function (e) { if (e.target === banner) fecharBanner(); });
    document.body.appendChild(banner);
    desenharBanner();
    document.addEventListener('keydown', escBanner);
    requestAnimationFrame(function () { if (banner) banner.classList.add('on'); });
    setInterval(relogioBanner, 1000);
    new MutationObserver(function () { desenharBanner(); var sl = document.getElementById('fl-bf-selo'); if (sl) sl.dataset.html = ''; }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang-ativo'] });
  }
  function prepararBanner() {
    if (!bfAtiva()) return;
    fetch('/pagar/promo_popup.php', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      bannerImg = (d && d.promo && /^https:\/\//.test(d.promo.imagem_url || '')) ? d.promo.imagem_url : '';
    }).catch(function () {}).then(function () { setTimeout(abrirBanner, 700); });
  }

  window.flBfFounderValor = function (moeda) {
    if (!noAr()) return moeda === 'USD' ? USD : BRL;
    return desconto(moeda === 'USD' ? USD : BRL);
  };

  fetch('/pagar/black_friday.php', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    bf = (d && d.bf) ? d.bf : null;
    dif = (d && d.agora) ? d.agora - Math.floor(Date.now() / 1000) : 0;
    if (noAr()) {
      pintar(); timer = setInterval(pintar, 1000);
      /* As barras de oferta repintam o preco sozinhas (rolagem, troca de regiao).
         O observador repinta na mesma hora, antes de a tela desenhar, para nao
         piscar entre o preco cheio e o da promocao. */
      var obs = new MutationObserver(function () { if (noAr()) pintar(); else obs.disconnect(); });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    if (BANNER_LIGADO) prepararBanner();
    /* Tema sazonal (Natal, Halloween, Sao Joao...; 2026-12-15): decoracao do
       site e Solomon do tema enquanto a promocao estiver no ar. */
    if (bfAtiva() && bf.tema) {
      var ts = document.createElement('script');
      ts.src = 'js/site-tema-promo.js?v=20261224ct'; /* v muda junto com o arquivo do tema; o deploy (lftp --ignore-time) so' troca arquivo de tamanho diferente */
      ts.onload = function () { if (window.flTemaPromo && bfAtiva()) window.flTemaPromo(bf.tema); };
      document.head.appendChild(ts);
    }
  }).catch(function () {});
})();

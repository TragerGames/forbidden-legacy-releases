/* Barra da Versao Founder em TODAS as paginas (Trager, 2026-11-13).
   A inicial ja tem a dela (index.html, #offer-bar), que some quando o
   visitante chega na secao de compra; aqui fica a mesma barra para as outras
   paginas, levando para index.html#comprar.

   Uso: logo depois de <script src="js/site-nav.js">, sem defer, para os
   textos (data-lang) existirem antes de a pagina escolher o idioma.
   Fechar vale para a sessao (mesma chave da inicial). */
(function () {
  'use strict';
  if (document.getElementById('offer-bar')) return;   // a inicial cuida da propria barra

  var T = function (pt, en, es, vi) {
    return '<span data-lang="pt">' + pt + '</span><span data-lang="en">' + en + '</span><span data-lang="es">' + es + '</span><span data-lang="vi">' + vi + '</span>';
  };
  var fechada = false;
  try { fechada = sessionStorage.getItem('fl_offerbar_off') === '1'; } catch (e) {}
  if (fechada) return;

  function ehBrasil() {
    var ov = null;
    try { ov = localStorage.getItem('fl_region_override'); } catch (e) {}
    if (ov) return ov === 'BR';
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return /^(America\/(Sao_Paulo|Araguaina|Bahia|Belem|Boa_Vista|Campo_Grande|Cuiaba|Eirunepe|Fortaleza|Maceio|Manaus|Noronha|Porto_Velho|Recife|Rio_Branco|Santarem)|Brazil\/)/.test(tz);
    } catch (e) { return true; }
  }

  /* Mesma regiao da pagina (2026-12-20): quem tem regionIsBR() (loja, inicial)
     decide pelo IP e pela escolha do visitante; a barra segue essa decisao,
     inclusive quando ela chega depois (api.country.is) ou o visitante troca. */
  function precoBase(br) { return br ? 'R$&nbsp;39,90' : 'US$&nbsp;20'; }
  function regiaoAtual() {
    if (typeof window.regionIsBR === 'function') {
      var r = window.regionIsBR();
      if (r === true || r === false) return r;
    }
    return ehBrasil();
  }
  var regiaoPintada = null;
  function acertarPreco() {
    var br = regiaoAtual();
    if (br === regiaoPintada) return;
    regiaoPintada = br;
    var el = barra.querySelector('.fl-oferta-preco');
    if (!el) return;
    delete el.dataset.flBfOrig;   // a promocao repinta sozinha a cada segundo
    el.innerHTML = precoBase(br);
  }

  var css = document.createElement('style');
  css.id = 'fl-oferta-css';
  /* Mesmo desenho da barra da inicial (2026-12-24): placa solta no rodape, com
     Comprar (vermelho) e Loja (escuro). Os botoes .bt vem de css/site-v3.css. */
  css.textContent = [
    '.fl-oferta{position:fixed;left:50%;bottom:16px;z-index:9990;display:flex;align-items:center;gap:18px;box-sizing:border-box;width:max-content;max-width:calc(100vw - 32px);padding:11px 10px 11px 24px;',
    "  border-radius:20px;border:1px solid rgba(233,185,73,.45);background:rgba(22,14,17,.98);box-shadow:0 18px 50px rgba(0,0,0,.65);transform:translate(-50%,calc(100% + 30px));transition:transform .28s cubic-bezier(.22,1,.36,1);font-family:'Manrope',system-ui,sans-serif}",
    '.fl-oferta.show{transform:translate(-50%,0)}',
    '.fl-oferta-txt{display:flex;flex-direction:column;gap:2px;white-space:nowrap}',
    ".fl-oferta-t{font:700 17px/1.2 'Sora',system-ui,sans-serif;letter-spacing:-.01em;color:#ffd98a}",
    '.fl-oferta-s{font-size:14px;line-height:1.3;color:#cfc4b2}',
    ".fl-oferta-preco{font:800 24px/1 'Sora',system-ui,sans-serif;letter-spacing:-.03em;color:#fff;white-space:nowrap}",
    '.fl-oferta .bt{--k:11px;min-height:48px;padding:0 20px;font-size:16px;gap:9px}',
    '.fl-oferta-link{display:flex;flex-direction:column;gap:2px;line-height:1.25;padding-left:18px;border-left:1px solid rgba(255,255,255,.13);text-decoration:none;white-space:nowrap}',
    '.fl-oferta-q{font-size:14px;color:#cfc4b2}.fl-oferta-a{font-size:14.5px;font-weight:600;color:#ffd98a}.fl-oferta-link:hover .fl-oferta-a{text-decoration:underline;text-underline-offset:3px}',
    '.fl-oferta-link:focus-visible,.fl-oferta-x:focus-visible{outline:2px solid #ffd98a;outline-offset:3px;border-radius:8px}',
    '.fl-oferta-x{width:44px;height:44px;flex:none;background:none;border:0;color:#cfc4b2;font-size:17px;cursor:pointer;border-radius:11px}.fl-oferta-x:hover{color:#fff;background:rgba(255,255,255,.09)}',
    'body.fl-oferta-on{padding-bottom:calc(var(--fl-oferta-h,72px) + 24px) !important}',
    '@media (max-width:1240px){.fl-oferta-link{display:none}}',
    /* Celular: uma linha so (preco, Comprar, Loja e fechar); cabe em 360 px nos 4 idiomas. */
    '@media (max-width:860px){.fl-oferta{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));width:auto;max-width:none;display:grid;grid-template-columns:minmax(max-content,1fr) auto auto 40px;gap:8px;padding:9px 4px 9px 14px;border-radius:17px;transform:translateY(calc(100% + 30px))}',
    '  .fl-oferta.show{transform:none}.fl-oferta-txt{display:none}.fl-oferta-preco{font-size:20px}.fl-oferta-preco .fl-bf-de{display:block;width:max-content;font-size:14px;margin-bottom:3px}',
    '  .fl-oferta .bt{padding:0 13px;font-size:15px}.fl-oferta .bt .nv-i{display:none}.fl-oferta-x{width:40px}}',
    '@media (max-width:374px){.fl-oferta{gap:6px;padding-left:11px}.fl-oferta .bt{padding:0 10px;font-size:14.5px}.fl-oferta-preco{font-size:18px}}',
    '@media (prefers-reduced-motion:reduce){.fl-oferta{transition:none}}'
  ].join('\n');
  document.head.appendChild(css);

  var barra = document.createElement('div');
  barra.className = 'fl-oferta';
  barra.id = 'fl-oferta';
  barra.setAttribute('role', 'region');
  barra.setAttribute('aria-label', 'Versão Founder');
  barra.innerHTML =
    '<div class="fl-oferta-txt"><span class="fl-oferta-t">' + T('Versão Founder', 'Founder Version', 'Versión Founder', 'Phiên bản Founder') + '</span>' +
    '<span class="fl-oferta-s">' + T('Pagamento único · licença vitalícia', 'One-time payment · lifetime license', 'Pago único · licencia de por vida', 'Thanh toán một lần · giấy phép trọn đời') + '</span></div>' +
    '<span class="fl-oferta-preco">' + precoBase(ehBrasil()) + '</span>' +
    '<a class="bt bt-v" href="index.html#comprar">' + T('Comprar', 'Buy', 'Comprar', 'Mua ngay') + '</a>' +
    (/\/loja(\.html)?$/.test(location.pathname) ? '' : '<a class="bt bt-n" href="loja.html?v=p04">' + T('Loja', 'Store', 'Tienda', 'Cửa hàng') + '</a>') +
    '<a class="fl-oferta-link" href="ativar_dispositivo.html"><span class="fl-oferta-q">' + T('Já é Founder?', 'Already a Founder?', '¿Ya eres Founder?', 'Đã là Founder?') + '</span>' +
    '<span class="fl-oferta-a">' + T('Ativar outro dispositivo', 'Activate another device', 'Activa otro dispositivo', 'Kích hoạt thiết bị khác') + '</span></a>' +
    '<a class="fl-oferta-link fl-oferta-sup" href="suporte.html"><span class="fl-oferta-q">' + T('Dúvidas?', 'Questions?', '¿Dudas?', 'Có thắc mắc?') + '</span>' +
    '<span class="fl-oferta-a">' + T('Fale com o suporte', 'Contact support', 'Contactar soporte', 'Liên hệ hỗ trợ') + '</span></a>' +
    '<button type="button" class="fl-oferta-x" aria-label="Fechar">✕</button>';
  (document.body || document.documentElement).appendChild(barra);

  /* Promocao no Founder: js/site-bf.js risca o preco da barra quando o painel
     liga o desconto (todas as paginas com esta barra carregam o script). */
  if (!window.__flBfFounder) {
    var bfs = document.createElement('script');
    /* v do site-bf.js: o deploy (lftp --ignore-time) so' troca arquivo de tamanho diferente; mudar so' a versao nao muda o tamanho */
    bfs.src = 'js/site-bf.js?v=20261224c';
    bfs.defer = true;
    document.head.appendChild(bfs);
  }

  function mostrar(sim) {
    barra.classList.toggle('show', sim);
    if (document.body) {
      document.body.classList.toggle('fl-oferta-on', sim);
      /* a folga do rodape acompanha a altura real da barra (no celular ela tem 2 linhas) */
      if (sim && barra.offsetHeight) document.body.style.setProperty('--fl-oferta-h', barra.offsetHeight + 'px');
    }
  }
  barra.querySelector('.fl-oferta-x').addEventListener('click', function () {
    mostrar(false);
    try { sessionStorage.setItem('fl_offerbar_off', '1'); } catch (e) {}
    setTimeout(function () { barra.remove(); }, 400);
  });

  /* Aparece logo depois de abrir a pagina; fica escondida enquanto o aviso de
     cookies estiver na tela, para os dois nao brigarem pelo rodape. */
  function avaliar() {
    if (!barra.isConnected) return;
    var cookie = document.getElementById('cookie-banner');
    var cookieNaTela = cookie && getComputedStyle(cookie).display !== 'none';
    mostrar(!cookieNaTela);
    acertarPreco();
  }
  window.addEventListener('load', function () { setTimeout(avaliar, 600); });
  setInterval(avaliar, 1500);
  acertarPreco();
})();

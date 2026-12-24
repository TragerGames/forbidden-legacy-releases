/* Tema sazonal da promocao (2026-12-15, Trager: "quando eu ativar a promocao
   de Natal no site, mudar o tema do site com coisas do Natal e o Solomon
   versao natalina"; depois "coloque mais temas: Sao Joao, Halloween, Natal,
   Pascoa e por ai vai").

   Quem carrega: js/site-bf.js, so quando a promocao do painel
   (pagar/admin_black_friday.php, "Promocao") esta no ar e tem tema. Fora das
   datas nada disto roda. Tudo e' decoracao por cima do site, sem clique
   (pointer-events:none): varal pendurado embaixo do menu, particulas caindo (ou subindo), cores
   dos selos da promocao e o Solomon da loja na roupa do tema, quando houver
   arte em img/loja/solomon_<tema>.webp (lista SOLOMON abaixo).
   Movimento reduzido no aparelho = sem particulas. Aba escondida = pausa.

   Tema novo: uma entrada em TEMAS (aqui) + a mesma chave em FL_BF_TEMAS
   (black_friday_lib.php). Solomon novo: arte 460x851 em img/loja/ e a chave
   em SOLOMON. */
(function () {
  'use strict';
  if (window.flTemaPromo) return;

  /* cores: a = principal, b = segunda, c = brilho; varal: luzes | bandeiras | estrelas;
     queda: neve | confete | fagulha (sobe) | petala | folha */
  var TEMAS = {
    natal:            { a: '#b01722', b: '#b01722', c: '#ffe8a8', varal: '', guirlanda: true,     queda: 'neve',    cores: ['#ff3b3b', '#ffd24a', '#36c26b', '#4aa8ff'] },
    ano_novo:         { a: '#d4af37', b: '#c0c6d4', c: '#fff6d6', varal: 'estrelas',  queda: 'confete', cores: ['#f0c35a', '#ffffff', '#c0c6d4', '#ffe8a8'] },
    carnaval:         { a: '#8e2bd6', b: '#ffb020', c: '#fff0a8', varal: 'bandeiras', queda: 'confete', cores: ['#ff3d8b', '#ffd400', '#21c8ff', '#7cff5a', '#b44bff'] },
    pascoa:           { a: '#b98ad8', b: '#8fd3b0', c: '#fff4d6', varal: 'bandeiras', queda: 'petala',  cores: ['#f9b8d0', '#bfe3ff', '#fff1a8', '#c8f0c8', '#e0c8ff'] },
    sao_joao:         { a: '#d9481c', b: '#2b6bd6', c: '#ffe08a', varal: 'bandeiras', queda: 'fagulha', cores: ['#e8382f', '#ffcc1a', '#1e7be0', '#2fb350', '#ff7a1a'] },
    dia_das_criancas: { a: '#2b8cff', b: '#ff4d8d', c: '#fff3a0', varal: 'bandeiras', queda: 'confete', cores: ['#ff4d4d', '#ffd400', '#2b8cff', '#33cc66', '#ff7ad9'] },
    halloween:        { a: '#e8701a', b: '#7a2bb8', c: '#ffd08a', varal: 'bandeiras', queda: 'folha',   cores: ['#ff7a1a', '#7a2bb8', '#1a1a1a', '#ff9a3c'] },
    black_friday:     { a: '#f0c35a', b: '#0b0b0d', c: '#ffe8a8', varal: '',          queda: '',        cores: ['#f0c35a'] },
    aniversario:      { a: '#f0c35a', b: '#b03be0', c: '#fff0b0', varal: 'bandeiras', queda: 'confete', cores: ['#f0c35a', '#ff5a8a', '#4ab8ff', '#8af07a', '#c07aff'] }
  };
  /* Temas com Solomon proprio na loja (arte 460x851, mesmo recorte do solomon_balcao). */
  var SOLOMON = { natal: 'img/loja/solomon_natal.webp' };

  function svgUri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }

  function varalSvg(t) {
    var c = t.cores, s = '';
    if (t.varal === 'luzes') {
      s = '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="34" viewBox="0 0 160 34">' +
        '<path d="M0 6 Q40 20 80 6 T160 6" fill="none" stroke="#1d3a22" stroke-width="2"/>';
      [[20, 12], [60, 12], [100, 12], [140, 12]].forEach(function (p, i) {
        var cor = c[i % c.length];
        s += '<rect x="' + (p[0] - 2.5) + '" y="' + (p[1] - 2) + '" width="5" height="5" rx="1" fill="#2c2c2c"/>' +
          '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 10) + '" rx="5" ry="8" fill="' + cor + '"/>' +
          '<ellipse cx="' + (p[0] - 1.6) + '" cy="' + (p[1] + 7) + '" rx="1.6" ry="3" fill="#fff" opacity=".55"/>';
      });
      return { img: svgUri(s + '</svg>'), w: 160, h: 34 };
    }
    if (t.varal === 'estrelas') {
      s = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="30" viewBox="0 0 120 30">' +
        '<path d="M0 4 Q30 12 60 4 T120 4" fill="none" stroke="' + t.b + '" stroke-width="1.2" opacity=".8"/>';
      [[22, 0], [62, 1], [98, 2]].forEach(function (p, i) {
        var x = p[0], y = 16, r = i === 1 ? 7 : 5, pts = [];
        for (var k = 0; k < 10; k++) {
          var ang = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r;
          pts.push((x + rr * Math.cos(ang)).toFixed(1) + ',' + (y + rr * Math.sin(ang)).toFixed(1));
        }
        s += '<line x1="' + x + '" y1="7" x2="' + x + '" y2="' + (y - r) + '" stroke="' + t.b + '" stroke-width=".8"/>' +
          '<polygon points="' + pts.join(' ') + '" fill="' + c[p[1] % c.length] + '"/>';
      });
      return { img: svgUri(s + '</svg>'), w: 120, h: 30 };
    }
    /* bandeirinhas */
    s = '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="30" viewBox="0 0 150 30">' +
      '<path d="M0 3 Q75 9 150 3" fill="none" stroke="#3a2a1a" stroke-width="1.4"/>';
    for (var i = 0; i < 5; i++) {
      var x0 = 4 + i * 29, y0 = 4 + Math.sin((i + 0.5) / 5 * Math.PI) * 3;
      s += '<path d="M' + x0 + ' ' + y0 + ' L' + (x0 + 22) + ' ' + y0 + ' L' + (x0 + 22) + ' ' + (y0 + 16) + ' L' + (x0 + 11) + ' ' + (y0 + 10) + ' L' + x0 + ' ' + (y0 + 16) + 'Z" fill="' + c[i % c.length] + '"/>';
    }
    return { img: svgUri(s + '</svg>'), w: 150, h: 30 };
  }

  function estilo(chave, t) {
    var v = t.varal ? varalSvg(t) : null;
    var css =
      'html[data-tema-promo="' + chave + '"]{--fl-tema-a:' + t.a + ';--fl-tema-b:' + t.b + ';--fl-tema-c:' + t.c + '}' +
      '.fl-tema-varal{position:fixed;left:0;right:0;top:0;height:' + (v ? v.h : 0) + 'px;z-index:299;pointer-events:none;' +
        (v ? 'background:' + v.img + ' repeat-x 0 0/' + v.w + 'px ' + v.h + 'px;' : '') + 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}' +
      '.fl-tema-queda{position:fixed;inset:0;z-index:290;pointer-events:none}' +
      /* selos da promocao nas cores do tema (loja, aviso ao entrar e cartao do Founder) */
      'html[data-tema-promo="' + chave + '"] .lv-bf-selo,' + (t.guirlanda ? '' : 'html[data-tema-promo="' + chave + '"] .fl-bfb-selo,') + 'html[data-tema-promo="' + chave + '"] #fl-bf-selo b{' +
        'background:linear-gradient(90deg,var(--fl-tema-a),var(--fl-tema-b))!important;color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.45)}' +
      'html[data-tema-promo="' + chave + '"] .lv-bf,html[data-tema-promo="' + chave + '"] .fl-bfb-caixa{border-color:' + (t.guirlanda ? 'rgba(240,195,90,.7)' : 'var(--fl-tema-a)') + '!important;' +
        'box-shadow:0 0 0 1px rgba(0,0,0,.6),0 0 30px color-mix(in srgb,var(--fl-tema-a) 45%,transparent)!important}' +
      'html[data-tema-promo="' + chave + '"] .fl-bfb-tit,html[data-tema-promo="' + chave + '"] .lv-bf-relogio,html[data-tema-promo="' + chave + '"] .fl-bfb-relogio{color:var(--fl-tema-c)!important}' +
      '@media print{.fl-tema-varal,.fl-tema-queda{display:none}}';
    var el = document.createElement('style');
    el.id = 'fl-tema-promo-css';
    el.textContent = css;
    document.head.appendChild(el);
  }

  /* ── Natal (2026-12-24, Trager): guirlanda de pinheiro com luzes quentes
     pendurada embaixo do menu, galhos nos cantos, neve com profundidade no topo
     da pagina e neve acumulada nos cartoes marcados com .fd-neve. Tudo fica no
     topo: ao rolar, a guirlanda sai junto com a pagina e a neve para. */
  function natal() {
    var I = 'img/natal/', el = document.createElement('style');
    el.textContent =
      '.fl-gui{position:absolute;left:0;right:0;top:0;height:92px;z-index:280;pointer-events:none;overflow:hidden;filter:drop-shadow(0 7px 7px rgba(0,0,0,.5))}' +
      '.fl-gui i{position:absolute;inset:0;background:url(' + I + 'guirlanda.webp) 50% 0/640px 92px repeat-x}' +
      '.fl-gui i+i{background-image:url(' + I + 'luzes-a.webp);animation:flLuz 3.6s ease-in-out infinite}' +
      '.fl-gui i+i+i{background-image:url(' + I + 'luzes-b.webp);animation-delay:-1.8s}' +
      '@keyframes flLuz{0%,100%{opacity:1}50%{opacity:.35}}' +
      '.fl-galho{position:absolute;z-index:281;width:330px;height:230px;pointer-events:none;background:url(' + I + 'galho.webp) 0 0/100% 100% no-repeat;filter:drop-shadow(0 10px 10px rgba(0,0,0,.5));left:0}' +
      '.fl-galho.d{left:auto;right:0;transform:scaleX(-1)}' +
      '.fl-neve{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
      '.fd-neve{display:block!important;position:absolute;left:14px;right:14px;top:-16px;height:40px;z-index:3;pointer-events:none;background:url(' + I + 'neve.webp) 0 0/480px 40px repeat-x;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35));' +
        '-webkit-mask:linear-gradient(90deg,transparent,#000 26px,#000 calc(100% - 26px),transparent);mask:linear-gradient(90deg,transparent,#000 26px,#000 calc(100% - 26px),transparent)}' +
      '@media (max-width:860px){.fl-gui{height:52px}.fl-gui i{background-size:362px 52px}.fl-galho{width:128px;height:89px}.fd-neve{top:-11px;height:28px;background-size:336px 28px}}' +
      '@media (prefers-reduced-motion:reduce){.fl-gui i{animation:none!important}}@media print{.fl-gui,.fl-galho,.fl-neve{display:none}}';
    /* paginas sem a capa grande: guirlanda fina e galhos pequenos, longe do titulo */
    if (!document.querySelector('.hv')) el.textContent += '.fl-gui{height:42px}.fl-gui i{background-size:292px 42px}.fl-galho{width:150px;height:105px}@media (max-width:860px){.fl-gui{height:34px}.fl-gui i{background-size:236px 34px}.fl-galho{display:none}}';
    document.head.appendChild(el);
    var menu = document.getElementById('nav'), g = document.createElement('div'), a = document.createElement('div'), d = document.createElement('div');
    g.className = 'fl-gui'; g.innerHTML = '<i></i><i></i><i></i>';
    a.className = 'fl-galho'; d.className = 'fl-galho d';
    [g, a, d].forEach(function (e) { e.setAttribute('aria-hidden', 'true'); document.body.appendChild(e); });
    function pos() {
      var b = menu ? menu.offsetHeight : 0;
      g.style.top = (b - 9) + 'px'; a.style.top = d.style.top = (b - 16) + 'px';
    }
    pos(); window.addEventListener('resize', pos);
    /* Ao rolar, a guirlanda e os galhos (que ficam na pagina, logo abaixo da barra) somem aos poucos:
       antes subiam para baixo da barra e ficavam so' as pontas aparecendo (Trager, 2026-12-24).
       Voltam ao subir para o topo. */
    function rolar() {
      var o = Math.max(0, 1 - (window.scrollY || 0) / 70);
      [g, a, d].forEach(function (e) { e.style.opacity = o; e.style.visibility = o > 0 ? '' : 'hidden'; });
    }
    rolar(); window.addEventListener('scroll', rolar, { passive: true });
    if (menu && window.ResizeObserver) new ResizeObserver(function () { if (window.scrollY < 10) pos(); }).observe(menu);
    try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    /* neve: atras do texto quando a pagina tem a capa nova; senao, no primeiro ecra */
    var capa = document.querySelector('.hv'), cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    if (!ctx) return;
    cv.className = 'fl-neve'; cv.setAttribute('aria-hidden', 'true');
    if (capa) capa.insertBefore(cv, capa.querySelector('.hv-w'));
    else { cv.style.cssText = 'height:100vh;z-index:270;-webkit-mask:linear-gradient(#000 30%,transparent 70%);mask:linear-gradient(#000 30%,transparent 70%);opacity:.75'; document.body.appendChild(cv); }
    var W, H, k = Math.min(window.devicePixelRatio || 1, 1.5), F = [], S = [1.6, 3.2, 8].map(function (r) {
      var c = document.createElement('canvas'), n = Math.ceil(r * 6 * k), x = c.getContext('2d'); c.width = c.height = n;
      var q = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
      q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(r > 5 ? .2 : .34, 'rgba(250,252,255,.72)'); q.addColorStop(1, 'rgba(235,243,255,0)');
      x.fillStyle = q; x.fillRect(0, 0, n, n); return c;
    });
    function tam() { W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * k); cv.height = Math.round(H * k); }
    tam(); window.addEventListener('resize', tam);
    for (var i = 0, N = capa ? (W < 700 ? 46 : 120) : (W < 700 ? 16 : 40); i < N; i++) {
      var p = Math.random() * (capa ? 1 : .8), z = p < .6 ? 0 : p < .92 ? 1 : 2;
      F.push({ x: Math.random(), y: Math.random(), z: z, v: [.028, .05, .09][z] * (.7 + Math.random() * .6), f: Math.random() * 6.3, a: [.55, .8, .3][z] });
    }
    var ant = 0, ligado = true;
    function passo(t) {
      if (!ligado) { ant = 0; return; }
      var dt = ant ? Math.min(.05, (t - ant) / 1000) : 0; ant = t;
      ctx.clearRect(0, 0, cv.width, cv.height);
      F.forEach(function (o) {
        o.y += o.v * dt * 900 / H; if (o.y > 1.03) { o.y = -.03; o.x = Math.random(); }
        var s = S[o.z], x = (o.x * W + Math.sin(t / 2600 + o.f) * (10 + o.z * 12)) * k;
        ctx.globalAlpha = o.a; ctx.drawImage(s, x - s.width / 2, o.y * H * k - s.height / 2);
      });
      requestAnimationFrame(passo);
    }
    function liga(v) { if (v && !ligado) { ligado = true; requestAnimationFrame(passo); } else if (!v) ligado = false; }
    requestAnimationFrame(passo);
    document.addEventListener('visibilitychange', function () { liga(!document.hidden && window.scrollY < H); });
    window.addEventListener('scroll', function () { liga(!document.hidden && window.scrollY < H); }, { passive: true });
  }

  /* ── particulas ── poucas, leves, atras de nada (por cima, sem clique) */
  function queda(t) {
    if (!t.queda) return;
    try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var cv = document.createElement('canvas');
    cv.className = 'fl-tema-queda';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), ps = [];
    function tam() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    tam();
    window.addEventListener('resize', tam);
    var N = W < 700 ? 12 : 24, sobe = t.queda === 'fagulha';
    function nova(p, inicio) {
      p.x = Math.random() * W;
      p.y = inicio ? Math.random() * H : (sobe ? H + 10 : -12);
      p.r = t.queda === 'neve' ? 1.2 + Math.random() * 2.6 : t.queda === 'fagulha' ? 1 + Math.random() * 1.8 : 3 + Math.random() * 4;
      p.vy = (sobe ? -1 : 1) * (t.queda === 'neve' ? 0.35 + Math.random() * 0.7 : 0.6 + Math.random() * 1.1);
      p.vx = (Math.random() - 0.5) * 0.5;
      p.giro = Math.random() * Math.PI * 2; p.vg = (Math.random() - 0.5) * 0.08;
      p.cor = t.cores[Math.floor(Math.random() * t.cores.length)];
      p.vida = 0;
      return p;
    }
    for (var i = 0; i < N; i++) ps.push(nova({}, true));
    var rodando = true;
    document.addEventListener('visibilitychange', function () {
      rodando = !document.hidden;
      if (rodando) requestAnimationFrame(passo);
    });
    function desenha(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      if (t.queda === 'neve') {
        ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (t.queda === 'fagulha') {
        ctx.globalAlpha = Math.max(0, 0.9 - p.vida / 260);
        ctx.fillStyle = p.vida % 20 < 10 ? '#ffd24a' : '#ff7a1a';
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (t.queda === 'confete') {
        ctx.globalAlpha = 0.85; ctx.fillStyle = p.cor;
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2 * Math.abs(Math.cos(p.giro * 2)) + 1);
      } else { /* petala / folha */
        ctx.globalAlpha = 0.8; ctx.fillStyle = p.cor;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    function passo() {
      if (!rodando) return;
      ctx.clearRect(0, 0, W, H);
      for (var k = 0; k < ps.length; k++) {
        var p = ps[k];
        p.vida++;
        p.x += p.vx + Math.sin((p.vida + k * 13) / 40) * (t.queda === 'neve' ? 0.3 : 0.6);
        p.y += p.vy; p.giro += p.vg;
        if (p.y > H + 14 || p.y < -14 || (sobe && p.vida > 260)) nova(p, false);
        desenha(p);
      }
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function solomon(chave) {
    var src = SOLOMON[chave];
    if (!src) return;
    document.querySelectorAll('img.lv-solomon').forEach(function (img) {
      var pre = new Image();
      pre.onload = function () { img.src = src; };
      pre.src = src;
    });
  }

  /* O varal fica pendurado na borda de baixo do menu, nunca por cima dele
     (2026-12-20, Trager: o tema de Natal atrapalhava os links do topo). O menu
     muda de altura (quebra de linha, rolagem), entao a posicao acompanha. */
  function varalSobMenu(v) {
    var menu = document.getElementById('nav'), pend = false;
    function pos() {
      pend = false;
      var b = menu ? menu.getBoundingClientRect().bottom : 0;
      v.style.top = Math.max(0, Math.round(b) - 6) + 'px';
    }
    function pedir() { if (!pend) { pend = true; requestAnimationFrame(pos); } }
    pos();
    window.addEventListener('resize', pedir);
    window.addEventListener('scroll', pedir, { passive: true });
    if (menu && window.ResizeObserver) new ResizeObserver(pedir).observe(menu);
  }

  window.flTemaPromo = function (chave) {
    var t = TEMAS[chave];
    if (!t || document.documentElement.getAttribute('data-tema-promo')) return;
    document.documentElement.setAttribute('data-tema-promo', chave);
    estilo(chave, t);
    function montar() {
      if (t.varal) {
        var v = document.createElement('div');
        v.className = 'fl-tema-varal';
        v.setAttribute('aria-hidden', 'true');
        document.body.appendChild(v);
        varalSobMenu(v);
      }
      if (t.guirlanda) natal(); else queda(t);
      solomon(chave);
    }
    if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
  };
})();

/* Comum do Guia e das Novidades (2026-12-24): numeros dos desafios e horarios
   que o texto do jogo traz entre chaves ({DUELOS_TICKET}, {RESET_BR}...).
   Os numeros vem do servidor (pagar/guia_numeros.php, o mesmo painel que o jogo
   le); sem resposta, valem os gravados no proprio json. */
var FLG = (function () {
  var num = {};
  function lang() { return document.documentElement.getAttribute('data-lang-ativo') || 'pt'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tx(o) { var l = lang(); return (o && (o[l] || o.en || o.pt)) || ''; }
  function guarda(n) { Object.keys(n || {}).forEach(function (k) { if (typeof n[k] === 'number' && n[k] >= 0) num[k] = n[k]; }); }
  function dura(m) { return m == null ? null : m >= 60 && m % 60 === 0 ? (m / 60) + ' h' : m + ' min'; }
  function limite(n, l) {
    if (n == null) return null;
    return { pt: n < 1 ? 'No momento ela está desligada' : n === 1 ? 'Só 1 vez por dia' : 'Até ' + n + ' vezes por dia',
      en: n < 1 ? 'It is turned off right now' : n === 1 ? 'Once a day only' : 'Up to ' + n + ' times a day',
      es: n < 1 ? 'Por ahora está desactivada' : n === 1 ? 'Solo 1 vez al día' : 'Hasta ' + n + ' veces al día',
      vi: n < 1 ? 'Hiện đang tắt' : n === 1 ? 'Chỉ 1 lần mỗi ngày' : 'Tối đa ' + n + ' lần mỗi ngày' }[l];
  }
  /* Horarios de Brasilia no fuso de quem le, igual ao jogo (horario_local.gd). */
  function horas(l) {
    var agora = Date.now(), DIA = 86400000, d = new Date(agora), reset = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 3);
    if (reset <= agora) reset += DIA;
    var fecha = reset;
    while (new Date(fecha - 3 * 3600000).getUTCDay() !== 1) fecha += DIA;
    function frase(t) {
      var x = new Date(t), h = x.getHours(), m = ('0' + x.getMinutes()).slice(-2), s = Math.max(0, Math.floor((t - agora) / 1000));
      var a = l === 'en' ? (h % 12 || 12) + ':' + m + ' ' + (h < 12 ? 'AM' : 'PM') : ('0' + h).slice(-2) + ':' + m;
      var b = s >= 86400 ? Math.floor(s / 86400) + 'd ' + Math.floor(s % 86400 / 3600) + 'h' : s >= 3600 ? Math.floor(s / 3600) + 'h' + ('0' + Math.floor(s % 3600 / 60)).slice(-2) : s >= 60 ? Math.floor(s / 60) + ' min' : s + ' s';
      return { en: 'at ' + a + ' (in ' + b + ')', vi: 'lúc ' + a + ' (còn ' + b + ')', es: 'a las ' + a + ' (en ' + b + ')', pt: 'às ' + a + ' (em ' + b + ')' }[l];
    }
    var dias = { pt: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      vi: ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'], es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] }[l];
    return { RESET_BR: frase(reset), FECHA_SEMANA_BR: dias[new Date(fecha).getDay()] + ' ' + frase(fecha) };
  }
  /* Troca as chaves do texto. Linha com chave que a pagina nao conhece fica de
     fora: melhor faltar uma frase do que aparecer {CODIGO} para o jogador. */
  function troca(s) {
    s = String(s);
    if (s.indexOf('{') < 0) return s;
    var l = lang(), v = horas(l);
    v.DUELOS_TICKET = num.duelos_ticket; v.CUSTO_TODOS = num.todos_custo; v.DURACAO_TODOS = dura(num.todos_minutos); v.ESPERA_TODOS = dura(num.todos_espera);
    v.CUSTO_INDIVIDUAL = num.individual_custo; v.DURACAO_INDIVIDUAL = dura(num.individual_minutos);
    s = s.replace(/\{LIMITE_DIA_[A-Z]{2}\}/g, function (m) { return limite(num.todos_por_dia, l) || m; }).replace(/\{([A-Z_]+)\}/g, function (m, k) { return v[k] == null ? m : v[k]; });
    return s.split('\n').filter(function (x) { return !/\{[A-Z_]+\}/.test(x); }).join('\n');
  }
  function doServidor() {
    var c = window.AbortController ? new AbortController() : null, r = c && setTimeout(function () { c.abort(); }, 2500);
    return fetch('/pagar/guia_numeros.php', c ? { signal: c.signal } : {}).then(function (x) { return x.ok ? x.json() : null; })
      .then(function (d) { clearTimeout(r); if (!d || !d.ok) return false; guarda(d.numeros); return true; }).catch(function () { return false; });
  }
  function i(id) { return '<svg class="nv-i" viewBox="0 0 512 512" aria-hidden="true"><use href="#aj-' + id + '"/></svg>'; }
  return { lang: lang, esc: esc, tx: tx, guarda: guarda, troca: troca, doServidor: doServidor, i: i };
})();

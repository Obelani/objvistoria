/* ============================================================
   LINKS DE CHECKOUT MIVVO — TROQUE AQUI (um único lugar)
   Substitua o '#' pelo link de cada oferta.
   ============================================================ */
var CHECKOUT_10_00 = 'https://app.mivvo.com.br/checkout/01a238e4-c569-7032-8888-d5117ef2a32f'; // Plano Básico R$10,00
var CHECKOUT_19_90 = 'https://app.mivvo.com.br/checkout/01a238e4-e558-71bf-a85a-7d5a27e20b22'; // Pacote Completo com desconto R$19,90 (aceitou o popup)
var CHECKOUT_27_90 = 'https://app.mivvo.com.br/checkout/01a238e4-e897-7e52-88dd-626ed4d52902'; // Pacote Completo R$27,90 (botões da página + popup de saída)
/* ============================================================ */

(function () {
  var MAP = { basic10: CHECKOUT_10_00, full19: CHECKOUT_19_90, full27: CHECKOUT_27_90 };

  // aplica o link correto em todo <a data-checkout="...">
  function wire() {
    var links = document.querySelectorAll('a[data-checkout]');
    for (var i = 0; i < links.length; i++) {
      var u = MAP[links[i].getAttribute('data-checkout')];
      if (u) links[i].setAttribute('href', u);
    }
  }
  wire();

  // repassa UTMs da página para o checkout (se houver)
  function withParams(u) {
    if (!u || u === '#' || !location.search) return u;
    return u + (u.indexOf('?') > -1 ? '&' : '?') + location.search.replace('?', '');
  }

  var ov = document.getElementById('of-ov');
  if (!ov) return;
  var lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    ov.classList.add('xp-on'); ov.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    var b = document.getElementById('of-yes'); if (b) b.focus({ preventScroll: true });
  }
  function close() {
    ov.classList.remove('xp-on'); ov.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  function go(key) {
    try { sessionStorage.setItem('xp_exit_shown', '1'); } catch (e) {}
    var u = withParams(MAP[key]);
    if (u && u !== '#') window.location.href = u; else close();
  }

  // botão de R$10,00 -> abre o popup de oferta
  var triggers = document.querySelectorAll('[data-offer="open"]');
  for (var i = 0; i < triggers.length; i++) {
    triggers[i].addEventListener('click', function (e) { e.preventDefault(); open(); });
  }
  // SIM -> checkout R$19,90 | NÃO -> checkout R$10,00
  document.getElementById('of-yes').addEventListener('click', function (e) { e.preventDefault(); go('full19'); });
  document.getElementById('of-no').addEventListener('click', function (e) { e.preventDefault(); go('basic10'); });
  // fechar no X / fora da caixa / ESC (apenas fecha, não compra)
  document.getElementById('of-x').addEventListener('click', close);
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('xp-on')) close(); });

  // links de checkout restantes (R$27,90) também repassam UTMs
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-checkout="full27"]');
    if (!a) return;
    var u = withParams(MAP.full27);
    if (u && u !== '#') { e.preventDefault(); window.location.href = u; }
  });
})();

/* WhatsApp country chooser — French pages only (/fr/).
 * Any click on a WhatsApp link (wa.me / api.whatsapp.com) opens a country chooser
 * instead of going straight to one number. Links that are already tied to a
 * specific branch opt out with the attribute data-wa-direct.
 * The original hrefs are left in place, so links still work if this script fails.
 */
(function () {
  'use strict';

  var DEFAULT_MSG = 'Bonjour TRUSCREN, je souhaite des informations sur vos écrans.';
  var COUNTRIES = [
    { code: 'CI', name: "Côte d'Ivoire", label: 'Abidjan', number: '22586956077', display: '+225 86 95 60 77' },
    { code: 'TG', name: 'Togo', label: 'Lomé', number: '22890465936', display: '+228 90 46 59 36' },
    { code: 'GH', name: 'Ghana', label: 'Accra', number: '233541224699', display: '+233 54 122 4699' }
  ];
  var WA_RE = /^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com\/send)/i;

  var backdrop, sheet, links = [], opener = null;

  function msgFrom(a) {
    // Keep the clicked link's own prefill (e.g. a product-specific one) when it is in French;
    // anything else (missing or English, e.g. "Hi TRUSCREN…") falls back to the default French message.
    try {
      var t = new URL(a.href).searchParams.get('text');
      if (t && /^\s*bonjour\b/i.test(t)) return t;
    } catch (e) { /* ignore */ }
    return DEFAULT_MSG;
  }

  function build() {
    backdrop = document.createElement('div');
    backdrop.className = 'wac-backdrop';
    backdrop.hidden = true;
    backdrop.innerHTML =
      '<div class="wac-sheet" role="dialog" aria-modal="true" aria-labelledby="wac-title" aria-describedby="wac-sub">' +
        '<button type="button" class="wac-close" aria-label="Fermer">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<h2 class="wac-title" id="wac-title">Contactez-nous sur WhatsApp</h2>' +
        '<p class="wac-sub" id="wac-sub">Choisissez votre pays pour écrire à l’équipe la plus proche.</p>' +
        '<ul class="wac-list">' +
          COUNTRIES.map(function (c) {
            return '<li><a class="wac-opt" target="_blank" rel="noopener noreferrer" data-num="' + c.number + '">' +
              '<span class="wac-badge" aria-hidden="true">' + c.code + '</span>' +
              '<span class="wac-txt"><span class="wac-country">' + c.name + (c.code === 'TG' ? ' (Lomé)' : '') + '</span>' +
              '<span class="wac-num">' + c.display + '</span></span>' +
              '<svg class="wac-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>' +
            '</a></li>';
          }).join('') +
        '</ul>' +
      '</div>';
    document.body.appendChild(backdrop);
    sheet = backdrop.querySelector('.wac-sheet');
    links = Array.prototype.slice.call(backdrop.querySelectorAll('.wac-opt'));

    backdrop.querySelector('.wac-close').addEventListener('click', close);
    backdrop.addEventListener('click', function (e) { if (!sheet.contains(e.target)) close(); });
    links.forEach(function (a) { a.addEventListener('click', function () { setTimeout(close, 0); }); });
    document.addEventListener('keydown', function (e) {
      if (backdrop.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') trapFocus(e);
    });
  }

  function trapFocus(e) {
    var f = Array.prototype.slice.call(sheet.querySelectorAll('button, a[href]'));
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open(fromLink) {
    if (!backdrop) build();
    opener = fromLink;
    var text = encodeURIComponent(msgFrom(fromLink));
    links.forEach(function (a) { a.href = 'https://wa.me/' + a.getAttribute('data-num') + '?text=' + text; });
    backdrop.hidden = false;
    document.documentElement.classList.add('wac-lock');
    void backdrop.offsetWidth; // let the transition run
    backdrop.classList.add('wac-open');
    links[0].focus();
  }

  function close() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.classList.remove('wac-open');
    document.documentElement.classList.remove('wac-lock');
    backdrop.hidden = true;
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.closest('.wac-backdrop') || a.hasAttribute('data-wa-direct')) return;
    if (!WA_RE.test(a.href)) return;
    e.preventDefault();
    open(a);
  }, true);

  window.TruscrenWhatsApp = { open: function () { open(document.activeElement || document.body); }, close: close };
})();

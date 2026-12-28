/* LimaVibe GDPR Cookie Consent Banner & Google Consent Mode v2 */
(function () {
  var KEY = 'lv_cookie_consent';
  var COPY = {
    en: {
      title: 'Cookie preferences',
      body: 'We use essential storage to remember your choice and optional Google Analytics cookies to understand which guides help visitors most. Analytics stays off unless you accept.',
      accept: 'Accept analytics',
      essential: 'Essential only',
      policy: 'Privacy Policy'
    },
    el: {
      title: 'Προτιμήσεις cookies',
      body: 'Χρησιμοποιούμε απαραίτητη αποθήκευση για να θυμόμαστε την επιλογή σας και προαιρετικά cookies του Google Analytics για να βλέπουμε ποιοι οδηγοί βοηθούν περισσότερο. Τα analytics παραμένουν ανενεργά εκτός αν τα αποδεχτείτε.',
      accept: 'Αποδοχή analytics',
      essential: 'Μόνο απαραίτητα',
      policy: 'Πολιτική Απορρήτου'
    },
    pl: {
      title: 'Ustawienia plików cookie',
      body: 'Używamy niezbędnej pamięci lokalnej do zapamiętania Twojego wyboru oraz opcjonalnych plików cookie Google Analytics, aby sprawdzać, które poradniki są najbardziej pomocne. Analityka pozostaje wyłączona, dopóki jej nie zaakceptujesz.',
      accept: 'Akceptuj analitykę',
      essential: 'Tylko niezbędne',
      policy: 'Polityka prywatności'
    },
    ru: {
      title: 'Настройки файлов cookie',
      body: 'Мы используем необходимое локальное хранилище для сохранения вашего выбора и необязательные файлы cookie Google Analytics, чтобы понимать, какие гиды полезнее всего. Аналитика отключена, пока вы не дадите согласие.',
      accept: 'Принять аналитику',
      essential: 'Только необходимые',
      policy: 'Политика конфиденциальности'
    }
  };

  function detectLang() {
    var htmlLang = (document.documentElement && document.documentElement.lang || '').toLowerCase().slice(0, 2);
    if (COPY[htmlLang]) return htmlLang;
    var m = (location.pathname || '').match(/^\/(el|pl|ru)(?:\/|$)/);
    return m ? m[1] : 'en';
  }

  function privacyHref(lang) {
    return lang === 'en' ? '/privacy/' : '/' + lang + '/privacy/';
  }

  function readConsent() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function saveConsent(val) {
    try { localStorage.setItem(KEY, val); } catch (e) {}
  }

  function applyConsent(val) {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    var fn = typeof window.gtag === 'function' ? window.gtag : gtag;
    if (val === 'analytics') {
      fn('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    } else {
      fn('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  /* Pinterest Tag (2613488643371): loads only after the visitor accepts cookies,
     matching the Google Analytics consent choice stored in lv_cookie_consent. */
  function loadPinterestTag() {
    if (readConsent() !== 'analytics') return;
    if (window.__lvPinterestTagLoaded) return;
    window.__lvPinterestTagLoaded = true;
    if (!window.pintrk) {
      window.pintrk = function () {
        window.pintrk.queue.push(Array.prototype.slice.call(arguments));
      };
      window.pintrk.queue = [];
      window.pintrk.version = '3.0';
      var t = document.createElement('script');
      t.async = true;
      t.src = 'https://s.pinimg.com/ct/core.js';
      var r = document.getElementsByTagName('script')[0];
      r.parentNode.insertBefore(t, r);
    }
    window.pintrk('load', '2613488643371');
    window.pintrk('page');
  }

  function injectStyles() {
    if (document.getElementById('lv-consent-style')) return;
    var css = [
      '.foot-legal{margin:.55rem 0 .9rem;font-size:.86rem;opacity:.92}',
      '.foot-cookie-btn{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
      '.foot-cookie-btn:hover,.foot-cookie-btn:focus-visible{color:#B69154;outline:none}',
      '#lv-consent-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:920px;margin:0 auto;background:#151412;color:#FAF8F4;border:1px solid rgba(182,145,84,.45);border-radius:14px;padding:1rem 1.25rem;box-shadow:0 18px 46px rgba(14,15,18,.38);font-family:"Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:.9rem;line-height:1.5;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}',
      '#lv-consent-banner[hidden]{display:none}',
      '.lv-cb-copy{flex:1 1 20rem;min-width:0}',
      '.lv-cb-title{margin:0 0 .25rem;font-family:"Cormorant Garamond","Palatino Linotype",Georgia,serif;font-size:1.25rem;font-weight:600;color:#DFC693;letter-spacing:.01em}',
      '.lv-cb-text{margin:0;color:#E6E0D5;font-size:.88rem}',
      '.lv-cb-text a{color:#DFC693;text-decoration:underline;text-underline-offset:3px}',
      '.lv-cb-actions{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center;flex:0 0 auto}',
      '.lv-cb-btn{appearance:none;border-radius:999px;padding:.58rem 1.05rem;font:inherit;font-size:.86rem;font-weight:600;cursor:pointer;transition:background .18s ease,color .18s ease,border-color .18s ease}',
      '.lv-cb-btn:focus-visible{outline:2px solid #DFC693;outline-offset:2px}',
      '.lv-cb-accept{background:#C9A96E;color:#151412;border:1px solid #C9A96E}',
      '.lv-cb-accept:hover{background:#DFC693;border-color:#DFC693}',
      '.lv-cb-essential{background:transparent;color:#FAF8F4;border:1px solid rgba(250,248,244,.38)}',
      '.lv-cb-essential:hover{border-color:#DFC693;color:#DFC693}',
      '@media(max-width:600px){#lv-consent-banner{left:10px;right:10px;bottom:10px;padding:.9rem 1rem}.lv-cb-actions{width:100%}.lv-cb-btn{flex:1 1 auto;text-align:center}}'
    ].join('');
    var s = document.createElement('style');
    s.id = 'lv-consent-style';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }

  function showBanner() {
    injectStyles();
    var existing = document.getElementById('lv-consent-banner');
    if (existing) {
      existing.hidden = false;
      var firstBtn = existing.querySelector('button');
      if (firstBtn) firstBtn.focus();
      return;
    }
    var lang = detectLang();
    var t = COPY[lang] || COPY.en;
    var el = document.createElement('div');
    el.id = 'lv-consent-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'false');
    el.setAttribute('aria-labelledby', 'lv-consent-title');
    el.innerHTML =
      '<div class="lv-cb-copy">' +
        '<p id="lv-consent-title" class="lv-cb-title"></p>' +
        '<p class="lv-cb-text"><span class="lv-cb-body"></span> <a class="lv-cb-link"></a>.</p>' +
      '</div>' +
      '<div class="lv-cb-actions">' +
        '<button type="button" class="lv-cb-btn lv-cb-essential" data-lv-choice="essential"></button>' +
        '<button type="button" class="lv-cb-btn lv-cb-accept" data-lv-choice="analytics"></button>' +
      '</div>';
    el.querySelector('.lv-cb-title').textContent = t.title;
    el.querySelector('.lv-cb-body').textContent = t.body;
    var link = el.querySelector('.lv-cb-link');
    link.textContent = t.policy;
    link.href = privacyHref(lang);
    el.querySelector('[data-lv-choice="essential"]').textContent = t.essential;
    el.querySelector('[data-lv-choice="analytics"]').textContent = t.accept;
    el.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-lv-choice]') : null;
      if (!btn) return;
      var choice = btn.getAttribute('data-lv-choice');
      saveConsent(choice);
      applyConsent(choice);
      if (choice === 'analytics') loadPinterestTag();
      el.hidden = true;
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !el.hidden && readConsent()) {
        el.hidden = true;
      }
    });
    document.body.appendChild(el);
  }

  window.lvOpenCookieSettings = function () {
    if (document.body) showBanner();
  };

  function init() {
    injectStyles();
    var saved = readConsent();
    if (saved === 'analytics' || saved === 'essential') {
      applyConsent(saved);
      if (saved === 'analytics') loadPinterestTag();
    } else {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

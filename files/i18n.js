/* ------------------------------------------------------------------ *
 *  Language layer
 *
 *  English lives here as the source of truth. Every other language is a
 *  file in locales/<code>.js that adds itself to window.XMR_LOCALES before
 *  this script runs. Missing strings fall back to English.
 * ------------------------------------------------------------------ */

(function () {
  'use strict';

  var STORE = (window.XMR_LOCALES = window.XMR_LOCALES || {});
  var DAY = 86400000;

  STORE.en = {
    meta: {
      title: 'Monero, along the price line \u2014 2014 to now',
      description: 'Twelve years of Monero\u2019s price as a timeline. Every dot on the line is an event: a fork, a delisting, a record.'
    },
    ui: {
      langLabel: 'Language',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      shareLabel: 'Share',
      shareCopied: 'Link copied',
      shareTitle: 'Copy the link to this page, with its preview card',

      embedKicker: 'Embed',
      embedTitle: 'Put this timeline on your own site',
      embedNote: 'Copy the code below and paste it into any page that accepts HTML. The frame shows the same chart and the same events, and it keeps itself current.',
      embedCodeLabel: 'Iframe code',
      embedCopy: 'Copy code',
      embedCopyLink: 'Copy link',
      embedCopied: 'Copied',
      embedLinkLabel: 'Or the plain link',
      embedOpenFull: 'Open the full timeline',
      heroNote: 'A price history of Monero, from May 2014 to today',
      heroH1a: 'The price of ',
      heroH1em: 'privacy',
      heroH1b: ', in one line.',
      lede: 'Monero has been called a referendum on **financial privacy**. This is that referendum drawn as a timeline: **the line is the market**, the dots are the days the network changed underneath it \u2014 a fork that hid amounts, an exchange that walked away, a record that took **eight years** to break. It opens in May 2014 with a year on screen: scroll and the page holds still while the years pass sideways, then lets you go.',

      statHigh: 'Highest close',
      statLow: 'Lowest close',
      statSince: 'Since first print',

      chartTitle: 'Twelve years, a year at a time',
      chartHint: 'Scroll to travel. The page holds here while the line runs from 2014 to today, then carries on down.',
      chartAria: 'Monero price from 2014 to today, one year per screen, with {n} annotated events',
      stageAria: 'Monero price timeline, starting in 2014 and running to today',
      railAria: 'The whole twelve years: click to jump to a point',
      keepScrolling: 'keep scrolling',
      swipeNote: 'swipe across',
      today: 'today',
      close: 'Close',
      prev: 'Previous event',
      next: 'Next event',
      eventListAria: 'Monero timeline, all events',
      priceThatDay: '{price} that day',
      beforeFirst: 'before the first print',

      connecting: 'connecting\u2026',
      liveStamp: 'live \u00b7 CoinGecko \u00b7 {time} UTC',
      liveOffline: 'live feed unavailable \u00b7 showing {date} close',
      change24h: '{change}% \u00b7 24h',

      foot1: 'Price history: Bitfinex XMR/USD daily closes. The 2014\u20132016 stretch is rebuilt from Poloniex XMR/BTC multiplied by BTC/USD, which is why the earliest prices are an approximation. Live price from the CoinGecko public API, refreshed once a minute.',
      foot2: 'Event dates: the Monero GitHub hard-fork table, getmonero.org release notes and roadmap, Binance and OKX delisting notices, LocalMonero\u2019s wind-down announcement, and coverage from CoinDesk, Decrypt, DL News and the Monero Research Lab notes. Built as a visual timeline, not investment advice.',
      madeWith: 'Made with \u2665 by',
      noscript: 'This timeline draws itself with JavaScript, so it needs it enabled.',

      wireKicker: 'The wire',
      wireTitle: 'After this timeline',
      wireNote: 'Monero headlines collected from public feeds, newest first. The timeline above stays a hand-written history; this wire keeps it going.',
      wireEmpty: 'The wire is quiet right now. Come back in a few minutes.',

      cat: {
        protocol: 'Protocol',
        price: 'Price',
        exchange: 'Exchange',
        research: 'Research',
        community: 'Community'
      },
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    }
  };

  var LANGS = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'es', label: 'Espa\u00f1ol', short: 'ES' },
    { code: 'pt', label: 'Portugu\u00eas', short: 'PT' },
    { code: 'de', label: 'Deutsch', short: 'DE' },
    { code: 'nl', label: 'Nederlands', short: 'NL' },
    { code: 'it', label: 'Italiano', short: 'IT' },
    { code: 'ca', label: 'Valenci\u00e0', short: 'VAL' }
  ];

  /* Browsers report a full tag, so both "pt-BR" and "pt" have to land on pt.
     Valencian arrives as "ca-ES", "ca-ES-valencia" or, on some devices, "val". */
  var ALIASES = {
    en: 'en',
    es: 'es',
    pt: 'pt',
    de: 'de',
    nl: 'nl',
    it: 'it',
    ca: 'ca',
    val: 'ca',
    'ca-valencia': 'ca',
    'ca-es-valencia': 'ca'
  };

  var listeners = [];

  function walk(obj, parts) {
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return null;
      cur = cur[parts[i]];
    }
    return cur == null ? null : cur;
  }

  function t(key, vars) {
    var parts = String(key).split('.');
    var v = walk(api.dict, parts);
    if (v == null) v = walk(STORE.en, parts);
    if (typeof v !== 'string') return '';
    if (vars) {
      v = v.replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] != null ? String(vars[k]) : m;
      });
    }
    return v;
  }

  function monthsOf() {
    var m = walk(api.dict, ['ui', 'months']);
    return Array.isArray(m) && m.length === 12 ? m : walk(STORE.en, ['ui', 'months']);
  }

  function fmtDate(day) {
    var d = new Date(day * DAY);
    return d.getUTCDate() + ' ' + monthsOf()[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }

  var ATTRS = [
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-title', 'title']
  ];

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* A translation may mark words with **two asterisks**; those become the
     orange highlight. Everything else is inserted as plain text. */
  function setRich(el, s) {
    el.innerHTML = escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<mark class="hl">$1</mark>');
  }

  function applyStatic(root) {
    root = root || document;

    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n]'), function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (!v) return;
      if (el.hasAttribute('data-i18n-hl')) setRich(el, v);
      else el.textContent = v;
    });

    ATTRS.forEach(function (pair) {
      Array.prototype.forEach.call(root.querySelectorAll('[' + pair[0] + ']'), function (el) {
        var v = t(el.getAttribute(pair[0]));
        if (v) el.setAttribute(pair[1], v);
      });
    });
  }

  function resolve(tag) {
    tag = String(tag || '').toLowerCase();
    if (ALIASES[tag] && STORE[ALIASES[tag]]) return ALIASES[tag];
    var base = tag.split('-')[0];
    if (ALIASES[base] && STORE[ALIASES[base]]) return ALIASES[base];
    return null;
  }

  /* A shared link carries its language (?lang=es, or XMR_LANG_DEFAULT when the
     Worker served that version), and that beats the browser's own setting. */
  function fromLink() {
    var tag = null;
    try { tag = new URLSearchParams(location.search).get('lang'); } catch (e) { tag = null; }
    if (!tag) tag = window.XMR_LANG_DEFAULT || null;
    return tag ? resolve(tag) : null;
  }

  function detect() {
    var asked = fromLink();
    if (asked) return asked;

    var stored = null;
    try { stored = localStorage.getItem('xmr-lang'); } catch (e) { /* private mode */ }
    if (stored && STORE[stored]) return stored;

    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];

    for (var i = 0; i < list.length; i++) {
      var hit = resolve(list[i]);
      if (hit) return hit;
    }
    return 'en';
  }

  /* keep the address bar honest: /?lang=es is what a shared card points at */
  function syncUrl(code) {
    try {
      var u = new URL(location.href);
      if (code === 'en') u.searchParams.delete('lang');
      else u.searchParams.set('lang', code);
      history.replaceState(history.state, '', u.pathname + (u.search || '') + u.hash);
    } catch (e) { /* older browser or a sandboxed frame */ }
  }

  var api = {
    langs: LANGS,
    code: 'en',
    dict: STORE.en,

    t: t,
    fmtDate: fmtDate,
    event: function (date) {
      return walk(api.dict, ['events', date]) || walk(STORE.en, ['events', date]) || null;
    },
    applyStatic: applyStatic,
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
    set: function (code, silent) {
      if (!STORE[code]) code = 'en';
      api.code = code;
      api.dict = STORE[code];

      document.documentElement.setAttribute('lang', code === 'ca' ? 'ca-valencia' : code);
      document.title = t('meta.title');
      var meta = document.getElementById('metaDescription');
      if (meta) meta.setAttribute('content', t('meta.description'));

      applyStatic();

      var sel = document.getElementById('langSelect');
      if (sel) sel.value = code;

      try { localStorage.setItem('xmr-lang', code); } catch (e) { /* private mode */ }

      if (!silent) {
        syncUrl(code);
        for (var i = 0; i < listeners.length; i++) listeners[i](code);
      }
    }
  };

  window.I18N = api;

  function mountSwitcher() {
    var sel = document.getElementById('langSelect');
    if (!sel) return;

    sel.innerHTML = LANGS.map(function (l) {
      return '<option value="' + l.code + '">' + l.label + '</option>';
    }).join('');

    sel.addEventListener('change', function () {
      api.set(sel.value);
    });
  }

  /* ---------- light / dark ---------- */

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function syncThemeButton() {
    var btn = document.getElementById('themeBtn');
    if (!btn) return;
    var light = currentTheme() === 'light';
    var label = t(light ? 'ui.themeDark' : 'ui.themeLight');
    if (label) {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    btn.setAttribute('aria-pressed', light ? 'true' : 'false');
  }

  function setTheme(mode, store) {
    document.documentElement.setAttribute('data-theme', mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'light' ? '#f7f2ea' : '#0a0908');
    if (store !== false) {
      try { localStorage.setItem('xmr-theme', mode); } catch (e) { /* private mode */ }
    }
    syncThemeButton();
  }

  function mountTheme() {
    var btn = document.getElementById('themeBtn');
    setTheme(currentTheme(), false);
    if (btn) {
      btn.addEventListener('click', function () {
        setTheme(currentTheme() === 'light' ? 'dark' : 'light');
      });
    }
    api.onChange(syncThemeButton);
  }

  mountSwitcher();
  api.set(detect(), true);
  mountTheme();

  /* The page may be painted before app.js boots; give it the chosen language
     again once the rest of the scripts have run. */
  window.addEventListener('load', function () { applyStatic(); });
})();

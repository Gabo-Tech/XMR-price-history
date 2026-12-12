(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Data
   * ------------------------------------------------------------------ */

  var DAY = 86400000;
  var I18N = window.I18N;

  /* The same page opened inside someone else's iframe: chart only. */
  var EMBED = document.documentElement.classList.contains('is-embed');

  function catLabel(cat) { return I18N.t('ui.cat.' + cat); }

  /* Event copy lives in English in EVENTS and is overridden by the active
     language when a translation exists for that date. */
  function evTitle(i) {
    var d = I18N.event(EVENTS[i].date);
    return (d && d.title) || EVENTS[i].title;
  }

  function evBody(i) {
    var d = I18N.event(EVENTS[i].date);
    return (d && d.body) || EVENTS[i].body;
  }

  var EVENTS = [
    {
      date: '2014-04-18', cat: 'protocol', title: 'Monero goes live',
      body: 'Forked from Bytecoin\u2019s CryptoNote code with no premine and no ICO. Within weeks the original maintainer stepped back and the project passed to a group of volunteers who have run it ever since.'
    },
    {
      date: '2015-01-14', cat: 'price', title: 'Twenty-one cents',
      body: 'Monero\u2019s lowest recorded price: $0.214, on the same day Bitcoin made its own 2015 low. Liquidity was almost nil; the network kept producing blocks.'
    },
    {
      date: '2017-01-05', cat: 'protocol', title: 'RingCT hides the amounts',
      body: 'Ring confidential transactions activate at block 1,220,516, wrapping every amount in a cryptographic proof. Wallets adopted them quickly; making them mandatory took the rest of the year.'
    },
    {
      date: '2017-03-16', cat: 'price', title: 'First close above $20',
      body: 'XMR closes over $20 for the first time, nine months before the peak of the cycle.'
    },
    {
      date: '2017-08-25', cat: 'price', title: 'First close above $100',
      body: 'Three months after crossing $20, XMR closes above $100. Monero\u2019s first mobile wallet, Monerujo, shipped the same month.'
    },
    {
      date: '2017-09-16', cat: 'protocol', title: 'Privacy stops being optional',
      body: 'v0.11 Helium Hydra requires RingCT on every transaction and raises the minimum ring size to five, so no wallet can quietly send a transparent payment.'
    },
    {
      date: '2017-11-28', cat: 'price', title: 'First close above $200',
      body: 'The last round number before the cycle peak, reached 95 days after $100.'
    },
    {
      date: '2017-12-20', cat: 'price', title: 'The 2017 top: $469',
      body: 'XMR closes the bull run at $469. In twelve months it went from single digits to three of them. That record would stand for eight years.'
    },
    {
      date: '2018-04-06', cat: 'protocol', title: 'ASICs out',
      body: 'The April 2018 fork moves to CryptoNight variant 1, raises the minimum ring size to seven and adds the first hardware-wallet support. Mining hardware built for the old algorithm stops working.'
    },
    {
      date: '2018-10-18', cat: 'protocol', title: 'Bulletproofs',
      body: 'Bulletproofs make range proofs about 80% smaller, fees fall sharply, and ring size is fixed at 11 so wallets can no longer choose a weaker privacy setting.'
    },
    {
      date: '2019-11-30', cat: 'protocol', title: 'RandomX makes mining a CPU sport',
      body: 'RandomX replaces CryptoNight as proof of work, designed to resist ASICs and GPUs and keep mining on ordinary computers.'
    },
    {
      date: '2020-10-17', cat: 'protocol', title: 'CLSAG signatures',
      body: 'v0.17 Oxygen Orion shrinks ring signatures with CLSAG, making transactions roughly 20\u201325% smaller and faster to verify, while Dandelion++ improves network privacy.'
    },
    {
      date: '2021-05-09', cat: 'price', title: 'The 2021 top: $484',
      body: 'XMR closes at $484, a hair above the 2018 high. The old record on a daily close would hold for another four and a half years.'
    },
    {
      date: '2021-08-01', cat: 'community', title: 'Monero to Bitcoin, atomically',
      body: 'A working Monero\u2013Bitcoin atomic swap is demonstrated, a route to trading XMR without a custodian. P2Pool, the decentralized mining pool, launches two months later.'
    },
    {
      date: '2022-06-09', cat: 'protocol', title: 'Tail emission begins',
      body: 'At block 2,641,623 the main emission ends and a permanent 0.6 XMR per block reward starts, about 0.3 XMR a minute forever. Monero has no hard cap, on purpose.'
    },
    {
      date: '2022-08-13', cat: 'protocol', title: 'Ring size 16',
      body: 'The v0.18 Fluorine Fermi network upgrade raises ring size from 11 to 16, adds Bulletproofs+ and view tags, and cuts wallet sync time by 30\u201340%.'
    },
    {
      date: '2024-02-20', cat: 'exchange', title: 'Binance delists XMR',
      body: 'Binance removes XMR/BTC, XMR/ETH, XMR/USDT and XMR/BNB, weeks after OKX dropped its Monero pairs. The price falls about 30% to a 20-month low, and Kraken later exits the EEA as well.'
    },
    {
      date: '2024-05-07', cat: 'community', title: 'LocalMonero winds down',
      body: 'The largest peer-to-peer Monero marketplace disables new signups, stops trades on 14 May and takes the site down in November, after seven years.'
    },
    {
      date: '2024-11-15', cat: 'price', title: 'The bottom: $142',
      body: 'After a year of delistings, XMR closes near $142, roughly 70% below the 2021 peak.'
    },
    {
      date: '2025-08-12', cat: 'protocol', title: 'Qubic claims the chain',
      body: 'The Qubic pool says it has passed 51% of Monero\u2019s hashrate and reorganises the tip of the chain six blocks deep. XMR falls about 9% and Kraken pauses deposits as a precaution. Qubic calls it a demonstration of selfish mining; a peer-reviewed study a year later puts its average share near 23% and finds no sustained majority.'
    },
    {
      date: '2025-09-27', cat: 'research', title: 'FCMP++ goes public',
      body: 'The first public alpha stressnet ships FCMP++ and Carrot: instead of hiding a payment among 15 decoys, a proof would place it among every eligible output on the chain. Days earlier, an 18-block reorg attributed to Qubic\u2019s mining experiment had put chain security back in the headlines.'
    },
    {
      date: '2026-01-14', cat: 'price', title: 'The record: $798.91',
      body: 'XMR broke its 2018 record on 12 January, then peaked at $798.91 on the 14th. Privacy coins led a market rotation, and Monero\u2019s market value passed $13 billion.'
    },
    {
      date: '2026-02-06', cat: 'price', title: 'The hangover: $278',
      body: 'Six weeks after the record, XMR trades as low as $278 and closes near $292, down more than 60% from the peak.'
    },
    {
      date: '2026-04-28', cat: 'research', title: 'FCMP++ beta opens',
      body: 'Beta stressnet v1.0 is published for public testing; by September a third beta adds hot/cold wallet support and RandomX v2 tests. Hardware wallets, multisig and transaction proofs are still missing, and no mainnet date is set \u2014 developers point at 2027.'
    },
    {
      date: '2026-11-20', cat: 'price', title: 'Wrapped Monero goes to zero',
      body: 'A wallet funded by the deployer of XMR1, Wagyu\u2019s wrapped Monero, sells about $13.5 million of it in half an hour and the token falls from $488 to roughly $1. Native XMR and Hyperliquid\u2019s XMR futures barely move. PerpetualCow, who speaks for Wagyu, blames a stolen deployer key at the project\u2019s host and promises to refund buyers personally.'
    },
    {
      date: '2026-11-30', cat: 'price', title: 'November slide',
      body: 'After closing October at $598, XMR gives back a third in November and trades near $415 at month end, as the whole market sells off.'
    }
  ];

  /* ------------------------------------------------------------------ *
   *  Price series
   * ------------------------------------------------------------------ */

  var raw = window.XMR_SERIES || [];
  var series = [];
  for (var s = 0; s < raw.length; s += 2) series.push([window.XMR_START_DAY + raw[s], raw[s + 1]]);
  if (!series.length) return;

  var firstDay = series[0][0];
  var lastDay = series[series.length - 1][0];
  var lastPrice = series[series.length - 1][1];

  var state = { selected: 0, live: null, liveOk: false, wire: null };
  var view = null;
  var revealed = {};
  var hasScrolled = false;
  var drag = { active: false, moved: false, startX: 0, startScroll: 0 };

  function dayOf(iso) {
    var bits = iso.split('-');
    return Math.floor(Date.UTC(+bits[0], +bits[1] - 1, +bits[2]) / DAY);
  }

  function fmtDate(day) { return I18N.fmtDate(day); }

  function money(p) {
    if (p == null) return '\u2014';
    if (p >= 1000) return '$' + Math.round(p).toLocaleString('en-US');
    if (p >= 100) return '$' + p.toFixed(0);
    if (p >= 1) return '$' + p.toFixed(2);
    return '$' + p.toFixed(3);
  }

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function priceAt(day) {
    if (day < firstDay) return null;
    var lo = 0, hi = series.length - 1;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (series[mid][0] < day) lo = mid + 1; else hi = mid;
    }
    return series[lo][1];
  }

  function firstPrice() { return series[0][1]; }

  EVENTS.forEach(function (ev) {
    ev.day = dayOf(ev.date);
    ev.pos = Math.max(ev.day, firstDay);
    ev.price = priceAt(ev.day);
    ev.dotPrice = ev.price == null ? firstPrice() : ev.price;
  });

  /* ------------------------------------------------------------------ *
   *  Keeping the series current
   *
   *  price-data.js is a file, so it stops on the day it was built. The
   *  Worker hands back the latest Bitfinex daily candles at /api/series and
   *  anything newer than the file is appended here, so the line ends on the
   *  latest close without anyone rebuilding the file.
   * ------------------------------------------------------------------ */

  var TAIL_URL = '/api/series?days=45';
  var TAIL_EVERY = 10 * 60 * 1000;
  var tailAt = 0;

  function roundClose(p) {
    return p >= 100 ? Math.round(p * 10) / 10 : p >= 1 ? Math.round(p * 100) / 100 : Math.round(p * 10000) / 10000;
  }

  /* everything downstream of the series depends on its last day: the drawn
     tip, the "today" marker, the stats, the event prices, the scroll width */
  function afterSeriesChange() {
    lastDay = series[series.length - 1][0];
    lastPrice = series[series.length - 1][1];

    EVENTS.forEach(function (ev) {
      ev.day = dayOf(ev.date);
      ev.pos = Math.max(ev.day, firstDay);
      ev.price = priceAt(ev.day);
      ev.dotPrice = ev.price == null ? firstPrice() : ev.price;
    });

    paintStats();
    paintLive(!!state.liveOk);
    renderReader();
    renderList();
    draw();
  }

  function mergeCandles(candles) {
    if (!candles || !candles.length) return;

    var known = {};
    for (var i = 0; i < series.length; i++) known[series[i][0]] = i;

    var changed = false;
    candles.slice().sort(function (a, b) { return Number(a[0]) - Number(b[0]); }).forEach(function (row) {
      if (!row) return;
      var day = Math.floor(Number(row[0]) / DAY);
      var close = roundClose(Number(row[1]));
      if (!isFinite(day) || !(close > 0)) return;

      if (known[day] != null) {
        if (series[known[day]][1] !== close) { series[known[day]][1] = close; changed = true; }
        return;
      }

      /* only ever extend the end: an unknown day in the middle of the history
         would have to come from a different source, and this one does not */
      if (day > series[series.length - 1][0]) {
        series.push([day, close]);
        known[day] = series.length - 1;
        changed = true;
      }
    });

    if (changed) afterSeriesChange();
  }

  /* A mirror served as plain static files (IPFS, any file host) has no Worker
     behind /api/series. CoinGecko sends CORS headers, so the same daily closes
     can come straight from the browser instead. */
  var TAIL_MIRROR = 'https://api.coingecko.com/api/v3/coins/monero/market_chart' +
    '?vs_currency=usd&days=45&interval=daily';

  function pullTailMirror() {
    return fetch(TAIL_MIRROR, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var rows = (data && data.prices) || [];
        mergeCandles(rows.map(function (r) { return [Number(r[0]), Number(r[1])]; }));
      })
      .catch(function () { /* the shipped history is still a real history */ });
  }

  function pullTail() {
    if (!window.fetch) return;
    if (Date.now() - tailAt < 5 * 60 * 1000) return;
    tailAt = Date.now();

    fetch(TAIL_URL, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) { mergeCandles((data && data.candles) || []); })
      .catch(pullTailMirror);
  }

  /* ------------------------------------------------------------------ *
   *  DOM
   * ------------------------------------------------------------------ */

  var stage = document.getElementById('stage');
  var chartWrap = document.getElementById('chartWrap');
  var pin = document.getElementById('pin');
  var pinStage = document.getElementById('pinStage');
  var listHost = document.getElementById('eventList');
  var yaxis = document.getElementById('yaxis');
  var railWin = document.getElementById('railWin');
  var rail = document.getElementById('rail');
  var yearGhost = document.getElementById('yearGhost');
  var edgeR = document.getElementById('edgeR');
  var scrollNote = document.getElementById('scrollNote');
  var scrollText = document.getElementById('scrollText');
  var readerEl = document.getElementById('reader');
  var liveDot = document.getElementById('liveDot');
  var livePriceEl = document.getElementById('livePrice');
  var liveChangeEl = document.getElementById('liveChange');
  var liveStampEl = document.getElementById('liveStamp');
  var statAth = document.getElementById('statAth');
  var statAtl = document.getElementById('statAtl');
  var statMult = document.getElementById('statMult');
  var rChip = document.getElementById('rChip');
  var rDate = document.getElementById('rDate');
  var rPrice = document.getElementById('rPrice');
  var rTitle = document.getElementById('rTitle');
  var rBody = document.getElementById('rBody');
  var rCount = document.getElementById('rCount');
  var rPrev = document.getElementById('rPrev');
  var rNext = document.getElementById('rNext');
  var pinCard = document.getElementById('pinCard');
  var pcChip = document.getElementById('pcChip');
  var pcDate = document.getElementById('pcDate');
  var pcTitle = document.getElementById('pcTitle');
  var pcBody = document.getElementById('pcBody');
  var pcClose = document.getElementById('pcClose');

  /* ------------------------------------------------------------------ *
   *  Chart
   * ------------------------------------------------------------------ */

  var LOG_MIN = Math.log10(0.16);
  var LOG_MAX = Math.log10(950);
  var TICK_POOL = (function () {
    var out = [];
    for (var e = -2; e <= 4; e++) {
      [1, 1.5, 2, 3, 4, 5, 6, 8].forEach(function (m) { out.push(m * Math.pow(10, e)); });
    }
    return out;
  })();

  function draw() {
    var W = Math.round(stage.clientWidth || chartWrap.clientWidth || 1200);
    if (!W) return;

    var frac = stage.scrollWidth ? stage.scrollLeft / stage.scrollWidth : 0;
    /* an embed is a card, not a page: no pinned scroll, and the frame sets the height */
    var mobile = EMBED || W < 900;
    var pinned = !mobile && window.innerWidth >= 900;

    chartWrap.classList.toggle('is-mobile', mobile);
    chartWrap.classList.toggle('is-pinned', pinned);
    if (scrollText) scrollText.textContent = I18N.t(mobile ? 'ui.swipeNote' : 'ui.keepScrolling');
    stage.innerHTML = '';
    revealed = {};
    view = buildChart(W, mobile, pinned);
    paintSelection();
    setPinGeometry();
    if (pinned) updatePin();
    else stage.scrollLeft = Math.round(frac * stage.scrollWidth);

    var t0 = targetLogRange(view);
    view.logMax = t0.logMax;
    view.logMin = t0.logMin;
    view.tLogMax = t0.logMax;
    view.tLogMin = t0.logMin;
    applyScale();

    updateReveals();
    updateRail();
    buildRailMap();
    updateGhostYear();
    updateEdges();
  }

  function buildChart(W, mobile, pinned) {
    var padL = mobile ? 46 : 56;
    var padR = 44;
    /* a frame is wider than a phone: give it a year, not seven months */
    var visibleDays = EMBED || !mobile ? 365 : 200;
    var ppd = (W - padL - padR) / visibleDays;
    var d0 = firstDay;
    var d1 = lastDay + 12;
    var xOf = function (d) { return padL + (d - d0) * ppd; };
    var totalW = Math.ceil(xOf(d1) + padR);

    var BW = 184, BH = 60, GAPX = 18, LANE = 68;
    var midPrice = Math.pow(10, (LOG_MIN + LOG_MAX) / 2);

    var lanes = { top: [], bottom: [] };
    var placements = [];

    if (!mobile) {
      EVENTS.forEach(function (ev, i) {
        var x = xOf(ev.pos);
        var left = clamp(x - BW / 2, padL + 6, totalW - BW - 8);
        var near = ev.dotPrice < midPrice ? 'bottom' : 'top';
        var best = null;

        ['top', 'bottom'].forEach(function (side) {
          lanes[side].forEach(function (L, k) {
            if (left <= L.end + GAPX) return;
            if (!best || k < best.lane || (k === best.lane && side === near && best.side !== near)) {
              best = { side: side, lane: k };
            }
          });
        });

        if (best) {
          lanes[best.side][best.lane].end = left + BW;
          placements.push({ ev: ev, i: i, x: x, side: best.side, lane: best.lane, left: left });
        } else {
          var side = lanes.top.length === lanes.bottom.length ? near
            : (lanes.top.length < lanes.bottom.length ? 'top' : 'bottom');
          lanes[side].push({ end: left + BW });
          placements.push({ ev: ev, i: i, x: x, side: side, lane: lanes[side].length - 1, left: left });
        }
      });
    }

    var topLanes = lanes.top.length;
    var bottomLanes = lanes.bottom.length;
    var plotH;
    if (pinned) {
      /* the pinned chart takes whatever is left of the screen under the
         header and rail — about 90vh, and taller than the strip ever was */
      var headEl = document.querySelector('.chart-head');
      var railEl = document.querySelector('.rail-row');
      var chrome = (headEl ? headEl.offsetHeight : 74) + (railEl ? railEl.offsetHeight : 30) + 46;
      var room = (pinStage.clientHeight || window.innerHeight) - chrome;
      plotH = Math.round(clamp(room - (topLanes + bottomLanes) * LANE - 64, 240, 780));
    } else if (EMBED) {
      /* whatever is left of the frame after the head, the rail and the way out */
      var eHead = document.querySelector('.chart-head');
      var eRail = document.querySelector('.rail-row');
      var eFoot = document.getElementById('embedFoot');
      /* the frame decides everything: take the head, the rail, the way out,
         the gaps and the 64px of axis room inside the chart off the top */
      var eChrome = (eHead ? eHead.offsetHeight : 54) + (eRail ? eRail.offsetHeight : 30) +
        (eFoot ? eFoot.offsetHeight : 26) + 34 + 64;
      plotH = Math.round(clamp((window.innerHeight || 460) - eChrome - 32, 120, 560));
    } else if (mobile) {
      plotH = 190;
    } else {
      plotH = Math.round(clamp(W * 0.3, 250, 350));
    }
    var plotTop = 16 + topLanes * LANE;
    var plotBottom = plotTop + plotH;
    var totalH = plotBottom + 40 + bottomLanes * LANE + 8;

    var yOf = function (p) {
      return plotBottom - ((Math.log10(Math.max(p, 0.05)) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * plotH;
    };

    var out = [];
    out.push('<svg class="chart-svg" viewBox="0 0 ' + totalW + ' ' + totalH + '" width="' + totalW + '" height="' + totalH + '" role="img" aria-label="' + esc(I18N.t('ui.chartAria', { n: EVENTS.length })) + '">');
    out.push('<defs>');
    out.push('<linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb066"/><stop offset="0.55" stop-color="#ff7a2f"/><stop offset="1" stop-color="#ff4d00"/></linearGradient>');
    out.push('<linearGradient id="areaFill" x1="0" y1="' + plotTop + '" x2="0" y2="' + plotBottom + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff6a1a" stop-opacity="0.24"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></linearGradient>');
    out.push('<clipPath id="plotClip"><rect x="0" y="' + plotTop + '" width="' + totalW + '" height="' + plotH + '"/></clipPath>');
    out.push('</defs>');

    /* the ledger's left margin */
    out.push('<line class="rule-v" x1="' + (padL - 12) + '" y1="' + plotTop + '" x2="' + (padL - 12) + '" y2="' + plotBottom + '"/>');

    /* horizontal price grid: repositioned whenever the scale refits */
    var gridLines = mobile ? 8 : 14;
    for (var gl = 0; gl < gridLines; gl++) {
      out.push('<line class="grid" data-grid="' + gl + '" x1="0" y1="0" x2="' + totalW + '" y2="0"/>');
    }

    /* month + year grid */
    var endYear = new Date(d1 * DAY).getUTCFullYear();
    for (var yr = 2014; yr <= endYear; yr++) {
      for (var m = 0; m < 12; m++) {
        var md = Math.floor(Date.UTC(yr, m, 1) / DAY);
        if (md < d0 || md > d1) continue;
        var mx = xOf(md);
        var jan = m === 0;
        out.push('<line class="grid grid-v' + (jan ? ' grid-y' : '') + '" x1="' + mx.toFixed(1) + '" y1="' + plotTop + '" x2="' + mx.toFixed(1) + '" y2="' + plotBottom + '"/>');
        if (jan) {
          out.push('<text class="axis year" x="' + (mx + 7).toFixed(1) + '" y="' + (plotBottom + 19) + '">' + yr + '</text>');
        } else if (!mobile && m % 3 === 0) {
          out.push('<text class="axis month" x="' + (mx + 5).toFixed(1) + '" y="' + (plotBottom + 19) + '">' + esc(I18N.t('ui.months.' + m)) + '</text>');
        }
      }
    }

    /* area + line */
    var line = '';
    for (var i2 = 0; i2 < series.length; i2++) {
      line += (i2 ? 'L' : 'M') + xOf(series[i2][0]).toFixed(1) + ',' + yOf(series[i2][1]).toFixed(1);
    }
    out.push('<g clip-path="url(#plotClip)"><g class="price-g" id="priceG">');
    out.push('<path d="' + line + 'L' + xOf(lastDay).toFixed(1) + ',' + plotBottom + 'L' + xOf(firstDay).toFixed(1) + ',' + plotBottom + 'Z" fill="url(#areaFill)"/>');
    out.push('<path class="price-line" d="' + line + '"/>');
    out.push('</g></g>');

    /* leader lines */
    placements.forEach(function (b) {
      var top = b.side === 'top' ? plotTop - 14 - BH - b.lane * LANE : plotBottom + 46 + b.lane * LANE;
      var edgeY = b.side === 'top' ? top + BH : top;
      var dotY = yOf(b.ev.dotPrice);
      var anchorX = clamp(b.x, b.left + 22, b.left + BW - 22);
      var elbow = dotY + (b.side === 'top' ? -14 : 14);
      out.push('<path class="leader cat-' + b.ev.cat + '" data-leader="' + b.i + '" d="M' + b.x.toFixed(1) + ',' + dotY.toFixed(1) + ' L' + b.x.toFixed(1) + ',' + elbow.toFixed(1) + ' L' + anchorX.toFixed(1) + ',' + edgeY.toFixed(1) + '"/>');
    });

    /* event dots */
    EVENTS.forEach(function (ev, i) {
      out.push('<circle class="dot cat-' + ev.cat + '" data-dot="' + i + '" cx="' + xOf(ev.pos).toFixed(1) + '" cy="' + yOf(ev.dotPrice).toFixed(1) + '" r="' + (mobile ? 3.6 : 4.4) + '"><title>' + esc(fmtDate(ev.day) + ' \u2014 ' + evTitle(i)) + '</title></circle>');
      /* a fingertip is bigger than a 4px dot */
      if (mobile) {
        out.push('<circle class="dot-hit" data-dot="' + i + '" cx="' + xOf(ev.pos).toFixed(1) + '" cy="' + yOf(ev.dotPrice).toFixed(1) + '" r="16"/>');
      }
    });

    /* live marker at the last close */
    var lx = xOf(lastDay), ly = yOf(lastPrice);
    out.push('<circle class="live-halo" cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="8"/>');
    out.push('<circle class="live-core" cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="3.6"/>');
    out.push('<text class="axis live-label" x="' + (lx - 12).toFixed(1) + '" y="' + (ly - 13).toFixed(1) + '" text-anchor="end">' + esc(I18N.t('ui.today')) + '</text>');

    out.push('<g class="cross" id="cross" aria-hidden="true"><line class="cross-line" x1="0" y1="' + plotTop + '" x2="0" y2="' + plotBottom + '"/><circle class="cross-dot" r="3.6"/></g>');
    out.push('</svg>');

    /* bubbles */
    placements.forEach(function (b) {
      var top = b.side === 'top' ? plotTop - 14 - BH - b.lane * LANE : plotBottom + 46 + b.lane * LANE;
      var anchorX = clamp(b.x, b.left + 22, b.left + BW - 22);
      var active = b.i === state.selected ? ' is-active' : '';
      out.push(
        '<button type="button" class="bubble side-' + b.side + ' cat-' + b.ev.cat + active + '"' +
        ' data-i="' + b.i + '"' +
        ' style="left:' + b.left.toFixed(1) + 'px;top:' + top + 'px;width:' + BW + 'px"' +
        ' aria-label="' + esc(fmtDate(b.ev.day) + ': ' + evTitle(b.i)) + '">' +
        '<span class="b-meta"><i></i>' + esc(fmtDate(b.ev.day)) + '</span>' +
        '<span class="b-title">' + esc(evTitle(b.i)) + '</span>' +
        '</button>'
      );
    });

    out.push('<div class="tip" id="tip" role="status"></div>');

    var canvas = document.createElement('div');
    canvas.className = 'canvas';
    canvas.style.width = totalW + 'px';
    canvas.style.height = totalH + 'px';
    canvas.innerHTML = out.join('');
    stage.appendChild(canvas);
    stage.style.height = (totalH + (pinned ? 0 : 12)) + 'px';
    edgeR.style.height = totalH + 'px';
    yaxis.style.height = totalH + 'px';

    var dotsArr = Array.prototype.map.call(canvas.querySelectorAll('[data-dot]'), function (el) {
      return { el: el, price: EVENTS[+el.dataset.dot].dotPrice };
    });

    var leadersArr = placements.map(function (b) {
      var bTop = b.side === 'top' ? plotTop - 14 - BH - b.lane * LANE : plotBottom + 46 + b.lane * LANE;
      return {
        el: canvas.querySelector('[data-leader="' + b.i + '"]'),
        x: b.x,
        side: b.side,
        edgeY: b.side === 'top' ? bTop + BH : bTop,
        anchorX: clamp(b.x, b.left + 22, b.left + BW - 22),
        price: b.ev.dotPrice
      };
    });

    return {
      mobile: mobile,
      pinned: pinned,
      travel: 0,
      bubbles: placements.map(function (b) { return { i: b.i, left: b.left, w: BW }; }),
      eventX: EVENTS.map(function (ev, i) { return { i: i, x: xOf(ev.pos) }; }),
      W: W,
      padL: padL,
      padR: padR,
      ppd: ppd,
      d0: d0,
      d1: d1,
      totalW: totalW,
      totalH: totalH,
      plotTop: plotTop,
      plotBottom: plotBottom,
      plotH: plotH,
      logMax: LOG_MAX,
      logMin: LOG_MIN,
      tLogMax: LOG_MAX,
      tLogMin: LOG_MIN,
      priceG: canvas.querySelector('#priceG'),
      grad: canvas.querySelector('#areaFill'),
      gridH: canvas.querySelectorAll('[data-grid]'),
      dots: dotsArr,
      leaders: leadersArr,
      live: {
        halo: canvas.querySelector('.live-halo'),
        core: canvas.querySelector('.live-core'),
        label: canvas.querySelector('.live-label'),
        price: lastPrice
      },
      xOf: xOf,
      yOf: function (p) { return yNow(p); },
      cross: stage.querySelector('#cross'),
      crossLine: stage.querySelector('.cross-line'),
      crossDot: stage.querySelector('.cross-dot'),
      tip: stage.querySelector('#tip')
    };
  }

  function yNow(p) {
    if (!view) return 0;
    var k = view.plotH / (view.logMax - view.logMin);
    return view.plotTop + (view.logMax - Math.log10(Math.max(p, 0.05))) * k;
  }

  /* The height scale follows what is on screen. The price is already linear in
     log price, so refitting the window is a single transform on the price group. */

  function applyScale() {
    var v = view;
    if (!v || !v.priceG) return;

    var k0 = v.plotH / (LOG_MAX - LOG_MIN);
    var k = v.plotH / (v.logMax - v.logMin);
    var sy = k / k0;
    var ty = v.plotTop * (1 - sy) + (v.logMax - LOG_MAX) * k;
    v.priceG.setAttribute('transform', 'translate(0 ' + ty.toFixed(2) + ') scale(1 ' + sy.toFixed(4) + ')');

    /* keep the area fade pinned to the visible plot, not the old one */
    if (v.grad) {
      v.grad.setAttribute('y1', ((v.plotTop - ty) / sy).toFixed(1));
      v.grad.setAttribute('y2', ((v.plotBottom - ty) / sy).toFixed(1));
    }

    var yp = function (p) {
      return v.plotTop + (v.logMax - Math.log10(Math.max(p, 0.05))) * k;
    };

    v.dots.forEach(function (d) {
      var cy = yp(d.price);
      d.el.setAttribute('cy', cy.toFixed(1));
      d.el.style.opacity = cy < v.plotTop - 4 || cy > v.plotBottom + 4 ? '0' : '';
    });

    v.leaders.forEach(function (L) {
      var dotY = yp(L.price);
      var elbow = dotY + (L.side === 'top' ? -14 : 14);
      L.el.setAttribute('d',
        'M' + L.x.toFixed(1) + ',' + dotY.toFixed(1) +
        ' L' + L.x.toFixed(1) + ',' + elbow.toFixed(1) +
        ' L' + L.anchorX.toFixed(1) + ',' + L.edgeY.toFixed(1));
    });

    if (v.live) {
      var ly = yp(v.live.price);
      var liveOff = ly < v.plotTop - 4 || ly > v.plotBottom + 4;
      v.live.halo.setAttribute('cy', ly.toFixed(1));
      v.live.core.setAttribute('cy', ly.toFixed(1));
      v.live.label.setAttribute('y', (ly - 13).toFixed(1));
      v.live.halo.style.display = liveOff ? 'none' : '';
      v.live.core.style.display = liveOff ? 'none' : '';
      v.live.label.style.display = liveOff ? 'none' : '';
    }

    var ticks = [];
    var minGap = v.mobile ? 40 : 42;
    for (var i = 0; i < TICK_POOL.length; i++) {
      var val = TICK_POOL[i];
      var lg = Math.log10(val);
      if (lg <= v.logMin + 0.03 || lg >= v.logMax - 0.03) continue;
      var y = v.plotTop + (v.logMax - lg) * k;
      if (ticks.length && ticks[ticks.length - 1].y - y < minGap) continue;
      ticks.push({ v: val, y: y });
    }

    var html = '';
    for (var t = 0; t < ticks.length; t++) {
      var tv = ticks[t].v;
      var label = tv >= 100 ? '$' + Math.round(tv) : (tv >= 1 ? '$' + Math.round(tv * 10) / 10 : '$' + tv.toFixed(2));
      html += '<span style="top:' + ticks[t].y.toFixed(1) + 'px">' + label + '</span>';
    }
    yaxis.innerHTML = html;

    for (var gi = 0; gi < v.gridH.length; gi++) {
      var lineEl = v.gridH[gi];
      if (gi < ticks.length) {
        lineEl.setAttribute('y1', ticks[gi].y.toFixed(1));
        lineEl.setAttribute('y2', ticks[gi].y.toFixed(1));
        lineEl.style.display = '';
      } else {
        lineEl.style.display = 'none';
      }
    }
  }

  function targetLogRange(v) {
    var left = v.d0 + (stage.scrollLeft - v.padL) / v.ppd;
    var right = left + stage.clientWidth / v.ppd;
    var lo = Infinity, hi = -Infinity;
    for (var i = 0; i < series.length; i++) {
      var day = series[i][0];
      if (day < left || day > right) continue;
      if (series[i][1] < lo) lo = series[i][1];
      if (series[i][1] > hi) hi = series[i][1];
    }
    if (!isFinite(lo)) return { logMin: LOG_MIN, logMax: LOG_MAX };

    var a = Math.log10(lo), b = Math.log10(hi);
    var pad = Math.max(0.06, (b - a) * 0.14);
    a -= pad;
    b += pad;

    var minSpan = v.mobile ? 0.6 : 0.55;
    if (b - a < minSpan) {
      var mid = (a + b) / 2;
      a = mid - minSpan / 2;
      b = mid + minSpan / 2;
    }
    if (a < LOG_MIN) { b += LOG_MIN - a; a = LOG_MIN; }
    if (b > LOG_MAX) { a -= b - LOG_MAX; b = LOG_MAX; }
    return { logMin: Math.max(LOG_MIN, a), logMax: Math.min(LOG_MAX, b) };
  }

  var scaleRaf = null;

  function updateScale() {
    if (!view) return;
    var t = targetLogRange(view);
    if (Math.abs(t.logMax - view.tLogMax) < 0.005 && Math.abs(t.logMin - view.tLogMin) < 0.005) return;
    view.tLogMax = t.logMax;
    view.tLogMin = t.logMin;
    if (!scaleRaf) scaleRaf = requestAnimationFrame(stepScale);
  }

  function stepScale() {
    scaleRaf = null;
    if (!view) return;
    view.logMax += (view.tLogMax - view.logMax) * 0.25;
    view.logMin += (view.tLogMin - view.logMin) * 0.25;
    if (Math.abs(view.tLogMax - view.logMax) < 0.004) view.logMax = view.tLogMax;
    if (Math.abs(view.tLogMin - view.logMin) < 0.004) view.logMin = view.tLogMin;
    applyScale();
    if (view.logMax !== view.tLogMax || view.logMin !== view.tLogMin) {
      scaleRaf = requestAnimationFrame(stepScale);
    }
  }

  /* ------------------------------------------------------------------ *
   *  Reveal on scroll
   * ------------------------------------------------------------------ */

  function revealEvent(i, on) {
    var els = stage.querySelectorAll('[data-dot="' + i + '"], [data-leader="' + i + '"], .bubble[data-i="' + i + '"]');
    Array.prototype.forEach.call(els, function (el) { el.classList.toggle('is-in', on); });
  }

  /* Events fade in as the timeline reaches them, from page scroll, drag or
     arrow keys. Recomputed from the offset so a fast scrub never leaves one behind. */

  function updateReveals() {
    if (!view) return;
    var hi = stage.scrollLeft + stage.clientWidth + 150;

    /* anything the line has already reached stays lit, so a fast flick
       cannot leave a dot behind in the middle of the story */
    function maybe(i, x) {
      if (revealed[i]) return;
      if (x < hi) {
        revealed[i] = true;
        revealEvent(i, true);
      }
    }

    view.bubbles.forEach(function (b) { maybe(b.i, b.left + b.w / 2); });
    view.eventX.forEach(function (ev) { maybe(ev.i, ev.x); });

    /* a note the timeline has already passed does not cling to the left edge */
    view.bubbles.forEach(function (b) {
      var el = stage.querySelector('.bubble[data-i="' + b.i + '"]');
      if (el) el.style.visibility = b.left + b.w < stage.scrollLeft + 4 ? 'hidden' : '';
    });
  }

  /* ------------------------------------------------------------------ *
   *  Pinned section: vertical scroll drives the timeline sideways
   * ------------------------------------------------------------------ */

  function setPinGeometry() {
    if (!view) return;
    if (!view.pinned) {
      /* coming back from a pinned desktop layout must not leave its screen-height
         stage behind on a phone */
      pin.style.height = '';
      pinStage.style.height = '';
      view.travel = 0;
      return;
    }
    var maxScroll = Math.max(0, stage.scrollWidth - stage.clientWidth);
    /* roughly three chart pixels per page pixel: twelve years in a few screens */
    var travel = Math.round(clamp(maxScroll / 3, window.innerHeight * 2.2, window.innerHeight * 6));
    view.travel = travel;
    pin.style.height = (window.innerHeight + travel) + 'px';
    pinStage.style.height = window.innerHeight + 'px';
  }

  function pinProgress() {
    if (!view || !view.pinned || !view.travel) return 0;
    return clamp(-pin.getBoundingClientRect().top / view.travel, 0, 1);
  }

  function updatePin() {
    if (!view || !view.pinned || !view.travel) return;
    var p = pinProgress();
    var maxScroll = Math.max(0, stage.scrollWidth - stage.clientWidth);
    var target = Math.round(p * maxScroll);
    if (Math.abs(stage.scrollLeft - target) > 1) stage.scrollLeft = target;
    if (p > 0.015 && !hasScrolled) {
      hasScrolled = true;
      if (scrollNote) scrollNote.classList.add('is-gone');
    }
  }

  /* ------------------------------------------------------------------ *
   *  Scroll rail, edges
   * ------------------------------------------------------------------ */

  function updateRail() {
    if (!view) return;
    var sw = stage.scrollWidth || 1;
    var cw = stage.clientWidth;
    var widthPct = Math.min(100, (cw / sw) * 100);
    railWin.style.width = widthPct.toFixed(3) + '%';
    railWin.style.left = Math.min(100 - widthPct, (stage.scrollLeft / sw) * 100).toFixed(3) + '%';
  }

  /* the twelve-year strip under the chart: the whole line, the years, the events,
     and a bracket for the window you are looking at */
  var ghostYear = null;

  function buildRailMap() {
    if (!view || !rail) return;
    var rw = Math.round(rail.clientWidth || 0);
    var rh = Math.round(rail.clientHeight || 0);
    if (!rw || !rh) return;

    var top = 2;
    var padB = 13;
    var h = Math.max(8, rh - top - padB);
    var d0 = firstDay, d1 = lastDay + 12;
    var xOfDay = function (d) { return clamp((d - d0) / (d1 - d0), 0, 1) * rw; };
    var yOfP = function (p) {
      var t = (Math.log10(Math.max(p, 0.05)) - LOG_MIN) / (LOG_MAX - LOG_MIN);
      return top + h - t * h;
    };

    var path = '';
    for (var i = 0; i < series.length; i += 3) {
      path += (path ? 'L' : 'M') + xOfDay(series[i][0]).toFixed(1) + ',' + yOfP(series[i][1]).toFixed(1);
    }
    var base = top + h;
    var area = path + 'L' + xOfDay(lastDay).toFixed(1) + ',' + base + 'L0,' + base + 'Z';

    var p = [];
    p.push('<svg class="rail-map" width="' + rw + '" height="' + rh + '" viewBox="0 0 ' + rw + ' ' + rh + '" aria-hidden="true">');
    p.push('<line class="rail-base" x1="0" y1="' + (base + 0.5) + '" x2="' + rw + '" y2="' + (base + 0.5) + '"/>');
    p.push('<path class="rail-area" d="' + area + '"/>');
    p.push('<path class="rail-line" d="' + path + '"/>');
    EVENTS.forEach(function (ev) {
      var x = xOfDay(ev.pos).toFixed(1);
      p.push('<line class="rail-ev" x1="' + x + '" y1="' + base + '" x2="' + x + '" y2="' + (base + 4) + '"/>');
    });
    for (var yr = 2014; yr <= 2026; yr++) {
      if (yr % 3 !== 0 && yr !== 2014 && yr !== 2026) continue;
      var xd = xOfDay(dayOf(yr + '-01-01'));
      if (xd < 5 || xd > rw - 5) continue;
      p.push('<text class="rail-year" x="' + xd.toFixed(1) + '" y="' + (rh - 3) + '">' + yr + '</text>');
    }
    p.push('</svg>');
    rail.innerHTML = p.join('');
    rail.appendChild(railWin);
  }

  function updateGhostYear() {
    if (!view || !yearGhost) return;
    var centre = view.d0 + (stage.scrollLeft + stage.clientWidth / 2 - view.padL) / view.ppd;
    var yr = new Date(centre * DAY).getUTCFullYear();
    if (yr !== ghostYear) {
      ghostYear = yr;
      yearGhost.textContent = String(yr);
    }
  }

  /* clicking the strip jumps the timeline to that point */
  rail.addEventListener('click', function (e) {
    if (!view) return;
    var r = rail.getBoundingClientRect();
    var f = clamp((e.clientX - r.left) / r.width, 0, 1);
    var maxScroll = Math.max(0, stage.scrollWidth - stage.clientWidth);
    if (view.pinned && view.travel) {
      window.scrollTo({
        top: window.scrollY + pin.getBoundingClientRect().top + f * view.travel,
        behavior: 'smooth'
      });
    } else {
      stage.scrollTo({ left: f * maxScroll, behavior: 'smooth' });
    }
  });

  rail.addEventListener('keydown', function (e) {
    if (!view || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    var step = (e.key === 'ArrowLeft' ? -1 : 1) * (view.pinned && view.travel ? view.travel / 24 : stage.clientWidth * 0.5);
    if (view.pinned && view.travel) window.scrollBy({ top: step, behavior: 'smooth' });
    else stage.scrollBy({ left: step, behavior: 'smooth' });
  });

  function updateEdges() {
    var max = stage.scrollWidth - stage.clientWidth;
    edgeR.classList.toggle('is-off', stage.scrollLeft >= max - 4);
    rail.classList.toggle('is-off', max <= 4);
  }

  var scrollRaf = null;
  stage.addEventListener('scroll', function () {
    if (!hasScrolled && stage.scrollLeft > 10) {
      hasScrolled = true;
      if (scrollNote) scrollNote.classList.add('is-gone');
    }
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(function () {
      scrollRaf = null;
      updateRail();
      updateEdges();
      updateReveals();
      updateScale();
      updateGhostYear();
    });
  }, { passive: true });

  /* while the chart holds the screen, page scroll is what moves the timeline */
  var pageRaf = null;
  window.addEventListener('scroll', function () {
    if (pageRaf) return;
    pageRaf = requestAnimationFrame(function () {
      pageRaf = null;
      updatePin();
      updateGhostYear();
    });
  }, { passive: true });

  /* ------------------------------------------------------------------ *
   *  Reader + selection
   * ------------------------------------------------------------------ */

  function paintSelection() {
    var i = state.selected;
    Array.prototype.forEach.call(document.querySelectorAll('.bubble'), function (el) {
      el.classList.toggle('is-active', +el.dataset.i === i);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-dot]'), function (el) {
      el.classList.toggle('is-active', +el.dataset.dot === i);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-leader]'), function (el) {
      el.classList.toggle('is-active', +el.dataset.leader === i);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.event-card'), function (el) {
      el.classList.toggle('is-active', el.id === 'card-' + i);
    });
  }

  function renderReader() {
    var ev = EVENTS[state.selected];
    rChip.className = 'chip cat-' + ev.cat;
    rChip.textContent = catLabel(ev.cat);
    rDate.textContent = fmtDate(ev.day);
    rDate.setAttribute('datetime', ev.date);
    rPrice.textContent = ev.price == null ? I18N.t('ui.beforeFirst') : I18N.t('ui.priceThatDay', { price: money(ev.price) });
    rTitle.textContent = evTitle(state.selected);
    rBody.textContent = evBody(state.selected);
    rCount.textContent = (state.selected + 1) + ' / ' + EVENTS.length;

    pcChip.className = 'chip cat-' + ev.cat;
    pcChip.textContent = catLabel(ev.cat);
    pcDate.textContent = fmtDate(ev.day);
    pcTitle.textContent = evTitle(state.selected);
    pcBody.textContent = evBody(state.selected);
  }

  function showPinCard() {
    /* inside a frame the card stands in for the reader below the chart */
    if (pinCard && view && (!view.mobile || EMBED)) pinCard.classList.add('is-on');
  }

  function select(i) {
    state.selected = ((i % EVENTS.length) + EVENTS.length) % EVENTS.length;
    renderReader();
    paintSelection();
  }

  function revealSelected() {
    var i = state.selected;
    revealEvent(i, true);
    var el = stage.querySelector('.bubble[data-i="' + i + '"]') || stage.querySelector('[data-dot="' + i + '"]');
    if (!el) return;
    var left, width;
    if (el.classList.contains('bubble')) {
      left = parseFloat(el.style.left);
      width = parseFloat(el.style.width);
    } else {
      left = parseFloat(el.getAttribute('cx')) - 20;
      width = 40;
    }
    var maxScroll = Math.max(1, stage.scrollWidth - stage.clientWidth);
    var target = clamp(left + width / 2 - stage.clientWidth / 2, 0, maxScroll);
    var pinRect = pin.getBoundingClientRect();
    var chartOnScreen = pinRect.top <= 0 && pinRect.bottom >= window.innerHeight * 0.65;
    if (view && view.pinned && view.travel && chartOnScreen) {
      window.scrollTo({
        top: window.scrollY + pinRect.top + (target / maxScroll) * view.travel,
        behavior: 'smooth'
      });
    } else {
      stage.scrollTo({ left: target, behavior: 'smooth' });
    }
  }

  /* ------------------------------------------------------------------ *
   *  Live price
   * ------------------------------------------------------------------ */

  var LIVE_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=monero&vs_currencies=usd&include_24hr_change=true';

  function paintLive(ok) {
    var live = state.live;
    state.liveOk = !!(ok && live);
    if (state.liveOk) {
      livePriceEl.textContent = money(live.price);
      liveChangeEl.textContent = I18N.t('ui.change24h', {
        change: (live.change >= 0 ? '+' : '') + live.change.toFixed(2)
      });
      liveChangeEl.className = 't-change ' + (live.change >= 0 ? 'up' : 'down');
      liveStampEl.textContent = I18N.t('ui.liveStamp', { time: live.at.toISOString().slice(11, 16) });
      liveDot.className = 'pulse is-live';
    } else {
      livePriceEl.textContent = money(lastPrice);
      liveChangeEl.textContent = '';
      liveChangeEl.className = 't-change';
      liveStampEl.textContent = I18N.t('ui.liveOffline', { date: fmtDate(lastDay) });
      liveDot.className = 'pulse is-offline';
    }
    paintStats();
  }

  function paintStats() {
    var ath = series[0], atl = series[0];
    for (var i = 1; i < series.length; i++) {
      if (series[i][1] > ath[1]) ath = series[i];
      if (series[i][1] < atl[1]) atl = series[i];
    }
    statAth.textContent = money(ath[1]) + ' \u00b7 ' + fmtDate(ath[0]);
    statAtl.textContent = money(atl[1]) + ' \u00b7 ' + fmtDate(atl[0]);
    var now = state.live && state.live.price ? state.live.price : lastPrice;
    statMult.textContent = '\u00d7' + Math.round(now / firstPrice()).toLocaleString('en-US');
  }

  function pullLive() {
    if (!window.fetch) { paintLive(false); return; }
    fetch(LIVE_URL, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var m = data && data.monero;
        if (!m || typeof m.usd !== 'number') throw new Error('bad payload');
        state.live = { price: m.usd, change: typeof m.usd_24h_change === 'number' ? m.usd_24h_change : 0, at: new Date() };
        paintLive(true);
      })
      .catch(function () { paintLive(false); });
  }

  /* ------------------------------------------------------------------ *
   *  Interactions
   * ------------------------------------------------------------------ */

  function setHot(i, on) {
    Array.prototype.forEach.call(stage.querySelectorAll('[data-dot="' + i + '"], [data-leader="' + i + '"]'), function (el) {
      el.classList.toggle('is-hot', on);
    });
  }

  function hideCross() {
    if (!view || !view.cross) return;
    view.cross.classList.remove('is-on');
    if (view.tip) view.tip.classList.remove('is-on');
  }

  stage.addEventListener('pointerdown', function (e) {
    /* touch is left to the browser: native panning is smoother than a drag shim,
       and it keeps vertical page scroll working when you swipe up or down */
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (e.button !== 0 || (e.target.closest && e.target.closest('.bubble'))) return;
    drag.active = true;
    drag.moved = false;
    drag.startX = e.clientX;
    drag.startScroll = view && view.pinned ? window.scrollY : stage.scrollLeft;
    drag.pinned = !!(view && view.pinned);
    stage.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', function (e) {
    if (!drag.active) return;
    var dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 4) drag.moved = true;
    if (!drag.moved) return;
    if (drag.pinned) window.scrollTo(0, Math.max(0, drag.startScroll - dx));
    else stage.scrollLeft = drag.startScroll - dx;
  });

  window.addEventListener('pointerup', function () {
    if (!drag.active) return;
    drag.active = false;
    stage.classList.remove('is-dragging');
  });

  stage.addEventListener('pointermove', function (e) {
    if (!view || view.mobile || !view.cross || drag.moved) return;
    var r = stage.getBoundingClientRect();
    var px = e.clientX - r.left + stage.scrollLeft;
    var py = e.clientY - r.top;
    if (px < view.padL || px > view.totalW - view.padR || py < view.plotTop || py > view.plotBottom) {
      hideCross();
      return;
    }
    var day = Math.round(view.d0 + (px - view.padL) / view.ppd);
    var price = priceAt(day);
    if (price == null) { hideCross(); return; }

    var cx = view.xOf(day), cy = view.yOf(price);
    view.cross.classList.add('is-on');
    view.crossLine.setAttribute('x1', cx);
    view.crossLine.setAttribute('x2', cx);
    view.crossDot.setAttribute('cx', cx);
    view.crossDot.setAttribute('cy', cy);
    view.tip.textContent = fmtDate(day) + '  \u00b7  ' + money(price);
    view.tip.style.left = cx + 'px';
    view.tip.style.top = cy + 'px';
    view.tip.classList.add('is-on');
  });

  stage.addEventListener('pointerleave', hideCross);

  stage.addEventListener('pointerover', function (e) {
    var b = e.target.closest ? e.target.closest('.bubble') : null;
    if (b) setHot(+b.dataset.i, true);
  });

  stage.addEventListener('pointerout', function (e) {
    var b = e.target.closest ? e.target.closest('.bubble') : null;
    if (b) setHot(+b.dataset.i, false);
  });

  stage.addEventListener('click', function (e) {
    if (drag.moved) { drag.moved = false; return; }

    var b = e.target.closest ? e.target.closest('.bubble') : null;
    if (b) { select(+b.dataset.i); showPinCard(); return; }

    var d = e.target.closest ? e.target.closest('[data-dot]') : null;
    if (d) {
      select(+d.dataset.dot);
      showPinCard();
      if (!EMBED && chartWrap.classList.contains('is-mobile') && readerEl) {
        readerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  stage.addEventListener('keydown', function (e) {
    var pinned = !!(view && view.pinned);
    var step = Math.max(120, stage.clientWidth * 0.35);
    var pageStep = window.innerHeight * 0.55;
    if (e.key === 'ArrowRight') {
      if (pinned) window.scrollBy({ top: pageStep, behavior: 'smooth' });
      else stage.scrollLeft += step;
      e.preventDefault();
    }
    if (e.key === 'ArrowLeft') {
      if (pinned) window.scrollBy({ top: -pageStep, behavior: 'smooth' });
      else stage.scrollLeft -= step;
      e.preventDefault();
    }
    if (e.key === 'Home') {
      if (pinned) window.scrollTo({ top: window.scrollY + pin.getBoundingClientRect().top, behavior: 'smooth' });
      else stage.scrollTo({ left: 0, behavior: 'smooth' });
      e.preventDefault();
    }
    if (e.key === 'End') {
      if (pinned) window.scrollTo({ top: window.scrollY + pin.getBoundingClientRect().top + (view.travel || 0), behavior: 'smooth' });
      else stage.scrollTo({ left: stage.scrollWidth, behavior: 'smooth' });
      e.preventDefault();
    }
  });

  rPrev.addEventListener('click', function () { select(state.selected - 1); revealSelected(); });
  rNext.addEventListener('click', function () { select(state.selected + 1); revealSelected(); });

  if (pcClose) {
    pcClose.addEventListener('click', function () { pinCard.classList.remove('is-on'); });
  }

  window.addEventListener('keydown', function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' && e.altKey) { select(state.selected + 1); revealSelected(); }
    if (e.key === 'ArrowLeft' && e.altKey) { select(state.selected - 1); revealSelected(); }
  });

  /* ------------------------------------------------------------------ *
   *  Mobile list
   * ------------------------------------------------------------------ */

  function renderList() {
    listHost.innerHTML = EVENTS.map(function (ev, i) {
      return '<article class="event-card cat-' + ev.cat + (i === state.selected ? ' is-active' : '') + '" id="card-' + i + '">' +
        '<span class="node" aria-hidden="true"></span>' +
        '<div>' +
          '<p class="ev-meta"><span class="chip">' + catLabel(ev.cat) + '</span>' +
          '<time datetime="' + ev.date + '">' + fmtDate(ev.day) + '</time>' +
          (ev.price == null ? '' : '<span class="ev-price">' + money(ev.price) + '</span>') +
          '</p>' +
          '<h3>' + esc(evTitle(i)) + '</h3>' +
          '<p>' + esc(evBody(i)) + '</p>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  renderList();

  listHost.addEventListener('click', function (e) {
    var card = e.target.closest ? e.target.closest('.event-card') : null;
    if (!card) return;
    select(+card.id.slice(5));
  });

  /* ------------------------------------------------------------------ *
   *  Boot
   * ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------ *
   *  The wire: Monero headlines collected after this timeline ends
   * ------------------------------------------------------------------ */

  var wireEl = document.getElementById('wire');
  var wireList = document.getElementById('wireList');
  var wireOffline = false; /* a static mirror of the page has no /api/wire */

  function renderWire(items) {
    if (!wireEl || !wireList) return;
    if (wireOffline) { wireEl.hidden = true; return; }
    state.wire = items || [];

    if (!state.wire.length) {
      wireList.innerHTML = '<li class="wire-empty">' + esc(I18N.t('ui.wireEmpty')) + '</li>';
      wireEl.hidden = false;
      return;
    }

    wireList.innerHTML = state.wire.map(function (it) {
      var day = Math.floor((it.date || Date.now()) / DAY);
      return '<li>' +
        '<span class="wire-when">' + esc(fmtDate(day)) + '</span>' +
        '<a class="wire-link" href="' + esc(it.link) + '" target="_blank" rel="noopener noreferrer">' + esc(it.title) + '</a>' +
        '<span class="wire-src">' + esc(it.source || '') + '</span>' +
      '</li>';
    }).join('');

    wireEl.hidden = false;
  }

  function loadWire() {
    if (!window.fetch) return;
    fetch('/api/wire', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) { renderWire((data && data.items) || []); })
      .catch(function () { wireOffline = true; renderWire([]); });
  }

  /* Switching language re-renders every piece of generated copy, keeping the
     reader on the same event and the chart on the same day. */
  I18N.onChange(function () {
    renderList();
    renderReader();
    draw();
    paintLive(!!state.liveOk);
    if (state.wire) renderWire(state.wire);
  });

  renderReader();
  draw();
  paintLive(false);
  pullLive();
  setInterval(pullLive, 60000);
  loadWire();
  pullTail();
  setInterval(pullTail, TAIL_EVERY);

  var resizeTimer = null;
  var lastWidth = Math.round(chartWrap.clientWidth);
  var lastHeight = window.innerHeight;

  window.addEventListener('resize', function () {
    if (Math.abs(window.innerHeight - lastHeight) < 80) {
      if (view && view.pinned) { setPinGeometry(); updatePin(); }
      return;
    }
    lastHeight = window.innerHeight;
    if (view && view.pinned) draw();
  });

  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      // only a width change needs a rebuild; taller reader text must not wipe the chart
      if (Math.round(chartWrap.clientWidth) === lastWidth) return;
      if (resizeTimer) cancelAnimationFrame(resizeTimer);
      resizeTimer = requestAnimationFrame(function () {
        lastWidth = Math.round(chartWrap.clientWidth);
        draw();
      });
    }).observe(chartWrap);
  } else {
    window.addEventListener('resize', draw);
  }

  /* ------------------------------------------------------------------ *
   *  Share: copy the page link. Paste it anywhere and the preview card
   *  (og-image.png) comes along with it.
   * ------------------------------------------------------------------ */

  var shareBtn = document.getElementById('shareBtn');
  var shareLabel = document.getElementById('shareLabel');

  /* Prefer the canonical address, but never send someone to a different host
     than the one they are reading (local previews and the like). */
  function pageBase() {
    var base = location.origin + location.pathname;
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && canonical.href) {
      try {
        if (new URL(canonical.href).origin === location.origin) base = canonical.href;
      } catch (e) { /* keep the address we are on */ }
    }
    return base;
  }

  function withLang(url, code) {
    if (!code || code === 'en') return url;
    return url + (url.indexOf('?') < 0 ? '?' : '&') + 'lang=' + code;
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'));
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  if (shareBtn && shareLabel) {
    var shareTimer = null;

    /* The copied link carries the language, so the crawler that unfurls it asks
       the Worker for that language's card: /?lang=es -> og-image-es.png. */
    function shareUrlNow() { return withLang(pageBase(), I18N.code); }

    function settle(done) {
      shareBtn.classList.toggle('is-done', done);
      shareLabel.textContent = I18N.t(done ? 'ui.shareCopied' : 'ui.shareLabel');
      if (shareTimer) clearTimeout(shareTimer);
      if (done) {
        shareTimer = setTimeout(function () {
          shareBtn.classList.remove('is-done');
          shareLabel.textContent = I18N.t('ui.shareLabel');
        }, 2400);
      }
    }

    shareBtn.addEventListener('click', function () {
      var url = shareUrlNow();
      copyText(url).then(function () {
        settle(true);
      }).catch(function () {
        settle(false);
        window.prompt(I18N.t('ui.shareTitle'), url);
      });
    });

    /* A language switch rewrites the label, so drop the "copied" state with it. */
    I18N.onChange(function () {
      if (shareTimer) { clearTimeout(shareTimer); shareTimer = null; }
      shareBtn.classList.remove('is-done');
      shareLabel.textContent = I18N.t('ui.shareLabel');
    });
  }

  /* ------------------------------------------------------------------ *
   *  Embed: the chart as an iframe anyone can paste into their own site
   * ------------------------------------------------------------------ */

  var embedPreview = document.getElementById('embedPreview');
  var embedCodeEl = document.getElementById('embedCode');
  var embedUrlEl = document.getElementById('embedUrl');
  var embedCopyBtn = document.getElementById('embedCopyBtn');
  var embedCopyText = document.getElementById('embedCopyText');
  var embedLinkBtn = document.getElementById('embedLinkBtn');
  var embedLinkText = document.getElementById('embedLinkText');
  var embedFootLink = document.getElementById('embedFootLink');

  if (!EMBED && embedCodeEl) {
    var embedTimer = null;

    /* the frame is this page with ?embed=1, in the language the reader uses */
    function embedSrc(code) {
      var url = pageBase();
      var query = 'embed=1' + (code && code !== 'en' ? '&lang=' + code : '');
      return url + (url.indexOf('?') < 0 ? '?' : '&') + query;
    }

    function embedMarkup() {
      return '<iframe src="' + embedSrc(I18N.code) + '" width="100%" height="420"' +
        ' style="border:0" loading="lazy" title="' + esc(I18N.t('ui.stageAria')) + '"></iframe>';
    }

    function settleEmbed(btn, label, key, ok, text) {
      btn.classList.toggle('is-done', !!ok);
      label.textContent = I18N.t(ok ? 'ui.embedCopied' : key);
      if (embedTimer) clearTimeout(embedTimer);
      if (ok) {
        embedTimer = setTimeout(function () {
          btn.classList.remove('is-done');
          label.textContent = I18N.t(key);
        }, 2400);
      } else {
        window.prompt(I18N.t(key), text);
      }
    }

    function paintEmbed() {
      embedCodeEl.textContent = embedMarkup();
      if (embedUrlEl) embedUrlEl.textContent = withLang(pageBase(), I18N.code);
      if (embedPreview) embedPreview.setAttribute('src', embedSrc(I18N.code));
      if (embedFootLink) embedFootLink.href = withLang(pageBase(), I18N.code);
      embedCopyText.textContent = I18N.t('ui.embedCopy');
      embedLinkText.textContent = I18N.t('ui.embedCopyLink');
    }

    if (embedCopyBtn) {
      embedCopyBtn.addEventListener('click', function () {
        var code = embedMarkup();
        copyText(code).then(function () {
          settleEmbed(embedCopyBtn, embedCopyText, 'ui.embedCopy', true, code);
        }).catch(function () {
          settleEmbed(embedCopyBtn, embedCopyText, 'ui.embedCopy', false, code);
        });
      });
    }

    if (embedLinkBtn) {
      embedLinkBtn.addEventListener('click', function () {
        var url = withLang(pageBase(), I18N.code);
        copyText(url).then(function () {
          settleEmbed(embedLinkBtn, embedLinkText, 'ui.embedCopyLink', true, url);
        }).catch(function () {
          settleEmbed(embedLinkBtn, embedLinkText, 'ui.embedCopyLink', false, url);
        });
      });
    }

    I18N.onChange(paintEmbed);
    paintEmbed();
  }
})();

/* ------------------------------------------------------------------ *
 *  Worker: static timeline + a small /api/wire endpoint that collects
 *  public Monero headlines so the page can keep the story going.
 * ------------------------------------------------------------------ */

const FEEDS = [
  {
    id: 'bing',
    label: 'Bing News',
    url: 'https://www.bing.com/news/search?q=monero&format=rss'
  },
  {
    id: 'bing2',
    label: 'Bing News',
    url: 'https://www.bing.com/news/search?q=monero+xmr&format=rss'
  },
  {
    id: 'cointelegraph',
    label: 'Cointelegraph',
    url: 'https://cointelegraph.com/rss/tag/monero'
  },
  {
    id: 'getmonero',
    label: 'getmonero.org',
    url: 'https://www.getmonero.org/feed.xml'
  },
  {
    id: 'coindesk',
    label: 'CoinDesk',
    url: 'https://www.coindesk.com/arc/outboundfeeds/rss/'
  },
  {
    id: 'decrypt',
    label: 'Decrypt',
    url: 'https://decrypt.co/feed'
  }
];

const UA = 'Mozilla/5.0 (compatible; XMRTimeline/1.0; +https://monero-price-timeline-2ku5mg.freebuff.site)';
const MAX_ITEMS = 14;

/* one prolific aggregator must not crowd out the rest of the wire */
const QUOTA = { bing: 6, bing2: 4, cointelegraph: 4, getmonero: 3, coindesk: 2, decrypt: 2 };

/* recurring round-ups and ticker quote pages are not news about Monero */
const NOISE = /price predictions?|seasonality|monthly returns|^XMR\/[A-Z]{3}\b/i;

/* the same story reaches the wire through several outlets; compare the words
   that are actually about the story, not the coin's name */
const STOP = new Set(['monero', 'xmr', '2026', '2025', '2024']);

function signature(title) {
  return new Set(
    String(title).toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ')
      .filter((w) => w.length > 3 && !STOP.has(w))
  );
}

function similar(a, b) {
  let shared = 0;
  a.forEach((w) => { if (b.has(w)) shared += 1; });
  return shared >= 3;
}

function decodeEntities(input) {
  return String(input)
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function field(block, name) {
  const m = block.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i'));
  return m ? m[1] : '';
}

function atomLink(block) {
  const m = block.match(/<link[^>]*href=["']([^"']+)["']/i);
  return m ? m[1] : '';
}

/* Bing wraps every result in its own click tracker; send readers to the publisher */
function directLink(link) {
  try {
    const url = new URL(link);
    if (/(^|\.)bing\.com$/i.test(url.hostname) && url.searchParams.get('url')) {
      return url.searchParams.get('url');
    }
  } catch (e) { /* not a URL, leave it */ }
  return link;
}

function readFeed(xml, feed) {
  const out = [];
  const rss = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const atom = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  const blocks = rss.length ? rss : atom;

  blocks.forEach((block) => {
    let title = decodeEntities(field(block, 'title'));
    let link = directLink(decodeEntities(field(block, 'link')) || atomLink(block));
    const dateRaw = decodeEntities(field(block, 'pubDate') || field(block, 'updated') || field(block, 'published') || field(block, 'dc:date'));
    const source = decodeEntities(field(block, 'News:Source') || field(block, 'source')) || feed.label;
    const time = Date.parse(dateRaw);

    if (!title || !link) return;
    if (!/monero|xmr/i.test(title)) return;
    if (NOISE.test(title)) return;

    /* Google News appends " - Publisher" to every headline */
    const suffix = ' - ' + source;
    if (title.endsWith(suffix)) title = title.slice(0, -suffix.length).trim();

    out.push({
      title,
      link,
      source,
      date: Number.isFinite(time) ? time : 0
    });
  });

  return out;
}

async function collect() {
  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const res = await fetch(feed.url, {
        headers: { 'user-agent': UA, accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*' },
        signal: AbortSignal.timeout(9000)
      });
      if (!res.ok) throw new Error(feed.id + ' HTTP ' + res.status);
      return { id: feed.id, items: readFeed(await res.text(), feed) };
    })
  );

  const seen = new Set();
  const signatures = [];
  const items = [];

  results.forEach((r) => {
    if (r.status !== 'fulfilled') return;
    const quota = QUOTA[r.value.id] || 3;
    const fresh = r.value.items
      .filter((item) => item.date > 0)
      .sort((a, b) => b.date - a.date);

    let taken = 0;
    for (const item of fresh) {
      if (taken >= quota) break;
      const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 70);
      if (!key || seen.has(key)) continue;

      const sig = signature(item.title);
      if (signatures.some((other) => similar(sig, other))) continue;

      seen.add(key);
      signatures.push(sig);
      items.push(item);
      taken += 1;
    }
  });

  items.sort((a, b) => b.date - a.date);
  return items.slice(0, MAX_ITEMS);
}

async function wire(request, ctx) {
  const key = new Request(new URL('/api/wire-cache', request.url).toString(), { method: 'GET' });

  /* the edge cache is a nicety: if the runtime will not give it to us,
     the wire still has to answer */
  let cache = null;
  try { cache = caches.default || null; } catch (e) { cache = null; }

  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) return hit;
    } catch (e) { /* fall through to a fresh collect */ }
  }

  let items = [];
  try {
    items = await collect();
  } catch (e) {
    items = [];
  }

  const res = new Response(JSON.stringify({ items, updated: new Date().toISOString() }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': items.length ? 'public, max-age=300' : 'public, max-age=60'
    }
  });

  if (cache && ctx && typeof ctx.waitUntil === 'function') {
    try {
      ctx.waitUntil(cache.put(key, res.clone()).catch(function () {}));
    } catch (e) { /* ignore */ }
  }

  return res;
}

/* ------------------------------------------------------------------ *
 *  The tail of the price series
 *
 *  Bitfinex sends no CORS headers, so the page cannot ask it directly. This
 *  passes the last weeks of daily candles through; the page appends whatever
 *  is newer than price-data.js, so the chart ends on the latest close
 *  without a rebuild.
 * ------------------------------------------------------------------ */

const SERIES_URL = 'https://api-pub.bitfinex.com/v2/candles/trade:1D:tXMRUSD/hist';

async function series(url, ctx) {
  const asked = parseInt(url.searchParams.get('days'), 10);
  const days = Math.min(120, Math.max(7, Number.isFinite(asked) ? asked : 45));
  const key = new Request(new URL('/api/series-cache?days=' + days, url).toString(), { method: 'GET' });

  let cache = null;
  try { cache = caches.default || null; } catch (e) { cache = null; }

  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) return hit;
    } catch (e) { /* fall through to a fresh fetch */ }
  }

  const upstream = await fetch(SERIES_URL + '?limit=' + days + '&sort=-1', {
    headers: { 'user-agent': UA },
    signal: AbortSignal.timeout(9000)
  });
  if (!upstream.ok) throw new Error('bitfinex HTTP ' + upstream.status);

  const rows = await upstream.json();
  if (!Array.isArray(rows)) throw new Error('unexpected bitfinex payload');

  /* [mts, open, close, high, low, volume] -> [mts, close], oldest first */
  const candles = rows
    .filter((r) => Array.isArray(r) && Number(r[2]) > 0)
    .map((r) => [Number(r[0]), Number(r[2])])
    .sort((a, b) => a[0] - b[0]);

  const res = new Response(JSON.stringify({ candles, updated: new Date().toISOString() }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300'
    }
  });

  if (cache && ctx && typeof ctx.waitUntil === 'function') {
    try { ctx.waitUntil(cache.put(key, res.clone()).catch(function () {})); } catch (e) { /* ignore */ }
  }

  return res;
}

/* ------------------------------------------------------------------ *
 *  Share cards per language
 *
 *  Crawlers do not run JavaScript and read only the HTML they are served,
 *  so a shared /?lang=es link has its head rewritten here before it goes
 *  out: Spanish title, description and og-image-es.png. The copy matches the
 *  cards built in assets-src/build-og.js.
 * ------------------------------------------------------------------ */

const HTML_LANGS = {
  en: {
    locale: 'en_US',
    title: 'The price of privacy, in one line.',
    description: 'Twelve years of Monero, drawn as a timeline. Every dot is a day the network changed: a fork, a delisting, a record.',
    alt: 'The price of privacy, in one line: twelve years of Monero drawn as a timeline.',
    image: '/og-image.png'
  },
  es: {
    locale: 'es_ES',
    title: 'El precio de la privacidad, en una línea.',
    description: 'Doce años del precio de Monero dibujados como una cronología. Cada punto de la línea es un evento: una bifurcación, una exclusión, un récord.',
    alt: 'El precio de la privacidad, en una línea: doce años de Monero como cronología.',
    image: '/og-image-es.png'
  },
  pt: {
    locale: 'pt_PT',
    title: 'O preço da privacidade, numa só linha.',
    description: 'Doze anos do preço do Monero como linha temporal. Cada ponto na linha é um acontecimento: um fork, uma exclusão, um recorde.',
    alt: 'O preço da privacidade, numa só linha: doze anos de Monero como linha temporal.',
    image: '/og-image-pt.png'
  },
  de: {
    locale: 'de_DE',
    title: 'Der Preis der Privatheit, in einer Linie.',
    description: 'Zwölf Jahre Monero-Preis als Zeitstrahl. Jeder Punkt auf der Linie ist ein Ereignis: ein Fork, ein Delisting, ein Rekord.',
    alt: 'Der Preis der Privatheit, in einer Linie: zwölf Jahre Monero als Zeitstrahl.',
    image: '/og-image-de.png'
  },
  nl: {
    locale: 'nl_NL',
    title: 'De prijs van privacy, in één lijn.',
    description: 'Twaalf jaar Monero-prijs als tijdlijn. Elke stip op de lijn is een gebeurtenis: een fork, een delisting, een record.',
    alt: 'De prijs van privacy, in één lijn: twaalf jaar Monero als tijdlijn.',
    image: '/og-image-nl.png'
  },
  it: {
    locale: 'it_IT',
    title: 'Il prezzo della privacy, in una riga.',
    description: 'Dodici anni del prezzo di Monero raccontati come una linea del tempo. Ogni punto sulla linea è un evento: un fork, un delisting, un record.',
    alt: 'Il prezzo della privacy, in una riga: dodici anni di Monero come linea del tempo.',
    image: '/og-image-it.png'
  },
  ca: {
    locale: 'ca_ES',
    title: 'El preu de la privadesa, en una línia.',
    description: 'Dotze anys del preu de Monero com una línia temporal. Cada punt de la línia és un fet: una bifurcació, una retirada d’un exchange, un rècord.',
    alt: 'El preu de la privadesa, en una línia: dotze anys de Monero com a línia temporal.',
    image: '/og-image-ca.png'
  }
};

function attrValue(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/* the pages are hand-written, so their meta tags have a known shape:
   <meta property="og:title" content="..."> */
function setMeta(html, attr, key, value) {
  const re = new RegExp('(<meta[^>]*' + attr + '="' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"[^>]*?content=")([^"]*)(")');
  return html.replace(re, (m, open, old, close) => open + attrValue(value) + close);
}

async function localizedHtml(request, env, url, lang) {
  const conf = HTML_LANGS[lang];
  const assetRes = await env.ASSETS.fetch(new Request(new URL('/', url).toString(), request));
  if (!assetRes.ok) return assetRes;

  const origin = url.origin;
  const pageUrl = origin + '/?lang=' + lang;
  const image = origin + conf.image;

  let html = await assetRes.text();

  html = html.replace(/<html lang="[^"]*"/, '<html lang="' + (lang === 'ca' ? 'ca-valencia' : lang) + '"');
  html = html.replace(/<title>[^<]*<\/title>/, '<title>' + attrValue(conf.title) + '</title>');
  html = setMeta(html, 'name', 'description', conf.description);
  html = setMeta(html, 'property', 'og:title', conf.title);
  html = setMeta(html, 'property', 'og:description', conf.description);
  html = setMeta(html, 'property', 'og:url', pageUrl);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', conf.alt);
  html = setMeta(html, 'property', 'og:locale', conf.locale);
  html = setMeta(html, 'name', 'twitter:title', conf.title);
  html = setMeta(html, 'name', 'twitter:description', conf.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = setMeta(html, 'name', 'twitter:image:alt', conf.alt);

  /* the page then opens in the language the link asked for */
  html = html.replace(
    '<script src="i18n.js"></script>',
    '<script>window.XMR_LANG_DEFAULT="' + lang + '";</script>\n<script src="i18n.js"></script>'
  );

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300'
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    const lang = url.searchParams.get('lang');
    if (lang && HTML_LANGS[lang] && (url.pathname === '/' || url.pathname === '/index.html')) {
      try {
        return await localizedHtml(request, env, url, lang);
      } catch (e) { /* the plain page still has to load */ }
    }

    if (url.pathname === '/api/series') {
      if (request.method !== 'GET') {
        return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
      }
      try {
        return await series(url, ctx);
      } catch (e) {
        return new Response(JSON.stringify({ candles: [], error: 'series unavailable' }), {
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
        });
      }
    }

    if (url.pathname === '/api/wire') {
      if (request.method !== 'GET') {
        return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
      }
      try {
        return await wire(request, ctx);
      } catch (e) {
        return new Response(JSON.stringify({ items: [], error: 'wire unavailable' }), {
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};

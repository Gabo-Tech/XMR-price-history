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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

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

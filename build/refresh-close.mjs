// Refreshes the tail of files/price-data.js from Bitfinex XMR/USD daily
// candles: the last few days are re-checked (the newest bar is usually a
// partial day when the file was built) and any new day is appended.
//
// The rest of the series is left exactly as it was; full rebuilds still go
// through build/gen-price.mjs.
import fs from 'node:fs';

const DAY = 86400000;
const FILE = 'files/price-data.js';
const URL_ = 'https://api-pub.bitfinex.com/v2/candles/trade:1D:tXMRUSD/hist?limit=7&sort=-1';

const src = fs.readFileSync(FILE, 'utf8');
const start = Number(src.match(/window\.XMR_START_DAY = (\d+);/)[1]);
const flat = JSON.parse(src.match(/window\.XMR_SERIES = (\[[\s\S]*?\]);/)[1]);

const pairs = [];
for (let i = 0; i < flat.length; i += 2) pairs.push([flat[i], flat[i + 1]]);

// same rounding as build/gen-price.mjs, so the file keeps one voice
const round = (p) => (p >= 100 ? Math.round(p * 10) / 10 : p >= 1 ? Math.round(p * 100) / 100 : Math.round(p * 10000) / 10000);
const iso = (d) => new Date(d * DAY).toISOString().slice(0, 10);

const res = await fetch(URL_, { headers: { 'user-agent': 'XMRTimeline/1.0 (+https://monero-price-timeline-2ku5mg.freebuff.site)' } });
if (!res.ok) throw new Error('bitfinex HTTP ' + res.status);
const candles = (await res.json()).sort((a, b) => a[0] - b[0]);

for (const c of candles) {
  const day = Math.floor(c[0] / DAY) - start;
  const close = Number(c[2]);
  if (!close || !isFinite(close)) continue;

  const known = pairs.find((p) => p[0] === day);
  if (known) {
    if (known[1] !== round(close)) console.log('fix', iso(start + day), known[1], '->', round(close));
    known[1] = round(close);
    continue;
  }

  const last = pairs[pairs.length - 1];
  if (day !== last[0] + 1) {
    console.log('skip', iso(start + day), 'not the day after', iso(start + last[0]));
    continue;
  }
  pairs.push([day, round(close)]);
  console.log('add', iso(start + day), round(close));
}

const lastDay = start + pairs[pairs.length - 1][0];
const out = [];
for (const [d, p] of pairs) out.push(d, p);

const js = `// Monero (XMR) daily close in USD, ${iso(start)} -> ${iso(lastDay)}.
// Early years: Poloniex XMR/BTC x BTC/USD (Bitstamp, then Poloniex). 2016-11-30 onward: Bitfinex XMR/USD.
// Flat pairs of [days since ${iso(start)}, usd].
window.XMR_START_DAY = ${start};
window.XMR_SERIES = [${out.join(',')}];
`;

fs.writeFileSync(FILE, js);
console.log('wrote', FILE, 'last', iso(lastDay), pairs[pairs.length - 1][1], 'points', pairs.length);

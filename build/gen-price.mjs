// Builds files/price-data.js from public exchange candles.
// Early era: Poloniex XMR/BTC x BTC/USD. Modern era: Bitfinex XMR/USD.
import fs from 'node:fs';

const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const DAY = 86400000;
const dayOf = (ms) => Math.floor(ms / DAY);

// ---------- BTC/USD early (Bitstamp) ----------
const btc = new Map();
for (const c of read('/tmp/bitstamp.json').data.ohlc) {
  btc.set(dayOf(+c.timestamp * 1000), +c.close);
}

// ---------- Poloniex candles: [open, high, low, close, ..., ts, ...] ----------
const xmrBtc = new Map();
for (const f of ['/tmp/early-XMR_BTC-a.json', '/tmp/early-XMR_BTC-b.json', '/tmp/pl-XMR_BTC.json']) {
  for (const c of read(f)) xmrBtc.set(dayOf(+c[9]), +c[3]);
}
// BTC/USD later from Poloniex BTC_USDT (2015-02 onward)
for (const f of ['/tmp/early-BTC_USDT-a.json', '/tmp/early-BTC_USDT-b.json', '/tmp/pl-BTC_USDT.json']) {
  for (const c of read(f)) {
    const d = dayOf(+c[9]);
    if (!btc.has(d) || d > dayOf(Date.UTC(2015, 1, 19))) btc.set(d, +c[3]);
  }
}

// ---------- Bitfinex XMR/USD: [mts, open, close, high, low, vol] ----------
const bfx = new Map();
for (const c of read('/tmp/bfx.json')) bfx.set(dayOf(c[0]), +c[2]);

// ---------- assemble ----------
const seam = dayOf(Date.UTC(2016, 10, 30)); // 2016-11-30
const days = [...new Set([...xmrBtc.keys(), ...bfx.keys()])].sort((a, b) => a - b);
const series = [];
let last = null;
for (const d of days) {
  if (d < dayOf(Date.UTC(2014, 4, 19))) continue;
  let p;
  if (bfx.has(d)) p = bfx.get(d);
  else if (xmrBtc.has(d) && btc.has(d)) p = xmrBtc.get(d) * btc.get(d);
  if (!p || !isFinite(p) || p <= 0) continue;
  // carry forward tiny gaps only, never across a long hole
  series.push([d, p]);
  last = p;
}

// seam sanity check
const pol = (d) => xmrBtc.get(d) * btc.get(d);
console.log('seam check 2016-11-29 poloniex->', pol(seam - 1)?.toFixed(2), ' bitfinex 2016-11-30 ->', bfx.get(seam)?.toFixed(2));
console.log('points', series.length, 'from', new Date(series[0][0] * DAY).toISOString().slice(0, 10), 'to', new Date(series.at(-1)[0] * DAY).toISOString().slice(0, 10));

const lo = series.reduce((a, b) => (b[1] < a[1] ? b : a));
const hi = series.reduce((a, b) => (b[1] > a[1] ? b : a));
console.log('low', lo[1].toFixed(3), new Date(lo[0] * DAY).toISOString().slice(0, 10), '| high', hi[1].toFixed(2), new Date(hi[0] * DAY).toISOString().slice(0, 10));
console.log('first', series[0][1].toFixed(3), new Date(series[0][0] * DAY).toISOString().slice(0, 10));
console.log('last', series.at(-1)[1].toFixed(2), new Date(series.at(-1)[0] * DAY).toISOString().slice(0, 10));

// ---------- downsample: keep every local extreme so peaks survive ----------
const BUCKET = 3; // trading days
const out = [];
let i = 0;
while (i < series.length) {
  const chunk = series.slice(i, i + (i < series.length - 40 ? BUCKET : 1));
  if (chunk.length <= 2) { out.push(...chunk); i += chunk.length; continue; }
  const firstIdx = 0;
  let minI = 0, maxI = 0;
  chunk.forEach((p, k) => {
    if (p[1] < chunk[minI][1]) minI = k;
    if (p[1] > chunk[maxI][1]) maxI = k;
  });
  const keep = [firstIdx, minI, maxI, chunk.length - 1];
  [...new Set(keep)].sort((a, b) => a - b).forEach((k) => out.push(chunk[k]));
  i += chunk.length;
}
// dedupe by day
const seen = new Set();
const clean = out.filter((p) => (seen.has(p[0]) ? false : (seen.add(p[0]), true)));
const round = (p) => (p >= 100 ? Math.round(p * 10) / 10 : p >= 1 ? Math.round(p * 100) / 100 : Math.round(p * 10000) / 10000);
const flat = [];
const start = clean[0][0];
for (const [d, p] of clean) flat.push(d - start, round(p));

const js = `// Monero (XMR) daily close in USD, ${new Date(start * DAY).toISOString().slice(0, 10)} -> ${new Date(clean.at(-1)[0] * DAY).toISOString().slice(0, 10)}.
// Early years: Poloniex XMR/BTC x BTC/USD (Bitstamp, then Poloniex). 2016-11-30 onward: Bitfinex XMR/USD.
// Flat pairs of [days since ${new Date(start * DAY).toISOString().slice(0, 10)}, usd].
window.XMR_START_DAY = ${start};
window.XMR_SERIES = [${flat.join(',')}];
`;
fs.mkdirSync('files', { recursive: true });
fs.writeFileSync('files/price-data.js', js);
console.log('wrote files/price-data.js', (Buffer.byteLength(js) / 1024).toFixed(1) + 'KB, points', flat.length / 2);

const fs = require('fs');
const src = fs.readFileSync('files/price-data.js', 'utf8');
const win = {};
new Function('window', src)(win);
const s = win.XMR_SERIES, start = win.XMR_START_DAY;
const n = s.length / 2;
const pts = [];
for (let i = 0; i < n; i++) pts.push([s[i * 2], s[i * 2 + 1]]);
// monthly sample (keep max per ~30 day bucket so spikes survive), plus endpoints
const out = [];
let bucket = [], lastDay = -1;
for (const p of pts) {
  if (lastDay < 0) lastDay = p[0];
  if (p[0] - lastDay >= 21 && bucket.length) {
    out.push(bucket.reduce((a, b) => (Math.log(b[1]) > Math.log(a[1]) ? b : a)));
    bucket = [];
    lastDay = p[0];
  }
  bucket.push(p);
}
if (bucket.length) out.push(bucket.reduce((a, b) => (Math.log(b[1]) > Math.log(a[1]) ? b : a)));
out[out.length - 1] = pts[pts.length - 1];
const min = pts.reduce((a, p) => (p[1] < a[1] ? p : a));
const max = pts.reduce((a, p) => (p[1] > a[1] ? p : a));
// notable real markers: first print, 2017 peak, 2021 peak, all-time high, latest
function peakBetween(d1, d2) {
  return pts.filter(p => p[0] >= d1 && p[0] <= d2).reduce((a, b) => (b[1] > a[1] ? b : a));
}
const marks = [
  pts[0],
  peakBetween(1380, 1420),   // late 2017 run
  peakBetween(2470, 2530),   // 2021 run
  max,
];
const idxOf = (p) => out.findIndex(q => q[0] === p[0]);
const dots = marks.map(p => ({ i: idxOf(p) >= 0 ? idxOf(p) : 0, v: p[1] })).filter(d => d.i >= 0);
dots.push({ i: out.length - 1, v: out[out.length - 1][1] });
// dedupe by index
const seen = new Set();
const finalDots = dots.filter(d => (seen.has(d.i) ? false : (seen.add(d.i), true)));
const payload = 'window.POINTS=' + JSON.stringify(out.map(p => [p[0], Math.round(p[1] * 100) / 100])) + ';\nwindow.DOTS=' + JSON.stringify(finalDots) + ';';
const money = (v) => '$' + (v < 1 ? v.toFixed(2) : v < 100 ? v.toFixed(2) : v.toFixed(2));
const range = money(pts[0][1]) + ' &rarr; ' + money(pts[pts.length - 1][1]);
console.log('range label:', range);
let html = fs.readFileSync('assets-src/og.html', 'utf8').replace('/*POINTS*/', payload).replace('__RANGE__', range);
const fonts = fs.readFileSync('assets-src/fonts-inline.css', 'utf8');
html = html
  .replace(/<link rel="preconnect"[^>]*>\n?/g, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/g, '')
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<style data-embedded-fonts>\n' + fonts + '\n</style>');
fs.writeFileSync('assets-src/og-built.html', html);

// square variant
const sqTpl = fs.readFileSync('assets-src/og-square.html', 'utf8');
let sq = sqTpl.replace('/*POINTS*/', payload).replace('__RANGE__', range)
  .replace('__FIRST__', money(pts[0][1]))
  .replace('__HIGH__', money(max[1]))
  .replace('__LAST__', money(pts[pts.length - 1][1]));
sq = sq
  .replace(/<link rel="preconnect"[^>]*>\n?/g, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/g, '')
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<style data-embedded-fonts>\n' + fonts + '\n</style>');
fs.writeFileSync('assets-src/og-square-built.html', sq);
console.log('days', pts.length, 'samples', out.length, 'min', min, 'max', max, 'dots', JSON.stringify(finalDots));

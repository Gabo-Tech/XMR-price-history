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
/* Card copy per language. The headline and the standfirst mirror the page's
   own hero copy (files/i18n.js and files/locales/*.js) so the card reads in
   the language the visitor is actually using. */
const CARD = {
  en: {
    kicker: 'price history',
    dates: 'May 2014 &nbsp;&rarr;&nbsp; Dec 2026',
    h1: 'The price of <em>privacy</em>,<br>in one line.',
    sub: 'Twelve years of Monero, drawn as a timeline. Every dot is a day the network changed: a fork, a delisting, a record.',
    cta: 'Explore the timeline',
    close: 'daily close',
    by: 'made with &hearts; by'
  },
  es: {
    kicker: 'historia del precio',
    dates: 'may 2014 &nbsp;&rarr;&nbsp; dic 2026',
    h1: 'El precio de la <em>privacidad</em>,<br>en una línea.',
    sub: 'Doce años del precio de Monero dibujados como una cronología. Cada punto de la línea es un evento: una bifurcación, una exclusión, un récord.',
    cta: 'Explora la cronología',
    close: 'cierre diario',
    by: 'hecho con &hearts; por'
  },
  pt: {
    kicker: 'histórico de preços',
    dates: 'mai 2014 &nbsp;&rarr;&nbsp; dez 2026',
    h1: 'O preço da <em>privacidade</em>,<br>numa só linha.',
    sub: 'Doze anos do preço do Monero como linha temporal. Cada ponto na linha é um acontecimento: um fork, uma exclusão, um recorde.',
    cta: 'Explora a cronologia',
    close: 'fecho diário',
    by: 'feito com &hearts; por'
  },
  de: {
    kicker: 'Preisverlauf',
    dates: 'Mai 2014 &nbsp;&rarr;&nbsp; Dez 2026',
    h1: 'Der Preis der <em>Privatheit</em>,<br>in einer Linie.',
    sub: 'Zwölf Jahre Monero-Preis als Zeitstrahl. Jeder Punkt auf der Linie ist ein Ereignis: ein Fork, ein Delisting, ein Rekord.',
    cta: 'Zeitstrahl erkunden',
    close: 'Tagesschluss',
    by: 'mit &hearts; gemacht von'
  },
  nl: {
    kicker: 'prijsgeschiedenis',
    dates: 'mei 2014 &nbsp;&rarr;&nbsp; dec 2026',
    h1: 'De prijs van <em>privacy</em>,<br>in één lijn.',
    sub: 'Twaalf jaar Monero-prijs als tijdlijn. Elke stip op de lijn is een gebeurtenis: een fork, een delisting, een record.',
    cta: 'Bekijk de tijdlijn',
    close: 'dagelijkse slotkoers',
    by: 'gemaakt met &hearts; door'
  },
  it: {
    kicker: 'storico del prezzo',
    dates: 'mag 2014 &nbsp;&rarr;&nbsp; dic 2026',
    h1: 'Il prezzo della <em>privacy</em>,<br>in una riga.',
    sub: 'Dodici anni del prezzo di Monero raccontati come una linea del tempo. Ogni punto sulla linea è un evento: un fork, un delisting, un record.',
    cta: 'Esplora la cronologia',
    close: 'chiusura giornaliera',
    by: 'fatto con &hearts; da'
  },
  ca: {
    kicker: 'història del preu',
    dates: 'maig 2014 &nbsp;&rarr;&nbsp; des 2026',
    h1: 'El preu de la <em>privadesa</em>,<br>en una línia.',
    sub: 'Dotze anys del preu de Monero com una línia temporal. Cada punt de la línia és un fet: una bifurcació, una retirada d’un exchange, un rècord.',
    cta: 'Explora la cronologia',
    close: 'tancament diari',
    by: 'fet amb &hearts; per'
  }
};

const fonts = fs.readFileSync('assets-src/fonts-inline.css', 'utf8');
const tpl = fs.readFileSync('assets-src/og.html', 'utf8');

Object.keys(CARD).forEach(function (lang) {
  const c = CARD[lang];
  let html = tpl
    .replace('/*POINTS*/', payload)
    .replace(/__LANG__/g, lang)
    .replace(/__KICKER__/g, c.kicker)
    .replace(/__DATES__/g, c.dates)
    .replace(/__H1__/g, c.h1)
    .replace(/__SUB__/g, c.sub)
    .replace(/__CTA__/g, c.cta)
    .replace(/__RANGE__/g, range)
    .replace(/__CLOSE__/g, c.close)
    .replace(/__BY__/g, c.by);

  html = html
    .replace(/<link rel="preconnect"[^>]*>\n?/g, '')
    .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/g, '')
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<style data-embedded-fonts>\n' + fonts + '\n</style>');

  const file = lang === 'en' ? 'assets-src/og-built.html' : 'assets-src/og-built-' + lang + '.html';
  fs.writeFileSync(file, html);
  console.log('card', lang, '->', file);
});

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

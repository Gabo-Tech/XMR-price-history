# Monero, along the price line

A one-page timeline of Monero from May 2014 to today where the price line *is* the time axis.

Scroll into the chart and it holds the screen: your scrolling moves the years sideways, and when the
line reaches today the page releases and normal scrolling carries on down to the story panel and the
full event list. Twenty-four moments — the launch, RingCT, Bulletproofs, records, the Binance
delisting, the 2026 all-time high — sit as dots on the line with a bubble each.

## What is in here

| Path | What it is |
| --- | --- |
| `files/index.html` | page structure: hero, pinned chart, story panel, event list |
| `files/styles.css` | the dark editorial look, the pinned layout, bubbles and fades |
| `files/app.js` | chart build, pin/scroll logic, price-scale refitting, interactions |
| `files/price-data.js` | `window.XMR_START_DAY` plus a flat `[dayOffset, price, …]` series |
| `build/gen-price.mjs` | the script that rebuilt `price-data.js` from raw daily candles |

## Viewing it

There is no build step. Serve the `files` folder and open it:

```sh
cd files
python3 -m http.server 3000
# then open http://localhost:3000
```

Opening `files/index.html` directly works too, except the live ticker in the header, which needs
http(s) to reach CoinGecko.

## The data

Daily closes from **Bitfinex** (XMR/USD) going back to 2016-11-30. Earlier history — 2014-05-19 to
2016-11 — is rebuilt from **Poloniex** XMR/BTC against a BTC/USD series (**Bitstamp**, then
Poloniex). The lows and highs line up with the published all-time low ($0.21, January 2015) and the
2026 record ($798.91 close). The live price and 24-hour change come from CoinGecko's public
`simple/price` endpoint, refreshed once a minute.

## Notes

Prices are daily closes on a log scale, and the height scale refits to whatever year is on screen —
so each era fills the frame rather than being squashed into a fixed global range.

window.XMR_LOCALES = window.XMR_LOCALES || {};

window.XMR_LOCALES.de = {
  meta: {
    title: 'Monero, entlang der Preislinie \u2014 2014 bis heute',
    description: 'Zw\u00f6lf Jahre Monero-Preis als Zeitstrahl. Jeder Punkt auf der Linie ist ein Ereignis: ein Fork, ein Delisting, ein Rekord.'
  },
  ui: {
    langLabel: 'Sprache',
     themeLight: 'Zum hellen Design wechseln',
     themeDark: 'Zum dunklen Design wechseln',
    shareLabel: 'Teilen',
    shareCopied: 'Link kopiert',
    shareTitle: 'Kopiere den Link zu dieser Seite, mit ihrer Vorschaukarte',

    embedKicker: 'Einbetten',
    embedTitle: 'Diese Zeitleiste auf deiner Website',
    embedNote: 'Kopiere den Code unten und füge ihn in jede Seite ein, die HTML erlaubt. Der Rahmen zeigt dasselbe Diagramm und dieselben Ereignisse und bleibt von selbst aktuell.',
    embedCodeLabel: 'Iframe-Code',
    embedCopy: 'Code kopieren',
    embedCopyLink: 'Link kopieren',
    embedCopied: 'Kopiert',
    embedLinkLabel: 'Oder nur der Link',
    embedOpenFull: 'Ganze Zeitleiste öffnen',
    heroNote: 'Eine Preisgeschichte von Monero, von Mai 2014 bis heute',
    heroH1a: 'Der Preis der ',
    heroH1em: 'Privatheit',
    heroH1b: ', in einer Linie.',
    lede: 'Monero gilt als Referendum \u00fcber **finanzielle Privatsph\u00e4re**. Hier ist dieses Referendum als Zeitstrahl gezeichnet: **Die Linie ist der Markt**, die Punkte sind die Tage, an denen sich das Netzwerk darunter ver\u00e4ndert hat \u2014 ein Fork, der Betr\u00e4ge verbarg, eine B\u00f6rse, die ging, ein Rekord, der **acht Jahre** brauchte. Er beginnt im Mai 2014 mit einem Jahr auf dem Schirm: Beim Scrollen h\u00e4lt die Seite an, w\u00e4hrend die Jahre seitw\u00e4rts ziehen, und l\u00e4sst dich dann weiter.',

    statHigh: 'H\u00f6chster Schlusskurs',
    statLow: 'Tiefster Schlusskurs',
    statSince: 'Seit dem ersten Kurs',

    chartTitle: 'Zw\u00f6lf Jahre, ein Jahr pro Bild',
    chartHint: 'Scrolle, um zu reisen. Die Seite h\u00e4lt hier an, w\u00e4hrend die Linie von 2014 bis heute l\u00e4uft, und tr\u00e4gt dich dann weiter nach unten.',
    chartAria: 'Monero-Preis von 2014 bis heute, ein Jahr pro Bildschirm, mit {n} kommentierten Ereignissen',
    stageAria: 'Monero-Preiszeitstrahl, beginnend 2014 bis heute',
    railAria: 'Die ganzen zw\u00f6lf Jahre: klicken, um zu einer Stelle zu springen',
    keepScrolling: 'weiter scrollen',
    swipeNote: 'seitw\u00e4rts wischen',
    today: 'heute',
    close: 'Schlie\u00dfen',
    prev: 'Vorheriges Ereignis',
    next: 'N\u00e4chstes Ereignis',
    eventListAria: 'Monero-Zeitstrahl, alle Ereignisse',
    priceThatDay: '{price} an diesem Tag',
    beforeFirst: 'vor dem ersten Kurs',

    connecting: 'verbinde\u2026',
    liveStamp: 'live \u00b7 CoinGecko \u00b7 {time} UTC',
    liveOffline: 'Live-Feed nicht erreichbar \u00b7 Schlusskurs vom {date}',
    change24h: '{change}% \u00b7 24h',

    foot1: 'Preisverlauf: t\u00e4gliche Bitfinex-Schlusskurse f\u00fcr XMR/USD. Die Strecke 2014\u20132016 ist aus Poloniex XMR/BTC multipliziert mit BTC/USD rekonstruiert, deshalb sind die fr\u00fchesten Preise N\u00e4herungswerte. Live-Preis \u00fcber die \u00f6ffentliche CoinGecko-API, einmal pro Minute aktualisiert.',
    foot2: 'Ereignisdaten: die Hard-Fork-Tabelle auf Monero GitHub, Release Notes und Roadmap von getmonero.org, Delisting-Hinweise von Binance und OKX, LocalMoneros Abschiedsank\u00fcndigung sowie Berichte von CoinDesk, Decrypt, DL News und den Notizen des Monero Research Lab. Als visueller Zeitstrahl gebaut, keine Anlageberatung.',
    madeWith: 'Mit \u2665 gemacht von',
    noscript: 'Dieser Zeitstrahl zeichnet sich mit JavaScript, es muss also aktiviert sein.',

    wireKicker: 'Der Ticker',
    wireTitle: 'Nach dieser Zeitleiste',
    wireNote: 'Monero-Schlagzeilen aus öffentlichen Feeds, neueste zuerst. Die Zeitleiste oben bleibt eine von Hand geschriebene Geschichte; dieser Ticker führt sie weiter.',
    wireEmpty: 'Der Ticker schweigt gerade. Schau in ein paar Minuten wieder vorbei.',

    cat: {
      protocol: 'Protokoll',
      price: 'Preis',
      exchange: 'B\u00f6rse',
      research: 'Forschung',
      community: 'Community'
    },
    months: ['Jan', 'Feb', 'M\u00e4r', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
  },
  events: {
    '2014-04-18': {
      title: 'Monero geht live',
      body: 'Aus dem CryptoNote-Code von Bytecoin geforkt, ohne Premine und ohne ICO. Innerhalb weniger Wochen zog sich der urspr\u00fcngliche Maintainer zur\u00fcck, und das Projekt ging an eine Gruppe von Freiwilligen, die es seither f\u00fchren.'
    },
    '2015-01-14': {
      title: 'Einundzwanzig Cent',
      body: 'Moneros tiefster aufgezeichneter Preis: 0,214 US-Dollar, am selben Tag, an dem Bitcoin sein eigenes Tief von 2015 markierte. Liquidit\u00e4t gab es kaum; das Netzwerk produzierte weiter Bl\u00f6cke.'
    },
    '2017-01-05': {
      title: 'RingCT verbirgt die Betr\u00e4ge',
      body: 'Ring Confidential Transactions werden bei Block 1.220.516 aktiv und h\u00fcllen jeden Betrag in einen kryptografischen Beweis. Wallets \u00fcbernahmen sie schnell; verbindlich wurden sie erst im Rest des Jahres.'
    },
    '2017-03-16': {
      title: 'Erster Schlusskurs \u00fcber 20 Dollar',
      body: 'XMR schlie\u00dft erstmals \u00fcber 20 Dollar, neun Monate vor dem Hoch des Zyklus.'
    },
    '2017-08-25': {
      title: 'Erster Schlusskurs \u00fcber 100 Dollar',
      body: 'Drei Monate nach dem Sprung \u00fcber 20 Dollar schlie\u00dft XMR \u00fcber 100 Dollar. Moneros erste mobile Wallet, Monerujo, erscheint im selben Monat.'
    },
    '2017-09-16': {
      title: 'Privatheit ist nicht mehr optional',
      body: 'v0.11 Helium Hydra verlangt RingCT f\u00fcr jede Transaktion und hebt die minimale Ringgr\u00f6\u00dfe auf f\u00fcnf, sodass keine Wallet mehr still eine transparente Zahlung senden kann.'
    },
    '2017-11-28': {
      title: 'Erster Schlusskurs \u00fcber 200 Dollar',
      body: 'Die letzte runde Marke vor dem Hoch des Zyklus, erreicht 95 Tage nach den 100 Dollar.'
    },
    '2017-12-20': {
      title: 'Das Hoch von 2017: 469 Dollar',
      body: 'XMR beendet den Bullenmarkt bei 469 Dollar. In zw\u00f6lf Monaten ging es von einer auf drei Stellen. Dieser Rekord sollte acht Jahre halten.'
    },
    '2018-04-06': {
      title: 'ASICs raus',
      body: 'Der Fork vom April 2018 wechselt auf CryptoNight Variante 1, hebt die minimale Ringgr\u00f6\u00dfe auf sieben und bringt die erste Unterst\u00fctzung f\u00fcr Hardware-Wallets. Mining-Hardware f\u00fcr den alten Algorithmus l\u00e4uft nicht mehr.'
    },
    '2018-10-18': {
      title: 'Bulletproofs',
      body: 'Bulletproofs machen Range-Proofs rund 80 % kleiner, die Geb\u00fchren fallen deutlich, und die Ringgr\u00f6\u00dfe wird auf 11 festgelegt, sodass Wallets keine schw\u00e4chere Privatsph\u00e4re-Einstellung mehr w\u00e4hlen k\u00f6nnen.'
    },
    '2019-11-30': {
      title: 'RandomX macht Mining zum CPU-Sport',
      body: 'RandomX ersetzt CryptoNight als Proof of Work, ausgelegt gegen ASICs und GPUs, damit Mining auf gew\u00f6hnlichen Computern bleibt.'
    },
    '2020-10-17': {
      title: 'CLSAG-Signaturen',
      body: 'v0.17 Oxygen Orion verkleinert Ringsignaturen mit CLSAG, wodurch Transaktionen rund 20\u201325 % kleiner und schneller zu pr\u00fcfen sind, w\u00e4hrend Dandelion++ die Netzwerk-Privatsph\u00e4re verbessert.'
    },
    '2021-05-09': {
      title: 'Das Hoch von 2021: 484 Dollar',
      body: 'XMR schlie\u00dft bei 484 Dollar, knapp \u00fcber dem Hoch von 2018. Der alte Rekord beim Tagesschluss sollte weitere viereinhalb Jahre halten.'
    },
    '2021-08-01': {
      title: 'Monero zu Bitcoin, atomar',
      body: 'Ein funktionierender atomarer Tausch zwischen Monero und Bitcoin wird vorgef\u00fchrt \u2014 ein Weg, XMR ohne Treuh\u00e4nder zu handeln. Zwei Monate sp\u00e4ter startet P2Pool, der dezentrale Mining-Pool.'
    },
    '2022-06-09': {
      title: 'Die Tail-Emission beginnt',
      body: 'Bei Block 2.641.623 endet die Hauptemission, und eine dauerhafte Belohnung von 0,6 XMR pro Block beginnt, etwa 0,3 XMR pro Minute f\u00fcr immer. Monero hat bewusst keine Obergrenze.'
    },
    '2022-08-13': {
      title: 'Ringgr\u00f6\u00dfe 16',
      body: 'Das Netzwerk-Upgrade v0.18 Fluorine Fermi hebt die Ringgr\u00f6\u00dfe von 11 auf 16, bringt Bulletproofs+ und View-Tags und verk\u00fcrzt die Wallet-Synchronisierung um 30\u201340 %.'
    },
    '2024-02-20': {
      title: 'Binance listet XMR aus',
      body: 'Binance entfernt XMR/BTC, XMR/ETH, XMR/USDT und XMR/BNB, wenige Wochen nachdem OKX seine Monero-Paare gestrichen hat. Der Preis f\u00e4llt um rund 30 % auf ein 20-Monats-Tief, und sp\u00e4ter zieht sich Kraken ebenfalls aus dem EWR zur\u00fcck.'
    },
    '2024-05-07': {
      title: 'LocalMonero wickelt ab',
      body: 'Der gr\u00f6\u00dfte Peer-to-Peer-Marktplatz f\u00fcr Monero deaktiviert neue Anmeldungen, stoppt den Handel am 14. Mai und nimmt die Seite im November offline \u2014 nach sieben Jahren.'
    },
    '2024-11-15': {
      title: 'Der Boden: 142 Dollar',
      body: 'Nach einem Jahr der Delistings schlie\u00dft XMR nahe 142 Dollar, rund 70 % unter dem Hoch von 2021.'
    },
    '2025-09-27': {
      title: 'FCMP++ geht \u00f6ffentlich',
      body: 'Das erste \u00f6ffentliche Alpha-Stressnet bringt FCMP++ und Carrot: Statt eine Zahlung unter 15 Decoys zu verstecken, w\u00fcrde ein Beweis sie unter alle infrage kommenden Outputs der Chain legen. Wenige Tage zuvor hatte ein Reorg \u00fcber 18 Bl\u00f6cke, der Qubics Mining-Experiment zugeschrieben wird, die Sicherheit der Chain wieder in die Schlagzeilen gebracht.'
    },
    '2026-01-14': {
      title: 'Der Rekord: 798,91 Dollar',
      body: 'XMR brach am 12. Januar den Rekord von 2018 und erreichte am 14. mit 798,91 Dollar den H\u00f6chststand. Privacy-Coins f\u00fchrten eine Rotation des Marktes an, und Moneros Marktwert \u00fcberschritt 13 Milliarden Dollar.'
    },
    '2026-02-06': {
      title: 'Der Kater: 278 Dollar',
      body: 'Sechs Wochen nach dem Rekord handelt XMR so tief wie 278 Dollar und schlie\u00dft nahe 292 Dollar, mehr als 60 % unter dem Hoch.'
    },
    '2026-04-28': {
      title: 'FCMP++-Beta startet',
      body: 'Beta-Stressnet v1.0 wird zum \u00f6ffentlichen Test ver\u00f6ffentlicht; bis September erg\u00e4nzt eine dritte Beta Unterst\u00fctzung f\u00fcr Hot/Cold-Wallets und RandomX-v2-Tests. Hardware-Wallets, Multisig und Transaktionsbeweise fehlen weiterhin, ein Mainnet-Termin steht nicht fest \u2014 die Entwickler nennen 2027.'
    },
    '2025-08-12': {
      title: 'Qubic beansprucht das Netz',
      body: 'Der Qubic-Pool erklärt, er habe 51 % der Rechenleistung von Monero überschritten, und reorganisiert die Kette sechs Blöcke tief. XMR fällt rund 9 %, Kraken pausiert vorsorglich Einzahlungen. Qubic nennt es eine Vorführung von Selfish Mining; eine begutachtete Studie ein Jahr später schätzt seinen Anteil im Mittel auf 23 % und findet keine dauerhafte Mehrheit.'
    },
    '2026-11-20': {
      title: 'Verpacktes Monero stirbt',
      body: 'Eine Wallet, die vom Ersteller von XMR1 finanziert wurde \u2014 Wagyu\u2019s verpacktem Monero \u2014, verkauft in einer halben Stunde rund 13,5 Millionen Dollar davon, und der Token fällt von 488 auf etwa 1 Dollar. Das echte XMR und die XMR-Futures auf Hyperliquid bewegen sich kaum. PerpetualCow, der für Wagyu spricht, macht einen gestohlenen Deployer-Schlüssel beim Hoster verantwortlich und verspricht persönliche Rückzahlungen.'
    },
    '2026-11-30': {
      title: 'Der November-Rutsch',
      body: 'Nach einem Schlusskurs von 598 Dollar im Oktober gibt XMR im November ein Drittel ab und handelt zum Monatsende nahe 415 Dollar, w\u00e4hrend der gesamte Markt verkauft.'
    }
  }
};

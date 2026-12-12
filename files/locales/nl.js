window.XMR_LOCALES = window.XMR_LOCALES || {};
window.XMR_LOCALES.nl = {
  meta: {
    title: 'Monero, langs de prijslijn \u2014 2014 tot nu',
    description: 'Twaalf jaar Monero-prijs als tijdlijn. Elke stip op de lijn is een gebeurtenis: een fork, een delisting, een record.'
  },
  ui: {
    langLabel: 'Taal',
     themeLight: 'Overschakelen naar licht thema',
     themeDark: 'Overschakelen naar donker thema',
    shareLabel: 'Delen',
    shareCopied: 'Link gekopieerd',
    shareTitle: 'Kopieer de link naar deze pagina, met de voorbeeldkaart',

    embedKicker: 'Insluiten',
    embedTitle: 'Deze tijdlijn op je eigen site',
    embedNote: 'Kopieer de code hieronder en plak die in elke pagina die HTML toelaat. Het kader toont dezelfde grafiek en dezelfde gebeurtenissen, en blijft vanzelf actueel.',
    embedCodeLabel: 'Iframe-code',
    embedCopy: 'Code kopiëren',
    embedCopyLink: 'Link kopiëren',
    embedCopied: 'Gekopieerd',
    embedLinkLabel: 'Of alleen de link',
    embedOpenFull: 'De hele tijdlijn openen',
    heroNote: 'Een prijsgeschiedenis van Monero, van mei 2014 tot vandaag',
    heroH1a: 'De prijs van ',
    heroH1em: 'privacy',
    heroH1b: ', in \u00e9\u00e9n lijn.',
    lede: 'Monero wordt wel een referendum over **financi\u00eble privacy** genoemd. Dit is dat referendum als tijdlijn: **de lijn is de markt**, de stippen zijn de dagen waarop het netwerk eronder veranderde \u2014 een fork die bedragen verborg, een beurs die afhaakte, een record dat **acht jaar** nodig had om te sneuvelen. De tijdlijn opent in mei 2014 met een jaar in beeld: scroll en de pagina blijft staan terwijl de jaren zijwaarts voorbijgaan, en laat je daarna weer gaan.',

    statHigh: 'Hoogste slotkoers',
    statLow: 'Laagste slotkoers',
    statSince: 'Sinds eerste koers',

    chartTitle: 'Twaalf jaar, jaar voor jaar',
    chartHint: 'Scroll om te reizen. De pagina blijft hier staan terwijl de lijn van 2014 naar vandaag loopt en gaat daarna verder naar beneden.',
    chartAria: 'Monero-prijs van 2014 tot vandaag, een jaar per scherm, met {n} toegelichte gebeurtenissen',
    stageAria: 'Monero-prijstijdlijn, beginnend in 2014 en doorlopend tot vandaag',
    railAria: 'Alle twaalf jaar: klik om naar een punt te springen',
    keepScrolling: 'blijf scrollen',
    swipeNote: 'veeg opzij',
    today: 'vandaag',
    close: 'Sluiten',
    prev: 'Vorige gebeurtenis',
    next: 'Volgende gebeurtenis',
    eventListAria: 'Monero-tijdlijn, alle gebeurtenissen',
    priceThatDay: '{price} die dag',
    beforeFirst: 'v\u00f3\u00f3r de eerste koers',

    connecting: 'verbinden\u2026',
    liveStamp: 'live \u00b7 CoinGecko \u00b7 {time} UTC',
    liveOffline: 'live feed niet beschikbaar \u00b7 slotkoers van {date}',
    change24h: '{change}% \u00b7 24u',

    foot1: 'Prijsgeschiedenis: dagelijkse slotkoersen XMR/USD van Bitfinex. Het stuk van 2014\u20132016 is gereconstrueerd uit Poloniex XMR/BTC vermenigvuldigd met BTC/USD, waardoor de vroegste prijzen een benadering zijn. Live prijs van de publieke CoinGecko API, elke minuut ververst.',
    foot2: 'Datums van gebeurtenissen: de hard-fork-tabel van Monero op GitHub, release notes en roadmap van getmonero.org, delistingsberichten van Binance en OKX, de aankondiging dat LocalMonero stopt, en berichtgeving van CoinDesk, Decrypt, DL News en de notities van het Monero Research Lab. Gemaakt als visuele tijdlijn, geen beleggingsadvies.',
    madeWith: 'Gemaakt met \u2665 door',
    noscript: 'Deze tijdlijn tekent zichzelf met JavaScript, dus dat moet aan staan.',

    wireKicker: 'De telex',
    wireTitle: 'Na deze tijdlijn',
    wireNote: 'Monero-koppen uit openbare feeds, nieuwste eerst. De tijdlijn hierboven blijft een met de hand geschreven geschiedenis; deze telex gaat ermee verder.',
    wireEmpty: 'De telex is nu stil. Kom over een paar minuten terug.',

    cat: {
      protocol: 'Protocol',
      price: 'Prijs',
      exchange: 'Beurs',
      research: 'Onderzoek',
      community: 'Community'
    },
    months: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
  },
  events: {
    '2014-04-18': {
      title: 'Monero gaat live',
      body: 'Geforkt uit de CryptoNote-code van Bytecoin, zonder premine en zonder ICO. Binnen enkele weken stapte de oorspronkelijke beheerder op en kwam het project bij een groep vrijwilligers terecht die het sindsdien draaiende houdt.'
    },
    '2015-01-14': {
      title: 'Eenentwintig cent',
      body: 'De laagste prijs ooit voor Monero geregistreerd: $0.214, op dezelfde dag dat Bitcoin zijn eigen dieptepunt van 2015 bereikte. Er was vrijwel geen liquiditeit; het netwerk bleef gewoon blokken maken.'
    },
    '2017-01-05': {
      title: 'RingCT verbergt de bedragen',
      body: 'Ring confidential transactions worden actief in blok 1,220,516 en wikkelen elk bedrag in een cryptografisch bewijs. Wallets namen ze snel over; verplicht stellen kostte de rest van het jaar.'
    },
    '2017-03-16': {
      title: 'Voor het eerst boven $20',
      body: 'XMR sluit voor het eerst boven $20, negen maanden voor de piek van die cyclus.'
    },
    '2017-08-25': {
      title: 'Voor het eerst boven $100',
      body: 'Drie maanden na de kruising van $20 sluit XMR boven $100. In dezelfde maand verscheen Monerujo, de eerste mobiele wallet van Monero.'
    },
    '2017-09-16': {
      title: 'Privacy is niet langer optioneel',
      body: 'v0.11 Helium Hydra verplicht RingCT bij elke transactie en verhoogt de minimale ringgrootte naar vijf, zodat geen enkele wallet stilletjes een transparante betaling kan versturen.'
    },
    '2017-11-28': {
      title: 'Voor het eerst boven $200',
      body: 'Het laatste ronde getal voor de piek van de cyclus, bereikt 95 dagen na $100.'
    },
    '2017-12-20': {
      title: 'De top van 2017: $469',
      body: 'XMR sluit de bull run af op $469. In twaalf maanden ging het van \u00e9\u00e9n cijfer naar drie. Dat record zou acht jaar standhouden.'
    },
    '2018-04-06': {
      title: 'ASIC\u2019s eruit',
      body: 'De fork van april 2018 stapt over op CryptoNight variant 1, verhoogt de minimale ringgrootte naar zeven en voegt de eerste ondersteuning voor hardware wallets toe. Mijnhardware die voor het oude algoritme is gebouwd, werkt niet meer.'
    },
    '2018-10-18': {
      title: 'Bulletproofs',
      body: 'Bulletproofs maken range proofs ongeveer 80% kleiner, de kosten dalen sterk en de ringgrootte wordt vastgezet op 11, zodat wallets geen zwakkere privacyinstelling meer kunnen kiezen.'
    },
    '2019-11-30': {
      title: 'RandomX maakt mining een cpusport',
      body: 'RandomX vervangt CryptoNight als proof of work en is ontworpen om ASIC\u2019s en GPU\u2019s te weerstaan, zodat mining op gewone computers mogelijk blijft.'
    },
    '2020-10-17': {
      title: 'CLSAG-handtekeningen',
      body: 'v0.17 Oxygen Orion verkleint ringhandtekeningen met CLSAG, waardoor transacties ongeveer 20\u201325% kleiner worden en sneller te verifi\u00ebren zijn, terwijl Dandelion++ de netwerkprivacy verbetert.'
    },
    '2021-05-09': {
      title: 'De top van 2021: $484',
      body: 'XMR sluit op $484, net boven de piek van 2018. Dat oude record op dagbasis zou nog vierenhalf jaar standhouden.'
    },
    '2021-08-01': {
      title: 'Monero naar Bitcoin, atomair',
      body: 'Een werkende atomaire swap tussen Monero en Bitcoin wordt gedemonstreerd: een route om XMR te verhandelen zonder bewaarder. Twee maanden later gaat P2Pool van start, de gedecentraliseerde miningpool.'
    },
    '2022-06-09': {
      title: 'De tail emission begint',
      body: 'In blok 2,641,623 eindigt de hoofd-emissie en begint een permanente beloning van 0.6 XMR per blok, ongeveer 0.3 XMR per minuut voor altijd. Monero heeft expres geen harde cap.'
    },
    '2022-08-13': {
      title: 'Ringgrootte 16',
      body: 'De netwerkupgrade v0.18 Fluorine Fermi verhoogt de ringgrootte van 11 naar 16, voegt Bulletproofs+ en view tags toe en verkort de synchronisatietijd van wallets met 30\u201340%.'
    },
    '2024-02-20': {
      title: 'Binance haalt XMR van de beurs',
      body: 'Binance schrapt XMR/BTC, XMR/ETH, XMR/USDT en XMR/BNB, weken nadat OKX zijn Monero-paren liet vallen. De prijs zakt ongeveer 30% naar het laagste punt in twintig maanden, en later trekt Kraken zich ook uit de EER terug.'
    },
    '2024-05-07': {
      title: 'LocalMonero stopt',
      body: 'De grootste peer-to-peer-marktplaats voor Monero zet nieuwe aanmeldingen uit, stopt op 14 mei met handelen en haalt de site in november offline, na zeven jaar.'
    },
    '2024-11-15': {
      title: 'De bodem: $142',
      body: 'Na een jaar van delistings sluit XMR rond $142, ongeveer 70% onder de piek van 2021.'
    },
    '2025-09-27': {
      title: 'FCMP++ wordt openbaar',
      body: 'De eerste publieke alfa-stressnet brengt FCMP++ en Carrot: in plaats van een betaling tussen 15 decoys te verbergen, zou een bewijs hem tussen alle geschikte outputs op de keten plaatsen. Enkele dagen eerder had een reorg van 18 blokken, toegeschreven aan het miningexperiment van Qubic, de veiligheid van de keten weer in het nieuws gebracht.'
    },
    '2026-01-14': {
      title: 'Het record: $798.91',
      body: 'XMR verbrak op 12 januari zijn record uit 2018 en piekte op de 14e op $798.91. Privacycoins leidden een rotatie in de markt, en de marktwaarde van Monero passeerde $13 miljard.'
    },
    '2026-02-06': {
      title: 'De kater: $278',
      body: 'Zes weken na het record handelt XMR zo laag als $278 en sluit rond $292, meer dan 60% onder de piek.'
    },
    '2026-04-28': {
      title: 'FCMP++ b\u00e8ta opent',
      body: 'Beta-stressnet v1.0 wordt gepubliceerd voor publieke tests; in september voegt een derde b\u00e8ta ondersteuning voor hot/cold wallets en RandomX v2-tests toe. Hardware wallets, multisig en transactiebewijzen ontbreken nog, en er is geen datum voor mainnet \u2014 ontwikkelaars wijzen op 2027.'
    },
    '2025-08-12': {
      title: 'Qubic claimt het netwerk',
      body: 'De Qubic-pool zegt dat hij 51% van Monero\u2019s hashkracht heeft gepasseerd en reorganiseert de keten zes blokken diep. XMR zakt ruim 9% en Kraken pauzeert voor de zekerheid stortingen. Qubic noemt het een demonstratie van selfish mining; een peer-reviewed studie een jaar later schat zijn gemiddelde aandeel op 23% en vindt geen blijvende meerderheid.'
    },
    '2026-11-20': {
      title: 'Verpakt Monero gaat naar nul',
      body: 'Een wallet die door de maker van XMR1 \u2014 Wagyu\u2019s verpakte Monero \u2014 werd gefinancierd, verkoopt in een half uur ongeveer $13,5 miljoen en de token gaat van $488 naar ongeveer $1. Het echte XMR en de XMR-futures op Hyperliquid bewegen nauwelijks. PerpetualCow, die voor Wagyu spreekt, wijt het aan een gestolen deployer-sleutel bij de hoster en belooft persoonlijke terugbetalingen.'
    },
    '2026-11-30': {
      title: 'De daling van november',
      body: 'Na oktober op $598 te hebben gesloten, levert XMR in november een derde in en handelt eind november rond $415, terwijl de hele markt verkoopt.'
    }
  }
};

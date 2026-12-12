window.XMR_LOCALES = window.XMR_LOCALES || {};
window.XMR_LOCALES.it = {
  meta: {
    title: 'Monero, lungo la linea del prezzo \u2014 dal 2014 a oggi',
    description: 'Dodici anni del prezzo di Monero raccontati come una linea del tempo. Ogni punto sulla linea \u00e8 un evento: un fork, un delisting, un record.'
  },
  ui: {
    langLabel: 'Lingua',
     themeLight: 'Passa al tema chiaro',
     themeDark: 'Passa al tema scuro',
    shareLabel: 'Condividi',
    shareCopied: 'Link copiato',
    shareTitle: 'Copia il link a questa pagina, con la sua anteprima',

    embedKicker: 'Incorpora',
    embedTitle: 'Metti questa cronologia sul tuo sito',
    embedNote: 'Copia il codice qui sotto e incollalo in qualsiasi pagina che accetta HTML. Il riquadro mostra lo stesso grafico e gli stessi eventi, e resta aggiornato da solo.',
    embedCodeLabel: 'Codice iframe',
    embedCopy: 'Copia codice',
    embedCopyLink: 'Copia link',
    embedCopied: 'Copiato',
    embedLinkLabel: 'Oppure solo il link',
    embedOpenFull: 'Apri la cronologia completa',
    heroNote: 'La storia del prezzo di Monero, da maggio 2014 a oggi',
    heroH1a: 'Il prezzo della ',
    heroH1em: 'privacy',
    heroH1b: ', in una riga.',
    lede: 'Monero \u00e8 stato definito un referendum sulla **privacy finanziaria**. Questo \u00e8 quel referendum trasformato in una linea del tempo: **la linea \u00e8 il mercato**, i punti sono i giorni in cui la rete \u00e8 cambiata sotto di essa \u2014 un fork che ha nascosto gli importi, un exchange che se n\u2019\u00e8 andato, un record che ha impiegato **otto anni** a cadere. Si apre a maggio 2014 con un anno sullo schermo: scorri e la pagina resta ferma mentre gli anni passano di lato, poi ti lascia andare.',

    statHigh: 'Massimo di chiusura',
    statLow: 'Minimo di chiusura',
    statSince: 'Dal primo prezzo',

    chartTitle: 'Dodici anni, un anno alla volta',
    chartHint: 'Scorri per viaggiare. La pagina si ferma qui mentre la linea corre dal 2014 a oggi, poi prosegue verso il basso.',
    chartAria: 'Prezzo di Monero dal 2014 a oggi, un anno per schermata, con {n} eventi annotati',
    stageAria: 'Linea del tempo del prezzo di Monero, dal 2014 a oggi',
    railAria: 'Tutti e dodici gli anni: clicca per saltare a un punto',
    keepScrolling: 'continua a scorrere',
    swipeNote: 'scorri di lato',
    today: 'oggi',
    close: 'Chiudi',
    prev: 'Evento precedente',
    next: 'Evento successivo',
    eventListAria: 'Linea del tempo di Monero, tutti gli eventi',
    priceThatDay: '{price} quel giorno',
    beforeFirst: 'prima del primo prezzo',

    connecting: 'connessione\u2026',
    liveStamp: 'live \u00b7 CoinGecko \u00b7 {time} UTC',
    liveOffline: 'feed live non disponibile \u00b7 mostro la chiusura del {date}',
    change24h: '{change}% \u00b7 24h',

    foot1: 'Prezzo: chiusure giornaliere XMR/USD su Bitfinex. Il tratto 2014\u20132016 \u00e8 ricostruito da XMR/BTC su Poloniex moltiplicato per BTC/USD, ed \u00e8 per questo che i prezzi pi\u00f9 antichi sono approssimativi. Prezzo live dalle API pubbliche di CoinGecko, aggiornato una volta al minuto.',
    foot2: 'Date degli eventi: la tabella degli hard fork su Monero GitHub, le note di rilascio e la roadmap di getmonero.org, gli avvisi di delisting di Binance e OKX, l\u2019annuncio di chiusura di LocalMonero e gli articoli di CoinDesk, Decrypt, DL News e le note del Monero Research Lab. Una linea del tempo visiva, non un consiglio di investimento.',
    madeWith: 'Fatto con \u2665 da',
    noscript: 'Questa linea del tempo si disegna con JavaScript: serve attivarlo.',

    wireKicker: 'Il telegrafo',
    wireTitle: 'Dopo questa cronologia',
    wireNote: 'Titoli su Monero raccolti da fonti pubbliche, dal più recente al più vecchio. La linea qui sopra resta una storia scritta a mano; questo telegrafo la continua.',
    wireEmpty: 'Al momento il telegrafo tace. Torna tra qualche minuto.',

    cat: {
      protocol: 'Protocollo',
      price: 'Prezzo',
      exchange: 'Exchange',
      research: 'Ricerca',
      community: 'Comunit\u00e0'
    },
    months: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']
  },
  events: {
    '2014-04-18': {
      title: 'Monero va online',
      body: 'Nato come fork del codice CryptoNote di Bytecoin, senza premine e senza ICO. Nel giro di poche settimane il manutentore originale si \u00e8 fatto da parte e il progetto \u00e8 passato a un gruppo di volontari che lo porta avanti ancora oggi.'
    },
    '2015-01-14': {
      title: 'Ventuno centesimi',
      body: 'Il prezzo pi\u00f9 basso mai registrato per Monero: $0.214, lo stesso giorno in cui Bitcoin tocc\u00f2 il proprio minimo del 2015. La liquidit\u00e0 era quasi nulla; la rete continuava a produrre blocchi.'
    },
    '2017-01-05': {
      title: 'RingCT nasconde gli importi',
      body: 'Le transazioni riservate ad anello si attivano al blocco 1,220,516, avvolgendo ogni importo in una prova crittografica. I wallet le hanno adottate in fretta; renderle obbligatorie ha richiesto il resto dell\u2019anno.'
    },
    '2017-03-16': {
      title: 'Prima chiusura sopra $20',
      body: 'XMR chiude sopra i $20 per la prima volta, nove mesi prima del picco del ciclo.'
    },
    '2017-08-25': {
      title: 'Prima chiusura sopra $100',
      body: 'Tre mesi dopo aver superato i $20, XMR chiude sopra i $100. Nello stesso mese arriva Monerujo, il primo wallet mobile di Monero.'
    },
    '2017-09-16': {
      title: 'La privacy smette di essere opzionale',
      body: 'La v0.11 Helium Hydra impone RingCT su ogni transazione e alza la dimensione minima dell\u2019anello a cinque, cos\u00ec nessun wallet pu\u00f2 inviare di nascosto un pagamento trasparente.'
    },
    '2017-11-28': {
      title: 'Prima chiusura sopra $200',
      body: 'L\u2019ultima soglia tonda prima del picco del ciclo, raggiunta 95 giorni dopo i $100.'
    },
    '2017-12-20': {
      title: 'Il massimo del 2017: $469',
      body: 'XMR chiude il rally a $469. In dodici mesi \u00e8 passato da una cifra a tre. Quel record sarebbe rimasto in piedi per otto anni.'
    },
    '2018-04-06': {
      title: 'Gli ASIC fuori',
      body: 'Il fork dell\u2019aprile 2018 passa a CryptoNight variant 1, alza la dimensione minima dell\u2019anello a sette e introduce il primo supporto per gli hardware wallet. L\u2019hardware da mining costruito per il vecchio algoritmo smette di funzionare.'
    },
    '2018-10-18': {
      title: 'Bulletproofs',
      body: 'Le Bulletproofs riducono le range proof di circa l\u201980%, le commissioni calano nettamente e la dimensione dell\u2019anello viene fissata a 11, cos\u00ec i wallet non possono pi\u00f9 scegliere un livello di privacy pi\u00f9 debole.'
    },
    '2019-11-30': {
      title: 'RandomX rende il mining uno sport da CPU',
      body: 'RandomX sostituisce CryptoNight come proof of work, pensato per resistere agli ASIC e alle GPU e per tenere il mining sui computer di tutti i giorni.'
    },
    '2020-10-17': {
      title: 'Le firme CLSAG',
      body: 'La v0.17 Oxygen Orion riduce le firme ad anello con CLSAG, rendendo le transazioni circa il 20\u201325% pi\u00f9 piccole e pi\u00f9 rapide da verificare, mentre Dandelion++ migliora la privacy della rete.'
    },
    '2021-05-09': {
      title: 'Il massimo del 2021: $484',
      body: 'XMR chiude a $484, un soffio sopra il massimo del 2018. Il vecchio record su base giornaliera avrebbe resistito per altri quattro anni e mezzo.'
    },
    '2021-08-01': {
      title: 'Da Monero a Bitcoin, in modo atomico',
      body: 'Viene dimostrato uno swap atomico funzionante tra Monero e Bitcoin, una via per scambiare XMR senza intermediari. Due mesi dopo parte P2Pool, il pool di mining decentralizzato.'
    },
    '2022-06-09': {
      title: 'Inizia la tail emission',
      body: 'Al blocco 2,641,623 l\u2019emissione principale termina e parte una ricompensa permanente di 0.6 XMR per blocco, circa 0.3 XMR al minuto per sempre. Monero non ha un tetto massimo, e lo ha scelto.'
    },
    '2022-08-13': {
      title: 'Anello a 16',
      body: 'L\u2019aggiornamento di rete v0.18 Fluorine Fermi porta la dimensione dell\u2019anello da 11 a 16, aggiunge Bulletproofs+ e i view tag e riduce del 30\u201340% il tempo di sincronizzazione del wallet.'
    },
    '2024-02-20': {
      title: 'Binance delista XMR',
      body: 'Binance rimuove XMR/BTC, XMR/ETH, XMR/USDT e XMR/BNB, poche settimane dopo che OKX ha mollato le coppie su Monero. Il prezzo scende di circa il 30% ai minimi da 20 mesi, e pi\u00f9 tardi anche Kraken lascia il SEE.'
    },
    '2024-05-07': {
      title: 'LocalMonero chiude',
      body: 'Il pi\u00f9 grande marketplace peer-to-peer di Monero disattiva le nuove iscrizioni, ferma gli scambi il 14 maggio e chiude il sito a novembre, dopo sette anni.'
    },
    '2024-11-15': {
      title: 'Il fondo: $142',
      body: 'Dopo un anno di delisting, XMR chiude vicino ai $142, circa il 70% sotto il picco del 2021.'
    },
    '2025-09-27': {
      title: 'FCMP++ diventa pubblico',
      body: 'La prima stressnet alpha pubblica porta FCMP++ e Carrot: invece di nascondere un pagamento tra 15 esche, una prova lo collocherebbe tra ogni output idoneo della catena. Pochi giorni prima, una riorganizzazione di 18 blocchi attribuita all\u2019esperimento di mining di Qubic aveva riportato la sicurezza della catena in prima pagina.'
    },
    '2026-01-14': {
      title: 'Il record: $798.91',
      body: 'XMR ha superato il record del 2018 il 12 gennaio, poi ha toccato il picco a $798.91 il 14. Le privacy coin hanno guidato una rotazione di mercato e il valore di mercato di Monero ha superato i $13 miliardi.'
    },
    '2026-02-06': {
      title: 'Il dopo-festa: $278',
      body: 'Sei settimane dopo il record, XMR scende fino a $278 e chiude intorno ai $292, oltre il 60% sotto il picco.'
    },
    '2026-04-28': {
      title: 'Apre la beta di FCMP++',
      body: 'La stressnet beta v1.0 viene pubblicata per i test pubblici; a settembre una terza beta aggiunge il supporto hot/cold wallet e i test di RandomX v2. Mancano ancora hardware wallet, multisig e prove di transazione, e non c\u2019\u00e8 una data per la mainnet \u2014 gli sviluppatori indicano il 2027.'
    },
    '2025-08-12': {
      title: 'Qubic dice di avere la rete',
      body: 'Il pool di Qubic afferma di aver superato il 51% dell\u2019hashrate di Monero e riorganizza la catena per sei blocchi. XMR perde circa il 9% e Kraken sospende i depositi per precauzione. Qubic la presenta come una dimostrazione di selfish mining; uno studio peer-reviewed un anno dopo stima la sua quota media al 23% e non trova una maggioranza stabile.'
    },
    '2026-11-20': {
      title: 'Il Monero incartato muore',
      body: 'Un wallet finanziato dal creatore di XMR1, il Monero incartato di Wagyu, vende circa 13,5 milioni di dollari in mezz\u2019ora e il token passa da $488 a circa $1. L\u2019XMR nativo e i future su XMR di Hyperliquid si muovono appena. PerpetualCow, portavoce di Wagyu, dà la colpa a una chiave rubata all\u2019hosting del progetto e promette rimborsi personali.'
    },
    '2026-11-30': {
      title: 'Il calo di novembre',
      body: 'Dopo aver chiuso ottobre a $598, XMR cede un terzo a novembre e scambia intorno ai $415 a fine mese, mentre tutto il mercato vende.'
    }
  }
};

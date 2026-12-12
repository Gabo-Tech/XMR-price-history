/* Valencià — traducció de la línia temporal del preu de Monero. */

window.XMR_LOCALES = window.XMR_LOCALES || {};

window.XMR_LOCALES.ca = {
  meta: {
    title: 'Monero, al llarg de la línia del preu \u2014 2014 fins a hui',
    description: 'Dotze anys del preu de Monero com una línia temporal. Cada punt de la línia és un fet: una bifurcació, una retirada d\u2019un exchange, un rècord.'
  },

  ui: {
    langLabel: 'Idioma',
     themeLight: 'Canviar al tema clar',
     themeDark: 'Canviar al tema fosc',
    shareLabel: 'Comparteix',
    shareCopied: 'Enllaç copiat',
    shareTitle: 'Copia l’enllaç a esta pàgina, amb la seua targeta de previsualització',

    embedKicker: 'Incrustar',
    embedTitle: 'Posa esta línia de temps en la teua web',
    embedNote: 'Copia el codi de baix i pega’l en qualsevol pàgina que accepte HTML. El marc mostra el mateix gràfic i els mateixos fets, i es manté al dia tot sol.',
    embedCodeLabel: 'Codi iframe',
    embedCopy: 'Copiar codi',
    embedCopyLink: 'Copiar enllaç',
    embedCopied: 'Copiat',
    embedLinkLabel: 'O només l’enllaç',
    embedOpenFull: 'Obrir la línia de temps completa',
    heroNote: 'Una història del preu de Monero, de maig de 2014 fins a hui',
    heroH1a: 'El preu de la ',
    heroH1em: 'privadesa',
    heroH1b: ', en una línia.',
    lede: 'S’ha dit que Monero és un referèndum sobre **la privadesa financera**. Ací el teniu dibuixat com una línia temporal: **la línia és el mercat**, i els punts són els dies en què la xarxa va canviar per davall — una bifurcació que va amagar les quantitats, un exchange que se’n va anar, un rècord que va tardar **huit anys** a caure. Comença al maig de 2014 amb un any en pantalla: fes scroll i la pàgina es queda quieta mentres els anys passen de costat, i després et deixa continuar.',

    statHigh: 'Tancament més alt',
    statLow: 'Tancament més baix',
    statSince: 'Des del primer preu',

    chartTitle: 'Dotze anys, un any a la vegada',
    chartHint: 'Fes scroll per viatjar. La pàgina es deté ací mentres la línia recorre de 2014 fins a hui, i després continua cap avall.',
    chartAria: 'Preu de Monero de 2014 fins a hui, un any per pantalla, amb {n} fets anotats',
    stageAria: 'Línia temporal del preu de Monero, que comença en 2014 i arriba fins a hui',
    railAria: 'Els dotze anys sencers: fes clic per a saltar a un punt',
    keepScrolling: 'continua fent scroll',
    swipeNote: 'llisca cap als costats',
    today: 'hui',
    close: 'Tanca',
    prev: 'Fet anterior',
    next: 'Fet següent',
    eventListAria: 'Línia temporal de Monero, tots els fets',
    priceThatDay: '{price} eixe dia',
    beforeFirst: 'abans del primer preu',

    connecting: 'connectant\u2026',
    liveStamp: 'en directe \u00b7 CoinGecko \u00b7 {time} UTC',
    liveOffline: 'sense connexió al feed \u00b7 es mostra el tancament del {date}',
    change24h: '{change}% \u00b7 24h',

    foot1: 'Història del preu: tancaments diaris de Bitfinex XMR/USD. El tram de 2014\u20132016 està reconstruït a partir de Poloniex XMR/BTC multiplicat per BTC/USD, i per això els preus més antics són una aproximació. El preu en directe ve de l\u2019API pública de CoinGecko i s\u2019actualitza cada minut.',
    foot2: 'Dates dels fets: la taula de bifurcacions de Monero a GitHub, les notes de versió i el full de ruta de getmonero.org, els avisos de retirada de Binance i OKX, l\u2019anunci de tancament de LocalMonero, i la cobertura de CoinDesk, Decrypt, DL News i les notes del Monero Research Lab. És una línia temporal visual, no un consell d\u2019inversió.',
    madeWith: 'Fet amb \u2665 per',
    noscript: 'Esta línia temporal es dibuixa amb JavaScript, així que cal tindre\u2019l activat.',

    wireKicker: 'El fil',
    wireTitle: 'Després d’esta cronologia',
    wireNote: 'Titulars sobre Monero recollits de fonts públiques, del més recent al més antic. La línia de dalt continua sent una història escrita a mà; este fil la continua.',
    wireEmpty: 'El fil està en silenci ara mateix. Torna d’ací a uns minuts.',

    cat: {
      protocol: 'Protocol',
      price: 'Preu',
      exchange: 'Exchange',
      research: 'Recerca',
      community: 'Comunitat'
    },
    months: ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.']
  },

  events: {
    '2014-04-18': {
      title: 'Monero comença a funcionar',
      body: 'Va nàixer d\u2019una bifurcació del codi CryptoNote de Bytecoin, sense preminat i sense ICO. En poques setmanes el mantenidor original va fer un pas arrere i el projecte va passar a un grup de voluntaris que l\u2019han portat des de llavors.'
    },
    '2015-01-14': {
      title: 'Vint-i-un centaus',
      body: 'El preu més baix registrat de Monero: $0.214, el mateix dia que Bitcoin va tocar el seu mínim de 2015. La liquiditat era pràcticament nul·la; la xarxa va continuar produint blocs.'
    },
    '2017-01-05': {
      title: 'RingCT amaga les quantitats',
      body: 'Les transaccions confidencials d\u2019anell s\u2019activen en el bloc 1.220.516 i emboliquen cada quantitat en una prova criptogràfica. Les carteres les van adoptar de seguida; fer-les obligatòries va ocupar la resta de l\u2019any.'
    },
    '2017-03-16': {
      title: 'Primer tancament per damunt de $20',
      body: 'XMR tanca per damunt de $20 per primera vegada, nou mesos abans del màxim del cicle.'
    },
    '2017-08-25': {
      title: 'Primer tancament per damunt de $100',
      body: 'Tres mesos després de creuar els $20, XMR tanca per damunt de $100. La primera cartera mòbil de Monero, Monerujo, va eixir eixe mateix mes.'
    },
    '2017-09-16': {
      title: 'La privadesa deixa de ser opcional',
      body: 'La v0.11 Helium Hydra exigix RingCT en cada transacció i apuja la grandària mínima de l\u2019anell a cinc, així que cap cartera pot enviar en silenci un pagament transparent.'
    },
    '2017-11-28': {
      title: 'Primer tancament per damunt de $200',
      body: 'L\u2019últim número redó abans del màxim del cicle, assolit 95 dies després dels $100.'
    },
    '2017-12-20': {
      title: 'El sostre de 2017: $469',
      body: 'XMR tanca la correguda alcista en $469. En dotze mesos va passar d\u2019un dígit a tres. Eixe rècord aguantaria huit anys.'
    },
    '2018-04-06': {
      title: 'Fora els ASIC',
      body: 'La bifurcació d\u2019abril de 2018 passa a CryptoNight variant 1, apuja la grandària mínima de l\u2019anell a set i afegix el primer suport per a carteres de maquinari. El maquinari de mineria fet per a l\u2019algoritme anterior deixa de funcionar.'
    },
    '2018-10-18': {
      title: 'Bulletproofs',
      body: 'Les Bulletproofs reduïxen les proves de rang al voltant d\u2019un 80%, les comissions cauen en picat i la grandària de l\u2019anell es fixa en 11, de manera que les carteres ja no poden triar una opció de privadesa més fluixa.'
    },
    '2019-11-30': {
      title: 'RandomX convertix la mineria en un esport de CPU',
      body: 'RandomX substituïx CryptoNight com a prova de treball, dissenyada per a resistir els ASIC i les GPU i mantindre la mineria en ordinadors normals.'
    },
    '2020-10-17': {
      title: 'Signatures CLSAG',
      body: 'La v0.17 Oxygen Orion reduïx les signatures d\u2019anell amb CLSAG, fa les transaccions aproximadament un 20\u201325% més menudes i més ràpides de verificar, mentres Dandelion++ millora la privadesa de la xarxa.'
    },
    '2021-05-09': {
      title: 'El sostre de 2021: $484',
      body: 'XMR tanca en $484, un pèl per damunt del màxim de 2018. El vell rècord en tancament diari aguantaria quatre anys i mig més.'
    },
    '2021-08-01': {
      title: 'De Monero a Bitcoin, de manera atòmica',
      body: 'Es demostra un intercanvi atòmic Monero\u2013Bitcoin que funciona, una via per a operar amb XMR sense cap custodi. P2Pool, el pool de mineria descentralitzat, arranca dos mesos després.'
    },
    '2022-06-09': {
      title: 'Comença l\u2019emissió de cua',
      body: 'En el bloc 2.641.623 s\u2019acaba l\u2019emissió principal i comença una recompensa permanent de 0.6 XMR per bloc, uns 0.3 XMR per minut per sempre. Monero no té un límit dur, i és a propòsit.'
    },
    '2022-08-13': {
      title: 'Anell de 16',
      body: 'L\u2019actualització de xarxa v0.18 Fluorine Fermi apuja la grandària de l\u2019anell d\u201911 a 16, afegix Bulletproofs+ i etiquetes de vista, i retalla el temps de sincronització de la cartera un 30\u201340%.'
    },
    '2024-02-20': {
      title: 'Binance retira XMR',
      body: 'Binance elimina XMR/BTC, XMR/ETH, XMR/USDT i XMR/BNB, poques setmanes després que OKX deixara anar els seus parells de Monero. El preu cau al voltant d\u2019un 30% fins a un mínim de 20 mesos, i més tard Kraken també se\u2019n va de l\u2019EEE.'
    },
    '2024-05-07': {
      title: 'LocalMonero tanca',
      body: 'El mercat entre iguals de Monero més gran desactiva els registres nous, atura les operacions el 14 de maig i tanca el lloc al novembre, després de set anys.'
    },
    '2024-11-15': {
      title: 'El fons: $142',
      body: 'Després d\u2019un any de retirades, XMR tanca prop de $142, aproximadament un 70% per davall del màxim de 2021.'
    },
    '2025-09-27': {
      title: 'FCMP++ es fa públic',
      body: 'La primera stressnet alfa pública porta FCMP++ i Carrot: en lloc d\u2019amagar un pagament entre 15 esquerps, una prova el situaria entre totes les eixides elegibles de la cadena. Dies abans, una reorganització de 18 blocs atribuïda a l\u2019experiment de mineria de Qubic havia tornat a posar la seguretat de la cadena en els titulars.'
    },
    '2026-01-14': {
      title: 'El rècord: $798.91',
      body: 'XMR va trencar el seu rècord de 2018 el 12 de gener i va tocar màxims en $798.91 el dia 14. Les monedes de privadesa van liderar una rotació del mercat, i el valor de mercat de Monero va passar dels 13.000 milions de dòlars.'
    },
    '2026-02-06': {
      title: 'La ressaca: $278',
      body: 'Sis setmanes després del rècord, XMR baixa fins a $278 i tanca prop de $292, més d\u2019un 60% per davall del màxim.'
    },
    '2026-04-28': {
      title: 'S\u2019obri la beta de FCMP++',
      body: 'Es publica la beta stressnet v1.0 per a proves públiques; cap a setembre una tercera beta afegix suport per a carteres calenta/freda i proves de RandomX v2. Encara falten carteres de maquinari, multifirma i proves de transacció, i no hi ha data per a la mainnet \u2014 els desenvolupadors apunten a 2027.'
    },
    '2025-08-12': {
      title: 'Qubic diu que té la xarxa',
      body: 'El pool de Qubic afirma que va superar el 51% de la potència de càlcul de Monero i reorganitza la cadena sis blocs. XMR cau al voltant d\u2019un 9% i Kraken pausa els depòsits per precaució. Qubic ho presenta com una demostració de mineria egoista; un estudi revisat per parells un any després estima la seua quota mitjana en un 23% i no troba una majoria sostinguda.'
    },
    '2026-11-20': {
      title: 'El Monero embolicat mor',
      body: 'Una cartera finançada pel creador d\u2019XMR1, el Monero embolicat de Wagyu, ven uns 13,5 milions de dòlars en mitja hora i el token passa de $488 a prop de $1. L\u2019XMR natiu i els futurs d\u2019XMR a Hyperliquid a penes es mouen. PerpetualCow, portaveu de Wagyu, culpa una clau robada a l\u2019allotjament del projecte i promet tornar els diners als compradors.'
    },
    '2026-11-30': {
      title: 'La caiguda de novembre',
      body: 'Després de tancar octubre en $598, XMR cedix un terç al novembre i opera prop de $415 a final de mes, mentres tot el mercat ven.'
    }
  }
};

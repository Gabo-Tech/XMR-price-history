window.XMR_LOCALES = window.XMR_LOCALES || {};
window.XMR_LOCALES.es = {
  meta: {
    title: 'Monero, a lo largo de la línea del precio — de 2014 a hoy',
    description: 'Doce años del precio de Monero dibujados como una cronología. Cada punto de la línea es un evento: una bifurcación, una exclusión, un récord.'
  },
  ui: {
    langLabel: 'Idioma',
     themeLight: 'Cambiar al tema claro',
     themeDark: 'Cambiar al tema oscuro',
    shareLabel: 'Compartir',
    shareCopied: 'Enlace copiado',
    shareTitle: 'Copia el enlace a esta página, con su tarjeta de previsualización',

    embedKicker: 'Insertar',
    embedTitle: 'Pon esta línea de tiempo en tu web',
    embedNote: 'Copia el código de abajo y pégalo en cualquier página que acepte HTML. El marco muestra el mismo gráfico y los mismos eventos, y se mantiene al día solo.',
    embedCodeLabel: 'Código iframe',
    embedCopy: 'Copiar código',
    embedCopyLink: 'Copiar enlace',
    embedCopied: 'Copiado',
    embedLinkLabel: 'O solo el enlace',
    embedOpenFull: 'Abrir la línea de tiempo completa',
    heroNote: 'Una historia del precio de Monero, de mayo de 2014 a hoy',
    heroH1a: 'El precio de la ',
    heroH1em: 'privacidad',
    heroH1b: ', en una línea.',
    lede: 'A Monero se le ha llamado un referéndum sobre **la privacidad financiera**. Este es ese referéndum dibujado como una cronología: **la línea es el mercado** y los puntos son los días en que la red cambió bajo ella — una bifurcación que ocultó los importes, un exchange que se marchó, un récord que tardó **ocho años** en romperse. Abre en mayo de 2014 con un año en pantalla: desplázate y la página se queda quieta mientras los años pasan de lado, y después te deja seguir.',

    statHigh: 'Cierre más alto',
    statLow: 'Cierre más bajo',
    statSince: 'Desde el primer precio',

    chartTitle: 'Doce años, un año cada vez',
    chartHint: 'Desplázate para viajar. La página se detiene aquí mientras la línea recorre de 2014 a hoy, y después continúa hacia abajo.',
    chartAria: 'Precio de Monero de 2014 a hoy, un año por pantalla, con {n} eventos anotados',
    stageAria: 'Cronología del precio de Monero, desde 2014 hasta hoy',
    railAria: 'Los doce años completos: haz clic para saltar a un punto',
    keepScrolling: 'sigue bajando',
    swipeNote: 'desliza',
    today: 'hoy',
    close: 'Cerrar',
    prev: 'Evento anterior',
    next: 'Evento siguiente',
    eventListAria: 'Cronología de Monero, todos los eventos',
    priceThatDay: '{price} ese día',
    beforeFirst: 'antes del primer precio',

    connecting: 'conectando…',
    liveStamp: 'en vivo · CoinGecko · {time} UTC',
    liveOffline: 'sin conexión en vivo · se muestra el cierre del {date}',
    change24h: '{change}% · 24 h',

    foot1: 'Historial de precios: cierres diarios XMR/USD de Bitfinex. El tramo de 2014 a 2016 se reconstruye a partir de XMR/BTC de Poloniex multiplicado por BTC/USD, y por eso los primeros precios son una aproximación. Precio en vivo de la API pública de CoinGecko, actualizado una vez por minuto.',
    foot2: 'Fechas de los eventos: la tabla de bifurcaciones de Monero en GitHub, las notas de versión y la hoja de ruta de getmonero.org, los avisos de exclusión de Binance y OKX, el anuncio de cierre de LocalMonero y la cobertura de CoinDesk, Decrypt, DL News y las notas del Monero Research Lab. Es una cronología visual, no asesoramiento de inversión.',
    madeWith: 'Hecho con ♥ por',
    noscript: 'Esta cronología se dibuja con JavaScript, así que necesita que esté activado.',

    wireKicker: 'El cable',
    wireTitle: 'Después de esta cronología',
    wireNote: 'Titulares sobre Monero recogidos de fuentes públicas, del más reciente al más antiguo. La línea de arriba sigue siendo una historia escrita a mano; este cable la continúa.',
    wireEmpty: 'El cable está en silencio ahora mismo. Vuelve en unos minutos.',

    cat: {
      protocol: 'Protocolo',
      price: 'Precio',
      exchange: 'Exchange',
      research: 'Investigación',
      community: 'Comunidad'
    },
    months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
  },
  events: {
    '2014-04-18': {
      title: 'Monero entra en funcionamiento',
      body: 'Nació de una bifurcación del código CryptoNote de Bytecoin, sin premine ni ICO. En pocas semanas el mantenedor original dio un paso atrás y el proyecto pasó a un grupo de voluntarios que lo ha dirigido desde entonces.'
    },
    '2015-01-14': {
      title: 'Veintiún céntimos',
      body: 'El precio más bajo registrado de Monero: $0.214, el mismo día en que Bitcoin marcó su propio mínimo de 2015. La liquidez era casi nula; la red siguió produciendo bloques.'
    },
    '2017-01-05': {
      title: 'RingCT oculta los importes',
      body: 'Las transacciones confidenciales de anillo se activan en el bloque 1,220,516 y envuelven cada importe en una prueba criptográfica. Las carteras las adoptaron rápido; hacerlas obligatorias llevó el resto del año.'
    },
    '2017-03-16': {
      title: 'Primer cierre por encima de $20',
      body: 'XMR cierra por encima de $20 por primera vez, nueve meses antes del máximo del ciclo.'
    },
    '2017-08-25': {
      title: 'Primer cierre por encima de $100',
      body: 'Tres meses después de cruzar los $20, XMR cierra por encima de $100. La primera cartera móvil de Monero, Monerujo, salió el mismo mes.'
    },
    '2017-09-16': {
      title: 'La privacidad deja de ser opcional',
      body: 'La v0.11 Helium Hydra exige RingCT en todas las transacciones y eleva el tamaño mínimo del anillo a cinco, de modo que ninguna cartera puede enviar en silencio un pago transparente.'
    },
    '2017-11-28': {
      title: 'Primer cierre por encima de $200',
      body: 'La última cifra redonda antes del máximo del ciclo, alcanzada 95 días después de los $100.'
    },
    '2017-12-20': {
      title: 'El techo de 2017: $469',
      body: 'XMR cierra el ciclo alcista en $469. En doce meses pasó de un dígito a tres. Ese récord aguantaría ocho años.'
    },
    '2018-04-06': {
      title: 'Los ASIC, fuera',
      body: 'La bifurcación de abril de 2018 pasa a CryptoNight variante 1, eleva el tamaño mínimo del anillo a siete y añade el primer soporte para carteras hardware. El hardware de minería fabricado para el algoritmo anterior deja de funcionar.'
    },
    '2018-10-18': {
      title: 'Bulletproofs',
      body: 'Las Bulletproofs reducen las pruebas de rango alrededor de un 80%, las comisiones caen en picado y el tamaño del anillo se fija en 11 para que las carteras ya no puedan elegir una privacidad más débil.'
    },
    '2019-11-30': {
      title: 'RandomX convierte la minería en un deporte de CPU',
      body: 'RandomX sustituye a CryptoNight como prueba de trabajo, diseñado para resistir a los ASIC y las GPU y mantener la minería en ordenadores corrientes.'
    },
    '2020-10-17': {
      title: 'Firmas CLSAG',
      body: 'La v0.17 Oxygen Orion reduce las firmas de anillo con CLSAG, lo que hace las transacciones entre un 20 y un 25% más pequeñas y más rápidas de verificar, mientras Dandelion++ mejora la privacidad de la red.'
    },
    '2021-05-09': {
      title: 'El techo de 2021: $484',
      body: 'XMR cierra en $484, un pelo por encima del máximo de 2018. El viejo récord en cierre diario aguantaría otros cuatro años y medio.'
    },
    '2021-08-01': {
      title: 'De Monero a Bitcoin, de forma atómica',
      body: 'Se demuestra un intercambio atómico Monero–Bitcoin en funcionamiento, una vía para operar con XMR sin custodio. P2Pool, el pool de minería descentralizado, arranca dos meses después.'
    },
    '2022-06-09': {
      title: 'Empieza la emisión residual',
      body: 'En el bloque 2,641,623 termina la emisión principal y arranca una recompensa permanente de 0.6 XMR por bloque, unos 0.3 XMR por minuto para siempre. Monero no tiene tope, a propósito.'
    },
    '2022-08-13': {
      title: 'Anillo de 16',
      body: 'La actualización de red v0.18 Fluorine Fermi eleva el tamaño del anillo de 11 a 16, añade Bulletproofs+ y etiquetas de vista, y recorta un 30–40% el tiempo de sincronización de la cartera.'
    },
    '2024-02-20': {
      title: 'Binance excluye XMR',
      body: 'Binance retira XMR/BTC, XMR/ETH, XMR/USDT y XMR/BNB, semanas después de que OKX dejara sus pares de Monero. El precio cae alrededor de un 30% hasta un mínimo de 20 meses, y más tarde Kraken también abandona el EEE.'
    },
    '2024-05-07': {
      title: 'LocalMonero se apaga',
      body: 'El mayor mercado peer-to-peer de Monero desactiva los registros nuevos, detiene las operaciones el 14 de mayo y cierra el sitio en noviembre, después de siete años.'
    },
    '2024-11-15': {
      title: 'El suelo: $142',
      body: 'Tras un año de exclusiones, XMR cierra cerca de $142, aproximadamente un 70% por debajo del máximo de 2021.'
    },
    '2025-09-27': {
      title: 'FCMP++ se hace público',
      body: 'La primera stressnet alfa pública incluye FCMP++ y Carrot: en lugar de esconder un pago entre 15 señuelos, una prueba lo situaría entre todas las salidas elegibles de la cadena. Días antes, una reorganización de 18 bloques atribuida al experimento minero de Qubic había devuelto la seguridad de la cadena a los titulares.'
    },
    '2026-01-14': {
      title: 'El récord: $798.91',
      body: 'XMR rompió su récord de 2018 el 12 de enero y alcanzó un máximo de $798.91 el día 14. Las monedas de privacidad lideraron una rotación del mercado y el valor de mercado de Monero superó los 13,000 millones de dólares.'
    },
    '2026-02-06': {
      title: 'La resaca: $278',
      body: 'Seis semanas después del récord, XMR llega a operar en $278 y cierra cerca de $292, más de un 60% por debajo del máximo.'
    },
    '2026-04-28': {
      title: 'Abre la beta de FCMP++',
      body: 'Se publica la stressnet beta v1.0 para pruebas públicas; en septiembre una tercera beta añade compatibilidad con carteras caliente/fría y pruebas de RandomX v2. Todavía faltan carteras hardware, multifirma y pruebas de transacción, y no hay fecha para la mainnet: los desarrolladores apuntan a 2027.'
    },
    '2025-08-12': {
      title: 'Qubic dice tener la red',
      body: 'El pool de Qubic afirma que superó el 51% de la potencia de cálculo de Monero y reorganiza la cadena seis bloques. XMR cae alrededor de un 9% y Kraken pausa los depósitos por precaución. Qubic lo presenta como una demostración de minería egoísta; un estudio revisado por pares un año después estima su cuota media en un 23% y no encuentra una mayoría sostenida.'
    },
    '2026-11-20': {
      title: 'El Monero envuelto muere',
      body: 'Una cartera financiada por el creador de XMR1, el Monero envuelto de Wagyu, vende unos 13,5 millones de dólares en media hora y el token pasa de $488 a cerca de $1. El XMR nativo y los futuros de XMR en Hyperliquid apenas se mueven. PerpetualCow, portavoz de Wagyu, culpa a una clave robada en el alojamiento del proyecto y promete devolver el dinero a los compradores.'
    },
    '2026-11-30': {
      title: 'La caída de noviembre',
      body: 'Después de cerrar octubre en $598, XMR devuelve un tercio en noviembre y opera cerca de $415 a fin de mes, mientras todo el mercado vende.'
    }
  }
};

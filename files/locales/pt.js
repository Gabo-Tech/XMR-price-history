window.XMR_LOCALES = window.XMR_LOCALES || {};
window.XMR_LOCALES.pt = {
  meta: {
    title: 'Monero, ao longo da linha do preço — 2014 até hoje',
    description: 'Doze anos do preço do Monero como linha temporal. Cada ponto na linha é um acontecimento: um fork, uma exclusão, um recorde.'
  },
  ui: {
    langLabel: 'Idioma',
     themeLight: 'Mudar para o tema claro',
     themeDark: 'Mudar para o tema escuro',
    shareLabel: 'Partilhar',
    shareCopied: 'Ligação copiada',
    shareTitle: 'Copia a ligação para esta página, com o seu cartão de pré-visualização',

    embedKicker: 'Incorporar',
    embedTitle: 'Põe esta linha do tempo no teu site',
    embedNote: 'Copia o código abaixo e cola-o em qualquer página que aceite HTML. A moldura mostra o mesmo gráfico e os mesmos eventos, e mantém-se atualizada sozinha.',
    embedCodeLabel: 'Código iframe',
    embedCopy: 'Copiar código',
    embedCopyLink: 'Copiar ligação',
    embedCopied: 'Copiado',
    embedLinkLabel: 'Ou só a ligação',
    embedOpenFull: 'Abrir a linha do tempo completa',
    heroNote: 'Uma história do preço do Monero, de maio de 2014 até hoje',
    heroH1a: 'O preço da ',
    heroH1em: 'privacidade',
    heroH1b: ', numa só linha.',
    lede: 'O Monero já foi chamado um referendo sobre **a privacidade financeira**. Este é esse referendo desenhado como linha temporal: **a linha é o mercado**, os pontos são os dias em que a rede mudou por baixo dele — um fork que escondeu montantes, uma corretora que se afastou, um recorde que levou **oito anos** a cair. Abre em maio de 2014 com um ano no ecrã: deslize e a página fica parada enquanto os anos passam de lado, depois deixa-o seguir.',

    statHigh: 'Cotação máxima',
    statLow: 'Cotação mínima',
    statSince: 'Desde a primeira cotação',

    chartTitle: 'Doze anos, um ano de cada vez',
    chartHint: 'Deslize para viajar. A página fica aqui parada enquanto a linha corre de 2014 até hoje, e depois continua a descer.',
    chartAria: 'Preço do Monero de 2014 até hoje, um ano por ecrã, com {n} acontecimentos anotados',
    stageAria: 'Linha temporal do preço do Monero, a começar em 2014 e a correr até hoje',
    railAria: 'Os doze anos completos: clique para saltar para um ponto',
    keepScrolling: 'continue a deslizar',
    swipeNote: 'deslize para o lado',
    today: 'hoje',
    close: 'Fechar',
    prev: 'Acontecimento anterior',
    next: 'Acontecimento seguinte',
    eventListAria: 'Linha temporal do Monero, todos os acontecimentos',
    priceThatDay: '{price} nesse dia',
    beforeFirst: 'antes da primeira cotação',

    connecting: 'a ligar…',
    liveStamp: 'em direto · CoinGecko · {time} UTC',
    liveOffline: 'feed em direto indisponível · a mostrar o fecho de {date}',
    change24h: '{change}% · 24h',

    foot1: 'Histórico de preços: fechos diários XMR/USD da Bitfinex. O troço de 2014–2016 é reconstruído a partir do XMR/BTC da Poloniex multiplicado pelo BTC/USD, e é por isso que os primeiros preços são uma aproximação. Preço em direto da API pública da CoinGecko, atualizado uma vez por minuto.',
    foot2: 'Datas dos acontecimentos: a tabela de hard-forks do GitHub do Monero, as notas de lançamento e o roadmap do getmonero.org, os avisos de exclusão da Binance e da OKX, o anúncio de encerramento da LocalMonero e a cobertura do CoinDesk, do Decrypt, do DL News e das notas do Monero Research Lab. Feito como linha temporal visual, não é aconselhamento de investimento.',
    madeWith: 'Feito com ♥ por',
    noscript: 'Esta linha temporal desenha-se com JavaScript, por isso precisa que este esteja ativado.',

    wireKicker: 'O teletipo',
    wireTitle: 'Depois desta cronologia',
    wireNote: 'Manchetes sobre Monero recolhidas de fontes públicas, das mais recentes para as mais antigas. A linha acima continua a ser uma história escrita à mão; este teletipo dá-lhe seguimento.',
    wireEmpty: 'O teletipo está em silêncio agora. Volta daqui a uns minutos.',

    cat: {
      protocol: 'Protocolo',
      price: 'Preço',
      exchange: 'Corretora',
      research: 'Investigação',
      community: 'Comunidade'
    },
    months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  },
  events: {
    '2014-04-18': {
      title: 'O Monero entra em funcionamento',
      body: 'Nasceu de um fork do código CryptoNote do Bytecoin, sem pré-mineração e sem ICO. Em poucas semanas o mantenedor original afastou-se e o projeto passou para um grupo de voluntários que o conduz desde então.'
    },
    '2015-01-14': {
      title: 'Vinte e um cêntimos',
      body: 'O preço mais baixo registado do Monero: $0.214, no mesmo dia em que o Bitcoin marcou o seu mínimo de 2015. A liquidez era quase nula; a rede continuou a produzir blocos.'
    },
    '2017-01-05': {
      title: 'O RingCT esconde os montantes',
      body: 'As transações confidenciais em anel entram em vigor no bloco 1,220,516 e passam a envolver cada montante numa prova criptográfica. As carteiras adotaram-nas depressa; torná-las obrigatórias levou o resto do ano.'
    },
    '2017-03-16': {
      title: 'Primeiro fecho acima dos $20',
      body: 'O XMR fecha acima dos $20 pela primeira vez, nove meses antes do pico do ciclo.'
    },
    '2017-08-25': {
      title: 'Primeiro fecho acima dos $100',
      body: 'Três meses depois de cruzar os $20, o XMR fecha acima dos $100. A primeira carteira móvel do Monero, a Monerujo, chegou no mesmo mês.'
    },
    '2017-09-16': {
      title: 'A privacidade deixa de ser opcional',
      body: 'A v0.11 Helium Hydra exige RingCT em todas as transações e sobe o anel mínimo para cinco, para que nenhuma carteira possa enviar em silêncio um pagamento transparente.'
    },
    '2017-11-28': {
      title: 'Primeiro fecho acima dos $200',
      body: 'O último número redondo antes do pico do ciclo, alcançado 95 dias depois dos $100.'
    },
    '2017-12-20': {
      title: 'O topo de 2017: $469',
      body: 'O XMR fecha o ciclo de alta nos $469. Em doze meses passou de um dígito para três. Esse recorde aguentaria oito anos.'
    },
    '2018-04-06': {
      title: 'Adeus, ASICs',
      body: 'O fork de abril de 2018 passa para a variante 1 do CryptoNight, sobe o anel mínimo para sete e acrescenta o primeiro suporte a carteiras de hardware. O equipamento de mineração feito para o algoritmo antigo deixa de funcionar.'
    },
    '2018-10-18': {
      title: 'Bulletproofs',
      body: 'As Bulletproofs tornam as provas de intervalo cerca de 80% mais pequenas, as taxas caem a pique e o anel fica fixo em 11, para que as carteiras deixem de poder escolher um nível de privacidade mais fraco.'
    },
    '2019-11-30': {
      title: 'A RandomX torna a mineração um desporto de CPU',
      body: 'A RandomX substitui a CryptoNight como prova de trabalho, desenhada para resistir a ASICs e GPUs e manter a mineração em computadores comuns.'
    },
    '2020-10-17': {
      title: 'Assinaturas CLSAG',
      body: 'A v0.17 Oxygen Orion reduz as assinaturas em anel com CLSAG, tornando as transações cerca de 20–25% mais pequenas e mais rápidas de verificar, enquanto a Dandelion++ melhora a privacidade da rede.'
    },
    '2021-05-09': {
      title: 'O topo de 2021: $484',
      body: 'O XMR fecha nos $484, um fio acima do máximo de 2018. O velho recorde em fecho diário aguentaria mais quatro anos e meio.'
    },
    '2021-08-01': {
      title: 'Monero para Bitcoin, de forma atómica',
      body: 'É demonstrada uma troca atómica funcional entre Monero e Bitcoin, uma via para negociar XMR sem custodiante. A P2Pool, a pool de mineração descentralizada, arranca dois meses depois.'
    },
    '2022-06-09': {
      title: 'Começa a emissão residual',
      body: 'No bloco 2,641,623 termina a emissão principal e começa uma recompensa permanente de 0.6 XMR por bloco, cerca de 0.3 XMR por minuto para sempre. O Monero não tem limite máximo, de propósito.'
    },
    '2022-08-13': {
      title: 'Anel de 16',
      body: 'A atualização de rede v0.18 Fluorine Fermi sobe o anel de 11 para 16, acrescenta Bulletproofs+ e view tags, e corta 30–40% no tempo de sincronização das carteiras.'
    },
    '2024-02-20': {
      title: 'A Binance retira o XMR',
      body: 'A Binance remove os pares XMR/BTC, XMR/ETH, XMR/USDT e XMR/BNB, semanas depois de a OKX ter abandonado os seus pares de Monero. O preço cai cerca de 30% para um mínimo de 20 meses, e a Kraken acaba por sair também do EEE.'
    },
    '2024-05-07': {
      title: 'A LocalMonero encerra',
      body: 'O maior mercado peer-to-peer de Monero desativa novos registos, pára as negociações a 14 de maio e desliga o site em novembro, ao fim de sete anos.'
    },
    '2024-11-15': {
      title: 'O fundo: $142',
      body: 'Depois de um ano de exclusões, o XMR fecha perto dos $142, cerca de 70% abaixo do pico de 2021.'
    },
    '2025-09-27': {
      title: 'A FCMP++ torna-se pública',
      body: 'A primeira stressnet alfa pública traz a FCMP++ e o Carrot: em vez de esconder um pagamento entre 15 iscos, uma prova colocá-lo-ia entre todos os outputs elegíveis da cadeia. Dias antes, uma reorganização de 18 blocos atribuída à experiência de mineração da Qubic tinha voltado a pôr a segurança da cadeia nos títulos.'
    },
    '2026-01-14': {
      title: 'O recorde: $798.91',
      body: 'O XMR bate o recorde de 2018 a 12 de janeiro e atinge o pico de $798.91 no dia 14. As moedas de privacidade lideraram uma rotação do mercado, e o valor de mercado do Monero passou os $13 mil milhões.'
    },
    '2026-02-06': {
      title: 'A ressaca: $278',
      body: 'Seis semanas depois do recorde, o XMR negociava nos $278 e fecha perto dos $292, mais de 60% abaixo do pico.'
    },
    '2026-04-28': {
      title: 'Abre a beta da FCMP++',
      body: 'A beta stressnet v1.0 é publicada para testes públicos; em setembro uma terceira beta acrescenta suporte a carteiras quentes e frias e testes da RandomX v2. Carteiras de hardware, multisig e provas de transação continuam em falta, e não há data para a mainnet — os programadores apontam para 2027.'
    },
    '2025-08-12': {
      title: 'A Qubic diz que tem a rede',
      body: 'O pool da Qubic afirma ter passado os 51% do poder de computação do Monero e reorganiza a cadeia seis blocos. O XMR cai cerca de 9% e a Kraken suspende depósitos por precaução. A Qubic apresenta-o como uma demonstração de selfish mining; um estudo revisto por pares um ano depois estima a sua quota média em 23% e não encontra maioria sustentada.'
    },
    '2026-11-20': {
      title: 'O Monero embrulhado morre',
      body: 'Uma carteira financiada pelo criador do XMR1, o Monero embrulhado da Wagyu, vende cerca de 13,5 milhões de dólares em meia hora e o token passa de $488 para cerca de $1. O XMR nativo e os futuros de XMR na Hyperliquid quase não se movem. A PerpetualCow, porta-voz da Wagyu, culpa uma chave roubada no alojamento do projeto e promete reembolsos pessoais.'
    },
    '2026-11-30': {
      title: 'A queda de novembro',
      body: 'Depois de fechar outubro nos $598, o XMR devolve um terço em novembro e negocia perto dos $415 no fim do mês, com todo o mercado a vender.'
    }
  }
};

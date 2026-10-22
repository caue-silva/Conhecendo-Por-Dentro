/* =========================================================
   COLMEIA
   ========================================================= */
(() => {
  const quadro = (x, y, alt, conteudo = '') => `
    <rect x="${x}" y="${y}" width="90" height="${alt}" fill="url(#p-favo)" stroke="#7f5539" stroke-width="5"/>${conteudo}`;

  CENAS.push({
    id: 'colmeia',
    nome: 'Colmeia',
    emoji: '🐝',
    cor: '#f4a300',
    categoria: 'Lugar',
    resumo: 'Zum-zum! Conheça a rainha, os favos de mel, os bebês-abelha e as abelhas que dançam para conversar.',
    intro: 'Bem-vindo à colmeia! Use a lupa para ver os favos de mel lá dentro. Mas cuidado com as abelhas-guarda! 🐝',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <circle cx="1080" cy="100" r="44" fill="#ffd93d"/>
      <g class="nuvem">${D.nuvem(220, 100, 0.8)}</g>
      <path d="M0 520 Q300 470 600 520 T1200 510 V760 H0Z" fill="#80b918"/>
      <rect y="620" width="1200" height="140" fill="#55a630"/>
      ${[[80, 560], [160, 600], [250, 570], [960, 580], [1040, 550], [1120, 600]].map(([x, y], i) => D.em(x, y, ['🌼', '🌷', '🌸', '🌻', '🌼', '🌺'][i], 48)).join('')}
      ${D.em(150, 260, '🌳', 200)}`,

    dentro: `
      <!-- base e entrada -->
      <rect x="360" y="600" width="480" height="30" fill="#7f5539"/>
      <path d="M360 630 L340 660 M840 630 L860 660" stroke="#6f4518" stroke-width="12"/>
      <rect x="380" y="270" width="440" height="330" fill="#fff8e1" stroke="#7f5539" stroke-width="10"/>
      <!-- melgueira (andar do mel) -->
      ${[400, 504, 608, 712].map(x => quadro(x, 290, 118, `<rect x="${x + 6}" y="296" width="78" height="80" fill="#ffd166" opacity=".85"/>`)).join('')}
      ${D.rotulo(600, 286, 'MEL', '#7f5539', 13)}
      <!-- tela excluidora -->
      <rect x="380" y="414" width="440" height="10" fill="url(#p-grade)"/>
      <!-- ninho -->
      ${[400, 504, 608, 712].map(x => quadro(x, 430, 160, `<ellipse cx="${x + 45}" cy="512" rx="34" ry="44" fill="#b08968" opacity=".8"/>
        <ellipse cx="${x + 45}" cy="512" rx="40" ry="52" fill="none" stroke="#f77f00" stroke-width="8" opacity=".7"/>`)).join('')}
      ${D.em(452, 490, '👑', 18)}${D.em(452, 512, '🐝', 30)}
      ${D.em(560, 470, '🐝', 20)}${D.em(670, 540, '🐝', 20)}${D.em(760, 470, '🐝', 20)}${D.em(540, 340, '🐝', 20)}${D.em(740, 360, '🐝', 20)}
      ${D.em(660, 330, '🐝', 20)}${D.em(430, 360, '🐝', 20)}
      <!-- entrada e ventiladoras -->
      <rect x="520" y="588" width="160" height="12" fill="#3b2a1a"/>
      ${D.em(540, 578, '🐝', 18)}${D.em(660, 578, '🐝', 18)}
      <rect x="370" y="262" width="460" height="16" fill="#9c6644"/>`,

    fora: `
      <rect x="360" y="600" width="480" height="30" fill="#7f5539"/>
      <rect x="380" y="290" width="440" height="128" fill="#ffd166" stroke="#e09f3e" stroke-width="5"/>
      <rect x="380" y="418" width="440" height="182" fill="#ffe8a3" stroke="#e09f3e" stroke-width="5"/>
      <rect x="560" y="340" width="80" height="20" rx="10" fill="#e09f3e"/><rect x="560" y="490" width="80" height="20" rx="10" fill="#e09f3e"/>
      <path d="M350 290 L600 240 L850 290Z" fill="#9c6644"/>
      <rect x="520" y="588" width="160" height="12" fill="#3b2a1a"/>
      <path d="M500 612 H700 L720 630 H480Z" fill="#a98467"/>`,

    frente: `
      ${D.em(540, 578, '🐝', 18)}${D.em(620, 610, '🐝', 18)}
      <g class="anda">${D.em(920, 300, '🐝', 30)}${D.em(260, 420, '🐝', 26)}</g>
      <g class="so-ligado">${[[300, 300], [900, 420], [1000, 300], [200, 500], [880, 520], [700, 200]].map(([x, y], i) => `<g class="flutua" style="animation-delay:${i * .4}s">${D.em(x, y, '🐝', 26)}</g>`).join('')}</g>`,

    pontos: [
      { id: 'tampa', x: 600, y: 230, emoji: '🟫', titulo: 'Tampa e própolis',
        texto: 'As abelhas tapam todos os buraquinhos da colmeia com própolis, uma cola grudenta feita com resina das árvores. Ela protege contra vento e germes.',
        fato: 'Própolis vem do grego e quer dizer “em frente à cidade”, porque as abelhas usam na porta de casa!' },
      { id: 'mel', x: 800, y: 330, emoji: '🍯', titulo: 'A melgueira',
        texto: 'Neste andar de cima as abelhas guardam o mel. Quando cada favinho fica cheio, elas fecham com uma tampinha de cera.',
        fato: 'Para fazer meio quilo de mel, as abelhas visitam milhões de flores!' },
      { id: 'favo', x: 410, y: 400, emoji: '⬡', titulo: 'O favo de cera',
        texto: 'Os favos são feitos de cera, que sai de glândulas na barriga das abelhas. Cada casinha tem seis lados: um hexágono.',
        fato: 'O hexágono é o formato que guarda mais mel usando menos cera. As abelhas são ótimas engenheiras!' },
      { id: 'tela', x: 800, y: 418, emoji: '🚧', titulo: 'A tela excluidora',
        texto: 'Uma grade separa os andares. As operárias passam pelos buraquinhos, mas a rainha, que é maior, não consegue subir para o andar do mel.',
        fato: 'Assim o apicultor colhe o mel sem levar ovos junto.' },
      { id: 'rainha', x: 452, y: 548, emoji: '👑', titulo: 'A rainha',
        texto: 'Toda colmeia tem uma rainha. Ela é a maior abelha e a mãe de todas as outras: bota ovos o dia inteiro!',
        fato: 'Uma rainha pode botar mais de mil ovos num só dia.' },
      { id: 'cria', x: 653, y: 470, emoji: '🥚', titulo: 'O berçário',
        texto: 'No meio dos favos do ninho ficam os ovos e as larvas, os bebês-abelha. As abelhas-babá alimentam cada um deles.',
        fato: 'Uma abelha operária leva cerca de 21 dias para nascer, desde o ovinho.' },
      { id: 'polen', x: 757, y: 560, emoji: '🌼', titulo: 'O pão de abelha',
        texto: 'Em volta dos bebês, as abelhas guardam pólen das flores misturado com mel. É o “pão de abelha”, cheio de proteína.',
        fato: 'As abelhas carregam o pólen em “cestinhas” nas pernas de trás!' },
      { id: 'entrada', x: 600, y: 640, emoji: '💂', titulo: 'Entrada e guardas',
        texto: 'Na porta ficam as abelhas-guarda. Elas cheiram cada abelha que chega e só deixam entrar quem é da família.',
        fato: 'Cada colmeia tem um cheiro próprio, como uma senha secreta.' },
      { id: 'ventiladoras', x: 700, y: 572, emoji: '🌬️', titulo: 'As ventiladoras',
        texto: 'Quando faz calor, algumas abelhas batem as asas bem rápido na entrada, como ventiladores, para refrescar a colmeia.',
        fato: 'O vento delas também ajuda a secar o néctar até ele virar mel.' },
      { id: 'danca', x: 920, y: 250, emoji: '💃', titulo: 'A dança das abelhas',
        texto: 'Quando uma abelha acha flores boas, volta e dança no favo! O jeito da dança mostra para as outras a direção e a distância das flores.',
        fato: 'Essa dança se chama “dança do requebrado”. Um cientista ganhou um prêmio Nobel por descobrir isso!' },
    ],

    escondidos: [
      { id: 'joaninha', x: 776, y: 312, emoji: '🐞', nome: 'Joaninha', achou: 'a joaninha perdida no mel', tam: 14 },
      { id: 'formiga', x: 418, y: 580, emoji: '🐜', nome: 'Formiga', achou: 'a formiga espiã', tam: 14 },
      { id: 'pote', x: 512, y: 380, emoji: '🍯', nome: 'Pote de mel', achou: 'o potinho de mel', tam: 14 },
      { id: 'lagarta', x: 795, y: 590, emoji: '🐛', nome: 'Lagarta', achou: 'a lagarta escondida', tam: 14 },
    ],

    pessoas: [
      { emoji: '👑', nome: 'Rainha', texto: 'A mãe da colmeia: bota todos os ovos.' },
      { emoji: '🐝', nome: 'Operária', texto: 'Faz de tudo: limpa, cuida dos bebês, constrói favos, guarda a porta e busca néctar.' },
      { emoji: '😎', nome: 'Zangão', texto: 'É o macho da colmeia. Não tem ferrão e não busca comida.' },
      { emoji: '🧑‍🌾', nome: 'Apicultor', texto: 'Cuida das colmeias e colhe o mel usando roupa protetora e fumaça.' },
      { emoji: '🌼', nome: 'Flores', texto: 'Dão néctar e pólen às abelhas, e as abelhas levam o pólen de flor em flor.' },
    ],

    quiz: [
      { p: 'Qual é o formato das casinhas do favo?', opcoes: ['Hexágono (6 lados) ⬡', 'Círculo ⚪', 'Triângulo 🔺'], certa: 0,
        dica: 'Conte os lados de uma casinha do favo.', explica: 'Seis lados: o hexágono guarda mais mel com menos cera.' },
      { p: 'Quem bota os ovos na colmeia?', opcoes: ['O zangão', 'A rainha', 'O apicultor'], certa: 1,
        dica: 'Ela usa uma coroa no nosso desenho.', explica: 'A rainha é a mãe de todas as abelhas.' },
      { p: 'Como uma abelha conta às outras onde estão as flores?', opcoes: ['Mandando mensagem', 'Dançando', 'Desenhando um mapa'], certa: 1,
        dica: 'Ela se requebra no favo!', explica: 'A dança mostra a direção e a distância das flores.' },
      { p: 'Do que é feito o favo?', opcoes: ['Cera', 'Plástico', 'Papel'], certa: 0,
        dica: 'É a mesma coisa que se usa em velas.', explica: 'A cera sai do corpo das próprias abelhas.' },
      { p: 'O que fazem as abelhas-guarda?', opcoes: ['Dormem o dia todo', 'Vigiam a entrada', 'Fazem mel'], certa: 1,
        dica: 'Ficam lá na portinha da colmeia.', explica: 'Elas só deixam entrar as abelhas da família.' },
    ],

    acao: {
      rotulo: '🌼 Hora de buscar néctar', rotuloLigado: '🏠 Voltar para a colmeia', som: 'zumbido',
      falaLigar: 'Zum-zum-zum! As operárias saíram para visitar as flores! 🌸',
      falaDesligar: 'As abelhas voltaram com néctar e pólen. Hora de fazer mel! 🍯',
    },
  });
})();

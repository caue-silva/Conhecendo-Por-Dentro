/* =========================================================
   GUINDASTE
   ========================================================= */
(() => {
  const trelicaV = (x, y1, y2, larg) => {
    let d = `M${x} ${y1}V${y2}M${x + larg} ${y1}V${y2}`;
    for (let y = y1; y < y2; y += 30) d += `M${x} ${y}L${x + larg} ${y + 30}M${x} ${y}H${x + larg}`;
    return `<path d="${d}" stroke="#f9c74f" stroke-width="5" fill="none"/>`;
  };
  const trelicaH = (x1, x2, y, alt) => {
    let d = `M${x1} ${y}H${x2}M${x1} ${y + alt}H${x2}`;
    for (let x = x1; x < x2; x += 30) d += `M${x} ${y}L${x + 30} ${y + alt}`;
    return `<path d="${d}" stroke="#f9c74f" stroke-width="4" fill="none"/>`;
  };
  const estrutura = `
    ${trelicaV(430, 180, 580, 60)}
    ${trelicaH(460, 1150, 118, 30)}${trelicaH(170, 460, 118, 26)}
    <path d="M460 40 L450 118 M470 40 L480 118" stroke="#f9c74f" stroke-width="6"/>
    <path d="M465 40 L1150 118 M465 40 L170 118" stroke="#6c757d" stroke-width="2.5"/>`;

  CENAS.push({
    id: 'guindaste',
    nome: 'Guindaste',
    emoji: '🏗️',
    cor: '#f9a620',
    categoria: 'Máquina',
    resumo: 'Suba até a cabine lá no alto e descubra como um guindaste levanta toneladas sem tombar.',
    intro: 'Capacete na cabeça! Use a lupa para ver a cabine, os contrapesos e a fundação do guindaste. 🦺',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <g class="nuvem">${D.nuvem(300, 260, 0.7)}${D.nuvem(960, 230, 0.8)}</g>
      <g fill="#bde0fe">${[[0, 380, 120], [600, 420, 100]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${580 - y}"/>`).join('')}</g>
      <rect y="580" width="1200" height="180" fill="#c8b6a6"/>
      <rect y="572" width="1200" height="12" fill="#a68a64"/>
      ${estrutura}`,

    dentro: `
      <rect y="584" width="1200" height="176" fill="url(#p-terra)"/>
      <rect x="340" y="584" width="240" height="140" fill="url(#p-concreto)" stroke="#6c757d" stroke-width="4"/>
      ${[380, 420, 500, 540].map(x => `<rect x="${x}" y="590" width="6" height="128" fill="#9d0208"/>`).join('')}
      <path d="M440 580 V600 M480 580 V600" stroke="#495057" stroke-width="10"/>
      <!-- escada dentro da torre -->
      <path d="M452 190 V578 M468 190 V578 ${Array.from({ length: 26 }, (_, i) => `M452 ${200 + i * 15}H468`).join(' ')}" stroke="#495057" stroke-width="2"/>
      <!-- cabine -->
      <rect x="490" y="150" width="80" height="60" rx="6" fill="#e9ecef" stroke="#495057" stroke-width="4"/>
      ${D.em(520, 182, '👷', 34)}<rect x="545" y="188" width="18" height="6" fill="#212529"/>
      <!-- guincho e contrapesos -->
      <rect x="290" y="140" width="80" height="34" rx="6" fill="#495057"/>
      <circle cx="330" cy="157" r="14" fill="#adb5bd" stroke="#212529" stroke-width="3"/>
      ${[180, 215, 250].map(x => `<rect x="${x}" y="146" width="30" height="74" fill="url(#p-concreto)" stroke="#495057" stroke-width="2"/>`).join('')}
      ${D.rotulo(230, 238, 'CONTRAPESO', '#495057', 12)}
      <!-- prédio em obra (por dentro) -->
      <rect x="720" y="340" width="380" height="240" fill="#f8f9fa"/>
      ${[400, 460, 520].map(y => `<rect x="720" y="${y}" width="380" height="8" fill="#adb5bd"/>`).join('')}
      ${[720, 840, 970, 1092].map(x => `<rect x="${x}" y="340" width="8" height="240" fill="#adb5bd"/>`).join('')}
      ${D.em(780, 388, '👷‍♀️', 34)}${D.em(900, 448, '🧑‍🏭', 34)}${D.em(1040, 510, '👷', 34)}${D.em(1020, 568, '🧱', 24)}${D.em(870, 566, '🪣', 24)}`,

    fora: `
      <rect y="584" width="1200" height="176" fill="url(#p-terra)"/>
      <rect y="580" width="1200" height="10" fill="#a68a64"/>
      ${D.em(250, 650, '🪨', 32)}
      <rect x="490" y="150" width="80" height="60" rx="6" fill="#ffd166" stroke="#e09f3e" stroke-width="4"/>
      <rect x="535" y="160" width="30" height="30" rx="4" fill="#8ecae6"/>
      <rect x="290" y="140" width="80" height="34" rx="6" fill="#f9c74f"/>
      ${[180, 215, 250].map(x => `<rect x="${x}" y="146" width="30" height="74" fill="#6c757d"/>`).join('')}
      <rect x="720" y="340" width="380" height="240" fill="#d6ccc2"/>
      ${[[760, 360], [880, 360], [1010, 360], [760, 420], [880, 420], [1010, 420], [760, 480], [880, 480], [1010, 480]].map(([x, y]) => `<rect x="${x}" y="${y}" width="60" height="40" fill="#495057"/>`).join('')}
      <path d="M700 340 V580 M1120 340 V580 M700 400 H1120 M700 460 H1120 M700 520 H1120" stroke="#e76f51" stroke-width="5"/>`,

    frente: `
      <clipPath id="clip-guindaste"><rect x="0" y="146" width="1200" height="614"/></clipPath>
      <rect x="880" y="140" width="40" height="18" rx="4" fill="#495057"/>${D.roda(888, 160, 6)}${D.roda(912, 160, 6)}
      <g clip-path="url(#clip-guindaste)"><g class="desliza" style="--mov: 0px, 222px">
        <path d="M896 -200 V300 M904 -200 V300" stroke="#343a40" stroke-width="2.5"/>
        <path d="M900 300 v14 q0 14 -12 14" stroke="#495057" stroke-width="6" fill="none"/>
        <path d="M900 318 L840 350 M900 318 L960 350" stroke="#343a40" stroke-width="2"/>
        <rect x="820" y="350" width="160" height="20" fill="#9d0208" stroke="#6a040f" stroke-width="3"/>
        <path d="M830 360 H970" stroke="#6a040f" stroke-width="3"/>
      </g></g>
      <path d="M1150 100 v18" stroke="#495057" stroke-width="3"/><g class="gira">${D.em(1150, 92, '🌀', 20)}</g>
      <circle class="pisca-luz" cx="465" cy="38" r="6" fill="#e63946"/>`,

    pontos: [
      { id: 'fundacao', x: 600, y: 660, emoji: '🧱', titulo: 'A fundação',
        texto: 'Enterrado no chão existe um bloco gigante de concreto com barras de ferro. É ele que segura o guindaste em pé.',
        fato: 'A fundação de um guindaste grande pode pesar mais do que dez elefantes!' },
      { id: 'torre', x: 410, y: 420, emoji: '🗼', titulo: 'A torre',
        texto: 'A torre é feita de treliças: barras em triângulos. Os triângulos deixam a estrutura forte e, ao mesmo tempo, leve.',
        fato: 'O triângulo é a forma que menos entorta. Por isso aparece em pontes e torres!' },
      { id: 'escada', x: 488, y: 300, emoji: '🪜', titulo: 'A escada interna',
        texto: 'Para chegar à cabine, o operador sobe por uma escada dentro da torre. Alguns guindastes têm até elevador!',
        fato: 'Subir até a cabine de um guindaste alto pode levar mais de 20 minutos.' },
      { id: 'cabine', x: 590, y: 220, emoji: '👷', titulo: 'A cabine do operador',
        texto: 'Lá no alto, o operador controla tudo com duas alavancas, chamadas joysticks: gira a lança, move o carrinho e sobe ou desce o gancho.',
        fato: 'O operador conversa por rádio com um ajudante no chão, que avisa onde colocar a carga.' },
      { id: 'lanca', x: 700, y: 100, emoji: '➡️', titulo: 'A lança',
        texto: 'A lança é o braço comprido do guindaste. O carrinho corre por ela levando a carga para perto ou para longe.',
        fato: 'A torre gira inteirinha lá no alto, então o guindaste alcança tudo à sua volta, como o ponteiro de um relógio.' },
      { id: 'contrapeso', x: 215, y: 260, emoji: '⚖️', titulo: 'Os contrapesos',
        texto: 'Do outro lado da lança ficam blocos pesados de concreto. Eles equilibram o peso da carga, como numa gangorra.',
        fato: 'Sem os contrapesos, o guindaste tombaria para a frente ao levantar uma carga.' },
      { id: 'guincho', x: 330, y: 110, emoji: '⚙️', titulo: 'O guincho',
        texto: 'Um motor elétrico enrola e desenrola o cabo de aço num tambor. É assim que o gancho sobe e desce.',
        fato: 'O cabo de aço é feito de muitos fios trançados, como uma trança de cabelo.' },
      { id: 'gancho', x: 940, y: 300, emoji: '🪝', titulo: 'Carrinho e gancho',
        texto: 'O carrinho anda pela lança, e o gancho pendurado nele carrega vigas, tijolos e até pedaços de prédio.',
        fato: 'Quanto mais longe da torre, menos peso o guindaste consegue levantar.' },
      { id: 'anemometro', x: 1160, y: 60, emoji: '🌬️', titulo: 'O anemômetro',
        texto: 'Este cata-vento mede a força do vento. Se ventar demais, o operador para de trabalhar por segurança.',
        fato: 'Quando o guindaste não está trabalhando, a lança fica solta para girar com o vento, como um cata-vento.' },
      { id: 'obra', x: 1100, y: 320, emoji: '🏢', titulo: 'O prédio em obra',
        texto: 'O guindaste ajuda a construir o prédio andar por andar. Lá dentro, pedreiros e engenheiras trabalham com capacete.',
        fato: 'Alguns guindastes “crescem” junto com o prédio: ganham novos pedaços de torre conforme a obra sobe.' },
    ],

    escondidos: [
      { id: 'cafe', x: 552, y: 172, emoji: '☕', nome: 'Café', achou: 'o café do operador', tam: 12 },
      { id: 'gato', x: 940, y: 568, emoji: '🐱', nome: 'Gato', achou: 'o gato da obra', tam: 18 },
      { id: 'lanterna', x: 1060, y: 386, emoji: '🔦', nome: 'Lanterna', achou: 'a lanterna esquecida', tam: 15 },
      { id: 'chave', x: 400, y: 700, emoji: '🔑', nome: 'Chave', achou: 'a chave enterrada na fundação', tam: 15 },
    ],

    pessoas: [
      { emoji: '👷', nome: 'Operador de guindaste', texto: 'Controla o guindaste lá do alto da cabine.' },
      { emoji: '🦺', nome: 'Sinaleiro', texto: 'Fica no chão e orienta o operador pelo rádio.' },
      { emoji: '👷‍♀️', nome: 'Engenheira', texto: 'Calcula o peso que o guindaste pode levantar com segurança.' },
      { emoji: '🧑‍🏭', nome: 'Pedreiro', texto: 'Constrói paredes, colunas e lajes do prédio.' },
      { emoji: '🧑‍✈️', nome: 'Técnico de segurança', texto: 'Garante que todo mundo use capacete e equipamentos de proteção.' },
    ],

    quiz: [
      { p: 'Para que servem os contrapesos?', opcoes: ['Equilibrar o peso da carga', 'Enfeitar o guindaste', 'Fazer sombra'], certa: 0,
        dica: 'Pense numa gangorra.', explica: 'Eles impedem que o guindaste tombe.' },
      { p: 'Por que a torre é feita de triângulos?', opcoes: ['Porque é mais bonito', 'Porque o triângulo é forte e leve', 'Para os pássaros pousarem'], certa: 1,
        dica: 'É a forma que menos entorta.', explica: 'Triângulos deixam a estrutura forte e leve.' },
      { p: 'O que o operador faz quando venta muito?', opcoes: ['Trabalha mais rápido', 'Para por segurança', 'Abre a janela'], certa: 1,
        dica: 'O anemômetro mede o vento…', explica: 'Com vento forte, a carga pode balançar perigosamente.' },
      { p: 'O que segura o guindaste no chão?', opcoes: ['A fundação de concreto', 'Um ímã', 'Cordas de pipa'], certa: 0,
        dica: 'Fica enterrada, use a lupa no chão!', explica: 'Um bloco gigante de concreto e ferro.' },
      { p: 'Como o gancho sobe e desce?', opcoes: ['Com um cabo de aço enrolado pelo guincho', 'Pulando', 'Com balões'], certa: 0,
        dica: 'Um motor enrola o cabo num tambor.', explica: 'O guincho enrola e desenrola o cabo de aço.' },
    ],

    acao: {
      rotulo: '🏗️ Levantar a carga', rotuloLigado: '🏗️ Baixar a carga', som: 'motor',
      falaLigar: 'Subindo a viga! Os contrapesos seguram o equilíbrio. ⬆️',
      falaDesligar: 'Carga entregue lá embaixo com segurança! ⬇️',
    },
  });
})();

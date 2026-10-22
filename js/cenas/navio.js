/* =========================================================
   NAVIO PIRATA
   ========================================================= */
(() => {
  const CASCO = 'M80 290 Q190 300 300 322 L860 330 Q880 290 885 228 L1105 216 L1085 470 Q1065 570 960 605 L320 612 Q170 605 120 470 Q95 390 80 290Z';
  const PORTINHOLAS = [230, 380, 530, 680, 830];

  const canhao = (x, y) => `<g transform="translate(${x} ${y})">
    <rect x="-26" y="-4" width="46" height="12" rx="3" fill="#8a5627"/>
    <circle cx="-16" cy="12" r="7" fill="#5a3410"/><circle cx="12" cy="12" r="7" fill="#5a3410"/>
    <path d="M-50 -14 h56 a8 8 0 0 1 0 16 h-56z" fill="#2d2d2d"/></g>`;

  const rede = x => `<path d="M${x} 462 Q${x + 40} 500 ${x + 80} 462" stroke="#7a5a3a" stroke-width="2" fill="none"/>
    <path d="M${x + 4} 466 Q${x + 40} 504 ${x + 76} 466 Q${x + 40} 490 ${x + 4} 466Z" fill="#efe3c6" stroke="#cdbb92"/>
    ${D.em(x + 40, 480, '😴', 20)}`;

  CENAS.push({
    id: 'navio',
    nome: 'Navio Pirata',
    emoji: '🏴‍☠️',
    cor: '#e76f51',
    categoria: 'Máquina',
    resumo: 'Suba a bordo! Veja onde os piratas dormiam, comiam, guardavam a pólvora e escondiam o tesouro.',
    intro: 'Ahoy, marujo! Use a lupa para espiar dentro do casco do navio. ⚓',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <circle cx="140" cy="80" r="56" fill="#ffd93d" opacity=".25"/><circle cx="140" cy="80" r="38" fill="#ffd93d"/>
      <g class="nuvem">${D.nuvem(420, 80, 0.8)}${D.nuvem(1000, 70, 1)}</g>
      <path d="M760 130 q8 -8 16 0 q8 -8 16 0 M800 158 q6 -6 12 0 q6 -6 12 0" stroke="#2b2d42" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect y="470" width="1200" height="290" fill="url(#g-mar)"/>
      <path d="M1080 472 Q1130 440 1190 472Z" fill="#e9c46a"/>${D.em(1132, 436, '🌴', 46)}
      <path d="M40 520 q15 -8 30 0 M300 600 q15 -8 30 0 M980 560 q15 -8 30 0 M700 700 q15 -8 30 0" stroke="#bde3ff" stroke-width="3" fill="none" stroke-linecap="round"/>`,

    dentro: `<g class="navio">
      <clipPath id="clip-casco"><path d="${CASCO}"/></clipPath>
      <path d="${CASCO}" fill="url(#p-madeira-clara)"/>
      <g clip-path="url(#clip-casco)">
        <!-- cabine do capitão -->
        <rect x="860" y="200" width="260" height="140" fill="#d9b47a"/>
        <rect x="1012" y="248" width="26" height="36" fill="#9bd4f5" stroke="#8a5627" stroke-width="3"/>
        <rect x="1048" y="248" width="26" height="36" fill="#9bd4f5" stroke="#8a5627" stroke-width="3"/>
        <rect x="914" y="300" width="92" height="6" fill="#6b3f17"/>
        <rect x="922" y="306" width="5" height="30" fill="#6b3f17"/><rect x="994" y="306" width="5" height="30" fill="#6b3f17"/>
        ${D.em(950, 292, '🗺️', 22)}${D.em(988, 288, '🕯️', 14)}${D.em(930, 254, '⚔️', 18)}
        ${D.em(1040, 312, '🧔', 32)}

        <!-- conveses -->
        <rect x="60" y="342" width="840" height="10" fill="#8a5627"/>
        <rect x="860" y="336" width="260" height="10" fill="#8a5627"/>
        <rect x="60" y="440" width="1080" height="10" fill="#8a5627"/>
        <rect x="60" y="528" width="1080" height="10" fill="#8a5627"/>

        <!-- castelo de proa -->
        ${D.em(200, 326, '🪢', 24)}${D.em(150, 328, '🪣', 18)}

        <!-- convés dos canhões -->
        ${PORTINHOLAS.map(x => canhao(x, 420)).join('')}
        <g fill="#222"><circle cx="300" cy="432" r="6"/><circle cx="312" cy="432" r="6"/><circle cx="306" cy="422" r="6"/>
          <circle cx="600" cy="432" r="6"/><circle cx="612" cy="432" r="6"/><circle cx="606" cy="422" r="6"/></g>
        ${D.em(455, 410, '🧔', 30)}${D.em(760, 410, '🧑', 30)}${D.em(530, 370, '🏮', 16)}
        ${D.em(980, 410, '🪢', 24)}

        <!-- galé (cozinha) -->
        <rect x="196" y="480" width="74" height="48" fill="#b5523b" stroke="#7a3322" stroke-width="3"/>
        <rect x="216" y="500" width="34" height="28" fill="#3b2410"/>
        ${D.em(233, 514, '🔥', 20)}${D.em(233, 468, '🍲', 24)}${D.em(300, 496, '👨‍🍳', 30)}${D.em(160, 505, '🥖', 20)}
        <rect x="338" y="450" width="6" height="78" fill="#8a5627"/>

        <!-- redes -->
        ${rede(370)}${rede(480)}${rede(590)}
        <rect x="400" y="508" width="34" height="20" fill="#8a5627"/><rect x="530" y="508" width="34" height="20" fill="#7a4a1f"/>
        <rect x="698" y="450" width="6" height="78" fill="#8a5627"/>

        <!-- carpinteiro e médico -->
        <rect x="720" y="505" width="90" height="6" fill="#6b3f17"/>
        <rect x="726" y="511" width="5" height="17" fill="#6b3f17"/><rect x="800" y="511" width="5" height="17" fill="#6b3f17"/>
        ${D.em(745, 494, '🪚', 20)}${D.em(785, 494, '🔨', 18)}${D.em(842, 494, '🧔‍♂️', 30)}
        <rect x="878" y="450" width="6" height="78" fill="#8a5627"/>
        <rect x="980" y="470" width="70" height="4" fill="#6b3f17"/>
        ${D.em(996, 460, '🧪', 16)}${D.em(1028, 460, '🩹', 16)}
        <rect x="966" y="512" width="80" height="10" rx="3" fill="#efe3c6"/>
        ${D.em(930, 494, '🧑‍⚕️', 30)}

        <!-- porão -->
        <g fill="#8d8d8d"><ellipse cx="230" cy="598" rx="18" ry="9"/><ellipse cx="262" cy="600" rx="14" ry="8"/><ellipse cx="248" cy="586" rx="13" ry="8"/></g>
        <rect x="300" y="538" width="6" height="74" fill="#8a5627"/><rect x="430" y="538" width="6" height="74" fill="#8a5627"/>
        ${D.barril(342, 582, 0.8)}${D.barril(390, 582, 0.8)}
        <text x="366" y="552" font-size="11" text-anchor="middle" fill="#7a3322" font-weight="800">PÓLVORA</text>
        ${D.barril(470, 582, 0.85)}${D.barril(510, 582, 0.85)}
        ${D.saco(562, 592)}${D.saco(592, 594)}${D.em(632, 586, '🧀', 18)}${D.em(662, 592, '🍎', 16)}
        <rect x="718" y="538" width="6" height="74" fill="#8a5627"/>
        <path d="M752 574 L760 548 H824 L816 574Z" fill="#a0632d" stroke="#5a3410" stroke-width="3"/>
        <rect x="752" y="572" width="64" height="34" rx="4" fill="#8a5627" stroke="#5a3410" stroke-width="3"/>
        <rect x="752" y="584" width="64" height="5" fill="#f1c40f"/>
        ${D.em(772, 566, '💰', 18)}${D.em(798, 564, '💎', 14)}${D.em(836, 600, '🪙', 14)}
        ${D.barril(880, 582, 0.8)}${D.barril(920, 582, 0.8)}
        <text x="900" y="552" font-size="11" text-anchor="middle" fill="#1b6ca8" font-weight="800">ÁGUA</text>
      </g>
      <path d="${CASCO}" fill="none" stroke="#6b3f17" stroke-width="16"/>
    </g>`,

    fora: `<g class="navio">
      <clipPath id="clip-casco-fora"><path d="${CASCO}"/></clipPath>
      <path d="${CASCO}" fill="url(#p-madeira)"/>
      <g clip-path="url(#clip-casco-fora)">
        <rect x="60" y="470" width="1100" height="160" fill="#2b2d42" opacity=".85"/>
        <rect x="60" y="462" width="1100" height="8" fill="#e9c46a"/>
        <rect x="60" y="370" width="1100" height="6" fill="#e9c46a"/>
        ${PORTINHOLAS.map(x => `<rect x="${x - 14}" y="388" width="28" height="26" rx="3" fill="#9b2226" stroke="#e9c46a" stroke-width="3"/>`).join('')}
        ${[920, 965, 1010, 1055].map(x => `<rect x="${x}" y="250" width="30" height="36" rx="4" fill="#ffd166" stroke="#7a4a1f" stroke-width="4"/>`).join('')}
        <text x="985" y="320" font-size="22" text-anchor="middle" fill="#ffd93d" font-weight="800" letter-spacing="2">GAIVOTA</text>
      </g>
      <path d="${CASCO}" fill="none" stroke="#5a3410" stroke-width="6"/>
    </g>`,

    frente: `
      <g class="navio">
        <!-- gurupés e cordas -->
        <path d="M84 292 L28 250" stroke="#6b3f17" stroke-width="7" stroke-linecap="round"/>
        <path d="M30 250 L331 125 L601 45 L1000 108 L1104 218 M331 140 L290 318 M331 140 L372 322 M601 60 L540 324 M601 60 L662 326 M1000 120 L960 222 M1000 120 L1040 220"
          stroke="#5a3410" stroke-width="1.6" fill="none"/>
        <!-- mastros -->
        <rect x="327" y="120" width="8" height="203" fill="#6b3f17"/>
        <rect x="596" y="38" width="10" height="288" fill="#6b3f17"/>
        <rect x="996" y="105" width="7" height="116" fill="#6b3f17"/>
        <!-- velas -->
        <g fill="#f5ecd7" stroke="#c9b88f" stroke-width="2">
          <path d="M262 150 Q331 168 400 150 L410 228 Q331 244 252 228Z"/>
          <path d="M252 244 Q331 260 410 244 L416 298 Q331 310 246 298Z"/>
          <path d="M515 92 Q601 108 687 92 L697 182 Q601 198 505 182Z"/>
          <path d="M500 198 Q601 214 702 198 L710 300 Q601 316 492 300Z"/>
          <path d="M1000 112 L1088 198 L944 202Z"/>
        </g>
        <g fill="#6b3f17"><rect x="255" y="146" width="152" height="5"/><rect x="245" y="240" width="172" height="5"/>
          <rect x="508" y="88" width="186" height="5"/><rect x="493" y="194" width="216" height="5"/></g>
        ${D.em(601, 255, '☠️', 54)}
        <!-- cesto da gávea e bandeira -->
        <rect x="578" y="64" width="46" height="18" rx="3" fill="#8a5627" stroke="#5a3410" stroke-width="2"/>
        ${D.em(592, 56, '🧒', 22)}${D.em(614, 52, '🔭', 15)}
        ${D.em(628, 22, '🏴‍☠️', 34, 'bandeira')}
        <!-- timão -->
        <rect x="952" y="200" width="6" height="22" fill="#6b3f17"/>
        <circle cx="955" cy="196" r="15" fill="none" stroke="#6b3f17" stroke-width="4"/>
        <path d="M937 196H973M955 178V214M942 183L968 209M968 183L942 209" stroke="#6b3f17" stroke-width="3"/>
        ${D.em(922, 202, '🧑', 26)}
        <!-- âncora e leme -->
        <path d="M100 302 Q94 360 110 412" stroke="#7a5a3a" stroke-width="3" fill="none"/>
        ${D.em(112, 434, '⚓', 40)}
        <path d="M1086 470 L1112 476 L1104 600 L1066 596Z" fill="#6b3f17" stroke="#5a3410" stroke-width="3"/>
      </g>
      <!-- tiro de canhão -->
      <g class="tiro">
        <circle class="bala" cx="212" cy="401" r="9" fill="#111"/>
        <g class="clarao">${D.em(200, 400, '💥', 64)}</g>
      </g>
      <!-- água na frente do casco -->
      <path d="M0 520 Q75 508 150 520 T300 520 T450 520 T600 520 T750 520 T900 520 T1050 520 T1200 520 V760 H0Z" fill="#1e6fb8" opacity=".45"/>
      <path d="M0 520 Q75 508 150 520 T300 520 T450 520 T600 520 T750 520 T900 520 T1050 520 T1200 520" stroke="#e3f4ff" stroke-width="3" fill="none"/>
      ${D.em(260, 670, '🐟', 26, 'peixe')}${D.em(900, 700, '🐠', 26, 'peixe')}`,

    pontos: [
      { id: 'gavea', x: 556, y: 74, movel: 'navio', emoji: '🔭', titulo: 'O cesto da gávea',
        texto: 'Lá no alto do mastro principal ficava um marinheiro de olho no horizonte, com uma luneta. Quando via outro navio ou terra firme, gritava: “Terra à vista!”',
        fato: 'Lá de cima dava para enxergar muito mais longe do que do convés, porque a curva da Terra esconde o que está longe e baixo.' },
      { id: 'velas', x: 331, y: 190, movel: 'navio', emoji: '⛵', titulo: 'Velas e mastros',
        texto: 'O navio não tinha motor: era o vento que empurrava as velas enormes de pano. Os marinheiros subiam pelas cordas para abrir ou recolher as velas, mesmo com o navio balançando!',
        fato: 'Um navio grande podia ter dezenas de quilômetros de cordas!' },
      { id: 'bandeira', x: 668, y: 30, movel: 'navio', emoji: '🏴‍☠️', titulo: 'A bandeira pirata',
        texto: 'A famosa bandeira preta com caveira se chamava Jolly Roger. Quando outro navio via essa bandeira, já sabia: eram piratas!',
        fato: 'Cada capitão pirata tinha sua própria bandeira, com desenhos diferentes, como ampulhetas, espadas e corações.' },
      { id: 'timao', x: 985, y: 176, movel: 'navio', emoji: '🧭', titulo: 'O timão',
        texto: 'Girando o timão, o timoneiro movia o leme lá embaixo da água e escolhia para onde o navio ia. Ele seguia as ordens do capitão e a bússola.',
        fato: 'Antes do timão, os navios eram guiados com uma alavanca comprida chamada cana do leme.' },
      { id: 'cabine', x: 968, y: 252, movel: 'navio', emoji: '🗺️', titulo: 'A cabine do capitão',
        texto: 'O capitão tinha o melhor lugar do navio: uma cabine com janelas grandes, uma mesa cheia de mapas e instrumentos de navegação.',
        fato: 'Muitos piratas votavam para escolher o capitão — e também podiam tirar ele do cargo!' },
      { id: 'canhoes', x: 680, y: 372, movel: 'navio', emoji: '💣', titulo: 'O convés dos canhões',
        texto: 'Fileiras de canhões ficavam aqui, apontando para fora por janelinhas chamadas portinholas. Cada canhão precisava de vários marinheiros para carregar, mirar e atirar.',
        fato: 'Uma bala de canhão era uma bola de ferro maciço que podia pesar mais que uma melancia grande!' },
      { id: 'cozinha', x: 175, y: 470, movel: 'navio', emoji: '🍲', titulo: 'A galé (cozinha)',
        texto: 'A cozinha de um navio se chama galé. O cozinheiro fazia sopas e ensopados num fogão de tijolos, com muito cuidado para o fogo não se espalhar pelo navio de madeira.',
        fato: 'Os marinheiros comiam um biscoito duríssimo que durava meses. Às vezes tinha até bichinhos dentro! 🐛' },
      { id: 'redes', x: 520, y: 515, movel: 'navio', emoji: '😴', titulo: 'Hora de dormir',
        texto: 'Os marinheiros dormiam em redes penduradas, bem pertinho uns dos outros. A rede balançava junto com o navio, então ninguém caía da cama!',
        fato: 'Os navegadores europeus aprenderam a usar redes com os povos indígenas das Américas — inclusive daqui do Brasil!' },
      { id: 'carpinteiro', x: 770, y: 470, movel: 'navio', emoji: '🔨', titulo: 'Carpinteiro e médico',
        texto: 'O carpinteiro tapava buracos no casco e consertava mastros quebrados. Ao lado ficava o médico de bordo, que cuidava dos feridos e doentes.',
        fato: 'Em viagens longas, os marinheiros ficavam doentes por falta de vitamina C. Comer limão e laranja resolvia o problema!' },
      { id: 'polvora', x: 366, y: 600, movel: 'navio', emoji: '💥', titulo: 'O paiol de pólvora',
        texto: 'A pólvora dos canhões ficava guardada aqui, bem no fundo do navio e longe de qualquer fogo. Ninguém podia entrar com vela acesa!',
        fato: 'Os meninos que levavam a pólvora até os canhões eram chamados de “macacos de pólvora”.' },
      { id: 'porao', x: 540, y: 556, movel: 'navio', emoji: '🛢️', titulo: 'O porão',
        texto: 'O porão era a despensa do navio: barris de água, comida, cordas e tudo que a tripulação precisava para meses de viagem.',
        fato: 'Pedras pesadas no fundo do porão, chamadas lastro, ajudavam o navio a não virar.' },
      { id: 'tesouro', x: 784, y: 528, movel: 'navio', emoji: '💎', titulo: 'O baú do tesouro',
        texto: 'Moedas de ouro, joias e pedras preciosas! Os piratas dividiam o tesouro seguindo regras combinadas antes da viagem.',
        fato: 'Na vida real, os piratas quase nunca enterravam tesouros. Eles preferiam gastar logo!' },
      { id: 'ancora', x: 150, y: 420, movel: 'navio', emoji: '⚓', titulo: 'A âncora',
        texto: 'Para o navio ficar parado, os marinheiros jogavam a âncora no fundo do mar. Ela é pesadíssima e tem ganchos que se prendem na areia.',
        fato: 'Para levantar a âncora, vários marinheiros empurravam juntos uma roda chamada cabrestante, cantando para manter o ritmo.' },
      { id: 'leme', x: 1124, y: 548, movel: 'navio', emoji: '↪️', titulo: 'O leme',
        texto: 'O leme é uma peça grande embaixo da água, na parte de trás do navio. Quando ele vira para um lado, o navio inteiro vira junto.',
        fato: 'A parte da frente do navio se chama proa, e a de trás se chama popa.' },
    ],

    escondidos: [
      { id: 'papagaio', x: 1066, y: 290, movel: 'navio', emoji: '🦜', nome: 'Papagaio', achou: 'o papagaio do capitão', tam: 16 },
      { id: 'rato', x: 690, y: 598, movel: 'navio', emoji: '🐭', nome: 'Ratinho', achou: 'o ratinho do porão', tam: 14 },
      { id: 'caranguejo', x: 962, y: 590, movel: 'navio', emoji: '🦀', nome: 'Caranguejo', achou: 'o caranguejo clandestino', tam: 14 },
      { id: 'macaco', x: 680, y: 506, movel: 'navio', emoji: '🐒', nome: 'Macaquinho', achou: 'o macaquinho escondido', tam: 16 },
      { id: 'bussola', x: 1030, y: 504, movel: 'navio', emoji: '🧭', nome: 'Bússola', achou: 'a bússola perdida', tam: 14 },
    ],

    pessoas: [
      { emoji: '🧔', nome: 'Capitão', texto: 'Comanda o navio e decide o rumo. Entre os piratas, muitas vezes era escolhido por votação.' },
      { emoji: '🧭', nome: 'Navegador', texto: 'Usava mapas, bússola e as estrelas para descobrir onde o navio estava.' },
      { emoji: '🪢', nome: 'Marinheiro', texto: 'Subia nos mastros, puxava cordas, limpava o convés e fazia de tudo um pouco.' },
      { emoji: '👨‍🍳', nome: 'Cozinheiro', texto: 'Fazia comida para todos na galé, com o que tinha guardado no porão.' },
      { emoji: '🧒', nome: 'Grumete', texto: 'Era o aprendiz: um menino que ajudava em tudo e aprendia a ser marinheiro.' },
      { emoji: '🔨', nome: 'Carpinteiro', texto: 'Consertava o casco, os mastros e tudo que fosse de madeira.' },
      { emoji: '🦜', nome: 'Papagaio', texto: 'Nem todo pirata tinha um, mas papagaios trazidos dos trópicos eram muito valiosos!' },
    ],

    quiz: [
      { p: 'O que empurrava o navio pirata?', dica: 'Olhe os panos enormes nos mastros.', opcoes: ['O vento nas velas ⛵', 'Um motor a gasolina ⛽', 'Remos de plástico'], certa: 0,
        explica: 'Sem motor, o navio dependia do vento para navegar.' },
      { p: 'Onde os marinheiros dormiam?', dica: 'Os povos indígenas do Brasil também usam isso.', opcoes: ['Em camas enormes', 'Em redes penduradas', 'Em cima do mastro'], certa: 1,
        explica: 'As redes balançavam junto com o navio e ocupavam pouco espaço.' },
      { p: 'Como se chama a bandeira pirata?', dica: 'É o nome de uma pessoa em inglês.', opcoes: ['Jolly Roger', 'Bandeira Feliz', 'Caveirão'], certa: 0,
        explica: 'Jolly Roger é o nome da bandeira preta com caveira.' },
      { p: 'O que ajudava os marinheiros a não ficarem doentes?', dica: 'Uma fruta azedinha cheia de vitamina C.', opcoes: ['Limão e laranja 🍋', 'Chocolate 🍫', 'Pipoca 🍿'], certa: 0,
        explica: 'Essas frutas têm vitamina C, que evita uma doença chamada escorbuto.' },
      { p: 'Como se chama a parte de trás do navio?', dica: 'A frente é a proa…', opcoes: ['Proa', 'Popa', 'Pipa'], certa: 1,
        explica: 'Proa é a frente e popa é a parte de trás.' },
    ],

    acao: {
      rotulo: '💥 Disparar canhão',
      executar({ svg, botao, som, lupiDiz }) {
        if (svg.classList.contains('disparando')) return;
        botao.disabled = true;
        svg.classList.add('disparando');
        som.bum();
        lupiDiz('BUM! 💥 Tapem os ouvidos, marujos!');
        setTimeout(() => { svg.classList.remove('disparando'); botao.disabled = false; }, 1400);
      },
    },
  });
})();

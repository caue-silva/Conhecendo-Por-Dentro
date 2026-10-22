/* =========================================================
   PIRÂMIDE DO EGITO
   ========================================================= */
(() => {
  const PIRAMIDE = 'M600 70 L1060 600 H140Z';
  const CORREDORES = 'M430 404 L560 690 M500 560 L600 450 L680 320 M600 450 H660 V500 M680 320 H720 M720 300 L840 230 M560 300 L470 220';

  CENAS.push({
    id: 'piramide',
    nome: 'Pirâmide do Egito',
    emoji: '🏜️',
    cor: '#e09f3e',
    categoria: 'Lugar',
    resumo: 'Entre pelos corredores secretos da Grande Pirâmide e descubra a câmara do faraó, construída há mais de 4.500 anos.',
    intro: 'Cuidado com os corredores apertados, explorador! Use a lupa para achar as câmaras secretas da pirâmide. 🔦',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-deserto)"/>
      <circle cx="1060" cy="110" r="54" fill="#fff3bf"/><circle cx="1060" cy="110" r="40" fill="#ffd166"/>
      <path d="M1020 600 L1130 440 L1240 600Z" fill="#e5b769" opacity=".7"/>
      <path d="M0 600 Q200 560 420 600 T900 590 T1200 600 V760 H0Z" fill="#f2cc8f"/>
      ${D.em(80, 560, '🌴', 70)}${D.em(1140, 580, '🐪', 60)}`,

    dentro: `
      <rect y="600" width="1200" height="160" fill="#c69c6d"/>
      <path d="${PIRAMIDE}" fill="#d4a373"/>
      <path d="${PIRAMIDE}" fill="none" stroke="#b08968" stroke-width="10"/>
      <path d="${CORREDORES}" stroke="#7f5539" stroke-width="22" fill="none" stroke-linecap="square"/>
      <path d="${CORREDORES}" stroke="#a47148" stroke-width="12" fill="none"/>
      <!-- grande galeria -->
      <path d="M600 450 L680 320" stroke="#7f5539" stroke-width="44"/>
      <path d="M600 450 L680 320" stroke="#e9c46a" stroke-width="4" stroke-dasharray="8 8"/>
      <!-- câmara do rei -->
      <rect x="690" y="290" width="110" height="56" fill="#5e3818"/>
      <rect x="720" y="314" width="50" height="22" rx="3" fill="#8d99ae" stroke="#495057" stroke-width="2"/>
      ${[0, 1, 2, 3].map(i => `<rect x="696" y="${270 - i * 16}" width="98" height="10" fill="#9c6644"/>`).join('')}
      <path d="M694 214 L745 190 L796 214" stroke="#7f5539" stroke-width="8" fill="none"/>
      <!-- câmara da rainha -->
      <rect x="640" y="470" width="70" height="44" fill="#5e3818"/>${D.em(675, 492, '🏺', 22)}
      <!-- câmara subterrânea -->
      <rect x="520" y="680" width="120" height="50" fill="#5e3818"/>
      ${D.em(450, 380, '🔦', 22)}${D.em(620, 420, '🧑‍🔬', 30)}
      <path d="M800 320 L940 240 M690 320 L560 250" stroke="#7f5539" stroke-width="6"/>`,

    fora: `
      <rect y="600" width="1200" height="160" fill="#f2cc8f"/>
      ${[[200, 660], [800, 700], [1050, 650]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="10" fill="#e5b769"/>`).join('')}
      <path d="${PIRAMIDE}" fill="url(#p-arenito)"/>
      <path d="M600 70 L1060 600 H600Z" fill="#000" opacity=".12"/>
      <path d="M600 70 L640 116 H560Z" fill="#ffd166"/>
      <path d="M420 400 h20 v14 h-20z" fill="#7f5539"/>`,

    frente: `${D.em(330, 590, '🐫', 50, 'anda')}`,

    pontos: [
      { id: 'entrada', x: 395, y: 390, emoji: '🚪', titulo: 'A entrada',
        texto: 'A entrada original fica no alto de um dos lados, escondida entre as pedras. Por dentro, um corredor estreito desce para a escuridão.',
        fato: 'Hoje os turistas entram por um buraco aberto muito tempo depois, chamado Túnel de Al-Mamun.' },
      { id: 'descendente', x: 500, y: 520, emoji: '⬇️', titulo: 'Corredor descendente',
        texto: 'Este corredor é tão baixinho que é preciso andar agachado. Ele desce reto até debaixo da pirâmide.',
        fato: 'O corredor é tão retinho que, há milhares de anos, apontava para uma estrela no céu.' },
      { id: 'subterranea', x: 660, y: 704, emoji: '🕳️', titulo: 'A câmara subterrânea',
        texto: 'Escavada na rocha, bem abaixo do chão, esta sala nunca foi terminada. Ninguém sabe ao certo por quê.',
        fato: 'O chão dessa câmara ficou todo irregular, do jeito que os trabalhadores deixaram.' },
      { id: 'galeria', x: 610, y: 380, emoji: '🛕', titulo: 'A Grande Galeria',
        texto: 'Um corredor alto e inclinado, com teto em degraus. É uma das partes mais impressionantes da pirâmide.',
        fato: 'A Grande Galeria tem cerca de 8,6 metros de altura, quase três andares!' },
      { id: 'rei', x: 830, y: 318, emoji: '⚱️', titulo: 'A Câmara do Rei',
        texto: 'Feita de granito, ela guarda um grande sarcófago de pedra, onde seria colocado o faraó Quéops.',
        fato: 'O sarcófago é maior que a porta da câmara. Ele foi colocado lá enquanto a pirâmide ainda era construída!' },
      { id: 'alivio', x: 745, y: 196, emoji: '🧱', titulo: 'Câmaras de alívio',
        texto: 'Acima da Câmara do Rei há cinco espaços vazios empilhados. Eles espalham o peso enorme das pedras de cima, para o teto não quebrar.',
        fato: 'Nessas câmaras foram encontradas pinturas feitas pelos próprios trabalhadores, com o nome das suas equipes!' },
      { id: 'rainha', x: 730, y: 500, emoji: '🏺', titulo: 'A Câmara da Rainha',
        texto: 'Apesar do nome, ninguém sabe se alguma rainha foi enterrada aqui. O nome foi dado por exploradores.',
        fato: 'Pequenos robôs já foram enviados por túneis estreitíssimos que saem desta câmara!' },
      { id: 'dutos', x: 900, y: 250, emoji: '🌬️', titulo: 'Os dutos',
        texto: 'Saindo das câmaras há passagens bem estreitas que vão em direção ao lado de fora, apontando para estrelas.',
        fato: 'Alguns cientistas acham que os dutos tinham um significado religioso ligado às estrelas.' },
      { id: 'blocos', x: 980, y: 560, emoji: '🪨', titulo: 'Os blocos de pedra',
        texto: 'A Grande Pirâmide tem mais de 2 milhões de blocos de pedra! Muitos pesam mais que um carro.',
        fato: 'Ela já foi coberta de calcário branco e liso, que brilhava ao sol.' },
      { id: 'topo', x: 640, y: 90, emoji: '✨', titulo: 'O topo',
        texto: 'Com 146 metros de altura, foi a construção mais alta feita por pessoas por cerca de 3.800 anos.',
        fato: 'Muitos acreditam que o topo tinha uma pedra pontuda coberta de ouro, chamada piramídion.' },
    ],

    escondidos: [
      { id: 'gato', x: 548, y: 708, emoji: '🐈‍⬛', nome: 'Gato', achou: 'o gato egípcio', tam: 16 },
      { id: 'escaravelho', x: 745, y: 336, emoji: '🪲', nome: 'Escaravelho', achou: 'o escaravelho da sorte', tam: 12 },
      { id: 'vaso', x: 664, y: 300, emoji: '🏺', nome: 'Vaso', achou: 'o vaso antigo', tam: 14 },
      { id: 'cobra', x: 470, y: 470, emoji: '🐍', nome: 'Cobra', achou: 'a cobra no corredor', tam: 14 },
    ],

    pessoas: [
      { emoji: '🤴', nome: 'Faraó', texto: 'Era o rei do Egito. A pirâmide foi construída como seu túmulo.' },
      { emoji: '📐', nome: 'Arquiteto', texto: 'Planejava a pirâmide e fazia contas para cada bloco ficar no lugar certo.' },
      { emoji: '👷', nome: 'Trabalhadores', texto: 'Milhares de pessoas, organizadas em equipes, puxavam e empilhavam os blocos.' },
      { emoji: '✍️', nome: 'Escriba', texto: 'Sabia ler e escrever hieróglifos e anotava tudo da obra.' },
      { emoji: '🧑‍🔬', nome: 'Arqueóloga', texto: 'Estuda as pirâmides hoje para descobrir como foram feitas.' },
    ],

    quiz: [
      { p: 'Para quem a Grande Pirâmide foi construída?', opcoes: ['Para o faraó', 'Para os camelos', 'Para um mágico'], certa: 0,
        dica: 'Ele era o rei do Egito.', explica: 'Ela foi feita como túmulo do faraó Quéops.' },
      { p: 'O que fica dentro da Câmara do Rei?', opcoes: ['Uma piscina', 'Um sarcófago de pedra', 'Uma cozinha'], certa: 1,
        dica: 'É uma grande caixa de pedra.', explica: 'O sarcófago é tão grande que não passa pela porta!' },
      { p: 'Quantos blocos de pedra tem a Grande Pirâmide?', opcoes: ['Uns 100', 'Mais de 2 milhões', 'Exatamente 7'], certa: 1,
        dica: 'É um número gigante!', explica: 'São mais de 2 milhões de blocos.' },
      { p: 'Para que servem as câmaras de alívio?', opcoes: ['Para descansar', 'Para espalhar o peso das pedras', 'Para guardar comida'], certa: 1,
        dica: 'Ficam bem em cima da Câmara do Rei.', explica: 'Elas protegem o teto do peso enorme de cima.' },
      { p: 'Quem construiu as pirâmides?', opcoes: ['Equipes de trabalhadores', 'Robôs', 'Dinossauros'], certa: 0,
        dica: 'Eles até escreveram os nomes das equipes nas paredes!', explica: 'Milhares de trabalhadores organizados em equipes.' },
    ],
  });
})();

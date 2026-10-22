/* =========================================================
   FORMIGUEIRO
   ========================================================= */
(() => {
  const TUNEIS = 'M600 236 V330 Q600 380 520 400 M600 330 Q640 360 900 350 M600 330 V470 Q590 560 600 620 M520 400 Q300 380 190 390 M600 470 Q450 470 350 540 M600 470 Q760 470 850 520 M350 540 Q320 620 300 680 M850 520 Q960 580 1050 640 M900 350 Q1000 420 1050 640';
  const camara = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#d4a373" stroke="#9c6644" stroke-width="4"/>`;
  const ovos = (x, y) => [[-30, 0], [-12, -8], [6, 2], [24, -6], [-20, 14], [0, 16], [18, 12]]
    .map(([dx, dy]) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="6" ry="8" fill="#fff"/>`).join('');
  const larvas = (x, y) => [[-34, 0], [0, -6], [34, 4]]
    .map(([dx, dy]) => `<path d="M${x + dx - 12} ${y + dy} q12 -16 24 0 q-12 10 -24 0z" fill="#fefae0" stroke="#e9c46a" stroke-width="2"/>`).join('');

  CENAS.push({
    id: 'formigueiro',
    nome: 'Formigueiro',
    emoji: '🐜',
    cor: '#bc6c25',
    categoria: 'Lugar',
    resumo: 'Desça pelos túneis e descubra a rainha, o berçário, a despensa e até a horta de fungos das formigas.',
    intro: 'Vamos encolher e entrar no formigueiro! Passe a lupa pela terra para achar os túneis. 🐜',

    fundo: `
      <rect width="1200" height="240" fill="url(#g-ceu)"/>
      <circle cx="1080" cy="70" r="38" fill="#ffd93d"/>
      <g class="nuvem">${D.nuvem(300, 70, 0.7)}${D.nuvem(820, 100, 0.6)}</g>
      ${D.em(140, 170, '🌻', 90)}${D.em(1000, 180, '🌷', 70)}${D.em(1110, 196, '🍄', 46)}`,

    dentro: `
      <rect y="232" width="1200" height="528" fill="url(#p-terra)"/>
      <rect y="232" width="1200" height="528" fill="#000" opacity=".12"/>
      <rect y="226" width="1200" height="14" fill="#55a630"/>
      <path d="${TUNEIS}" stroke="#d4a373" stroke-width="30" fill="none" stroke-linecap="round"/>
      <path d="${TUNEIS}" stroke="#c08552" stroke-width="18" fill="none" stroke-linecap="round" opacity=".5"/>
      ${camara(600, 630, 110, 56)}${D.em(600, 628, '🐜', 56)}${D.em(600, 590, '👑', 26)}${D.em(540, 650, '🐜', 22)}${D.em(670, 650, '🐜', 22)}
      ${camara(350, 545, 80, 40)}${ovos(350, 545)}${D.em(408, 540, '🐜', 20)}
      ${camara(855, 525, 80, 40)}${larvas(855, 528)}${D.em(800, 545, '🐜', 18)}
      ${camara(300, 685, 70, 36)}${[270, 300, 330].map(x => `<ellipse cx="${x}" cy="688" rx="10" ry="16" fill="#e9d8a6" stroke="#bc6c25" stroke-width="2"/>`).join('')}
      ${camara(905, 352, 90, 40)}${D.em(870, 352, '🌾', 24)}${D.em(910, 356, '🌰', 20)}${D.em(945, 352, '🌾', 24)}
      ${camara(480, 400, 90, 44)}${D.em(450, 398, '🍄', 28)}${D.em(500, 404, '🍃', 24)}${D.em(530, 392, '🍄', 20)}
      ${camara(190, 390, 70, 36)}${D.em(170, 390, '🐜', 26)}${D.em(210, 392, '🐜', 26)}
      ${camara(1055, 645, 70, 36)}<g fill="#7f5539">${[1030, 1050, 1072, 1088].map((x, i) => `<circle cx="${x}" cy="${652 - (i % 2) * 8}" r="7"/>`).join('')}</g>
      <g class="anda">${D.em(600, 300, '🐜', 18)}${D.em(740, 360, '🐜', 16)}${D.em(420, 470, '🐜', 16)}${D.em(980, 470, '🐜', 16)}</g>`,

    fora: `
      <rect y="232" width="1200" height="528" fill="url(#p-terra)"/>
      <rect y="226" width="1200" height="14" fill="#55a630"/>
      ${[[200, 320, 20], [760, 420, 26], [1000, 520, 18], [380, 650, 22], [880, 700, 16], [120, 600, 24]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="#9e9e9e"/>`).join('')}
      <path d="M180 260 q20 40 -10 80 q-10 30 10 60" stroke="#c8a27a" stroke-width="5" fill="none"/>
      <path d="M1000 250 q-20 50 10 90" stroke="#c8a27a" stroke-width="5" fill="none"/>
      ${D.em(700, 560, '🪨', 40)}`,

    frente: `
      <path d="M540 236 Q600 180 660 236Z" fill="#b08968"/>
      <ellipse cx="600" cy="232" rx="12" ry="6" fill="#3b2a1a"/>
      <g class="anda">${[700, 760, 820, 880].map((x, i) => `${D.em(x, 222, '🐜', 18)}${D.em(x + 4, 206, '🍃', 16)}`).join('')}</g>
      <g class="so-ligado">${Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 31) % 1200} ${(i * 47) % 200} l-6 18" stroke="#4cc9f0" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`,

    pontos: [
      { id: 'entrada', x: 640, y: 190, emoji: '🕳️', titulo: 'A entrada',
        texto: 'Por cima da terra, só vemos um montinho e um buraquinho. Mas lá embaixo existe uma cidade inteira de formigas!',
        fato: 'Alguns formigueiros de saúva têm mais de 8 metros de profundidade e milhões de formigas.' },
      { id: 'rainha', x: 700, y: 610, emoji: '👑', titulo: 'A câmara da rainha',
        texto: 'Bem no fundo, protegida, mora a rainha. Ela é a mãe de todo o formigueiro e passa a vida botando ovos.',
        fato: 'Uma rainha de formiga pode viver mais de 20 anos!' },
      { id: 'ovos', x: 350, y: 505, emoji: '🥚', titulo: 'Sala dos ovos',
        texto: 'As formigas-babá levam os ovinhos para salas especiais e cuidam deles o tempo todo.',
        fato: 'As babás mudam os ovos de sala conforme a temperatura e a umidade da terra.' },
      { id: 'larvas', x: 940, y: 520, emoji: '🐛', titulo: 'O berçário das larvas',
        texto: 'Dos ovos nascem larvas, parecidas com minhoquinhas brancas. Elas comem muito e crescem rápido.',
        fato: 'As formigas adultas alimentam as larvas boca a boca!' },
      { id: 'pupas', x: 380, y: 690, emoji: '🫘', titulo: 'Os casulos',
        texto: 'Depois de crescer, a larva vira pupa, muitas vezes dentro de um casulo. Lá dentro ela se transforma em formiga adulta.',
        fato: 'Essa transformação se chama metamorfose, igual à da borboleta.' },
      { id: 'despensa', x: 990, y: 340, emoji: '🌾', titulo: 'A despensa',
        texto: 'Muitas formigas guardam sementes e comida em salas que funcionam como despensas, para os dias de chuva e frio.',
        fato: 'Uma formiga consegue carregar muitas vezes o próprio peso!' },
      { id: 'fungos', x: 400, y: 400, emoji: '🍄', titulo: 'A horta de fungos',
        texto: 'As saúvas cortam folhas, mas não comem as folhas! Elas usam as folhas para cultivar um fungo, que é a comida delas.',
        fato: 'As formigas são agricultoras há milhões de anos, muito antes das pessoas!' },
      { id: 'soldados', x: 190, y: 350, emoji: '🛡️', titulo: 'As soldados',
        texto: 'Algumas formigas têm cabeça grande e mandíbulas fortes. Elas defendem o formigueiro de invasores.',
        fato: 'Em algumas espécies, as soldados usam a cabeça para tampar a entrada, como uma porta!' },
      { id: 'lixo', x: 1130, y: 620, emoji: '🗑️', titulo: 'O lixão',
        texto: 'Formigas são muito limpas: restos de comida e lixo vão para uma sala só para isso, longe da rainha e dos bebês.',
        fato: 'Tem até formigas lixeiras, que trabalham só cuidando do lixo.' },
    ],

    escondidos: [
      { id: 'bala', x: 940, y: 368, emoji: '🍬', nome: 'Bala', achou: 'a bala na despensa', tam: 14 },
      { id: 'minhoca', x: 745, y: 478, emoji: '🪱', nome: 'Minhoca', achou: 'a minhoca no túnel', tam: 20 },
      { id: 'joaninha', x: 262, y: 386, emoji: '🐞', nome: 'Joaninha', achou: 'a joaninha perdida no túnel', tam: 20 },
      { id: 'grilo', x: 958, y: 586, emoji: '🦗', nome: 'Grilo', achou: 'o grilo escondido no túnel', tam: 22 },
    ],

    pessoas: [
      { emoji: '👑', nome: 'Rainha', texto: 'Bota todos os ovos do formigueiro.' },
      { emoji: '🐜', nome: 'Operária', texto: 'Cava túneis, busca comida e limpa a casa.' },
      { emoji: '🛡️', nome: 'Soldado', texto: 'Protege o formigueiro com mandíbulas fortes.' },
      { emoji: '🍼', nome: 'Babá', texto: 'Cuida dos ovos, das larvas e dos casulos.' },
      { emoji: '🧑‍🔬', nome: 'Mirmecóloga', texto: 'É a cientista que estuda formigas. Que nome difícil!' },
    ],

    quiz: [
      { p: 'Quem bota os ovos no formigueiro?', opcoes: ['A rainha', 'As soldados', 'O grilo'], certa: 0,
        dica: 'Ela mora lá no fundo, na sala mais protegida.', explica: 'A rainha é a mãe de todas as formigas.' },
      { p: 'O que as saúvas fazem com as folhas?', opcoes: ['Comem na hora', 'Cultivam fungos', 'Fazem roupas'], certa: 1,
        dica: 'Procure a sala com cogumelos.', explica: 'As folhas viram adubo para o fungo que elas comem.' },
      { p: 'Como se chama a mudança de larva para formiga adulta?', opcoes: ['Fotossíntese', 'Metamorfose', 'Mágica'], certa: 1,
        dica: 'A borboleta também passa por isso.', explica: 'Metamorfose é a grande transformação dentro do casulo.' },
      { p: 'O que fazem as formigas soldados?', opcoes: ['Defendem o formigueiro', 'Cantam', 'Dormem o dia todo'], certa: 0,
        dica: 'Elas têm cabeça grande e mandíbulas fortes.', explica: 'As soldados protegem a colônia.' },
      { p: 'Para onde vai o lixo do formigueiro?', opcoes: ['Para a sala da rainha', 'Para uma sala só de lixo', 'Fica espalhado'], certa: 1,
        dica: 'As formigas são muito limpinhas…', explica: 'Elas guardam o lixo longe da rainha e dos bebês.' },
    ],

    acao: {
      rotulo: '🌧️ Fazer chover', rotuloLigado: '☀️ Parar a chuva', som: 'bolhas',
      falaLigar: 'Choveu! As formigas correm para dentro dos túneis secos. ☔',
      falaDesligar: 'O sol voltou! Hora de sair para buscar folhas. ☀️',
    },
  });
})();

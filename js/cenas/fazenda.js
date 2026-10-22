/* =========================================================
   FAZENDA
   ========================================================= */
(() => {
  const TELHADO = 'M96 304 L340 160 L584 304Z';
  const fardo = (x, y) => `<rect x="${x}" y="${y}" width="56" height="30" rx="5" fill="#e9c46a" stroke="#c9a227" stroke-width="2"/>
    <path d="M${x + 4} ${y + 10}h48M${x + 4} ${y + 20}h48" stroke="#c9a227" stroke-width="1.5"/>`;

  CENAS.push({
    id: 'fazenda',
    nome: 'Fazenda',
    emoji: '🚜',
    cor: '#6a994e',
    categoria: 'Lugar',
    resumo: 'Entre no celeiro, espie o silo cheio de grãos e descubra o que acontece debaixo da terra da horta.',
    intro: 'Bom dia, fazendeiro! Passe a lupa no celeiro, no silo e até debaixo da terra. 🌱',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <circle cx="1080" cy="90" r="40" fill="#ffd93d"/>
      <g class="nuvem">${D.nuvem(420, 80, 0.8)}${D.nuvem(820, 130, 0.7)}</g>
      <path d="M0 470 Q250 400 520 460 T1200 440 V610 H0Z" fill="#a7c957"/>
      <path d="M0 520 Q300 470 640 520 T1200 500 V610 H0Z" fill="#6a994e"/>
      <path d="M720 470 h420 M740 490 h400 M760 510 h380" stroke="#386641" stroke-width="3" stroke-dasharray="10 8"/>`,

    dentro: `
      <rect y="600" width="1200" height="160" fill="url(#p-terra)"/>
      <rect y="594" width="1200" height="12" fill="#55a630"/>
      <!-- horta por baixo da terra -->
      ${[1000, 1060, 1120].map(x => `<path d="M${x} 600 L${x - 8} 610 L${x} 680 L${x + 8} 610Z" fill="#f77f00"/><path d="M${x} 680 q4 20 -2 40" stroke="#c8a27a" stroke-width="2" fill="none"/>`).join('')}
      <ellipse cx="1030" cy="700" rx="16" ry="12" fill="#c9a66b"/><ellipse cx="1092" cy="712" rx="14" ry="11" fill="#c9a66b"/>
      ${D.em(960, 690, '🪱', 26)}${D.em(1150, 650, '🐜', 16)}

      <!-- celeiro -->
      <path d="${TELHADO}" fill="#6c584c"/>
      <path d="M130 300 L340 178 L550 300Z" fill="#a98467"/>
      <rect x="120" y="300" width="440" height="300" fill="#e6ccb2"/>
      <rect x="120" y="300" width="14" height="300" fill="url(#p-tabua-vermelha)"/>
      <rect x="546" y="300" width="14" height="300" fill="url(#p-tabua-vermelha)"/>
      <rect x="134" y="400" width="412" height="10" fill="#7f5539"/>
      ${fardo(170, 368)}${fardo(230, 368)}${fardo(200, 338)}${fardo(300, 368)}${fardo(420, 368)}${fardo(480, 368)}
      <path d="M340 190 V300" stroke="#555" stroke-width="2"/><circle cx="340" cy="196" r="7" fill="none" stroke="#555" stroke-width="3"/>
      <!-- baias -->
      <rect x="260" y="470" width="6" height="130" fill="#7f5539"/><rect x="380" y="470" width="6" height="130" fill="#7f5539"/>
      <rect x="134" y="520" width="126" height="8" fill="#7f5539"/><rect x="266" y="520" width="114" height="8" fill="#7f5539"/>
      ${D.em(198, 552, '🐄', 56)}${D.em(170, 584, '🪣', 20)}${D.em(240, 572, '🧑‍🌾', 30)}
      ${D.em(322, 556, '🐴', 50)}
      <!-- ferramentas e trator -->
      <rect x="396" y="430" width="140" height="6" fill="#7f5539"/>
      ${D.em(414, 450, '🔨', 20)}${D.em(446, 452, '🪓', 20)}${D.em(478, 452, '🪚', 20)}${D.em(510, 452, '🧺', 20)}
      <g class="vibra">${D.em(470, 556, '🚜', 66)}</g>
      ${D.fumacaLigada(448, 512, '#adb5bd')}

      <!-- silo -->
      <path d="M600 230 Q650 170 700 230Z" fill="#adb5bd"/>
      <rect x="600" y="230" width="100" height="370" fill="#e9ecef"/>
      <rect x="606" y="330" width="88" height="270" fill="#e9c46a"/>
      <path d="M606 330 q22 -14 44 0 t44 0" fill="#e9c46a"/>
      ${[350, 380, 410, 440, 470, 500, 530, 560].map(y => `<path d="M612 ${y} h76" stroke="#d4a017" stroke-width="2" stroke-dasharray="3 6"/>`).join('')}
      <rect x="704" y="236" width="10" height="364" fill="#868e96"/><path d="M704 240 L690 252" stroke="#868e96" stroke-width="8"/>

      <!-- galinheiro -->
      <path d="M752 446 L860 380 L968 446Z" fill="#bc6c25"/>
      <rect x="764" y="446" width="192" height="154" fill="#fefae0"/>
      <rect x="772" y="500" width="176" height="6" fill="#7f5539"/>
      ${[790, 850, 910].map(x => `<rect x="${x - 22}" y="470" width="44" height="30" fill="#dda15e"/>${D.em(x, 478, '🐔', 26)}`).join('')}
      ${D.em(800, 580, '🐓', 34)}${D.em(860, 588, '🥚', 18)}${D.em(880, 590, '🥚', 18)}${D.em(920, 584, '🐥', 22)}`,

    fora: `
      <rect y="600" width="1200" height="160" fill="url(#p-terra)"/>
      <rect y="594" width="1200" height="12" fill="#55a630"/>
      ${[1000, 1060, 1120].map(x => `<path d="M${x} 596 q-12 -26 -4 -34 M${x} 596 q12 -26 4 -34 M${x} 596 v-36" stroke="#2d6a4f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
      <!-- celeiro -->
      <path d="${TELHADO}" fill="#6c584c"/>
      <rect x="120" y="300" width="440" height="300" fill="url(#p-tabua-vermelha)"/>
      <path d="M300 600 V470 H380 V600Z" fill="#8d0b15"/>
      <path d="M300 470 L380 600 M380 470 L300 600" stroke="#fff" stroke-width="7"/>
      <path d="M300 470 H380 V600 H300Z" fill="none" stroke="#fff" stroke-width="7"/>
      <rect x="310" y="230" width="60" height="50" fill="#8d0b15" stroke="#fff" stroke-width="5"/>
      <path d="M120 300 H560" stroke="#fff" stroke-width="6"/>
      <!-- silo -->
      <path d="M600 230 Q650 170 700 230Z" fill="#adb5bd"/>
      <rect x="600" y="230" width="100" height="370" fill="url(#p-metal)"/>
      <rect x="600" y="230" width="100" height="370" fill="url(#g-cilindro)"/>
      <rect x="704" y="236" width="10" height="364" fill="#868e96"/>
      <!-- galinheiro -->
      <path d="M752 446 L860 380 L968 446Z" fill="#bc6c25"/>
      <rect x="764" y="446" width="192" height="154" fill="#dda15e"/>
      <path d="M770 470 h180 M770 500 h180 M770 530 h180 M770 560 h180" stroke="#bc6c25" stroke-width="2"/>
      <path d="M840 600 V556 Q860 536 880 556 V600Z" fill="#6f4518"/>
      <path d="M880 600 L930 620" stroke="#bc6c25" stroke-width="8"/>`,

    frente: `
      ${D.em(60, 580, '🐕', 40, 'anda')}${D.em(730, 578, '🐑', 40)}${D.em(1180, 560, '🌻', 40)}`,

    pontos: [
      { id: 'feno', x: 370, y: 330, emoji: '🌾', titulo: 'O sótão do feno',
        texto: 'Lá em cima do celeiro fica o feno: capim seco, enrolado em fardos. É a comida dos animais no inverno, quando o pasto fica fraquinho.',
        fato: 'O feno precisa estar bem seco antes de ser guardado. Feno molhado pode esquentar sozinho e até pegar fogo!' },
      { id: 'ordenha', x: 150, y: 470, emoji: '🥛', titulo: 'Hora da ordenha',
        texto: 'Aqui as vacas são ordenhadas, ou seja, o leite é tirado delas. Antigamente era tudo à mão; hoje muitas fazendas usam máquinas de ordenha.',
        fato: 'Uma vaca leiteira pode dar mais de 20 litros de leite por dia!' },
      { id: 'cavalo', x: 330, y: 486, emoji: '🐴', titulo: 'A baia do cavalo',
        texto: 'Cada cavalo tem sua baia, um cantinho com palha no chão, água fresca e comida. Os cavalos ajudam a cuidar do gado e a carregar coisas.',
        fato: 'Cavalos conseguem dormir em pé! Eles travam as pernas para não cair.' },
      { id: 'ferramentas', x: 540, y: 410, emoji: '🧰', titulo: 'Parede de ferramentas',
        texto: 'Martelo, serrote, machado, cestos… Numa fazenda sempre tem alguma coisa para consertar, construir ou colher.',
        fato: 'O forcado, aquele garfo gigante, serve para levantar feno e palha.' },
      { id: 'trator', x: 520, y: 520, emoji: '🚜', titulo: 'O trator',
        texto: 'O trator é a máquina mais forte da fazenda. Ele puxa arados, carretas e plantadeiras. As rodas de trás são enormes para não atolar na terra.',
        fato: 'Os pneus do trator têm “gomos” grossos, como chuteiras, para agarrar na terra fofa.' },
      { id: 'silo', x: 650, y: 280, emoji: '🌽', titulo: 'O silo',
        texto: 'O silo é uma torre que guarda grãos, como milho, soja e trigo, protegidos da chuva, dos bichos e da umidade.',
        fato: 'Os grãos sobem até o topo do silo por um elevador especial, chamado elevador de canecas.' },
      { id: 'galinheiro', x: 920, y: 430, emoji: '🐔', titulo: 'O galinheiro',
        texto: 'As galinhas dormem no poleiro e botam ovos nos ninhos de palha. De manhã, alguém passa para recolher os ovos fresquinhos.',
        fato: 'Uma galinha bota mais ou menos um ovo por dia. E o pintinho fica 21 dias dentro do ovo antes de nascer!' },
      { id: 'horta', x: 1060, y: 640, emoji: '🥕', titulo: 'A horta por baixo da terra',
        texto: 'A cenoura, a batata e a mandioca crescem escondidas debaixo da terra! Em cima, só aparecem as folhas verdes.',
        fato: 'A cenoura é uma raiz. A batata não: ela é um caule que engorda para guardar energia.' },
      { id: 'minhoca', x: 920, y: 700, emoji: '🪱', titulo: 'As minhocas',
        texto: 'As minhocas cavam túneis que deixam a terra fofinha e cheia de ar. O cocô delas é um ótimo adubo para as plantas.',
        fato: 'As minhocas não têm olhos nem pulmões: elas respiram pela pele!' },
    ],

    escondidos: [
      { id: 'gato', x: 262, y: 390, emoji: '🐈', nome: 'Gato', achou: 'o gato cochilando no feno', tam: 18 },
      { id: 'rato', x: 630, y: 588, emoji: '🐭', nome: 'Ratinho', achou: 'o ratinho no silo', tam: 15 },
      { id: 'pintinho', x: 940, y: 520, emoji: '🐣', nome: 'Pintinho', achou: 'o pintinho saindo do ovo', tam: 16 },
      { id: 'caracol', x: 1160, y: 696, emoji: '🐌', nome: 'Caracol', achou: 'o caracol debaixo da terra', tam: 22 },
    ],

    pessoas: [
      { emoji: '👩‍🌾', nome: 'Fazendeira', texto: 'Cuida da plantação e dos animais e acorda cedinho todos os dias.' },
      { emoji: '🧑‍🌾', nome: 'Agricultor', texto: 'Prepara a terra, planta as sementes e colhe os alimentos.' },
      { emoji: '👩‍⚕️', nome: 'Veterinária', texto: 'É a médica dos animais: vacina, examina e cuida dos bichos doentes.' },
      { emoji: '🚜', nome: 'Tratorista', texto: 'Dirige o trator para arar, plantar e colher.' },
      { emoji: '🐕', nome: 'Cão pastor', texto: 'Ajuda a juntar e guiar as ovelhas e o gado. É um ajudante muito esperto!' },
    ],

    quiz: [
      { p: 'O que fica guardado dentro do silo?', opcoes: ['Grãos, como milho e soja 🌽', 'Os cavalos 🐴', 'Água da piscina'], certa: 0,
        dica: 'Lembra da cor amarelinha lá dentro da torre?', explica: 'O silo protege os grãos da chuva e dos bichos.' },
      { p: 'Onde a cenoura cresce?', opcoes: ['Em árvores altas', 'Debaixo da terra', 'Dentro do galinheiro'], certa: 1,
        dica: 'Use a lupa na horta, bem embaixo das folhinhas.', explica: 'A cenoura é uma raiz e cresce escondida na terra.' },
      { p: 'Para que serve o feno?', opcoes: ['Para fazer travesseiros', 'Comida dos animais no inverno', 'Para acender a lareira'], certa: 1,
        dica: 'Vacas e cavalos adoram comer isso.', explica: 'Feno é capim seco guardado para alimentar os animais.' },
      { p: 'Quantos dias o pintinho fica dentro do ovo?', opcoes: ['2 dias', '21 dias', '100 dias'], certa: 1,
        dica: 'São três semanas.', explica: 'São 21 dias até o pintinho quebrar a casca.' },
      { p: 'Como as minhocas respiram?', opcoes: ['Pelo nariz', 'Pela pele', 'Por um canudinho'], certa: 1,
        dica: 'Minhocas não têm nariz nem pulmões…', explica: 'Elas respiram pela pele, por isso gostam de terra úmida.' },
    ],

    acao: {
      rotulo: '🚜 Ligar o trator', rotuloLigado: '🚜 Desligar o trator', som: 'motor',
      falaLigar: 'Vrum, vrum! O trator está pronto para trabalhar! 🚜',
      falaDesligar: 'Trator desligado. Hora do descanso!',
    },
  });
})();

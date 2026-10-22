/* =========================================================
   ESTAÇÃO ESPACIAL
   ========================================================= */
(() => {
  const MODULOS = 'M330 300 Q330 290 340 290 H860 Q870 290 870 300 V410 Q870 420 860 420 H340 Q330 420 330 410Z';
  const painel = (x, y) => `<rect x="${x}" y="${y}" width="170" height="120" fill="#1d3557" stroke="#adb5bd" stroke-width="3"/>
    <path d="${Array.from({ length: 5 }, (_, i) => `M${x + (i + 1) * 28} ${y}V${y + 120}`).join('')}${Array.from({ length: 3 }, (_, i) => `M${x} ${y + (i + 1) * 30}H${x + 170}`).join('')}" stroke="#457b9d" stroke-width="2"/>`;

  CENAS.push({
    id: 'estacao',
    nome: 'Estação Espacial',
    emoji: '🛰️',
    cor: '#5e60ce',
    categoria: 'Lugar',
    resumo: 'Flutue numa casa que dá voltas na Terra! Veja como os astronautas dormem, comem, se exercitam e fazem experiências.',
    intro: 'Bem-vindo à órbita! Aqui tudo flutua. Use a lupa para espiar dentro dos módulos da estação. 🛰️',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-espaco)"/>
      ${D.estrelas(90, 1200, 600, 23)}
      <circle cx="600" cy="1560" r="1000" fill="url(#g-terra-planeta)"/>
      <path d="M200 700 q60 -30 120 -10 q40 20 100 0 M760 640 q80 -40 160 -10 q30 20 80 10" stroke="#80b918" stroke-width="22" fill="none" stroke-linecap="round" opacity=".7"/>
      <circle cx="600" cy="1560" r="1004" fill="none" stroke="#a2d2ff" stroke-width="10" opacity=".5"/>
      <circle cx="110" cy="90" r="30" fill="#f4f1de"/>`,

    dentro: `
      <path d="${MODULOS}" fill="#f1f3f5" stroke="#495057" stroke-width="6"/>
      <path d="M490 294 V416 M560 294 V416 M700 294 V416" stroke="#adb5bd" stroke-width="6"/>
      <!-- laboratório -->
      <rect x="340" y="300" width="140" height="22" fill="#dee2e6"/>
      ${[350, 380, 410, 440].map(x => `<rect x="${x}" y="302" width="22" height="18" rx="3" fill="#4cc9f0"/>`).join('')}
      ${D.em(360, 390, '🧪', 24)}${D.em(395, 396, '🌱', 26)}${D.em(445, 392, '🔬', 24)}
      <g class="flutua">${D.em(420, 350, '👩‍🚀', 38)}</g>
      <!-- nó e cúpula -->
      <path d="M496 420 h58 l-8 34 h-42z" fill="#8ecae6" stroke="#495057" stroke-width="4"/>
      <g class="flutua" style="animation-delay:.8s">${D.em(525, 360, '🧑‍🚀', 34)}</g>
      <rect x="500" y="250" width="50" height="44" rx="6" fill="#dee2e6" stroke="#495057" stroke-width="4"/>
      <circle cx="525" cy="272" r="10" fill="#495057"/>
      <!-- alojamento -->
      ${[580, 630].map(x => `<rect x="${x}" y="300" width="40" height="100" rx="8" fill="#4361ee"/>`).join('')}
      ${D.em(600, 330, '😴', 26)}${D.em(650, 340, '😴', 26)}
      <rect x="676" y="306" width="20" height="16" rx="3" fill="#212529"/>
      <!-- academia, cozinha e banheiro -->
      <rect x="712" y="380" width="70" height="12" rx="4" fill="#495057"/>${D.em(746, 352, '🏃', 34)}
      <path d="M735 340 L725 300 M760 340 L770 300" stroke="#e63946" stroke-width="3"/>
      <rect x="790" y="300" width="70" height="40" rx="6" fill="#dee2e6"/>
      ${D.em(805, 320, '🥫', 18)}${D.em(830, 318, '🧃', 16)}
      <g class="flutua">${D.em(818, 362, '🍕', 18)}</g>
      <rect x="800" y="370" width="50" height="44" rx="10" fill="#adb5bd"/><circle cx="825" cy="386" r="9" fill="#495057"/>`,

    fora: `
      <path d="${MODULOS}" fill="url(#p-metal)" stroke="#adb5bd" stroke-width="4"/>
      <path d="${MODULOS}" fill="url(#g-metal)" opacity=".5"/>
      <path d="M490 290 V420 M560 290 V420 M700 290 V420" stroke="#868e96" stroke-width="5"/>
      ${[400, 620, 780].map(x => `<rect x="${x - 26}" y="330" width="52" height="40" rx="4" fill="#fff" stroke="#ced4da"/>`).join('')}
      <path d="M496 420 h58 l-8 34 h-42z" fill="#adb5bd"/><path d="M506 428 h38" stroke="#8ecae6" stroke-width="6"/>
      <rect x="500" y="250" width="50" height="44" rx="6" fill="#ced4da"/>
      <text x="600" y="404" font-size="13" font-weight="800" text-anchor="middle" fill="#495057">ESTAÇÃO ESPACIAL INTERNACIONAL</text>`,

    frente: `
      <rect x="110" y="200" width="980" height="16" fill="#adb5bd"/>
      <path d="M110 200 L130 216 M150 200 L170 216 M190 200 L210 216 M990 200 L1010 216 M1030 200 L1050 216" stroke="#868e96" stroke-width="2"/>
      <path d="M600 216 V290" stroke="#adb5bd" stroke-width="10"/>
      ${painel(120, 70)}${painel(120, 226)}${painel(910, 70)}${painel(910, 226)}
      <rect x="640" y="150" width="120" height="40" fill="#f8f9fa" stroke="#ced4da" stroke-width="2"/>
      <path d="M660 150 V190 M680 150 V190 M700 150 V190 M720 150 V190 M740 150 V190" stroke="#ced4da"/>
      <path d="M870 340 L960 420 L1000 480" stroke="#f8f9fa" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="960" cy="420" r="10" fill="#495057"/><circle cx="870" cy="340" r="10" fill="#495057"/>
      <path d="M1000 480 Q1030 520 1060 500" stroke="#f8f9fa" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
      <g class="flutua">${D.em(1070, 500, '🧑‍🚀', 50)}</g>
      <g class="so-ligado"><circle cx="600" cy="1560" r="1000" fill="#03071e" opacity=".75"/>
        ${[[250, 690], [330, 670], [520, 650], [700, 655], [880, 668], [960, 690], [430, 700], [780, 700]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ffd166"/>`).join('')}</g>`,

    pontos: [
      { id: 'paineis', x: 300, y: 50, emoji: '☀️', titulo: 'Os painéis solares',
        texto: 'Asas enormes transformam a luz do Sol em eletricidade para a estação inteira: luzes, computadores e máquinas.',
        fato: 'Os painéis da Estação Espacial Internacional ocupam uma área maior que um campo de futebol!' },
      { id: 'lab', x: 340, y: 440, emoji: '🧪', titulo: 'O laboratório',
        texto: 'Os astronautas fazem experiências que só funcionam sem gravidade, com plantas, cristais, fogo e até com o próprio corpo.',
        fato: 'Já plantaram alface no espaço, e os astronautas comeram a salada!' },
      { id: 'cupula', x: 584, y: 448, emoji: '🪟', titulo: 'A cúpula',
        texto: 'É uma janela com sete vidros de onde se vê a Terra lá embaixo. É o lugar preferido de muitos astronautas.',
        fato: 'A estação dá uma volta inteira na Terra em uns 90 minutos. Os astronautas veem cerca de 16 nasceres do sol por dia!' },
      { id: 'escotilha', x: 525, y: 230, emoji: '🚪', titulo: 'A escotilha',
        texto: 'Por escotilhas como esta os astronautas passam de um módulo para outro, e as naves se encaixam na estação.',
        fato: 'Para sair para o espaço, eles passam por uma sala chamada câmara de descompressão, que tira o ar aos poucos.' },
      { id: 'quarto', x: 630, y: 280, emoji: '😴', titulo: 'Os quartos',
        texto: 'Cada astronauta tem uma cabine do tamanho de uma cabine telefônica. Eles dormem dentro de um saco de dormir preso na parede, para não sair flutuando!',
        fato: 'No espaço não existe “em pé” ou “deitado”: dá para dormir de cabeça para baixo!' },
      { id: 'academia', x: 760, y: 440, emoji: '🏃', titulo: 'A academia',
        texto: 'Sem gravidade, os músculos e os ossos ficam fracos. Por isso os astronautas fazem exercícios duas horas por dia, presos por elásticos.',
        fato: 'Na esteira do espaço, elásticos puxam o astronauta para baixo, senão ele sairia flutuando ao correr!' },
      { id: 'cozinha', x: 880, y: 300, emoji: '🍕', titulo: 'A cozinha',
        texto: 'A comida vem em pacotinhos e latas. Os astronautas colocam água e esquentam. Nada de farelo, que pode flutuar e entrar nos equipamentos!',
        fato: 'Por isso eles comem tortilhas em vez de pão: tortilha quase não solta farelo.' },
      { id: 'banheiro', x: 860, y: 430, emoji: '🚽', titulo: 'O banheiro',
        texto: 'O vaso sanitário funciona como um aspirador de pó, sugando tudo para não sair voando pela estação.',
        fato: 'O xixi dos astronautas é limpo e reciclado até virar água de beber de novo!' },
      { id: 'braco', x: 930, y: 460, emoji: '🦾', titulo: 'O braço robótico',
        texto: 'Um braço robótico gigante pega naves, move equipamentos e ajuda os astronautas nas caminhadas espaciais.',
        fato: 'O braço tem 17 metros e pode “andar” pela estação, prendendo uma ponta de cada vez.' },
      { id: 'caminhada', x: 1120, y: 450, emoji: '🧑‍🚀', titulo: 'A caminhada espacial',
        texto: 'Para consertar coisas do lado de fora, o astronauta veste um traje espacial, que é como uma pequena nave do tamanho de uma pessoa.',
        fato: 'O astronauta fica sempre preso por cabos de segurança para não flutuar para longe.' },
      { id: 'radiadores', x: 700, y: 135, emoji: '🌡️', titulo: 'Os radiadores',
        texto: 'Os aparelhos da estação produzem calor. Estes painéis brancos jogam o calor para o espaço, para a estação não esquentar demais.',
        fato: 'No espaço, o lado virado para o Sol fica muito quente, e o lado da sombra fica congelante.' },
    ],

    escondidos: [
      { id: 'morango', x: 470, y: 336, emoji: '🍓', nome: 'Morango', achou: 'o morango flutuante', tam: 14 },
      { id: 'meia', x: 680, y: 390, emoji: '🧦', nome: 'Meia', achou: 'a meia que saiu voando', tam: 14 },
      { id: 'violao', x: 352, y: 342, emoji: '🎸', nome: 'Violão', achou: 'o violão espacial', tam: 16 },
      { id: 'camera', x: 850, y: 404, emoji: '📸', nome: 'Câmera', achou: 'a câmera de fotos da Terra', tam: 12 },
    ],

    pessoas: [
      { emoji: '👩‍🚀', nome: 'Comandante', texto: 'Lidera a tripulação e toma as decisões na estação.' },
      { emoji: '🧑‍🚀', nome: 'Engenheiro de voo', texto: 'Cuida das máquinas e faz consertos, até do lado de fora.' },
      { emoji: '🧑‍🔬', nome: 'Cientista', texto: 'Faz experiências que só funcionam sem gravidade.' },
      { emoji: '👩‍⚕️', nome: 'Médica de voo', texto: 'Acompanha da Terra a saúde de todos os astronautas.' },
      { emoji: '🧑‍💻', nome: 'Controle da missão', texto: 'Conversa com a estação o tempo todo e ajuda a planejar o dia.' },
    ],

    quiz: [
      { p: 'Como os astronautas dormem?', opcoes: ['Em sacos de dormir presos na parede', 'Numa rede de praia', 'Em pé no chão'], certa: 0,
        dica: 'Se não ficarem presos, saem flutuando!', explica: 'O saco de dormir fica preso para não flutuar.' },
      { p: 'De onde vem a energia da estação?', opcoes: ['Da luz do Sol', 'De pilhas pequenas', 'De um gerador a carvão'], certa: 0,
        dica: 'Olhe as asas azuis enormes.', explica: 'Os painéis solares transformam luz em eletricidade.' },
      { p: 'Quanto tempo a estação leva para dar uma volta na Terra?', opcoes: ['Um ano', 'Uns 90 minutos', 'Uma semana'], certa: 1,
        dica: 'É mais ou menos o tempo de um filme.', explica: 'Por isso eles veem muitos nasceres do sol por dia.' },
      { p: 'Por que os astronautas fazem exercício todo dia?', opcoes: ['Para os ossos e músculos não enfraquecerem', 'Para ganhar medalha', 'Porque não têm TV'], certa: 0,
        dica: 'Sem gravidade o corpo faz pouca força…', explica: 'O exercício mantém ossos e músculos fortes.' },
      { p: 'Por que se come tortilha em vez de pão no espaço?', opcoes: ['Porque solta menos farelo', 'Porque é mais gostosa', 'Porque é azul'], certa: 0,
        dica: 'Farelos flutuando podem entrar nas máquinas.', explica: 'Tortilha quase não solta farelo.' },
    ],

    acao: {
      rotulo: '🌙 Passar pelo lado da noite', rotuloLigado: '☀️ Voltar para o lado do dia', som: 'zumbido',
      falaLigar: 'Agora estamos sobre o lado da noite. Olha as luzes das cidades lá embaixo! 🌃',
      falaDesligar: 'Nascer do sol! A estação viu mais um amanhecer. 🌅',
    },
  });
})();

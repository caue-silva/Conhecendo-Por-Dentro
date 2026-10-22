/* =========================================================
   SUBMARINO
   ========================================================= */
(() => {
  const CASCO = 'M210 330 H960 Q1070 330 1080 445 Q1070 560 960 560 H210 Q100 560 100 445 Q100 330 210 330Z';
  const CAUDA = 'M1072 400 L1150 428 L1150 462 L1072 490Z';
  const VELA = 'M470 332 L482 248 Q486 228 508 228 H592 Q612 228 616 248 L628 332Z';

  const tanqueLastro = (x, larg) => `
    <rect x="${x}" y="466" width="${larg}" height="74" rx="12" fill="#e9ecef" stroke="#495057" stroke-width="3"/>
    <rect class="agua-lastro" x="${x + 2}" y="468" width="${larg - 4}" height="70" rx="10" fill="#4cc9f0"/>
    <text x="${x + larg / 2}" y="484" font-size="12" font-weight="800" text-anchor="middle" fill="#495057">LASTRO</text>`;

  CENAS.push({
    id: 'submarino',
    nome: 'Submarino',
    emoji: '🌊',
    cor: '#2a9d8f',
    categoria: 'Máquina',
    resumo: 'Mergulhe no fundo do mar e descubra como a tripulação vive, dorme e “enxerga” sem janelas.',
    intro: 'Bem-vindo a bordo! Use a lupa para espiar dentro do casco do submarino. 🫧',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-oceano)"/>
      <g fill="#fff" opacity=".06"><path d="M150 0 H260 L120 760 H40Z"/><path d="M520 0 H600 L520 760 H420Z"/><path d="M900 0 H1000 L960 760 H860Z"/></g>
      ${D.em(1050, 230, '🐋', 70)}
      ${D.em(190, 280, '🪼', 34, 'peixe')}${D.em(160, 170, '🐠', 30, 'peixe')}${D.em(980, 150, '🐟', 28, 'peixe')}
      ${D.em(320, 630, '🐡', 28, 'peixe')}${D.em(820, 640, '🦈', 46, 'peixe')}
      ${[[80, 0], [260, 1.5], [700, .7], [1100, 2.2], [940, 3]].map(([x, d]) => `<circle class="bolha" cx="${x}" cy="740" r="6" fill="none" stroke="#bde0fe" stroke-width="2" style="animation-delay:${d}s"/>`).join('')}
      <path d="M0 700 Q200 680 400 700 T800 695 T1200 700 V760 H0Z" fill="#e9c46a"/>
      ${D.em(70, 668, '🌿', 52)}${D.em(1130, 664, '🌿', 52)}${D.em(690, 690, '🪸', 42)}
      ${D.em(300, 716, '🐚', 22)}${D.em(910, 720, '⭐', 22)}${D.em(520, 722, '🦀', 22)}`,

    dentro: `<g class="submarino">
      <clipPath id="clip-sub"><path d="${CASCO}"/></clipPath>
      <path d="${CAUDA}" fill="#ced4da" stroke="#343a40" stroke-width="5"/>
      <path d="${VELA}" fill="#dee2e6" stroke="#343a40" stroke-width="7"/>
      <rect x="524" y="226" width="30" height="6" fill="#212529"/>
      <path d="M530 236 V340 M548 236 V340 M530 252H548 M530 270H548 M530 288H548 M530 306H548 M530 324H548" stroke="#868e96" stroke-width="3"/>
      <path d="${CASCO}" fill="#f1f3f5"/>
      <g clip-path="url(#clip-sub)">
        <rect x="90" y="440" width="1000" height="8" fill="#6c757d"/>
        ${[300, 460, 680, 820].map(x => `<rect x="${x}" y="330" width="6" height="110" fill="#adb5bd"/>`).join('')}
        ${[300, 520, 680, 860].map(x => `<rect x="${x}" y="448" width="6" height="112" fill="#adb5bd"/>`).join('')}

        <!-- torpedos -->
        <circle cx="125" cy="388" r="7" fill="#343a40"/><circle cx="124" cy="414" r="7" fill="#343a40"/>
        ${[372, 398, 424].map(y => `<rect x="150" y="${y - 8}" width="120" height="16" rx="8" fill="#868e96"/><rect x="262" y="${y - 8}" width="8" height="16" fill="#495057"/><circle cx="156" cy="${y}" r="6" fill="#e63946"/>`).join('')}
        ${D.em(286, 412, '👨‍🔧', 24)}

        <!-- beliches -->
        <rect x="312" y="340" width="4" height="98" fill="#495057"/><rect x="408" y="340" width="4" height="98" fill="#495057"/>
        ${[362, 394, 426].map((y, i) => `<rect x="314" y="${y}" width="96" height="7" fill="#495057"/><rect x="316" y="${y - 7}" width="92" height="8" rx="3" fill="${['#4361ee', '#f72585', '#4cc9f0'][i]}"/>`).join('')}
        ${D.em(342, 346, '😴', 18)}${D.em(372, 378, '😴', 18)}${D.em(338, 410, '😴', 18)}
        <path d="M430 345 V438 M448 345 V438 M430 360H448 M430 378H448 M430 396H448 M430 414H448 M430 432H448" stroke="#868e96" stroke-width="3"/>

        <!-- sala de controle -->
        <rect x="476" y="396" width="44" height="40" rx="4" fill="#343a40"/><rect x="482" y="402" width="32" height="14" rx="2" fill="#06d6a0"/>
        ${D.em(498, 426, '🕹️', 15)}
        ${D.em(564, 420, '🧑‍✈️', 28)}
        <rect x="608" y="356" width="64" height="44" rx="5" fill="#212529"/>
        <circle cx="640" cy="378" r="16" fill="#0b3d2e" stroke="#06d6a0" stroke-width="2"/>
        <circle cx="640" cy="378" r="9" fill="none" stroke="#06d6a0" stroke-width="1.5"/>
        <path class="radar" d="M640 378 L654 370" stroke="#06d6a0" stroke-width="2"/>
        ${D.em(640, 422, '👩‍💻', 26)}

        <!-- cozinha e refeitório -->
        <rect x="692" y="398" width="42" height="40" fill="#adb5bd"/><rect x="696" y="404" width="34" height="10" fill="#343a40"/>
        ${D.em(713, 390, '🍝', 20)}
        <rect x="776" y="350" width="34" height="24" rx="3" fill="#8ecae6" opacity=".85" stroke="#495057" stroke-width="2"/>
        <rect x="746" y="412" width="66" height="6" fill="#8d5524"/><rect x="776" y="418" width="5" height="22" fill="#6b4226"/>
        ${D.em(760, 398, '👨‍🍳', 26)}

        <!-- sala de máquinas -->
        <path d="M850 372 V344 H950" stroke="#868e96" stroke-width="5" fill="none"/>
        ${[855, 880, 905, 930].map(x => `<rect x="${x}" y="356" width="16" height="18" rx="2" fill="#adb5bd"/>`).join('')}
        <rect x="840" y="372" width="120" height="62" rx="6" fill="#495057"/>
        <rect x="956" y="436" width="200" height="8" fill="#6c757d"/>
        ${D.em(988, 378, '⚙️', 26, 'gira')}${D.em(1020, 420, '👩‍🔧', 24)}

        <!-- andar de baixo -->
        ${tanqueLastro(150, 140)}
        ${[320, 358, 396, 434, 472].map(x => `<rect x="${x}" y="490" width="30" height="50" rx="3" fill="#343a40"/><rect x="${x + 4}" y="484" width="8" height="6" fill="#adb5bd"/><rect x="${x + 18}" y="484" width="8" height="6" fill="#adb5bd"/>${D.em(x + 15, 515, '⚡', 15)}`).join('')}
        <rect x="530" y="478" width="140" height="4" fill="#868e96"/><rect x="530" y="514" width="140" height="4" fill="#868e96"/>
        ${D.em(548, 466, '🥫', 18)}${D.em(576, 466, '🥫', 18)}${D.em(612, 466, '🍞', 18)}${D.em(648, 466, '🧃', 16)}
        ${D.em(552, 502, '🥔', 16)}${D.em(586, 502, '🍎', 16)}${D.em(620, 502, '🥕', 16)}
        ${D.em(560, 538, '📦', 22)}${D.em(600, 538, '📦', 22)}${D.em(640, 538, '📦', 22)}
        ${[700, 724, 748].map(x => `<rect x="${x}" y="470" width="18" height="70" rx="9" fill="#2a9d8f"/><rect x="${x + 5}" y="464" width="8" height="8" fill="#495057"/>`).join('')}
        <rect x="780" y="470" width="66" height="70" rx="6" fill="#6c757d"/><rect x="788" y="478" width="50" height="16" rx="3" fill="#90e0ef"/>
        ${D.em(813, 516, '💧', 20)}
        ${tanqueLastro(880, 140)}
      </g>
      <path d="${CASCO}" fill="none" stroke="#343a40" stroke-width="14"/>
      <rect x="527" y="322" width="24" height="16" fill="#dee2e6"/>
      <rect x="560" y="232" width="8" height="158" fill="#6c757d"/>
      <rect x="550" y="386" width="28" height="14" rx="3" fill="#343a40"/>
    </g>`,

    fora: `<g class="submarino">
      <clipPath id="clip-sub-fora"><path d="${CASCO}"/></clipPath>
      <path d="${CAUDA}" fill="#e9a23b" stroke="#1d3557" stroke-width="4"/>
      <path d="${VELA}" fill="#ffd166" stroke="#1d3557" stroke-width="4"/>
      ${[500, 528, 556].map(x => `<rect x="${x}" y="244" width="18" height="10" rx="3" fill="#1d3557"/>`).join('')}
      <text x="549" y="292" font-size="26" font-weight="800" text-anchor="middle" fill="#1d3557">S-21</text>
      <path d="${CASCO}" fill="url(#g-sub)"/>
      <g clip-path="url(#clip-sub-fora)">
        <rect x="80" y="468" width="1020" height="12" fill="#e76f51"/>
        <rect x="80" y="520" width="1020" height="60" fill="#e9a23b" opacity=".5"/>
        ${Array.from({ length: 22 }, (_, i) => `<circle cx="${170 + i * 40}" cy="372" r="3" fill="#e9a23b"/>`).join('')}
        ${Array.from({ length: 22 }, (_, i) => `<circle cx="${170 + i * 40}" cy="500" r="3" fill="#c98a2a"/>`).join('')}
        <ellipse cx="300" cy="334" rx="20" ry="5" fill="#e9a23b"/><ellipse cx="860" cy="334" rx="20" ry="5" fill="#e9a23b"/>
      </g>
      <path d="${CASCO}" fill="none" stroke="#1d3557" stroke-width="5"/>
    </g>`,

    frente: `<g class="submarino">
      <rect x="560" y="128" width="8" height="104" fill="#6c757d"/>
      <rect x="552" y="120" width="26" height="14" rx="3" fill="#495057"/><rect x="552" y="124" width="6" height="6" fill="#8ecae6"/>
      <path d="M520 228 V162" stroke="#495057" stroke-width="3"/><circle cx="520" cy="160" r="4" fill="#e63946"/>
      <rect x="440" y="270" width="36" height="9" rx="4" fill="#e9a23b" stroke="#1d3557" stroke-width="2"/>
      <rect x="622" y="270" width="36" height="9" rx="4" fill="#e9a23b" stroke="#1d3557" stroke-width="2"/>
      <path d="M1100 405 L1128 352 H1150 L1146 412Z" fill="#e9a23b" stroke="#1d3557" stroke-width="3"/>
      <path d="M1100 485 L1128 538 H1150 L1146 478Z" fill="#e9a23b" stroke="#1d3557" stroke-width="3"/>
      <g class="helice">
        <ellipse cx="1160" cy="422" rx="7" ry="22" fill="#f4a261" stroke="#1d3557" stroke-width="2"/>
        <ellipse cx="1160" cy="468" rx="7" ry="22" fill="#f4a261" stroke="#1d3557" stroke-width="2"/>
        <circle cx="1160" cy="445" r="7" fill="#1d3557"/>
      </g>
      <g class="bolhas-sub">
        ${[[1170, 420, 0], [1180, 460, .3], [1165, 440, .6], [300, 330, .2], [800, 330, .5], [600, 225, .8]].map(([x, y, d]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#e0f4ff" stroke-width="2" style="animation-delay:${d}s"/>`).join('')}
      </g>
    </g>`,

    pontos: [
      { id: 'periscopio', x: 596, y: 140, movel: 'submarino', emoji: '🔭', titulo: 'O periscópio',
        texto: 'Com o submarino escondido debaixo da água, o periscópio sobe como um pescoço comprido. Lá dentro, espelhos levam a imagem lá de cima até os olhos de quem olha na sala de controle.',
        fato: 'Dá para fazer um periscópio em casa com uma caixa de leite e dois espelhinhos!' },
      { id: 'torre', x: 600, y: 292, movel: 'submarino', emoji: '🗼', titulo: 'A torre',
        texto: 'A parte alta do submarino guarda o periscópio, as antenas e uma escotilha com escada. Quando o submarino está na superfície, a tripulação sobe aqui para olhar o mar.',
        fato: 'Essa torre também é chamada de vela, mesmo sem ter pano nenhum!' },
      { id: 'torpedos', x: 205, y: 352, movel: 'submarino', emoji: '🎯', titulo: 'Sala dos torpedos',
        texto: 'Na frente do submarino ficam os torpedos, que são como pequenos submarinos sem ninguém dentro. Eles saem por tubos na ponta do casco.',
        fato: 'Os torpedos têm suas próprias hélices e motores para nadar sozinhos.' },
      { id: 'beliches', x: 440, y: 368, movel: 'submarino', emoji: '🛏️', titulo: 'Os beliches',
        texto: 'O espaço é tão apertado que as camas ficam empilhadas em três andares. Às vezes dois marinheiros dividem a mesma cama em turnos: um dorme enquanto o outro trabalha!',
        fato: 'Isso tem até nome: “cama quente”, porque a cama nunca tem tempo de esfriar!' },
      { id: 'controle', x: 520, y: 366, movel: 'submarino', emoji: '🕹️', titulo: 'Sala de controle',
        texto: 'Este é o cérebro do submarino. Daqui o comandante dá as ordens, e a tripulação controla a profundidade e a direção.',
        fato: 'Não existem janelas para o mar. Tudo é visto por telas, instrumentos e pelo periscópio.' },
      { id: 'sonar', x: 664, y: 348, movel: 'submarino', emoji: '🎧', titulo: 'O sonar',
        texto: 'No fundo do mar é muito escuro. Por isso o submarino “enxerga” com sons! O sonar escuta barulhos e ecos debaixo da água, como fazem os golfinhos e os morcegos.',
        fato: 'Quem trabalha no sonar consegue até ouvir baleias cantando!' },
      { id: 'cozinha', x: 744, y: 366, movel: 'submarino', emoji: '🍝', titulo: 'Cozinha e refeitório',
        texto: 'A cozinha é pequenininha, mas prepara comida para a tripulação toda, várias vezes por dia. O refeitório também vira sala de jogos, de filmes e de estudo.',
        fato: 'Como não dá para ir ao mercado no fundo do mar, o submarino leva comida para meses.' },
      { id: 'motor', x: 900, y: 404, movel: 'submarino', emoji: '⚙️', titulo: 'Sala de máquinas',
        texto: 'Aqui ficam os motores que fazem a hélice girar. Muitos submarinos usam baterias debaixo da água, porque um motor a diesel precisa de ar para funcionar.',
        fato: 'Alguns submarinos usam energia nuclear e podem ficar meses sem subir à superfície!' },
      { id: 'helice', x: 1176, y: 392, movel: 'submarino', emoji: '🌀', titulo: 'A hélice',
        texto: 'A hélice gira e empurra a água para trás, e o submarino vai para a frente. As barbatanas de trás ajudam a virar para os lados, para cima e para baixo.',
        fato: 'As hélices dos submarinos têm formatos especiais para fazer o mínimo de barulho possível.' },
      { id: 'lastro', x: 220, y: 512, movel: 'submarino', emoji: '🌊', titulo: 'Tanques de lastro',
        texto: 'O segredo para mergulhar! Quando os tanques enchem de água, o submarino fica pesado e afunda. Para subir, ar comprimido empurra a água para fora e ele flutua de novo.',
        fato: 'Faça o teste na banheira: uma garrafa vazia boia, mas cheia de água ela afunda!' },
      { id: 'baterias', x: 410, y: 466, movel: 'submarino', emoji: '🔋', titulo: 'Baterias',
        texto: 'Baterias gigantes, parecidas com as de carro, guardam energia para o submarino andar em silêncio debaixo da água.',
        fato: 'Um submarino pode ter centenas de baterias, e cada uma pode pesar mais que um piano!' },
      { id: 'despensa', x: 664, y: 540, movel: 'submarino', emoji: '🥫', titulo: 'A despensa',
        texto: 'Cada cantinho guarda comida: latas, caixas e congelados. No começo da viagem tem comida guardada até nos corredores!',
        fato: 'Os marinheiros chegam a andar por cima das caixas de comida, até ela ir acabando.' },
      { id: 'oxigenio', x: 790, y: 456, movel: 'submarino', emoji: '💨', titulo: 'Ar e água',
        texto: 'Debaixo do mar não dá para abrir a janela! Máquinas especiais fabricam oxigênio e limpam o ar. Outras transformam a água salgada do mar em água para beber.',
        fato: 'Dá para fazer oxigênio a partir da água, separando o hidrogênio e o oxigênio com eletricidade!' },
    ],

    escondidos: [
      { id: 'violao', x: 394, y: 346, movel: 'submarino', emoji: '🎸', nome: 'Violão', achou: 'o violão da tripulação', tam: 16 },
      { id: 'peixinho', x: 793, y: 362, movel: 'submarino', emoji: '🐠', nome: 'Peixinho', achou: 'o peixinho do aquário', tam: 14 },
      { id: 'biscoito', x: 798, y: 405, movel: 'submarino', emoji: '🍪', nome: 'Biscoito', achou: 'o biscoito esquecido', tam: 12 },
      { id: 'quebracabeca', x: 510, y: 470, movel: 'submarino', emoji: '🧩', nome: 'Quebra-cabeça', achou: 'a peça de quebra-cabeça', tam: 14 },
      { id: 'polvo', x: 140, y: 400, movel: 'submarino', emoji: '🐙', nome: 'Polvo', achou: 'o polvo que entrou pelo tubo', tam: 16 },
    ],

    pessoas: [
      { emoji: '🧑‍✈️', nome: 'Comandante', texto: 'Responsável pelo submarino inteiro e por toda a tripulação.' },
      { emoji: '👩‍💻', nome: 'Operadora de sonar', texto: 'Escuta os sons do fundo do mar para descobrir o que tem por perto.' },
      { emoji: '👨‍🔧', nome: 'Mecânico', texto: 'Cuida dos motores, das bombas e de todas as máquinas.' },
      { emoji: '👨‍🍳', nome: 'Cozinheiro', texto: 'Prepara comida gostosa num espaço minúsculo — e é um dos mais queridos a bordo!' },
      { emoji: '🤿', nome: 'Mergulhadora', texto: 'Sai do submarino para fazer consertos e explorar o fundo do mar.' },
      { emoji: '🧑‍⚕️', nome: 'Médico', texto: 'Cuida da saúde de todos, já que não dá para ir ao hospital no meio do oceano.' },
    ],

    quiz: [
      { p: 'Como o submarino consegue afundar?', dica: 'Garrafa vazia boia; garrafa cheia de água…', opcoes: ['Enchendo os tanques de lastro com água', 'Desligando a luz', 'Fechando os olhos 🙈'], certa: 0,
        explica: 'Com água nos tanques, ele fica mais pesado e afunda.' },
      { p: 'Como o submarino “enxerga” no escuro do fundo do mar?', dica: 'Os golfinhos fazem igual!', opcoes: ['Com lanternas gigantes', 'Com o sonar, usando sons', 'Com óculos de mergulho'], certa: 1,
        explica: 'O sonar escuta sons e ecos, como os golfinhos fazem.' },
      { p: 'Para que serve o periscópio?', dica: 'Ele sobe como um pescoço comprido.', opcoes: ['Para ver o que tem em cima da água', 'Para ouvir música', 'Para pescar 🎣'], certa: 0,
        explica: 'Ele sobe acima da água e usa espelhos para mostrar a imagem lá embaixo.' },
      { p: 'O que é a “cama quente”?', dica: 'A cama nunca tem tempo de esfriar…', opcoes: ['Uma cama com cobertor elétrico', 'Marinheiros dividindo a mesma cama em turnos', 'Uma cama perto do motor'], certa: 1,
        explica: 'Enquanto um dorme, o outro trabalha. A cama nunca esfria!' },
      { p: 'Que animais usam sons para se localizar, como o sonar?', dica: 'Um nada no mar e o outro voa à noite.', opcoes: ['Golfinhos e morcegos 🐬🦇', 'Gatos e cachorros', 'Galinhas e patos'], certa: 0,
        explica: 'Eles soltam sons e escutam o eco que volta.' },
    ],

    acao: {
      rotulo: '🌊 Mergulhar',
      executar({ svg, botao, som, lupiDiz, deslocar }) {
        if (botao.disabled) return;
        botao.disabled = true;
        som.bolhas();
        if (!svg.classList.contains('mergulhado')) {
          svg.classList.add('mergulhado');
          deslocar('submarino', 120);
          lupiDiz('Os tanques de lastro estão enchendo de água… Mergulhando! 🫧');
          setTimeout(() => { botao.textContent = '🫧 Subir'; botao.disabled = false; }, 2600);
        } else {
          svg.classList.remove('mergulhado');
          svg.classList.add('emergindo');
          deslocar('submarino', 0);
          lupiDiz('Ar comprimido empurrando a água para fora… Subindo! ⬆️');
          setTimeout(() => { svg.classList.remove('emergindo'); botao.textContent = '🌊 Mergulhar'; botao.disabled = false; }, 2600);
        }
      },
    },
  });
})();

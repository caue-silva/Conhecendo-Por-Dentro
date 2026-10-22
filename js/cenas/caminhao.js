/* =========================================================
   CAMINHÃO
   ========================================================= */
(() => {
  const CABINE = 'M800 260 H1040 Q1088 260 1092 310 L1100 520 H800Z';

  CENAS.push({
    id: 'caminhao',
    nome: 'Caminhão',
    emoji: '🚚',
    cor: '#f77f00',
    categoria: 'Máquina',
    resumo: 'Suba na boleia! Conheça a cama do motorista, o motor gigante, o freio a ar e a carga no baú.',
    intro: 'Bem-vindo à estrada! Use a lupa para espiar a cabine e o baú do caminhão. 🚚',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-deserto)"/>
      <circle cx="160" cy="110" r="46" fill="#ffd93d"/>
      <path d="M0 470 L180 380 L360 470 L560 360 L760 470 L980 390 L1200 470 V600 H0Z" fill="#c8b6a6"/>
      ${D.em(1120, 530, '🌵', 60)}${D.em(60, 540, '🌵', 46)}
      <rect y="590" width="1200" height="170" fill="#495057"/>
      <rect y="590" width="1200" height="12" fill="#ced4da"/>
      <path d="M0 690 H1200" stroke="#ffd166" stroke-width="8" stroke-dasharray="60 40"/>`,

    dentro: `<g class="vibra">
      <!-- baú -->
      <rect x="110" y="230" width="690" height="290" rx="8" fill="#f8f9fa" stroke="#495057" stroke-width="8"/>
      ${[150, 310, 470, 630].map(x => `<rect x="${x}" y="488" width="130" height="16" fill="#bc6c25"/>`).join('')}
      ${[[180, 440], [240, 440], [210, 392], [380, 440], [440, 440], [560, 440], [620, 440], [590, 392], [700, 440], [700, 392]].map(([x, y]) => `<rect x="${x - 26}" y="${y - 22}" width="52" height="46" rx="3" fill="#dda15e" stroke="#bc6c25" stroke-width="3"/><path d="M${x - 26} ${y - 6}h52" stroke="#bc6c25" stroke-width="2"/>`).join('')}
      ${D.em(500, 460, '🍉', 30)}${D.em(520, 430, '🍌', 26)}${D.em(300, 460, '🛋️', 34)}
      <rect x="130" y="250" width="40" height="40" rx="4" fill="#adb5bd"/>${D.em(150, 270, '❄️', 22)}
      <!-- cabine -->
      <path d="${CABINE}" fill="#fff3e0" stroke="#495057" stroke-width="8"/>
      <rect x="812" y="300" width="80" height="20" rx="6" fill="#fff"/>
      <rect x="812" y="318" width="90" height="70" rx="8" fill="#4361ee"/>
      ${D.em(850, 345, '😴', 26)}
      <rect x="812" y="400" width="80" height="60" rx="4" fill="#adb5bd"/>${D.em(852, 430, '🧊', 26)}
      <path d="M940 340 L1000 300" stroke="#212529" stroke-width="6"/>
      <circle cx="996" cy="300" r="24" fill="none" stroke="#212529" stroke-width="7" transform="rotate(-30 996 300)"/>
      ${D.em(960, 360, '🧔', 56)}
      <rect x="930" y="400" width="80" height="40" rx="10" fill="#343a40"/>
      <rect x="1040" y="300" width="40" height="30" rx="4" fill="#212529"/><rect x="1046" y="306" width="28" height="12" fill="#06d6a0"/>
      <!-- motor -->
      <rect x="930" y="450" width="150" height="70" rx="8" fill="#868e96"/>
      ${[945, 975, 1005, 1035].map(x => `<rect x="${x}" y="440" width="22" height="16" rx="3" fill="#adb5bd"/>`).join('')}
      <rect x="1084" y="440" width="10" height="80" fill="#4cc9f0"/>
    </g>
    <!-- chassi, tanques e quinta roda -->
    <rect x="110" y="520" width="990" height="18" fill="#343a40"/>
    <rect x="880" y="524" width="40" height="0" fill="none"/>
    <rect x="886" y="532" width="100" height="40" rx="18" fill="#f4a261" stroke="#e76f51" stroke-width="3"/>${D.rotulo(936, 557, 'DIESEL', '#7f2d00', 12)}
    <rect x="620" y="538" width="70" height="26" rx="13" fill="#adb5bd" stroke="#495057" stroke-width="3"/>${D.rotulo(655, 556, 'AR', '#212529', 12)}
    <rect x="770" y="514" width="80" height="10" rx="3" fill="#212529"/><circle cx="810" cy="512" r="7" fill="#e63946"/>`,

    fora: `<g class="vibra">
      <rect x="110" y="230" width="690" height="290" rx="8" fill="#f8f9fa" stroke="#adb5bd" stroke-width="4"/>
      <path d="M130 250 H780" stroke="#e9ecef" stroke-width="10"/>
      <text x="455" y="400" font-size="64" font-weight="800" text-anchor="middle" fill="#f77f00" letter-spacing="3">EXPRESSO</text>
      <text x="455" y="450" font-size="24" font-weight="800" text-anchor="middle" fill="#495057">entregas por todo o Brasil</text>
      <path d="${CABINE}" fill="#f77f00" stroke="#d45d00" stroke-width="5"/>
      <path d="M960 280 H1040 Q1070 280 1074 310 L1078 380 H960Z" fill="#8ecae6"/>
      <rect x="820" y="300" width="110" height="160" rx="6" fill="#e85d04"/>
      <rect x="1060" y="440" width="40" height="70" rx="4" fill="#adb5bd"/>
      <path d="M1066 450h28M1066 465h28M1066 480h28M1066 495h28" stroke="#495057" stroke-width="3"/>
      <rect x="1086" y="410" width="14" height="22" rx="4" fill="#fff3bf"/>
    </g>
    <rect x="110" y="520" width="990" height="18" fill="#343a40"/>
    <rect x="886" y="532" width="100" height="40" rx="18" fill="#ced4da" stroke="#868e96" stroke-width="3"/>
    <rect x="620" y="538" width="70" height="26" rx="13" fill="#868e96"/>`,

    frente: `
      <rect x="806" y="170" width="16" height="96" rx="6" fill="#adb5bd" stroke="#495057" stroke-width="2"/>
      ${D.fumacaLigada(814, 160, '#adb5bd')}
      <rect x="1100" y="300" width="8" height="60" fill="#212529"/><rect x="1104" y="290" width="18" height="44" rx="4" fill="#343a40"/>
      <path class="so-ligado" d="M1100 420 L1200 390 V470Z" fill="#fff3bf" opacity=".8"/>
      ${[200, 300, 740, 840].map(x => D.roda(x, 590, 46)).join('')}${D.roda(1010, 590, 46)}`,

    pontos: [
      { id: 'cabine', x: 1010, y: 250, emoji: '🧔', titulo: 'A boleia',
        texto: 'A cabine do caminhão também é chamada de boleia. O motorista fica bem alto e enxerga longe na estrada.',
        fato: 'O volante de um caminhão é bem maior que o de um carro, para ficar mais fácil de girar.' },
      { id: 'leito', x: 860, y: 296, emoji: '🛏️', titulo: 'A cama do motorista',
        texto: 'Atrás dos bancos tem uma caminha! Em viagens longas o motorista precisa parar para dormir e descansar.',
        fato: 'Descansar é obrigatório: dirigir com sono é muito perigoso.' },
      { id: 'geladeira', x: 900, y: 430, emoji: '🧊', titulo: 'Geladeira e armários',
        texto: 'Muitos caminhoneiros levam uma geladeirinha, comida e roupas. A boleia vira uma casinha sobre rodas.',
        fato: 'Tem caminhoneiro que cozinha o próprio almoço num fogareiro do lado de fora do caminhão!' },
      { id: 'motor', x: 1000, y: 486, emoji: '⚙️', titulo: 'O motor a diesel',
        texto: 'O motor do caminhão é enorme e muito forte, para puxar toneladas de carga. Ele funciona com óleo diesel.',
        fato: 'Um caminhão grande pode ter 12 marchas ou mais!' },
      { id: 'diesel', x: 936, y: 610, emoji: '⛽', titulo: 'Tanque de diesel',
        texto: 'O tanque fica do lado de fora, embaixo da cabine. Alguns caminhões têm dois tanques para rodar muito sem parar.',
        fato: 'Um tanque grande de caminhão cabe mais combustível que dez tanques de carro.' },
      { id: 'escape', x: 840, y: 160, emoji: '💨', titulo: 'Escapamento alto',
        texto: 'Em muitos caminhões, a fumaça sai por um cano em pé atrás da cabine, para ir para cima e não atrapalhar quem está atrás.',
        fato: 'Esse cano em pé é chamado de chaminé ou “escape vertical”.' },
      { id: 'freio', x: 655, y: 600, emoji: '🛑', titulo: 'Freio a ar',
        texto: 'Caminhões usam ar comprimido para frear. O ar fica guardado em tanques e empurra as pastilhas contra as rodas.',
        fato: 'Aquele “tchiiii” que o caminhão faz ao parar é o ar do freio escapando!' },
      { id: 'quinta', x: 770, y: 490, emoji: '🔗', titulo: 'A quinta roda',
        texto: 'É o engate que prende o baú no cavalo mecânico, a parte da frente do caminhão. Ela deixa o caminhão fazer curvas.',
        fato: 'Mesmo não sendo uma roda de verdade, o nome “quinta roda” é usado no mundo todo.' },
      { id: 'carga', x: 455, y: 340, emoji: '📦', titulo: 'O baú de carga',
        texto: 'Dentro do baú vai a carga: caixas, frutas, móveis… Tudo bem amarrado para não cair nas curvas.',
        fato: 'Baús refrigerados têm um ar-condicionado especial para levar sorvete e alimentos gelados.' },
      { id: 'rodas', x: 250, y: 650, emoji: '🛞', titulo: 'Muitas rodas',
        texto: 'Quanto mais pesada a carga, mais rodas o caminhão precisa para dividir o peso e não estragar a estrada.',
        fato: 'Alguns caminhões gigantes têm mais de 30 pneus!' },
    ],

    escondidos: [
      { id: 'ursinho', x: 676, y: 470, emoji: '🧸', nome: 'Ursinho', achou: 'o ursinho entre as caixas', tam: 18 },
      { id: 'gato', x: 880, y: 360, emoji: '🐈‍⬛', nome: 'Gatinho', achou: 'o gatinho na cama', tam: 16 },
      { id: 'radio', x: 1060, y: 380, emoji: '📻', nome: 'Rádio', achou: 'o rádio do caminhoneiro', tam: 16 },
      { id: 'sapo', x: 140, y: 470, emoji: '🐸', nome: 'Sapo', achou: 'o sapo que pegou carona', tam: 16 },
    ],

    pessoas: [
      { emoji: '🧔', nome: 'Caminhoneiro', texto: 'Dirige longas distâncias levando produtos para todo o país.' },
      { emoji: '👩', nome: 'Caminhoneira', texto: 'Também cruza o Brasil na estrada, levando a carga em segurança.' },
      { emoji: '🧑‍🏭', nome: 'Carregador', texto: 'Arruma e prende a carga dentro do baú.' },
      { emoji: '🧑‍🔧', nome: 'Mecânico', texto: 'Cuida do motor, dos pneus e dos freios do caminhão.' },
      { emoji: '👮', nome: 'Policial rodoviário', texto: 'Cuida da segurança nas estradas e ajuda em emergências.' },
    ],

    quiz: [
      { p: 'Como se chama a cabine do caminhão?', opcoes: ['Boleia', 'Garagem', 'Cozinha'], certa: 0,
        dica: 'Começa com a letra B.', explica: 'Boleia é o nome da cabine do caminhão.' },
      { p: 'Que barulho o freio a ar faz?', opcoes: ['Miau', 'Tchiiii', 'Piuí'], certa: 1,
        dica: 'É o ar escapando…', explica: 'O “tchiii” é o ar comprimido do freio saindo.' },
      { p: 'Para que serve a quinta roda?', opcoes: ['Para trocar pneu', 'Para prender o baú', 'Para tocar a buzina'], certa: 1,
        dica: 'É um engate entre a frente e a parte de trás.', explica: 'Ela liga o cavalo mecânico ao baú.' },
      { p: 'Que combustível o caminhão grande costuma usar?', opcoes: ['Óleo diesel', 'Água', 'Carvão'], certa: 0,
        dica: 'Está escrito no tanque!', explica: 'Os motores de caminhão normalmente usam diesel.' },
      { p: 'Por que o caminhão tem tantas rodas?', opcoes: ['Para ficar bonito', 'Para dividir o peso da carga', 'Para andar de lado'], certa: 1,
        dica: 'Carga pesada precisa de muito apoio.', explica: 'Mais rodas dividem o peso e protegem a estrada.' },
    ],

    acao: {
      rotulo: '🚚 Ligar o caminhão', rotuloLigado: '🚚 Desligar o caminhão', som: 'motor',
      falaLigar: 'Fon-fon! O caminhão está pronto para a estrada! 🛣️',
      falaDesligar: 'Tchiiii… freio a ar acionado. Caminhão estacionado.',
    },
  });
})();

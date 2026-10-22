/* =========================================================
   TELEVISÃO
   ========================================================= */
(() => {
  const subpixels = (x, y, cols, rows) => {
    let s = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      ['#ff4d6d', '#52b788', '#4d96ff'].forEach((cor, k) => {
        s += `<rect x="${x + c * 18 + k * 6}" y="${y + r * 18}" width="5" height="16" fill="${cor}"/>`;
      });
    }
    return s;
  };

  CENAS.push({
    id: 'tv',
    nome: 'Televisão',
    emoji: '📺',
    cor: '#4361ee',
    categoria: 'Máquina',
    resumo: 'Como a imagem aparece na tela? Descubra os pixels, as luzinhas de LED, os alto-falantes e o segredo do controle remoto.',
    intro: 'Hora de desligar o desenho e ligar a curiosidade! Use a lupa para ver o que tem atrás da tela. 📺',

    fundo: `
      <rect width="1200" height="760" fill="#ffe5d9"/>
      <rect y="600" width="1200" height="160" fill="#d4a373"/>
      <path d="M0 600 H1200" stroke="#bc8a5f" stroke-width="6"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 100} 600 V760" stroke="#c08552" stroke-width="2"/>`).join('')}
      <rect x="60" y="80" width="120" height="90" rx="6" fill="#fff" stroke="#bc8a5f" stroke-width="6"/>${D.em(120, 125, '🌄', 52)}
      ${D.em(1100, 520, '🪴', 110)}
      <rect x="380" y="560" width="440" height="30" rx="6" fill="#6f4518"/>
      <rect x="400" y="590" width="20" height="60" fill="#6f4518"/><rect x="780" y="590" width="20" height="60" fill="#6f4518"/>`,

    dentro: `
      <!-- TV aberta por trás -->
      <rect x="240" y="130" width="720" height="410" rx="14" fill="#2b2d42"/>
      <rect x="256" y="146" width="688" height="378" fill="#495057"/>
      <!-- painel de pixels -->
      <rect x="256" y="146" width="150" height="378" fill="#111"/>
      ${subpixels(262, 156, 8, 20)}
      <!-- barras de LED -->
      ${[200, 300, 400].map(y => `<rect x="420" y="${y}" width="510" height="8" rx="4" fill="#e9ecef"/>
        ${Array.from({ length: 12 }, (_, i) => `<circle class="so-ligado" cx="${440 + i * 42}" cy="${y + 4}" r="6" fill="#fffbe6"/>`).join('')}`).join('')}
      <!-- placa principal -->
      <rect x="560" y="300" width="230" height="140" rx="6" fill="#2d6a4f"/>
      <rect x="640" y="340" width="60" height="60" rx="4" fill="#212529"/>${D.rotulo(670, 375, 'CPU', '#adb5bd', 12)}
      ${[590, 600, 610, 730, 740, 750].map(x => `<rect x="${x}" y="320" width="6" height="100" fill="#ffd166" opacity=".7"/>`).join('')}
      <rect x="720" y="420" width="40" height="16" rx="3" fill="#adb5bd"/>${D.rotulo(740, 432, 'Wi‑Fi', '#212529', 10)}
      <!-- fonte -->
      <rect x="430" y="420" width="120" height="90" rx="6" fill="#1d3557"/>
      ${[455, 485, 515].map(x => `<rect x="${x - 9}" y="440" width="18" height="34" rx="9" fill="#4cc9f0"/>`).join('')}
      ${D.em(490, 494, '⚡', 18)}
      <!-- alto-falantes -->
      ${[300, 900].map(x => `<circle cx="${x}" cy="480" r="34" fill="#212529"/><circle cx="${x}" cy="480" r="16" fill="#6c757d"/>`).join('')}
      <!-- entradas -->
      <rect x="930" y="200" width="24" height="120" rx="4" fill="#212529"/>
      ${[215, 245, 275, 300].map(y => `<rect x="934" y="${y}" width="16" height="10" rx="2" fill="#adb5bd"/>`).join('')}
      <!-- receptor de infravermelho -->
      <circle cx="600" cy="532" r="6" fill="#e63946"/>
      <!-- controle remoto aberto -->
      <rect x="900" y="604" width="200" height="44" rx="20" fill="#e9ecef" stroke="#495057" stroke-width="4"/>
      <rect x="930" y="614" width="60" height="22" rx="8" fill="#ffd166"/><rect x="996" y="614" width="60" height="22" rx="8" fill="#ffd166"/>
      ${D.rotulo(960, 629, 'PILHA', '#7f5539', 10)}${D.rotulo(1026, 629, 'PILHA', '#7f5539', 10)}
      <circle cx="1088" cy="626" r="5" fill="#e63946"/>`,

    fora: `
      <rect x="240" y="130" width="720" height="410" rx="14" fill="#212529"/>
      <rect x="256" y="146" width="688" height="378" fill="#0b0d17"/>
      <g class="so-ligado">
        <rect x="256" y="146" width="688" height="378" fill="#90e0ef"/>
        <rect x="256" y="420" width="688" height="104" fill="#80b918"/>
        <circle cx="820" cy="220" r="40" fill="#ffd93d"/>
        ${D.nuvem(420, 220, 0.8)}
        <g class="anda">${D.em(560, 400, '🦖', 110)}${D.em(720, 430, '🐢', 60)}</g>
      </g>
      <path d="M270 160 L330 160 L270 230Z" fill="#fff" opacity=".07"/>
      <circle cx="600" cy="532" r="4" fill="#e63946"/>
      <rect x="900" y="604" width="200" height="44" rx="20" fill="#343a40"/>
      ${[930, 960, 990, 1020, 1050].map((x, i) => `<circle cx="${x}" cy="626" r="9" fill="${i === 0 ? '#e63946' : '#adb5bd'}"/>`).join('')}`,

    frente: `
      <rect x="560" y="540" width="80" height="24" fill="#212529"/>
      <path class="so-ligado pisca-luz" d="M890 620 L620 534" stroke="#ff4d6d" stroke-width="4" stroke-dasharray="8 10"/>`,

    pontos: [
      { id: 'pixels', x: 330, y: 200, emoji: '🔴', titulo: 'Os pixels',
        texto: 'A tela é feita de milhões de pontinhos chamados pixels. Cada pixel tem três luzinhas: vermelha, verde e azul. Misturando as três, aparecem todas as cores!',
        fato: 'Uma TV 4K tem mais de 8 milhões de pixels!' },
      { id: 'led', x: 880, y: 250, emoji: '💡', titulo: 'Luz de fundo LED',
        texto: 'Atrás do painel, fileiras de luzinhas de LED iluminam a tela. Sem elas, a imagem ficaria escura demais para ver.',
        fato: 'Algumas TVs não precisam de luz de fundo: cada pixel acende sozinho. São as telas OLED.' },
      { id: 'placa', x: 670, y: 290, emoji: '🧠', titulo: 'A placa principal',
        texto: 'É o cérebro da TV. O processador recebe o sinal do programa e decide a cor de cada pixel, muitas vezes por segundo.',
        fato: 'A imagem da TV muda pelo menos 60 vezes por segundo. Tão rápido que parece movimento contínuo!' },
      { id: 'fonte', x: 490, y: 400, emoji: '⚡', titulo: 'A fonte de energia',
        texto: 'A energia da tomada é forte demais para as peças da TV. A fonte transforma essa energia no tamanho certinho.',
        fato: 'Nunca abra uma TV de verdade: algumas peças da fonte guardam eletricidade mesmo desligadas!' },
      { id: 'som', x: 300, y: 430, emoji: '🔊', titulo: 'Os alto-falantes',
        texto: 'Uma pecinha vibra para frente e para trás muito rápido e empurra o ar. Essa vibração chega no seu ouvido como som.',
        fato: 'Encoste a mão de leve numa caixa de som tocando e você sente a vibração!' },
      { id: 'entradas', x: 970, y: 340, emoji: '🔌', titulo: 'As entradas',
        texto: 'Aqui ligamos o cabo da antena, o videogame e outros aparelhos, usando cabos como o HDMI, que leva imagem e som juntos.',
        fato: 'HDMI é a sigla em inglês para “interface multimídia de alta definição”.' },
      { id: 'wifi', x: 760, y: 460, emoji: '📶', titulo: 'Wi‑Fi',
        texto: 'As TVs modernas se conectam à internet sem fio, pelo Wi‑Fi, para mostrar vídeos e desenhos sob demanda.',
        fato: 'O Wi‑Fi usa ondas de rádio invisíveis, parecidas com as do rádio do carro.' },
      { id: 'sensor', x: 640, y: 512, emoji: '👁️', titulo: 'O sensor do controle',
        texto: 'Este olhinho na frente da TV recebe as mensagens do controle remoto.',
        fato: 'A luz do controle é infravermelha: nossos olhos não veem, mas a câmera do celular consegue!' },
      { id: 'controle', x: 1110, y: 590, emoji: '🎮', titulo: 'O controle remoto',
        texto: 'Cada botão manda um código de piscadas de luz invisível. A TV lê o código e entende: “aumentar volume”, “trocar canal”…',
        fato: 'As pilhas do controle podem durar mais de um ano, porque ele gasta pouquíssima energia.' },
    ],

    escondidos: [
      { id: 'aranha', x: 900, y: 170, emoji: '🕷️', nome: 'Aranha', achou: 'a aranha atrás da TV', tam: 16 },
      { id: 'joaninha', x: 460, y: 250, emoji: '🐞', nome: 'Joaninha', achou: 'a joaninha no meio dos LEDs', tam: 14 },
      { id: 'pipoca', x: 830, y: 500, emoji: '🍿', nome: 'Pipoca', achou: 'a pipoca que caiu lá dentro', tam: 14 },
      { id: 'moeda', x: 1070, y: 626, emoji: '🪙', nome: 'Moeda', achou: 'a moeda dentro do controle', tam: 12 },
    ],

    pessoas: [
      { emoji: '👩‍🔧', nome: 'Técnica', texto: 'Conserta televisões e outros aparelhos eletrônicos.' },
      { emoji: '👨‍💻', nome: 'Engenheiro', texto: 'Projeta as telas e os circuitos da TV.' },
      { emoji: '🧑‍🎨', nome: 'Animadora', texto: 'Desenha e dá vida aos desenhos animados que passam na TV.' },
      { emoji: '🛋️', nome: 'Telespectador', texto: 'É você! Quem assiste à TV. Mas não fique tempo demais, hein?' },
    ],

    quiz: [
      { p: 'Do que é feita a imagem da tela?', opcoes: ['Milhões de pixels', 'Massinha de modelar', 'Tinta molhada'], certa: 0,
        dica: 'São pontinhos minúsculos de luz.', explica: 'Cada pixel tem luz vermelha, verde e azul.' },
      { p: 'Quais são as três cores de cada pixel?', opcoes: ['Rosa, roxo e preto', 'Vermelho, verde e azul', 'Amarelo, branco e marrom'], certa: 1,
        dica: 'Olhe bem de pertinho no canto esquerdo da tela.', explica: 'Misturando vermelho, verde e azul aparecem todas as cores.' },
      { p: 'Como o controle remoto conversa com a TV?', opcoes: ['Com luz invisível', 'Gritando', 'Por um fio escondido'], certa: 0,
        dica: 'A câmera do celular consegue ver essa luz.', explica: 'Ele pisca luz infravermelha em códigos.' },
      { p: 'O que faz o alto-falante?', opcoes: ['Mostra a imagem', 'Vibra e faz som', 'Esquenta a TV'], certa: 1,
        dica: 'Encoste a mão de leve numa caixa de som…', explica: 'A vibração empurra o ar e vira som.' },
      { p: 'Para que serve o cabo HDMI?', opcoes: ['Levar imagem e som', 'Pendurar roupas', 'Carregar pilhas'], certa: 0,
        dica: 'Liga o videogame na TV.', explica: 'O HDMI leva imagem e som por um único cabo.' },
    ],

    acao: {
      rotulo: '📺 Ligar a TV', rotuloLigado: '📺 Desligar a TV', som: 'sino',
      falaLigar: 'TV ligada! Os LEDs acenderam e os pixels formaram o desenho. 🦖',
      falaDesligar: 'TV desligada. Que tal brincar lá fora agora? ⚽',
    },
  });
})();

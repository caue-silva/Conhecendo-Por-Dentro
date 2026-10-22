/* =========================================================
   ESTÚDIO DE TV
   ========================================================= */
(() => {
  const camera = (x, y) => `<g transform="translate(${x} ${y})">
    <path d="M0 0 L-24 80 M0 0 L24 80 M0 0 V80" stroke="#343a40" stroke-width="4"/>
    <rect x="-34" y="-34" width="60" height="34" rx="6" fill="#212529"/>
    <rect x="26" y="-28" width="18" height="22" rx="3" fill="#495057"/>
    <rect x="-30" y="-58" width="40" height="22" rx="3" fill="#8ecae6"/></g>`;
  const refletor = x => `<path d="M${x} 330 V350" stroke="#495057" stroke-width="3"/>
    <path d="M${x - 14} 350 h28 l6 18 h-40z" fill="#343a40"/>
    <path class="so-ligado" d="M${x - 18} 368 L${x - 80} 600 H${x + 80} L${x + 18} 368Z" fill="#fff3bf" opacity=".35"/>`;

  CENAS.push({
    id: 'estudio',
    nome: 'Estúdio de TV',
    emoji: '🎬',
    cor: '#ef476f',
    categoria: 'Lugar',
    resumo: 'Luz, câmera, ação! Veja o cenário, as câmeras, o teleprompter, a sala de controle e o camarim.',
    intro: 'Silêncio no estúdio! Passe a lupa pelas paredes para ver como um programa de TV é feito. 🎬',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <g class="nuvem">${D.nuvem(200, 90, 0.8)}${D.nuvem(1080, 140, 0.6)}</g>
      <rect y="620" width="1200" height="140" fill="#adb5bd"/><rect y="620" width="1200" height="10" fill="#868e96"/>
      ${D.em(60, 590, '🌳', 70)}${D.em(1150, 594, '🚐', 50)}`,

    dentro: `
      <rect x="100" y="200" width="1000" height="420" fill="#f8f9fa" stroke="#495057" stroke-width="8"/>
      <rect x="104" y="320" width="992" height="10" fill="#adb5bd"/>
      <rect x="650" y="330" width="8" height="286" fill="#adb5bd"/>
      <rect x="658" y="462" width="438" height="8" fill="#adb5bd"/><rect x="862" y="470" width="8" height="146" fill="#adb5bd"/>
      <rect x="650" y="204" width="8" height="116" fill="#adb5bd"/>
      <!-- redação -->
      ${[170, 290, 410, 530].map(x => `<rect x="${x - 30}" y="276" width="60" height="6" fill="#8d5524"/><rect x="${x - 18}" y="250" width="36" height="24" rx="2" fill="#4cc9f0"/>`).join('')}
      ${D.em(150, 296, '🧑‍💻', 28)}${D.em(390, 296, '👩‍💻', 28)}${D.em(510, 296, '🧑‍💼', 28)}
      <!-- servidores e transmissão -->
      ${[690, 740, 790].map(x => `<rect x="${x}" y="220" width="40" height="96" rx="3" fill="#212529"/>${[0, 1, 2, 3, 4].map(i => `<circle class="pisca-luz" cx="${x + 10}" cy="${232 + i * 18}" r="3" fill="#06d6a0" style="animation-delay:${(i * .2).toFixed(1)}s"/>`).join('')}`).join('')}
      <path d="M1000 210 V320" stroke="#e63946" stroke-width="4" stroke-dasharray="6 4"/>
      ${D.em(920, 280, '🛰️', 34)}
      <!-- estúdio -->
      <rect x="110" y="330" width="540" height="286" fill="#3a0ca3"/>
      <rect x="130" y="350" width="150" height="250" fill="#2dc653"/>
      ${D.em(205, 520, '🧑‍🦱', 60)}${D.em(244, 470, '👉', 24)}
      <path d="M300 400 h220 v130 h-220z" fill="#4361ee" opacity=".8"/>${D.em(410, 440, '🌍', 50)}
      <rect x="330" y="530" width="180" height="60" rx="10" fill="#f72585"/>
      ${D.em(420, 512, '👩‍💼', 52)}
      ${refletor(200)}${refletor(380)}${refletor(560)}
      <path d="M560 360 L470 470" stroke="#495057" stroke-width="5"/>${D.em(466, 476, '🎙️', 20)}
      ${camera(560, 520)}${camera(620, 540)}
      ${D.em(600, 580, '🎧', 22)}
      <!-- sala de controle -->
      ${[680, 760, 840, 920, 1000].map((x, i) => `<rect x="${x}" y="345" width="66" height="44" rx="3" fill="${i === 2 ? '#e63946' : '#212529'}"/><rect x="${x + 4}" y="349" width="58" height="36" fill="${i === 2 ? '#ffd6e0' : '#8ecae6'}"/>`).join('')}
      <rect x="690" y="420" width="380" height="16" rx="4" fill="#495057"/>
      ${Array.from({ length: 16 }, (_, i) => `<rect x="${700 + i * 22}" y="424" width="12" height="8" rx="2" fill="${['#ffd166', '#06d6a0', '#ef476f', '#4cc9f0'][i % 4]}"/>`).join('')}
      ${D.em(800, 440, '🧑‍💼', 32)}${D.em(960, 440, '👩‍🦰', 32)}
      <!-- camarim -->
      <rect x="690" y="490" width="140" height="70" rx="6" fill="#bde0fe" stroke="#ffd166" stroke-width="6"/>
      ${[700, 730, 760, 790, 820].map(x => `<circle cx="${x}" cy="487" r="5" fill="#fff3bf"/>`).join('')}
      ${D.em(730, 585, '💇', 34)}${D.em(800, 590, '💄', 22)}
      <!-- áudio -->
      <rect x="890" y="540" width="180" height="40" rx="6" fill="#343a40"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${900 + i * 17}" y="${548 + (i % 3) * 6}" width="8" height="8" fill="#adb5bd"/>`).join('')}
      ${D.em(980, 514, '🧑‍🎤', 34)}${D.em(1050, 500, '🎧', 20)}`,

    fora: `
      <rect x="100" y="200" width="1000" height="420" fill="#e9ecef" stroke="#adb5bd" stroke-width="6"/>
      ${[[140, 230], [260, 230], [380, 230], [500, 230], [700, 230], [820, 230], [940, 230]].map(([x, y]) => `<rect x="${x}" y="${y}" width="80" height="60" rx="4" fill="#8ecae6"/>`).join('')}
      <rect x="100" y="320" width="1000" height="16" fill="#ef476f"/>
      <rect x="200" y="380" width="380" height="80" rx="16" fill="#ef476f"/>
      <text x="390" y="436" font-size="48" font-weight="800" text-anchor="middle" fill="#fff" letter-spacing="3">TV KIDS</text>
      ${[[700, 380], [820, 380], [940, 380], [700, 500], [940, 500]].map(([x, y]) => `<rect x="${x}" y="${y}" width="80" height="60" rx="4" fill="#8ecae6"/>`).join('')}
      <path d="M560 620 V520 H660 V620Z" fill="#495057"/><path d="M610 520 V620" stroke="#adb5bd" stroke-width="3"/>`,

    frente: `
      <path d="M880 200 L900 40 L920 200 M886 150 H914 M892 100 H908" stroke="#e63946" stroke-width="5" fill="none"/>
      <circle class="pisca-luz" cx="900" cy="38" r="6" fill="#e63946"/>
      ${D.em(1040, 176, '📡', 44)}
      <g class="so-ligado"><rect x="150" y="150" width="110" height="40" rx="8" fill="#e63946"/>
        <text x="205" y="178" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">● NO AR</text></g>`,

    pontos: [
      { id: 'cenario', x: 330, y: 610, emoji: '🛋️', titulo: 'O cenário',
        texto: 'É o “palco” do programa: a bancada, os móveis e o fundo. Ele parece enorme na TV, mas muitas vezes é bem pequeno!',
        fato: 'Os cenários são montados por cenógrafos, como se fossem casinhas de boneca gigantes.' },
      { id: 'cameras', x: 640, y: 470, emoji: '🎥', titulo: 'As câmeras',
        texto: 'Várias câmeras filmam ao mesmo tempo, de ângulos diferentes: de pertinho, de longe, de lado…',
        fato: 'A luzinha vermelha em cima da câmera mostra qual delas está “no ar” naquele momento.' },
      { id: 'teleprompter', x: 520, y: 440, emoji: '📜', titulo: 'O teleprompter',
        texto: 'Na frente da câmera tem um vidro que mostra o texto. A apresentadora lê olhando para a lente, e parece que está falando de cabeça!',
        fato: 'O vidro é especial: a câmera enxerga através dele, mas a apresentadora vê as letras refletidas.' },
      { id: 'chroma', x: 150, y: 380, emoji: '🟩', titulo: 'O fundo verde',
        texto: 'Na previsão do tempo, a pessoa fica na frente de uma parede verde. O computador troca o verde pelo mapa!',
        fato: 'Por isso quem fica no fundo verde não pode usar roupa verde: a roupa iria “sumir”!' },
      { id: 'luzes', x: 290, y: 345, emoji: '💡', titulo: 'Os refletores',
        texto: 'Luzes fortes penduradas no teto iluminam o cenário para a imagem ficar bonita e sem sombras feias.',
        fato: 'Os refletores esquentam tanto que os estúdios precisam de ar-condicionado bem forte.' },
      { id: 'microfone', x: 468, y: 500, emoji: '🎙️', titulo: 'Os microfones',
        texto: 'Uma vara comprida segura um microfone perto das pessoas, mas fora da imagem. Também há microfones de lapela, presos na roupa.',
        fato: 'A vara do microfone se chama “boom”, e quem segura é o microfonista.' },
      { id: 'controle', x: 1060, y: 345, emoji: '🎛️', titulo: 'A sala de controle',
        texto: 'Aqui o diretor vê todas as câmeras nas telas e escolhe qual imagem vai para a sua casa, apertando botões na mesa de corte.',
        fato: 'O diretor fala com a equipe por fones de ouvido o tempo inteiro: “Câmera 2, no ar!”' },
      { id: 'camarim', x: 690, y: 600, emoji: '💄', titulo: 'O camarim',
        texto: 'Antes de entrar no ar, apresentadores e convidados se arrumam: maquiagem, cabelo e roupa.',
        fato: 'A maquiagem tira o brilho da pele, que fica muito forte por causa das luzes.' },
      { id: 'audio', x: 1080, y: 560, emoji: '🎚️', titulo: 'A sala de áudio',
        texto: 'O técnico de som mistura as vozes, as músicas e os efeitos, deixando tudo no volume certinho.',
        fato: 'Uma mesa de som pode ter centenas de botões, um para cada microfone e instrumento.' },
      { id: 'redacao', x: 620, y: 250, emoji: '📰', titulo: 'A redação',
        texto: 'No andar de cima, jornalistas pesquisam e escrevem as notícias e roteiros que vão ao ar.',
        fato: 'O roteiro diz tudo que vai acontecer no programa, minuto a minuto.' },
      { id: 'antena', x: 940, y: 110, emoji: '📡', titulo: 'A transmissão',
        texto: 'O sinal sai do estúdio, vai até antenas e satélites e chega na antena da sua casa ou pela internet.',
        fato: 'O sinal viaja tão rápido que dá a volta na Terra mais de sete vezes em um segundo!' },
    ],

    escondidos: [
      { id: 'pato', x: 470, y: 600, emoji: '🦆', nome: 'Patinho', achou: 'o patinho de borracha embaixo da bancada', tam: 14 },
      { id: 'rosquinha', x: 250, y: 296, emoji: '🍩', nome: 'Rosquinha', achou: 'a rosquinha da redação', tam: 14 },
      { id: 'cachorro', x: 840, y: 596, emoji: '🐶', nome: 'Cachorrinho', achou: 'o cachorrinho do camarim', tam: 16 },
      { id: 'presente', x: 1074, y: 600, emoji: '🎁', nome: 'Presente', achou: 'o presente surpresa', tam: 14 },
    ],

    pessoas: [
      { emoji: '👩‍💼', nome: 'Apresentadora', texto: 'Conversa com o público e conduz o programa.' },
      { emoji: '🧑‍💼', nome: 'Diretor', texto: 'Escolhe as câmeras e comanda tudo na sala de controle.' },
      { emoji: '🎥', nome: 'Cinegrafista', texto: 'Opera a câmera e enquadra cada imagem.' },
      { emoji: '🧑‍🎤', nome: 'Técnico de som', texto: 'Cuida de microfones, músicas e efeitos sonoros.' },
      { emoji: '💇', nome: 'Maquiadora', texto: 'Arruma cabelo e maquiagem no camarim.' },
      { emoji: '👩‍💻', nome: 'Jornalista', texto: 'Pesquisa e escreve as notícias e os roteiros.' },
    ],

    quiz: [
      { p: 'Por que quem fica no fundo verde não usa roupa verde?', opcoes: ['Porque a roupa iria “sumir”', 'Porque verde é feio', 'Porque é proibido'], certa: 0,
        dica: 'O computador troca tudo que é verde por outra imagem…', explica: 'A roupa verde seria trocada pelo mapa!' },
      { p: 'Para que serve o teleprompter?', opcoes: ['Mostrar o texto para a apresentadora ler', 'Esquentar o estúdio', 'Tocar música'], certa: 0,
        dica: 'Fica na frente da lente da câmera.', explica: 'Ela lê olhando para a câmera.' },
      { p: 'Quem escolhe qual câmera vai ao ar?', opcoes: ['O diretor', 'O cachorrinho', 'A maquiadora'], certa: 0,
        dica: 'Ele fica na sala cheia de telas.', explica: 'O diretor aperta os botões da mesa de corte.' },
      { p: 'O que a luz vermelha na câmera mostra?', opcoes: ['Que está quebrada', 'Que ela está no ar', 'Que acabou a bateria'], certa: 1,
        dica: 'Tem a ver com o aviso “NO AR”.', explica: 'A luz vermelha avisa qual câmera está transmitindo.' },
      { p: 'Para que servem os refletores?', opcoes: ['Iluminar o cenário', 'Fazer sombra', 'Gravar som'], certa: 0,
        dica: 'Ficam pendurados no teto.', explica: 'Eles deixam a imagem clara e bonita.' },
    ],

    acao: {
      rotulo: '🔴 Entrar no ar', rotuloLigado: '⏹️ Encerrar programa', som: 'sino',
      falaLigar: 'Luz, câmera, ação! Estamos ao vivo! 🎬',
      falaDesligar: 'E fim de programa! Até a próxima! 👋',
    },
  });
})();

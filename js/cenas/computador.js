/* =========================================================
   COMPUTADOR
   ========================================================= */
(() => {
  const ventoinha = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#212529"/>
    <g class="roda">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - r * 0.5}" rx="${r * 0.22}" ry="${r * 0.45}" fill="#6c757d" transform="rotate(${a} ${x} ${y})"/>`).join('')}
    <circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="#adb5bd"/></g>`;

  CENAS.push({
    id: 'computador',
    nome: 'Computador',
    emoji: '💻',
    cor: '#3a86ff',
    categoria: 'Máquina',
    resumo: 'Abra o gabinete e conheça o processador, a memória, a placa de vídeo e o “ratinho” que mexe a setinha.',
    intro: 'Bem-vindo ao mundo dos bits! Passe a lupa pelo gabinete, pelo teclado e pelo mouse. 💻',

    fundo: `
      <rect width="1200" height="760" fill="#e0fbfc"/>
      <rect x="0" y="560" width="1200" height="200" fill="#a68a64"/>
      <rect x="0" y="560" width="1200" height="16" fill="#7f5539"/>
      <rect x="1040" y="80" width="110" height="140" rx="8" fill="#fff" stroke="#98c1d9" stroke-width="6"/>${D.em(1095, 150, '🗓️', 60)}
      ${D.em(1100, 500, '🪴', 90)}${D.em(80, 520, '📚', 70)}`,

    dentro: `
      <!-- gabinete aberto -->
      <rect x="120" y="150" width="310" height="450" rx="12" fill="#343a40"/>
      <rect x="136" y="166" width="278" height="418" rx="6" fill="#495057"/>
      <rect x="150" y="180" width="230" height="330" rx="6" fill="#2d6a4f"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M160 ${200 + i * 38} h${60 + (i % 3) * 40} v14 h40" stroke="#ffd166" stroke-width="2" fill="none" opacity=".6"/>`).join('')}
      <rect x="210" y="226" width="96" height="96" rx="6" fill="#adb5bd"/>${ventoinha(258, 274, 42)}
      ${[330, 346, 362].map(x => `<rect x="${x}" y="210" width="10" height="120" rx="2" fill="#4361ee"/><rect x="${x + 2}" y="214" width="6" height="112" fill="#7b9cff" opacity=".5"/>`).join('')}
      <rect x="156" y="400" width="250" height="56" rx="6" fill="#212529"/>${ventoinha(210, 428, 22)}${ventoinha(270, 428, 22)}
      ${D.rotulo(350, 433, 'VÍDEO', '#adb5bd', 12)}
      <rect x="160" y="470" width="70" height="24" rx="3" fill="#1d3557"/>${D.rotulo(195, 486, 'SSD', '#fff', 11)}
      <rect x="146" y="520" width="258" height="58" rx="6" fill="#1b263b"/>${ventoinha(200, 549, 24)}${D.rotulo(310, 554, 'FONTE', '#adb5bd', 13)}
      ${ventoinha(394, 200, 16)}
      <path d="M380 300 C400 360 410 420 380 520" stroke="#e63946" stroke-width="4" fill="none"/>
      <path d="M390 300 C410 360 420 420 392 520" stroke="#ffd166" stroke-width="4" fill="none"/>
      <!-- monitor por dentro -->
      <rect x="520" y="130" width="500" height="320" rx="14" fill="#343a40"/>
      <rect x="536" y="146" width="468" height="288" fill="#495057"/>
      <rect x="560" y="370" width="200" height="40" rx="4" fill="#2d6a4f"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${560 + i * 44}" y="160" width="30" height="6" rx="3" fill="#fffbe6" class="so-ligado"/>`).join('')}
      <rect x="740" y="450" width="60" height="90" fill="#adb5bd"/><rect x="680" y="536" width="180" height="16" rx="6" fill="#adb5bd"/>
      <!-- teclado por dentro -->
      <rect x="520" y="590" width="440" height="70" rx="10" fill="#2d6a4f"/>
      ${Array.from({ length: 30 }, (_, i) => `<circle cx="${545 + (i % 15) * 28}" cy="${610 + Math.floor(i / 15) * 30}" r="7" fill="#ffd166" stroke="#e09f3e" stroke-width="2"/>`).join('')}
      <!-- mouse por dentro -->
      <path d="M1040 600 q40 -40 80 0 v40 q-40 30 -80 0z" fill="#dee2e6" stroke="#495057" stroke-width="4"/>
      <circle cx="1080" cy="636" r="8" fill="#e63946"/><rect x="1076" y="598" width="8" height="18" rx="4" fill="#495057"/>`,

    fora: `
      <rect x="120" y="150" width="310" height="450" rx="12" fill="#212529"/>
      <rect x="140" y="170" width="270" height="410" rx="6" fill="#343a40"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="180" y="${200 + i * 30}" width="190" height="8" rx="4" fill="#212529"/>`).join('')}
      <circle cx="275" cy="560" r="10" fill="#495057" stroke="#06d6a0" stroke-width="3"/>
      <circle class="so-ligado pisca-luz" cx="275" cy="560" r="5" fill="#06d6a0"/>
      <rect x="520" y="130" width="500" height="320" rx="14" fill="#212529"/>
      <rect x="536" y="146" width="468" height="288" fill="#0b0d17"/>
      <g class="so-ligado">
        <rect x="536" y="146" width="468" height="288" fill="url(#g-tela)"/>
        ${[[580, 190, '📁'], [580, 250, '🎨'], [580, 310, '🎮'], [580, 370, '🗑️']].map(([x, y, e]) => D.em(x, y, e, 34)).join('')}
        <rect x="660" y="190" width="300" height="190" rx="10" fill="#fff"/>
        <rect x="660" y="190" width="300" height="26" rx="10" fill="#4361ee"/>
        ${D.em(810, 300, '😺', 80)}
        <rect x="536" y="414" width="468" height="20" fill="#000" opacity=".4"/>
      </g>
      <rect x="740" y="450" width="60" height="90" fill="#ced4da"/><rect x="680" y="536" width="180" height="16" rx="6" fill="#ced4da"/>
      <rect x="520" y="590" width="440" height="70" rx="10" fill="#e9ecef" stroke="#adb5bd" stroke-width="3"/>
      ${Array.from({ length: 30 }, (_, i) => `<rect x="${533 + (i % 15) * 28}" y="${598 + Math.floor(i / 15) * 30}" width="24" height="24" rx="4" fill="#fff" stroke="#ced4da"/>`).join('')}
      <path d="M1040 600 q40 -40 80 0 v40 q-40 30 -80 0z" fill="#f8f9fa" stroke="#adb5bd" stroke-width="4"/>
      <path d="M1080 572 V610" stroke="#adb5bd" stroke-width="3"/>`,

    frente: `<path d="M1080 572 Q1080 520 1010 560 T960 600" stroke="#adb5bd" stroke-width="4" fill="none"/>`,

    pontos: [
      { id: 'cpu', x: 258, y: 214, emoji: '🧠', titulo: 'O processador',
        texto: 'O processador, ou CPU, é o cérebro do computador. Ele faz bilhões de contas por segundo para seguir as instruções dos programas.',
        fato: 'Dentro de um processador cabem bilhões de chavinhas minúsculas chamadas transistores!' },
      { id: 'cooler', x: 300, y: 330, emoji: '🌀', titulo: 'O cooler',
        texto: 'De tanto trabalhar, o processador esquenta. O cooler é um ventilador com uma peça de metal que tira esse calor.',
        fato: 'Sem o cooler, o processador poderia esquentar mais que uma xícara de chá fervendo.' },
      { id: 'ram', x: 352, y: 200, emoji: '📏', titulo: 'A memória RAM',
        texto: 'A memória RAM é a mesa de trabalho do computador: guarda o que você está usando agora, como o jogo aberto.',
        fato: 'Quando o computador desliga, a memória RAM se apaga toda. Por isso é bom salvar o trabalho!' },
      { id: 'placa', x: 168, y: 380, emoji: '🟩', titulo: 'A placa-mãe',
        texto: 'É a placa verde onde todas as peças se encaixam. Caminhos de metal fininhos levam as informações de uma peça para outra.',
        fato: 'Esses caminhos de metal são como ruas para a eletricidade.' },
      { id: 'video', x: 390, y: 410, emoji: '🎮', titulo: 'A placa de vídeo',
        texto: 'Esta placa desenha as imagens que aparecem no monitor. Para jogos com gráficos bonitos, ela trabalha muito!',
        fato: 'Uma placa de vídeo pode desenhar mais de cem imagens completas por segundo.' },
      { id: 'ssd', x: 248, y: 482, emoji: '💾', titulo: 'O SSD',
        texto: 'Aqui ficam guardados para sempre suas fotos, jogos e desenhos, mesmo com o computador desligado.',
        fato: 'Antigamente usavam-se disquetes, que guardavam menos que uma única foto de celular de hoje!' },
      { id: 'fonte', x: 380, y: 570, emoji: '🔌', titulo: 'A fonte',
        texto: 'A fonte pega a energia da tomada e entrega a quantidade certinha para cada peça do computador.',
        fato: 'A fonte tem seu próprio ventilador, porque também esquenta.' },
      { id: 'monitor', x: 1040, y: 160, emoji: '🖥️', titulo: 'O monitor',
        texto: 'O monitor mostra tudo o que o computador está fazendo. Ele é feito de pixels, igual a uma TV.',
        fato: 'O primeiro mouse e as primeiras janelas na tela apareceram numa demonstração famosa em 1968.' },
      { id: 'teclado', x: 520, y: 690, emoji: '⌨️', titulo: 'O teclado',
        texto: 'Embaixo de cada tecla tem um contatinho. Quando você aperta, ele fecha um circuito e o computador sabe qual letra foi.',
        fato: 'A ordem das letras QWERTY foi criada para as antigas máquinas de escrever!' },
      { id: 'mouse', x: 1140, y: 670, emoji: '🖱️', titulo: 'O mouse',
        texto: 'Embaixo do mouse, uma luzinha e uma câmera minúscula tiram fotos da mesa milhares de vezes por segundo para saber para onde você mexeu.',
        fato: 'Ele se chama mouse, “rato” em inglês, porque o fio parecia um rabinho!' },
    ],

    escondidos: [
      { id: 'bug', x: 182, y: 300, emoji: '🐛', nome: 'Bug', achou: 'o bug! (em inglês, “bug” também é erro de computador)', tam: 16 },
      { id: 'biscoito', x: 900, y: 640, emoji: '🍪', nome: 'Biscoito', achou: 'o farelo de biscoito no teclado', tam: 14 },
      { id: 'ratinho', x: 1100, y: 616, emoji: '🐭', nome: 'Ratinho', achou: 'o ratinho dentro do mouse', tam: 14 },
      { id: 'disquete', x: 980, y: 400, emoji: '💾', nome: 'Disquete', achou: 'o disquete antigo', tam: 16 },
    ],

    pessoas: [
      { emoji: '👩‍💻', nome: 'Programadora', texto: 'Escreve as instruções que o computador segue, chamadas código.' },
      { emoji: '🧑‍🎨', nome: 'Designer', texto: 'Desenha os botões, as cores e as telas dos programas e jogos.' },
      { emoji: '🧑‍🔧', nome: 'Técnico', texto: 'Monta, limpa e conserta computadores.' },
      { emoji: '🕵️', nome: 'Especialista em segurança', texto: 'Protege os computadores contra vírus e invasores.' },
      { emoji: '🧒', nome: 'Você!', texto: 'Quem aprende a programar pode criar seus próprios jogos.' },
    ],

    quiz: [
      { p: 'Qual peça é o “cérebro” do computador?', opcoes: ['O processador', 'O mouse', 'A fonte'], certa: 0,
        dica: 'Também é chamado de CPU.', explica: 'O processador faz bilhões de contas por segundo.' },
      { p: 'O que acontece com a memória RAM quando o computador desliga?', opcoes: ['Ela fica mais forte', 'Ela se apaga', 'Ela vira SSD'], certa: 1,
        dica: 'Por isso precisamos salvar o trabalho!', explica: 'A RAM só guarda as coisas enquanto há energia.' },
      { p: 'Para que serve o cooler?', opcoes: ['Esfriar o processador', 'Tocar música', 'Imprimir'], certa: 0,
        dica: 'É um ventiladorzinho.', explica: 'Ele tira o calor do processador.' },
      { p: 'Onde ficam guardados seus jogos e fotos para sempre?', opcoes: ['No SSD', 'No teclado', 'No cabo'], certa: 0,
        dica: 'Uma pecinha com o nome de três letras.', explica: 'O SSD guarda tudo mesmo desligado.' },
      { p: 'Por que o mouse tem esse nome?', opcoes: ['Porque come queijo', 'Porque o fio parecia um rabinho', 'Porque é cinza'], certa: 1,
        dica: 'Mouse quer dizer “rato” em inglês…', explica: 'O fio parecia o rabinho de um rato!' },
    ],

    acao: {
      rotulo: '⏻ Ligar o computador', rotuloLigado: '⏻ Desligar', som: 'sino',
      falaLigar: 'Computador ligado! As ventoinhas giram e a tela acendeu. 💻',
      falaDesligar: 'Desligando… Lembrou de salvar o trabalho? 💾',
    },
  });
})();

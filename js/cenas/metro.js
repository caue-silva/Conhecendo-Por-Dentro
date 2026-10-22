/* =========================================================
   ESTAÇÃO DE METRÔ
   ========================================================= */
(() => {
  const escada = (x1, y1, x2, y2) => {
    let d = '';
    const n = 12;
    for (let i = 0; i <= n; i++) {
      const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n;
      d += `M${x} ${y} h${(x2 - x1) / n}`;
    }
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#adb5bd" stroke-width="26" stroke-linecap="round"/>
      <path d="${d}" stroke="#495057" stroke-width="3"/>
      <path d="M${x1} ${y1 - 18} L${x2} ${y2 - 18}" stroke="#212529" stroke-width="5"/>`;
  };
  const vagao = x => `<rect x="${x}" y="500" width="300" height="96" rx="18" fill="#e9ecef" stroke="#495057" stroke-width="4"/>
    <rect x="${x}" y="560" width="300" height="10" fill="#e63946"/>
    ${[30, 110, 190].map(dx => `<rect x="${x + dx}" y="516" width="60" height="36" rx="6" fill="#8ecae6"/>`).join('')}
    <rect x="${x + 252}" y="514" width="30" height="76" rx="4" fill="#ced4da" stroke="#495057" stroke-width="2"/>
    ${D.em(x + 60, 538, '🧑', 24)}${D.em(x + 140, 538, '👩‍🦱', 24)}${D.em(x + 220, 538, '🧒', 22)}`;

  CENAS.push({
    id: 'metro',
    nome: 'Estação de Metrô',
    emoji: '🚇',
    cor: '#7209b7',
    categoria: 'Lugar',
    resumo: 'Desça a escada rolante, passe pela catraca e espere o trem que anda em túneis debaixo da cidade.',
    intro: 'Embaixo da rua tem uma estação inteira! Passe a lupa pelo chão para descobrir. 🚇',

    fundo: `
      <rect width="1200" height="210" fill="url(#g-ceu)"/>
      <g fill="#a9c7e8">${[[320, 60, 110], [450, 100, 90], [560, 40, 120], [700, 90, 100], [820, 30, 130], [980, 80, 100]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${190 - y}"/>`).join('')}</g>
      <rect y="186" width="1200" height="24" fill="#6c757d"/>
      ${D.em(1100, 170, '🌳', 50)}${D.em(420, 176, '🚌', 36)}`,

    dentro: `
      <rect y="210" width="1200" height="550" fill="url(#p-terra)"/>
      <!-- mezanino -->
      <rect x="300" y="290" width="840" height="120" rx="10" fill="#f1f3f5"/>
      <rect x="300" y="400" width="840" height="10" fill="#adb5bd"/>
      <rect x="400" y="320" width="120" height="80" rx="6" fill="#ffd166"/><rect x="414" y="332" width="92" height="30" fill="#8ecae6"/>
      ${D.em(460, 350, '🧑‍💼', 26)}${D.rotulo(460, 390, 'BILHETES', '#7f5539', 12)}
      ${[590, 630, 670].map(x => `<rect x="${x}" y="360" width="10" height="40" fill="#495057"/><rect x="${x + 10}" y="372" width="22" height="6" fill="#e63946"/>`).join('')}
      <rect x="720" y="310" width="140" height="70" rx="6" fill="#fff" stroke="#7209b7" stroke-width="3"/>
      <path d="M735 330 H845 M760 320 V370 M735 355 Q790 340 845 365" stroke="#e63946" stroke-width="4" fill="none"/>
      <path d="M735 345 H845" stroke="#4361ee" stroke-width="4"/>
      <rect x="930" y="300" width="190" height="100" rx="6" fill="#343a40"/>
      ${[945, 1000, 1055].map(x => `<rect x="${x}" y="312" width="48" height="30" rx="3" fill="#06d6a0"/>`).join('')}
      ${D.em(980, 380, '👩‍💼', 26)}${D.em(1060, 380, '🧑‍💻', 26)}
      <!-- escadas rolantes -->
      ${escada(200, 216, 380, 398)}
      ${escada(860, 412, 1020, 588)}
      <!-- túnel e plataforma -->
      <rect x="0" y="470" width="1200" height="220" fill="#495057"/>
      <path d="M0 470 Q600 430 1200 470" fill="#495057"/>
      <rect x="0" y="600" width="1200" height="30" fill="#ced4da"/>
      <rect x="0" y="600" width="1200" height="8" fill="#ffd60a"/>
      <rect x="0" y="630" width="1200" height="60" fill="#343a40"/>
      <rect x="0" y="664" width="1200" height="5" fill="#adb5bd"/><rect x="0" y="680" width="1200" height="5" fill="#adb5bd"/>
      <rect x="0" y="650" width="1200" height="6" fill="#f77f00"/>
      ${D.em(140, 580, '🧍', 34)}${D.em(260, 584, '🧑‍🦯', 34)}${D.em(380, 582, '👨‍👩‍👧', 34)}
      <g class="desliza" style="--mov: 1400px, 0px">${vagao(80)}${vagao(390)}${vagao(700)}</g>
      <!-- ventilação -->
      <rect x="1120" y="210" width="50" height="260" fill="#6c757d"/>
      <g class="gira">${D.em(1145, 330, '🌀', 40)}</g>`,

    fora: `
      <rect y="210" width="1200" height="550" fill="url(#p-terra)"/>
      <path d="M0 260 H1200" stroke="#adb5bd" stroke-width="10"/>${D.rotulo(600, 280, 'CANO DE ÁGUA', '#dee2e6', 12)}
      <path d="M0 330 H280" stroke="#ffd166" stroke-width="6"/>
      ${[[150, 420, 22], [700, 520, 30], [1000, 700, 26], [300, 700, 20], [520, 380, 18]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="#9e9e9e"/>`).join('')}
      ${D.em(860, 620, '🪱', 26)}${D.em(420, 560, '🦴', 22)}`,

    frente: `
      <rect x="150" y="150" width="120" height="40" rx="6" fill="#7209b7"/>
      <text x="210" y="178" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">Ⓜ METRÔ</text>
      <path d="M160 190 V210 M260 190 V210" stroke="#495057" stroke-width="5"/>
      <rect x="1110" y="176" width="70" height="14" fill="#495057"/>`,

    pontos: [
      { id: 'entrada', x: 300, y: 160, emoji: 'Ⓜ️', titulo: 'A entrada',
        texto: 'Na calçada só vemos uma placa e uma escada. Mas a estação inteira fica escondida debaixo da rua!',
        fato: 'O primeiro metrô do mundo foi inaugurado em Londres, em 1863, com trens a vapor!' },
      { id: 'escada', x: 250, y: 300, emoji: '🛗', titulo: 'A escada rolante',
        texto: 'Os degraus andam numa esteira que dá a volta por baixo, como uma corrente de bicicleta. Lembre de segurar no corrimão!',
        fato: 'Algumas estações são tão fundas que a escada rolante leva mais de dois minutos para chegar lá embaixo.' },
      { id: 'bilheteria', x: 540, y: 316, emoji: '🎫', titulo: 'A bilheteria',
        texto: 'Aqui compramos o bilhete ou carregamos o cartão de transporte para poder entrar.',
        fato: 'Hoje dá para pagar a passagem até encostando o celular na catraca.' },
      { id: 'catracas', x: 650, y: 340, emoji: '🚧', titulo: 'As catracas',
        texto: 'A catraca confere o bilhete e libera a passagem de uma pessoa de cada vez.',
        fato: 'Os cartões de transporte têm uma antena escondida que conversa com a catraca sem encostar.' },
      { id: 'mapa', x: 880, y: 300, emoji: '🗺️', titulo: 'O mapa das linhas',
        texto: 'Cada linha do metrô tem uma cor. O mapa mostra as estações e onde dá para trocar de linha.',
        fato: 'Os mapas de metrô não mostram as distâncias reais: são desenhados de um jeito simples para ficarem fáceis de ler.' },
      { id: 'controle', x: 1025, y: 290, emoji: '🖥️', titulo: 'Sala de controle',
        texto: 'Funcionários acompanham as câmeras, os trens e as escadas pelas telas, para tudo funcionar com segurança.',
        fato: 'Um centro de controle acompanha a posição de todos os trens da linha ao mesmo tempo.' },
      { id: 'plataforma', x: 560, y: 610, emoji: '🟨', titulo: 'Plataforma e piso tátil',
        texto: 'A faixa amarela marca o limite seguro. O piso tátil tem relevo para pessoas cegas sentirem com os pés e a bengala.',
        fato: 'Muitas estações novas têm portas de vidro na plataforma, que só abrem quando o trem para.' },
      { id: 'trem', x: 960, y: 480, emoji: '🚇', titulo: 'O trem do metrô',
        texto: 'O trem é elétrico e não solta fumaça. Os vagões são ligados entre si, e muita gente viaja em pé, segurando nas barras.',
        fato: 'Alguns metrôs andam sem motorista, guiados por computador!' },
      { id: 'trilhos', x: 120, y: 660, emoji: '⚡', titulo: 'Trilhos e terceiro trilho',
        texto: 'Além dos dois trilhos onde as rodas correm, muitos metrôs têm um terceiro trilho com eletricidade, que alimenta o motor do trem.',
        fato: 'Por isso é proibido descer nos trilhos: o terceiro trilho é muito perigoso!' },
      { id: 'tunel', x: 40, y: 520, emoji: '🕳️', titulo: 'O túnel',
        texto: 'Os túneis são cavados por uma máquina gigante, o “tatuzão”, que gira uma roda cheia de dentes e vai furando a terra.',
        fato: 'O tatuzão também coloca as paredes do túnel enquanto avança, anel por anel.' },
      { id: 'ventilacao', x: 1180, y: 420, emoji: '🌀', titulo: 'Ventilação',
        texto: 'Grandes ventiladores trazem ar fresco da rua para os túneis e levam o ar quente embora.',
        fato: 'Quando o trem passa, ele empurra o ar do túnel como um êmbolo. É por isso que venta na plataforma!' },
    ],

    escondidos: [
      { id: 'mochila', x: 330, y: 380, emoji: '🎒', nome: 'Mochila', achou: 'a mochila perdida', tam: 16 },
      { id: 'balao', x: 900, y: 560, emoji: '🎈', nome: 'Balão', achou: 'o balão que fugiu', tam: 18 },
      { id: 'guardachuva', x: 30, y: 586, emoji: '☂️', nome: 'Guarda-chuva', achou: 'o guarda-chuva esquecido', tam: 16 },
      { id: 'livro', x: 1110, y: 392, emoji: '📖', nome: 'Livro', achou: 'o livro da sala de controle', tam: 14 },
    ],

    pessoas: [
      { emoji: '🧑‍✈️', nome: 'Operador de trem', texto: 'Conduz o trem e abre e fecha as portas com segurança.' },
      { emoji: '👩‍💼', nome: 'Controladora', texto: 'Acompanha todos os trens pelas telas do centro de controle.' },
      { emoji: '🧑‍💼', nome: 'Bilheteiro', texto: 'Vende bilhetes e ajuda os passageiros.' },
      { emoji: '👮', nome: 'Segurança', texto: 'Cuida da segurança de quem está na estação.' },
      { emoji: '👷', nome: 'Equipe de manutenção', texto: 'Trabalha de madrugada consertando trilhos e escadas.' },
    ],

    quiz: [
      { p: 'Para que serve a faixa amarela da plataforma?', opcoes: ['Marcar o limite seguro', 'Enfeitar o chão', 'Mostrar onde sentar'], certa: 0,
        dica: 'É bom ficar sempre atrás dela.', explica: 'Ela mostra até onde é seguro ficar.' },
      { p: 'O que dá energia ao trem do metrô?', opcoes: ['Carvão', 'Eletricidade', 'Pedais'], certa: 1,
        dica: 'Ele não solta fumaça…', explica: 'O trem é elétrico, alimentado pelo terceiro trilho ou por cabos.' },
      { p: 'Como se chama a máquina que cava os túneis?', opcoes: ['Tatuzão', 'Formigão', 'Minhocão'], certa: 0,
        dica: 'É o nome de um bichinho que cava buracos.', explica: 'O tatuzão gira uma roda cheia de dentes.' },
      { p: 'Para que serve o piso tátil?', opcoes: ['Para patinar', 'Para ajudar pessoas cegas', 'Para esquentar os pés'], certa: 1,
        dica: 'Ele tem relevo que dá para sentir com os pés.', explica: 'O relevo guia quem não enxerga.' },
      { p: 'Por que venta na plataforma quando o trem chega?', opcoes: ['Porque o trem empurra o ar do túnel', 'Porque alguém abriu a janela', 'Por causa de um ventilador'], certa: 0,
        dica: 'O trem é quase do tamanho do túnel…', explica: 'Ele empurra o ar como um êmbolo.' },
    ],

    acao: {
      rotulo: '🚇 Chamar o trem', rotuloLigado: '🚪 Trem partindo', som: 'sino',
      falaLigar: 'Atenção: o trem está chegando à plataforma. Fique atrás da faixa amarela! 🟨',
      falaDesligar: 'Portas fechando! Próxima estação… 🚇',
    },
  });
})();

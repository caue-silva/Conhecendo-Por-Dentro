/* =========================================================
   TREM A VAPOR
   ========================================================= */
(() => {
  const RODAS = [640, 780, 920];

  CENAS.push({
    id: 'trem',
    nome: 'Trem a Vapor',
    emoji: '🚂',
    cor: '#9c6644',
    categoria: 'Máquina',
    resumo: 'Piuí! Veja como o fogo, a água e o vapor fazem uma locomotiva gigante andar sobre os trilhos.',
    intro: 'Todos a bordo da Maria Fumaça! Passe a lupa pela locomotiva para ver o fogo e o vapor lá dentro. 🚂',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <g class="nuvem">${D.nuvem(300, 90, 0.9)}${D.nuvem(760, 60, 0.7)}</g>
      <path d="M0 450 Q200 330 420 430 T820 400 T1200 420 V640 H0Z" fill="#b5c99a"/>
      <path d="M0 520 Q300 460 600 520 T1200 500 V640 H0Z" fill="#87986a"/>
      ${D.em(80, 470, '🌲', 60)}${D.em(1140, 470, '🌲', 56)}${D.em(1080, 500, '🌲', 46)}
      <rect y="620" width="1200" height="140" fill="#a68a64"/>
      ${Array.from({ length: 25 }, (_, i) => `<rect x="${i * 50}" y="608" width="30" height="14" fill="#6f4518"/>`).join('')}
      <rect y="602" width="1200" height="8" fill="#6c757d"/>`,

    dentro: `
      <!-- tênder -->
      <rect x="140" y="390" width="190" height="180" rx="8" fill="#dee2e6" stroke="#343a40" stroke-width="6"/>
      <rect x="150" y="470" width="170" height="90" fill="#4cc9f0"/>${D.rotulo(235, 520, 'ÁGUA', '#023e8a', 14)}
      <path d="M150 470 L180 410 L230 400 L290 415 L320 470Z" fill="#212529"/>
      ${D.rotulo(235, 450, 'CARVÃO', '#adb5bd', 13)}
      <!-- cabine -->
      <path d="M330 262 H530 V280 H330Z" fill="#6f1d1b"/>
      <rect x="340" y="280" width="180" height="290" fill="#f8edeb" stroke="#343a40" stroke-width="6"/>
      <rect x="380" y="440" width="120" height="120" rx="6" fill="#370617"/>
      <rect x="392" y="452" width="96" height="80" rx="6" fill="#9d0208"/>
      ${D.em(440, 500, '🔥', 50)}
      <circle cx="480" cy="340" r="18" fill="#fff" stroke="#343a40" stroke-width="4"/><path d="M480 340 L490 330" stroke="#e63946" stroke-width="3"/>
      ${D.em(392, 400, '👨‍🔧', 48)}${D.em(470, 412, '🧑‍🏭', 40)}
      <path d="M350 420 h40" stroke="#495057" stroke-width="4"/>
      <!-- caldeira -->
      <rect x="520" y="340" width="480" height="160" rx="20" fill="#e9ecef" stroke="#343a40" stroke-width="6"/>
      <rect x="526" y="390" width="468" height="104" rx="14" fill="#90e0ef"/>
      ${[404, 422, 440, 458, 476].map(y => `<rect x="520" y="${y - 3}" width="480" height="6" rx="3" fill="#e85d04"/>`).join('')}
      <path d="M560 370 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/>
      <rect x="740" y="300" width="56" height="44" rx="20" fill="#e9ecef" stroke="#343a40" stroke-width="5"/>
      <path d="M768 320 V350 H1020" stroke="#adb5bd" stroke-width="6" fill="none"/>
      <rect x="620" y="312" width="44" height="32" rx="14" fill="#e9c46a" stroke="#343a40" stroke-width="5"/>
      <path d="M642 344 V560" stroke="#c9a227" stroke-width="4" stroke-dasharray="6 4"/>
      <!-- caixa de fumaça e chaminé -->
      <rect x="1000" y="330" width="64" height="180" rx="10" fill="#495057" stroke="#212529" stroke-width="5"/>
      <path d="M1004 222 H1052 L1046 330 H1010Z" fill="#6c757d" stroke="#212529" stroke-width="5"/>
      <!-- cilindro e pistão -->
      <rect x="960" y="500" width="120" height="50" rx="10" fill="#dee2e6" stroke="#212529" stroke-width="5"/>
      <rect x="984" y="510" width="26" height="30" fill="#868e96"/><rect x="1010" y="522" width="60" height="6" fill="#868e96"/>
      <path d="M1020 350 V500" stroke="#adb5bd" stroke-width="6"/>`,

    fora: `
      <rect x="140" y="390" width="190" height="180" rx="8" fill="#2b2d42"/>
      <path d="M150 390 L180 360 L230 352 L290 362 L320 390Z" fill="#111"/>
      <text x="235" y="490" font-size="30" font-weight="800" text-anchor="middle" fill="#e9c46a">EF</text>
      <path d="M330 262 H530 V280 H330Z" fill="#6f1d1b"/>
      <rect x="340" y="280" width="180" height="290" fill="#9d0208"/>
      <rect x="370" y="300" width="70" height="70" rx="8" fill="#ffe8d6" stroke="#6f1d1b" stroke-width="5"/>
      <text x="430" y="470" font-size="20" font-weight="800" text-anchor="middle" fill="#ffd166">1925</text>
      <rect x="520" y="340" width="480" height="160" rx="20" fill="#1b4332"/>
      ${[600, 720, 840, 960].map(x => `<rect x="${x}" y="340" width="10" height="160" fill="#e9c46a"/>`).join('')}
      <text x="760" y="436" font-size="34" font-weight="800" text-anchor="middle" fill="#e9c46a" letter-spacing="2">MARIA FUMAÇA</text>
      <rect x="740" y="300" width="56" height="44" rx="20" fill="#e9c46a"/>
      <rect x="620" y="312" width="44" height="32" rx="14" fill="#2d6a4f"/>
      <rect x="1000" y="330" width="64" height="180" rx="10" fill="#212529"/>
      <circle cx="1032" cy="400" r="18" fill="#ffd166" stroke="#e9c46a" stroke-width="4"/>
      <path d="M1004 222 H1052 L1046 330 H1010Z" fill="#212529"/>
      <rect x="960" y="500" width="120" height="50" rx="10" fill="#343a40"/>`,

    frente: `
      ${D.fumacaLigada(1028, 210, '#e9ecef')}
      <g class="so-ligado fumaca">${[0, 1, 2].map(i => `<circle cx="1000" cy="185" r="${18 + i * 4}" fill="#f8f9fa" style="animation-delay:${i * .6 + .3}s"/>`).join('')}</g>
      <path d="M560 300 V280 h-8 h16" stroke="#e9c46a" stroke-width="6"/>
      <path class="so-ligado" d="M560 270 q-12 -20 0 -40 q12 -20 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>
      <path d="M1064 540 L1130 600 H1064Z" fill="#e63946" stroke="#9d0208" stroke-width="4"/>
      ${D.roda(190, 584, 22)}${D.roda(290, 584, 22)}${D.roda(1040, 584, 22)}
      ${RODAS.map(x => D.roda(x, 550, 56, '#9d0208', '#212529')).join('')}
      <path d="M640 566 H920" stroke="#adb5bd" stroke-width="10" stroke-linecap="round"/>
      <path d="M920 566 L1000 526" stroke="#adb5bd" stroke-width="8" stroke-linecap="round"/>`,

    pontos: [
      { id: 'tender', x: 200, y: 360, emoji: '🪨', titulo: 'O tênder',
        texto: 'Atrás da locomotiva vai o tênder, um vagão que carrega o carvão e a água. Sem eles, a Maria Fumaça não sai do lugar!',
        fato: 'Uma locomotiva grande podia gastar várias toneladas de carvão numa só viagem.' },
      { id: 'fornalha', x: 440, y: 580, emoji: '🔥', titulo: 'A fornalha',
        texto: 'O foguista joga carvão com uma pá dentro da fornalha. O fogo fica tão quente que faz a água da caldeira ferver.',
        fato: 'Ser foguista era um trabalho pesado: dava para jogar mais de mil pás de carvão numa viagem!' },
      { id: 'cabine', x: 360, y: 320, emoji: '👨‍🔧', titulo: 'A cabine',
        texto: 'Aqui trabalham o maquinista, que controla a velocidade e os freios, e o foguista, que cuida do fogo e da água.',
        fato: 'O relógio redondo no painel é o manômetro: ele mostra a força do vapor dentro da caldeira.' },
      { id: 'caldeira', x: 880, y: 380, emoji: '💧', titulo: 'A caldeira',
        texto: 'A caldeira é um tanque enorme cheio de água. O calor do fogo transforma a água em vapor, que fica apertado lá dentro, cheio de força.',
        fato: 'Quando a água vira vapor, ela ocupa mais de mil vezes mais espaço! É essa força que move o trem.' },
      { id: 'tubos', x: 600, y: 470, emoji: '🌡️', titulo: 'Os tubos de fogo',
        texto: 'O ar quente da fornalha passa por dezenas de tubos que atravessam a água da caldeira. Assim a água esquenta muito mais rápido.',
        fato: 'É como aquecer uma panela por dentro e por fora ao mesmo tempo!' },
      { id: 'domo', x: 800, y: 290, emoji: '♨️', titulo: 'O domo de vapor',
        texto: 'Nesta “corcova” em cima da caldeira o vapor mais seco se junta, antes de seguir pelo cano até os cilindros.',
        fato: 'A posição alta evita que a água borbulhando entre junto com o vapor.' },
      { id: 'areeiro', x: 642, y: 296, emoji: '⏳', titulo: 'O areeiro',
        texto: 'Esta caixinha guarda areia. Quando os trilhos estão molhados e as rodas escorregam, a areia cai na frente das rodas para elas agarrarem.',
        fato: 'É o mesmo truque de jogar areia numa calçada escorregadia!' },
      { id: 'apito', x: 560, y: 250, emoji: '📯', titulo: 'O apito',
        texto: 'O apito funciona com vapor: quando o maquinista puxa uma cordinha, o vapor passa assobiando. Piuííí!',
        fato: 'Cada sequência de apitos era um recado: partida, perigo, passagem de nível…' },
      { id: 'chamine', x: 1080, y: 250, emoji: '🌫️', titulo: 'A chaminé',
        texto: 'Por aqui sai a fumaça do carvão misturada com o vapor que já foi usado. Por isso a locomotiva solta aquelas nuvens enormes.',
        fato: 'O vapor que sai pela chaminé ajuda a “puxar” mais ar para dentro da fornalha, deixando o fogo mais forte.' },
      { id: 'cilindro', x: 1100, y: 500, emoji: '🔩', titulo: 'Cilindro e pistão',
        texto: 'O vapor entra no cilindro e empurra o pistão para um lado, depois para o outro. Esse vaivém é a força da locomotiva.',
        fato: 'Tchuc-tchuc-tchuc! O barulho do trem vem do vapor saindo dos cilindros a cada empurrão.' },
      { id: 'rodas', x: 780, y: 640, emoji: '🛞', titulo: 'Rodas e bielas',
        texto: 'Barras de metal chamadas bielas ligam o pistão às rodas grandes, transformando o vaivém em giro.',
        fato: 'As rodas do trem têm uma borda, o friso, que não deixa elas saírem dos trilhos.' },
      { id: 'limpa', x: 1150, y: 560, emoji: '🐄', titulo: 'O limpa-trilhos',
        texto: 'Na frente da locomotiva fica o limpa-trilhos, uma grade inclinada que empurra para longe galhos e pedras dos trilhos.',
        fato: 'Em inglês ele é chamado de “cowcatcher”, que quer dizer “pega-vaca”!' },
    ],

    escondidos: [
      { id: 'luva', x: 270, y: 540, emoji: '🧤', nome: 'Luva', achou: 'a luva do foguista', tam: 16 },
      { id: 'cafe', x: 500, y: 396, emoji: '☕', nome: 'Café', achou: 'o cafezinho do maquinista', tam: 15 },
      { id: 'sanduiche', x: 362, y: 540, emoji: '🥪', nome: 'Sanduíche', achou: 'o sanduíche do lanche', tam: 15 },
      { id: 'bilhete', x: 430, y: 300, emoji: '🎫', nome: 'Bilhete', achou: 'o bilhete de viagem', tam: 15 },
    ],

    pessoas: [
      { emoji: '👨‍🔧', nome: 'Maquinista', texto: 'Comanda a locomotiva: acelera, freia e apita.' },
      { emoji: '🧑‍🏭', nome: 'Foguista', texto: 'Alimenta a fornalha com carvão e cuida da água da caldeira.' },
      { emoji: '🧑‍✈️', nome: 'Chefe de estação', texto: 'Organiza as partidas e chegadas e dá o sinal para o trem sair.' },
      { emoji: '🎫', nome: 'Bilheteiro', texto: 'Vende e confere os bilhetes dos passageiros.' },
      { emoji: '👷', nome: 'Guarda-linha', texto: 'Percorre os trilhos conferindo se está tudo seguro.' },
    ],

    quiz: [
      { p: 'O que faz a Maria Fumaça andar?', opcoes: ['A força do vapor 💨', 'Pedais', 'Um imã gigante 🧲'], certa: 0,
        dica: 'Fogo + água bem quente = …', explica: 'O vapor empurra os pistões, que giram as rodas.' },
      { p: 'O que o tênder carrega?', opcoes: ['Passageiros', 'Carvão e água', 'Sorvete 🍦'], certa: 1,
        dica: 'É o vagão logo atrás da locomotiva.', explica: 'Carvão para o fogo e água para virar vapor.' },
      { p: 'Para que serve a areia do areeiro?', opcoes: ['Para fazer castelinhos', 'Para as rodas não escorregarem', 'Para apagar o fogo'], certa: 1,
        dica: 'Pense em trilhos molhados de chuva.', explica: 'A areia dá aderência às rodas no trilho molhado.' },
      { p: 'Quem joga carvão na fornalha?', opcoes: ['O foguista', 'O bilheteiro', 'O passageiro'], certa: 0,
        dica: 'O nome dele tem a ver com fogo.', explica: 'O foguista cuida do fogo da locomotiva.' },
      { p: 'Como o apito da locomotiva funciona?', opcoes: ['Com pilhas', 'Com vapor passando', 'Alguém assobia bem alto'], certa: 1,
        dica: 'A mesma coisa que move o trem.', explica: 'O vapor passa pelo apito e faz o “piuí”.' },
    ],

    acao: {
      rotulo: '🔥 Acender a caldeira', rotuloLigado: '🛑 Parar o trem', som: 'motor',
      falaLigar: 'Piuííí! Caldeira a todo vapor e rodas girando! 🚂',
      falaDesligar: 'O trem parou na estação. Fim da linha!',
    },
  });
})();

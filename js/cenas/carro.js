/* =========================================================
   CARRO
   ========================================================= */
(() => {
  const CORPO = 'M160 540 V420 Q160 392 190 388 L380 380 L470 304 Q480 296 500 296 H740 Q760 296 772 306 L850 386 L1000 400 Q1040 404 1040 440 V540 Q1040 556 1024 556 H176 Q160 556 160 540Z';
  const JANELAS = 'M398 380 L478 316 H600 V380Z M612 316 H744 L812 380 H612Z';

  CENAS.push({
    id: 'carro',
    nome: 'Carro',
    emoji: '🚗',
    cor: '#e63946',
    categoria: 'Máquina',
    resumo: 'Abra o capô sem ferramentas! Veja o motor, a bateria, o tanque e o caminho da fumaça até o escapamento.',
    intro: 'Bi-bi! Use a lupa para ver por dentro do carro e depois aperte “Ligar o carro”. 🚗',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-ceu)"/>
      <g class="nuvem">${D.nuvem(200, 90, 0.8)}${D.nuvem(900, 70, 0.9)}</g>
      <g fill="#a9c7e8">${[[40, 200, 110], [170, 260, 90], [280, 180, 120], [420, 240, 100], [540, 150, 130], [690, 230, 90], [800, 190, 120], [940, 250, 100], [1060, 170, 140]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${600 - y}"/>`).join('')}</g>
      <g fill="#dceefb">${Array.from({ length: 40 }, (_, i) => `<rect x="${60 + (i % 10) * 112}" y="${270 + Math.floor(i / 10) * 60}" width="16" height="22"/>`).join('')}</g>
      <rect y="560" width="1200" height="200" fill="#495057"/>
      <rect y="560" width="1200" height="14" fill="#adb5bd"/>
      <path d="M0 680 H1200" stroke="#fff" stroke-width="8" stroke-dasharray="60 40"/>`,

    dentro: `<g class="vibra">
      <path d="${CORPO}" fill="#f1f3f5" stroke="#495057" stroke-width="8"/>
      <path d="${JANELAS}" fill="#d0ebff" opacity=".6"/>
      <!-- porta-malas -->
      <rect x="182" y="420" width="190" height="110" rx="10" fill="#dee2e6"/>
      ${D.em(240, 470, '🧳', 50)}
      <circle cx="320" cy="490" r="34" fill="#343a40"/><circle cx="320" cy="490" r="16" fill="#adb5bd"/>
      <!-- banco de trás e tanque -->
      <path d="M420 400 h90 v110 h-90z" fill="#4361ee"/><rect x="410" y="490" width="130" height="24" rx="8" fill="#3a0ca3"/>
      <rect x="420" y="520" width="140" height="28" rx="8" fill="#f4a261" stroke="#e76f51" stroke-width="3"/>
      ${D.rotulo(490, 538, 'COMBUSTÍVEL', '#7f2d00', 11)}
      <!-- banco da frente -->
      <path d="M640 380 h50 v120 h-50z" fill="#4361ee"/><rect x="640" y="484" width="110" height="22" rx="8" fill="#3a0ca3"/>
      <path d="M690 384 L650 480" stroke="#212529" stroke-width="5"/>
      ${D.em(712, 440, '🧑', 52)}
      <!-- painel, volante e câmbio -->
      <path d="M790 400 L850 392 L850 440 L800 450Z" fill="#343a40"/>
      <circle cx="780" cy="426" r="26" fill="none" stroke="#212529" stroke-width="7"/><circle cx="780" cy="426" r="8" fill="#e63946"/>
      <rect x="752" y="470" width="6" height="40" fill="#212529"/><circle cx="755" cy="468" r="8" fill="#212529"/>
      <!-- motor -->
      <rect x="868" y="420" width="130" height="100" rx="8" fill="#868e96"/>
      ${[884, 912, 940, 968].map(x => `<rect x="${x}" y="406" width="20" height="22" rx="3" fill="#adb5bd"/>`).join('')}
      <rect x="878" y="440" width="110" height="10" fill="#495057"/>
      <rect x="1012" y="420" width="18" height="100" fill="#4cc9f0" stroke="#1d6fa5" stroke-width="3"/>
      <rect x="930" y="392" width="44" height="10" rx="3" fill="#e63946"/>
      <rect x="1000" y="400" width="10" height="4" fill="#212529"/>
      <!-- bateria -->
      <rect x="860" y="470" width="0" height="0"/>
      <!-- eixo e escapamento -->
      <path d="M870 548 H330" stroke="#495057" stroke-width="8"/>
      <path d="M880 520 Q860 560 780 562 H170" stroke="#6c757d" stroke-width="10" fill="none"/>
      <rect x="560" y="552" width="70" height="20" rx="8" fill="#6c757d"/>
    </g>
    <rect x="964" y="470" width="30" height="40" rx="3" fill="#212529"/><rect x="968" y="464" width="6" height="8" fill="#e63946"/><rect x="984" y="464" width="6" height="8" fill="#adb5bd"/>`,

    fora: `<g class="vibra">
      <path d="${CORPO}" fill="#e63946" stroke="#9d0208" stroke-width="5"/>
      <path d="${JANELAS}" fill="#7fb7e0"/>
      <path d="M612 390 V540 M398 390 V540 M830 400 V540" stroke="#9d0208" stroke-width="4"/>
      <rect x="560" y="420" width="34" height="8" rx="4" fill="#9d0208"/><rect x="780" y="420" width="34" height="8" rx="4" fill="#9d0208"/>
      <path d="M160 470 H1040" stroke="#ff6b6b" stroke-width="5" opacity=".6"/>
      <rect x="1010" y="418" width="30" height="22" rx="6" fill="#fff3bf"/>
      <rect x="160" y="420" width="16" height="26" rx="4" fill="#ff8787"/>
      <rect x="1000" y="520" width="44" height="18" rx="6" fill="#adb5bd"/><rect x="156" y="520" width="44" height="18" rx="6" fill="#adb5bd"/>
    </g>`,

    frente: `
      <path class="so-ligado" d="M1040 430 L1200 380 V500Z" fill="#fff3bf" opacity=".8"/>
      <rect class="so-ligado pisca-luz" x="160" y="420" width="16" height="26" rx="4" fill="#ff0a54"/>
      ${D.fumacaLigada(160, 560, '#ced4da')}
      ${D.roda(330, 560, 66)}${D.roda(870, 560, 66)}`,

    pontos: [
      { id: 'motor', x: 935, y: 380, emoji: '⚙️', titulo: 'O motor',
        texto: 'O motor queima um pouquinho de combustível com ar, várias vezes por segundo. Cada explosão empurra uma peça chamada pistão, e esse movimento faz as rodas girarem.',
        fato: 'Muitos carros elétricos não têm esse tipo de motor: eles usam motores elétricos e baterias gigantes.' },
      { id: 'radiador', x: 1062, y: 470, emoji: '❄️', titulo: 'O radiador',
        texto: 'O motor esquenta muito! Um líquido passa por dentro dele, leva o calor embora e é resfriado aqui na frente, no radiador, pelo vento.',
        fato: 'Por isso o radiador fica bem na frente do carro: é ali que bate mais vento.' },
      { id: 'bateria', x: 978, y: 540, emoji: '🔋', titulo: 'A bateria',
        texto: 'A bateria guarda energia elétrica para dar a partida no motor, acender os faróis e ligar o rádio.',
        fato: 'Os dois polos da bateria são diferentes: o vermelho é o positivo (+) e o preto é o negativo (−).' },
      { id: 'volante', x: 800, y: 380, emoji: '🛞', titulo: 'Volante e painel',
        texto: 'Com o volante, o motorista vira as rodas da frente. No painel ficam o velocímetro, que mostra a velocidade, e as luzes de aviso.',
        fato: 'Dentro do volante fica dobrado um airbag, um balão que enche num piscar de olhos em caso de batida.' },
      { id: 'bancos', x: 664, y: 340, emoji: '🪢', titulo: 'Bancos e cinto',
        texto: 'O cinto de segurança segura o corpo no lugar se o carro frear de repente. Crianças viajam no banco de trás, na cadeirinha.',
        fato: 'O cinto de três pontos, usado até hoje, foi inventado em 1959 e já salvou milhões de vidas.' },
      { id: 'cambio', x: 730, y: 520, emoji: '🕹️', titulo: 'O câmbio',
        texto: 'O câmbio escolhe a “marcha”: marchas baixas dão força para sair do lugar, e marchas altas deixam o carro andar rápido gastando menos.',
        fato: 'É parecido com as marchas de uma bicicleta: leve para subir ladeira, pesada para correr no plano.' },
      { id: 'tanque', x: 520, y: 590, emoji: '⛽', titulo: 'Tanque de combustível',
        texto: 'Aqui fica guardada a gasolina ou o etanol. Um cano leva o combustível até o motor.',
        fato: 'No Brasil, muitos carros são “flex”: funcionam com gasolina, com etanol ou com os dois misturados.' },
      { id: 'escapamento', x: 230, y: 590, emoji: '💨', titulo: 'O escapamento',
        texto: 'Os gases que sobram da queima saem por este cano lá atrás. No meio do caminho, peças especiais diminuem o barulho e a poluição.',
        fato: 'A peça que diminui o barulho se chama silencioso. O nome já diz tudo!' },
      { id: 'portamalas', x: 200, y: 400, emoji: '🧳', titulo: 'Porta-malas e estepe',
        texto: 'No porta-malas vão as bagagens. Escondido ali também fica o estepe, um pneu reserva para trocar se um furar.',
        fato: 'Junto com o estepe ficam o macaco, que levanta o carro, e a chave de roda.' },
      { id: 'rodas', x: 870, y: 640, emoji: '🛑', titulo: 'Rodas e freios',
        texto: 'Quando o motorista pisa no freio, pastilhas apertam um disco que gira junto com a roda, e o atrito faz o carro parar.',
        fato: 'Os freios esquentam tanto numa freada forte que o disco pode ficar vermelho de quente!' },
    ],

    escondidos: [
      { id: 'cachorro', x: 470, y: 380, emoji: '🐶', nome: 'Cachorrinho', achou: 'o cachorrinho no banco de trás', tam: 22 },
      { id: 'batata', x: 680, y: 520, emoji: '🍟', nome: 'Batata frita', achou: 'a batata frita embaixo do banco', tam: 14 },
      { id: 'moeda', x: 600, y: 470, emoji: '🪙', nome: 'Moeda', achou: 'a moeda perdida', tam: 14 },
      { id: 'mapa', x: 830, y: 452, emoji: '🗺️', nome: 'Mapa', achou: 'o mapa no porta-luvas', tam: 16 },
    ],

    pessoas: [
      { emoji: '🧑', nome: 'Motorista', texto: 'Dirige com atenção, respeita os sinais e usa o cinto de segurança.' },
      { emoji: '🧒', nome: 'Passageira', texto: 'Viaja no banco de trás, na cadeirinha, com o cinto bem preso.' },
      { emoji: '🧑‍🔧', nome: 'Mecânica', texto: 'Conserta o carro, troca o óleo e confere freios e pneus.' },
      { emoji: '⛽', nome: 'Frentista', texto: 'Abastece o carro no posto de combustível.' },
      { emoji: '👷', nome: 'Engenheiro', texto: 'Projeta carros mais seguros, econômicos e menos poluentes.' },
    ],

    quiz: [
      { p: 'Para que serve o radiador?', opcoes: ['Para esfriar o motor ❄️', 'Para tocar música 🎵', 'Para guardar bagagem'], certa: 0,
        dica: 'O motor fica muito quente…', explica: 'O radiador tira o calor do líquido que passa pelo motor.' },
      { p: 'O que é o estepe?', opcoes: ['Um tipo de música', 'Um pneu reserva', 'O banco do motorista'], certa: 1,
        dica: 'Fica guardado no porta-malas, redondinho.', explica: 'É o pneu de reserva para quando um furar.' },
      { p: 'Onde as crianças devem viajar?', opcoes: ['No colo do motorista', 'No banco de trás, na cadeirinha', 'No porta-malas'], certa: 1,
        dica: 'É o lugar mais seguro do carro.', explica: 'Banco de trás e cadeirinha: segurança em primeiro lugar!' },
      { p: 'O que um carro “flex” pode usar?', opcoes: ['Só água', 'Gasolina ou etanol', 'Suco de laranja'], certa: 1,
        dica: 'São dois combustíveis vendidos nos postos.', explica: 'O carro flex funciona com gasolina, etanol ou a mistura.' },
      { p: 'O que faz o carro parar?', opcoes: ['Os freios apertando o disco da roda', 'Gritar “pare!”', 'Abrir as janelas'], certa: 0,
        dica: 'Fica escondido dentro da roda.', explica: 'O atrito das pastilhas com o disco faz o carro parar.' },
    ],

    acao: {
      rotulo: '🔑 Ligar o carro', rotuloLigado: '🔑 Desligar o carro', som: 'motor',
      falaLigar: 'Motor ligado! Faróis acesos e rodas girando. 🚗💨',
      falaDesligar: 'Carro desligado e estacionado. 🅿️',
    },
  });
})();

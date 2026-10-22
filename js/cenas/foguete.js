/* =========================================================
   FOGUETE ESPACIAL
   ========================================================= */
(() => {
  const CAPSULA = 'M535 190 L582 98 H618 L665 190Z';
  const ADAPTADOR = 'M535 243 L520 312 H680 L665 243Z';
  const MOTORES = [552, 600, 648];

  const torreEscape = `
    <path d="M600 28 L590 50 H610Z" fill="#e63946"/><rect x="593" y="50" width="14" height="22" fill="#e63946"/>
    <path d="M588 72 L612 72 L618 98 L582 98Z" fill="none" stroke="#adb5bd" stroke-width="3"/>
    <path d="M590 76 L614 94 M610 76 L586 94" stroke="#adb5bd" stroke-width="2"/>`;

  const baseFoguete = `
    <path d="M520 618 L494 690 L520 676Z" fill="#212529"/><path d="M680 618 L706 690 L680 676Z" fill="#212529"/>
    ${MOTORES.map(x => `<path d="M${x - 9} 672 L${x - 16} 700 H${x + 16} L${x + 9} 672Z" fill="#343a40" stroke="#212529" stroke-width="2"/>`).join('')}`;

  const rotulo = (x, y, txt, cor = '#1b263b') =>
    `<text x="${x}" y="${y}" font-size="11" font-weight="800" text-anchor="middle" fill="${cor}" letter-spacing=".5">${txt}</text>`;

  const trelica = (() => {
    let d = '';
    for (let y = 110; y < 700; y += 40) d += `M370 ${y}L420 ${y + 40}M420 ${y}L370 ${y + 40}M365 ${y}H425`;
    return d;
  })();

  CENAS.push({
    id: 'foguete',
    nome: 'Foguete Espacial',
    emoji: '🚀',
    cor: '#7b6cf6',
    categoria: 'Máquina',
    resumo: 'Do motor gigante até a cápsula dos astronautas: veja como um foguete leva gente até a Lua.',
    intro: 'Contagem regressiva ligada! Espie dentro do foguete com a lupa e depois aperte “Lançar”. 🚀',

    fundo: `
      <rect width="1200" height="760" fill="url(#g-crepusculo)"/>
      ${D.estrelas(80, 1200, 430, 11)}
      <circle cx="1040" cy="110" r="46" fill="#f4f1de"/>
      <circle cx="1024" cy="98" r="9" fill="#e0dcc4"/><circle cx="1058" cy="126" r="12" fill="#e0dcc4"/><circle cx="1052" cy="88" r="5" fill="#e0dcc4"/>
      <path d="M0 650 Q300 620 600 648 T1200 640 V720 H0Z" fill="#3d405b"/>
      <rect y="700" width="1200" height="60" fill="#6b705c"/><rect y="700" width="1200" height="6" fill="#a5a58d"/>
      <rect x="450" y="696" width="300" height="24" fill="#adb5bd"/><rect x="450" y="696" width="300" height="5" fill="#ced4da"/>
      <!-- torre de lançamento -->
      <rect x="360" y="110" width="10" height="590" fill="#c1121f"/><rect x="420" y="110" width="10" height="590" fill="#c1121f"/>
      <path d="${trelica}" stroke="#c1121f" stroke-width="3"/>
      <rect x="345" y="92" width="100" height="18" fill="#9d0208"/>
      <path d="M445 100 H520 M512 100 V124" stroke="#9d0208" stroke-width="5"/>
      <rect x="430" y="150" width="100" height="10" fill="#8d99ae"/>
      <rect x="528" y="134" width="22" height="34" rx="3" fill="#edf2f4" stroke="#8d99ae" stroke-width="2"/>
      ${[300, 420, 560].map(y => `<rect x="430" y="${y}" width="90" height="6" fill="#8d99ae"/>`).join('')}
      <rect class="elevador" x="378" y="640" width="34" height="26" rx="3" fill="#ffd166" stroke="#e09f3e" stroke-width="2"/>
      <!-- público e paisagem -->
      ${D.em(250, 668, '🌴', 56)}${D.em(800, 672, '🌴', 50)}
      ${D.em(110, 688, '👨‍👩‍👧', 34)}${D.em(172, 692, '🧒', 26)}${D.em(56, 690, '📸', 22)}
      ${D.em(1120, 538, '📡', 36)}`,

    dentro: `
      <g class="foguete">
        ${torreEscape}
        <!-- cápsula -->
        <path d="${CAPSULA}" fill="#e9ecef" stroke="#8d99ae" stroke-width="6" stroke-linejoin="round"/>
        <ellipse cx="591" cy="110" rx="9" ry="7" fill="#f77f00"/><ellipse cx="609" cy="110" rx="9" ry="7" fill="#fcbf49"/>
        <rect x="566" y="122" width="68" height="14" rx="3" fill="#2b2d42"/>
        ${[574, 583, 592, 601, 610, 619, 628].map((x, i) => `<circle cx="${x}" cy="129" r="2.6" fill="${['#06d6a0', '#ffd166', '#ef476f'][i % 3]}"/>`).join('')}
        ${D.em(568, 166, '🧑‍🚀', 22)}${D.em(600, 166, '👩‍🚀', 22)}${D.em(632, 166, '👨‍🚀', 22)}
        <rect x="552" y="176" width="96" height="6" rx="3" fill="#8d99ae"/>
        <rect x="535" y="186" width="130" height="7" fill="#9c6644"/>
        <!-- módulo de serviço -->
        <rect x="535" y="193" width="130" height="50" fill="#dee2e6" stroke="#8d99ae" stroke-width="5"/>
        <circle cx="562" cy="217" r="15" fill="#8ecae6" stroke="#219ebc" stroke-width="2"/>
        <circle cx="638" cy="217" r="15" fill="#ffb703" stroke="#fb8500" stroke-width="2"/>
        <rect x="586" y="200" width="28" height="18" rx="3" fill="#adb5bd"/>
        <!-- adaptador com módulo lunar -->
        <path d="${ADAPTADOR}" fill="#1b263b" stroke="#8d99ae" stroke-width="5" stroke-linejoin="round"/>
        <path d="M584 262 L590 252 H610 L616 262Z" fill="#ced4da"/>
        <rect x="578" y="262" width="44" height="24" fill="#e9c46a" stroke="#b08a2e" stroke-width="2"/>
        <path d="M580 286 L562 302 M620 286 L638 302 M592 286 L588 304 M608 286 L612 304" stroke="#e9c46a" stroke-width="3"/>
        <!-- terceiro estágio -->
        <rect x="520" y="312" width="160" height="100" fill="#1b263b" stroke="#8d99ae" stroke-width="5"/>
        <rect x="530" y="320" width="140" height="56" rx="22" fill="#a8dadc"/>${rotulo(600, 352, 'HIDROGÊNIO')}
        <rect x="530" y="380" width="140" height="22" rx="10" fill="#4895ef"/>${rotulo(600, 395, 'OXIGÊNIO', '#fff')}
        <path d="M592 402 L586 414 H614 L608 402Z" fill="#495057"/>
        <rect x="520" y="412" width="160" height="8" fill="#8d99ae"/>
        <!-- segundo estágio -->
        <rect x="520" y="420" width="160" height="102" fill="#1b263b" stroke="#8d99ae" stroke-width="5"/>
        <rect x="530" y="428" width="140" height="58" rx="22" fill="#a8dadc"/>${rotulo(600, 461, 'HIDROGÊNIO')}
        <rect x="530" y="490" width="140" height="24" rx="10" fill="#4895ef"/>${rotulo(600, 506, 'OXIGÊNIO', '#fff')}
        <rect x="520" y="522" width="160" height="8" fill="#8d99ae"/>
        <!-- primeiro estágio -->
        <rect x="520" y="530" width="160" height="142" fill="#1b263b" stroke="#8d99ae" stroke-width="5"/>
        <rect x="530" y="538" width="140" height="56" rx="20" fill="#4895ef"/>${rotulo(600, 570, 'OXIGÊNIO', '#fff')}
        <rect x="530" y="600" width="140" height="46" rx="18" fill="#f4a261"/>${rotulo(600, 627, 'COMBUSTÍVEL')}
        ${[557, 597, 637].map(x => `<rect x="${x}" y="594" width="6" height="58" fill="#6c757d" opacity=".8"/>`).join('')}
        ${MOTORES.concat([576, 624]).map(x => `<circle cx="${x}" cy="660" r="7" fill="#adb5bd" stroke="#495057" stroke-width="2"/>`).join('')}
        ${baseFoguete}
      </g>
      <!-- controle da missão -->
      <rect x="860" y="560" width="300" height="140" rx="6" fill="#e9ecef" stroke="#adb5bd" stroke-width="6"/>
      <rect x="890" y="574" width="240" height="52" rx="4" fill="#0b132b"/>
      <path d="M900 612 L930 600 L960 606 L990 590 L1020 596 L1050 582" stroke="#06d6a0" stroke-width="3" fill="none"/>
      ${D.em(1092, 598, '🚀', 24)}
      <rect x="874" y="668" width="272" height="8" fill="#495057"/>
      ${[900, 970, 1040, 1110].map(x => `<rect x="${x - 14}" y="644" width="28" height="18" rx="2" fill="#4cc9f0"/>`).join('')}
      ${D.em(930, 652, '🧑‍💻', 24)}${D.em(1000, 652, '👩‍💻', 24)}${D.em(1070, 652, '🧑‍💻', 24)}${D.em(1136, 652, '👨‍💼', 24)}`,

    fora: `
      <g class="foguete">
        ${torreEscape}
        <path d="${CAPSULA}" fill="#dfe3e8" stroke="#adb5bd" stroke-width="3" stroke-linejoin="round"/>
        <rect x="572" y="150" width="10" height="8" rx="2" fill="#1b263b"/><rect x="618" y="150" width="10" height="8" rx="2" fill="#1b263b"/>
        <rect x="535" y="190" width="130" height="53" fill="#ced4da"/>
        <path d="M552 193V243M569 193V243M586 193V243M614 193V243M631 193V243M648 193V243" stroke="#adb5bd" stroke-width="2"/>
        <path d="${ADAPTADOR}" fill="#f8f9fa" stroke="#ced4da" stroke-width="2"/>
        <rect x="520" y="312" width="160" height="360" fill="#f8f9fa"/>
        <rect x="520" y="312" width="40" height="50" fill="#212529"/><rect x="640" y="362" width="40" height="50" fill="#212529"/>
        <rect x="520" y="412" width="160" height="8" fill="#adb5bd"/>
        <rect x="520" y="522" width="160" height="8" fill="#adb5bd"/>
        <rect x="520" y="530" width="160" height="10" fill="#212529"/>
        <text x="600" y="460" transform="rotate(-90 600 460)" text-anchor="middle" dominant-baseline="central" font-size="24" font-weight="800" fill="#1d3557" letter-spacing="3">EXPLORA</text>
        <rect x="520" y="640" width="40" height="32" fill="#212529"/><rect x="640" y="640" width="40" height="32" fill="#212529"/>
        <rect x="520" y="312" width="160" height="360" fill="url(#g-cilindro)"/>
        ${baseFoguete}
      </g>
      <rect x="860" y="560" width="300" height="140" rx="6" fill="#f1faee" stroke="#a8dadc" stroke-width="4"/>
      <text x="1010" y="579" font-size="14" font-weight="800" text-anchor="middle" fill="#1d3557">CONTROLE DA MISSÃO</text>
      <rect x="880" y="592" width="260" height="34" rx="4" fill="#457b9d"/>
      <path d="M945 592V626M1010 592V626M1075 592V626" stroke="#f1faee" stroke-width="4"/>
      <rect x="990" y="650" width="40" height="50" fill="#1d3557"/>`,

    frente: `
      <g class="foguete"><g class="chamas">
        <path d="M528 700 Q600 900 672 700Z" fill="#f77f00"/>
        <path d="M548 700 Q600 840 652 700Z" fill="#ffd166"/>
        <path d="M572 700 Q600 780 628 700Z" fill="#fff8e1"/>
      </g></g>
      <g class="fumaca-base">
        <circle cx="430" cy="705" r="44" fill="#e9ecef"/><circle cx="380" cy="715" r="36" fill="#dee2e6"/>
        <circle cx="770" cy="705" r="44" fill="#e9ecef"/><circle cx="820" cy="715" r="36" fill="#dee2e6"/>
        <circle cx="600" cy="735" r="50" fill="#f1f3f5"/>
      </g>`,

    pontos: [
      { id: 'escape', x: 632, y: 50, movel: 'foguete', emoji: '🆘', titulo: 'Torre de escape',
        texto: 'Esse foguetinho no topo é um sistema de segurança. Se algo desse errado no lançamento, ele puxava a cápsula com os astronautas para longe num instante.',
        fato: 'Quando o lançamento dava certo, a torre de escape era solta logo no começo da subida, porque não precisava mais dela.' },
      { id: 'paraquedas', x: 652, y: 106, movel: 'foguete', emoji: '🪂', titulo: 'Paraquedas',
        texto: 'Guardados na ponta da cápsula, os paraquedas abriam na volta para a Terra para frear a descida e deixar a cápsula pousar devagarinho no mar.',
        fato: 'A cápsula voltava tão rápido que esquentava muito. Por isso tinha um escudo contra o calor embaixo.' },
      { id: 'capsula', x: 676, y: 160, movel: 'foguete', emoji: '👩‍🚀', titulo: 'A cápsula dos astronautas',
        texto: 'É a única parte que volta para casa! Os astronautas viajavam sentados de costas, de frente para um painel cheio de botões, luzes e telas.',
        fato: 'O espaço lá dentro era bem apertado: mais ou menos o de um carro grande, para três pessoas viajarem mais de uma semana!' },
      { id: 'servico', x: 688, y: 216, movel: 'foguete', emoji: '🔋', titulo: 'Módulo de serviço',
        texto: 'Grudado na cápsula, levava oxigênio, água, energia e um motor para manobrar no espaço. Era como a mochila de sobrevivência dos astronautas.',
        fato: 'As baterias especiais desse módulo, chamadas células de combustível, ainda produziam água para os astronautas beberem!' },
      { id: 'lunar', x: 700, y: 276, movel: 'foguete', emoji: '🌙', titulo: 'Módulo lunar',
        texto: 'Dobradinho aqui dentro ia a nave que pousava na Lua. Ela tinha pernas de aranha e era embrulhada numa folha dourada brilhante que protegia do calor e do frio.',
        fato: 'Como na Lua não tem ar, o módulo lunar não precisava ser aerodinâmico. Por isso ele parece uma caixa cheia de pernas!' },
      { id: 'terceiro', x: 704, y: 360, movel: 'foguete', emoji: '3️⃣', titulo: 'Terceiro estágio',
        texto: 'Este pedaço empurra a nave da volta da Terra rumo à Lua. Ele tem dois tanques: um de hidrogênio e outro de oxigênio, os dois tão gelados que viram líquido!',
        fato: 'O hidrogênio líquido fica a 253 graus abaixo de zero. Muito mais gelado que qualquer congelador!' },
      { id: 'segundo', x: 704, y: 470, movel: 'foguete', emoji: '2️⃣', titulo: 'Segundo estágio',
        texto: 'Quando o primeiro estágio acaba o combustível, ele se solta e este acende seus motores para continuar subindo até quase o espaço.',
        fato: 'Soltar as partes vazias deixa o foguete mais leve, como tirar a mochila pesada para correr mais rápido.' },
      { id: 'oxigenio', x: 704, y: 566, movel: 'foguete', emoji: '🫧', titulo: 'Tanque de oxigênio',
        texto: 'Para queimar, o fogo precisa de oxigênio. Lá em cima não tem ar, então o foguete leva seu próprio oxigênio, tão gelado que vira líquido.',
        fato: 'O oxigênio líquido tem uma cor azul bem clarinha!' },
      { id: 'primeiro', x: 704, y: 626, movel: 'foguete', emoji: '1️⃣', titulo: 'Primeiro estágio',
        texto: 'O maior e mais forte pedaço! Ele queima toneladas de um combustível parecido com querosene, misturado com oxigênio, para tirar o foguete do chão.',
        fato: 'Em menos de 3 minutos, o primeiro estágio gasta todo o seu combustível!' },
      { id: 'bombas', x: 496, y: 650, movel: 'foguete', emoji: '⚙️', titulo: 'Bombas turbo',
        texto: 'Máquinas superpotentes que empurram o combustível e o oxigênio para dentro dos motores muito, muito rápido.',
        fato: 'Juntas, as bombas de um foguete gigante conseguiriam esvaziar uma piscina de casa em poucos segundos!' },
      { id: 'motores', x: 600, y: 722, movel: 'foguete', emoji: '🔥', titulo: 'Os motores',
        texto: 'Os motores soltam fogo e gases para baixo com muita força. É isso que empurra o foguete para cima! Isso se chama ação e reação.',
        fato: 'Faça o teste: encha um balão e solte sem amarrar. O ar sai para um lado e o balão voa para o outro — igualzinho a um foguete!' },
      { id: 'torre', x: 395, y: 260, emoji: '🗼', titulo: 'Torre de lançamento',
        texto: 'Essa torre de metal segura cabos e mangueiras que abastecem o foguete antes da decolagem. Tem até elevador para os astronautas subirem!',
        fato: 'Na hora do lançamento, os braços da torre se afastam rapidinho para o foguete passar.' },
      { id: 'braco', x: 470, y: 132, emoji: '🚶', titulo: 'Braço de acesso',
        texto: 'Por esta passarela, os astronautas caminham até a porta da cápsula. Uma salinha branca no final ajuda a equipe a prender os cintos deles.',
        fato: 'Os astronautas entram na cápsula horas antes do lançamento, para conferir tudo com calma.' },
      { id: 'controle', x: 1010, y: 552, emoji: '🖥️', titulo: 'Controle da missão',
        texto: 'Daqui, dezenas de pessoas acompanham cada detalhe do voo em telas e computadores, conversando com os astronautas pelo rádio.',
        fato: 'Quem fala com os astronautas pelo rádio costuma ser outro astronauta, que sabe bem como é estar lá em cima.' },
    ],

    escondidos: [
      { id: 'ursinho', x: 584, y: 145, movel: 'foguete', emoji: '🧸', nome: 'Ursinho', achou: 'o ursinho mascote', tam: 12 },
      { id: 'chocolate', x: 600, y: 232, movel: 'foguete', emoji: '🍫', nome: 'Chocolate', achou: 'o chocolate espacial', tam: 12 },
      { id: 'meia', x: 642, y: 294, movel: 'foguete', emoji: '🧦', nome: 'Meia', achou: 'a meia perdida', tam: 13 },
      { id: 'chave', x: 540, y: 662, movel: 'foguete', emoji: '🔧', nome: 'Chave inglesa', achou: 'a chave inglesa', tam: 13 },
      { id: 'pizza', x: 1144, y: 688, emoji: '🍕', nome: 'Pizza', achou: 'a pizza da equipe', tam: 16 },
    ],

    pessoas: [
      { emoji: '👩‍🚀', nome: 'Comandante', texto: 'Lidera a missão e toma as decisões mais importantes lá no espaço.' },
      { emoji: '🧑‍🚀', nome: 'Piloto', texto: 'Ajuda a pilotar e a fazer as manobras da nave.' },
      { emoji: '👨‍🚀', nome: 'Engenheiro de voo', texto: 'Cuida dos sistemas da nave: energia, ar, água e computadores.' },
      { emoji: '🧑‍💻', nome: 'Controle de voo', texto: 'Fica na Terra, de olho em tudo pelas telas do controle da missão.' },
      { emoji: '👷', nome: 'Equipe de lançamento', texto: 'Prepara e abastece o foguete e confere cada detalhe antes da decolagem.' },
      { emoji: '👩‍🔬', nome: 'Cientista', texto: 'Planeja experimentos e estuda as pedras e fotos que a missão traz.' },
    ],

    quiz: [
      { p: 'Qual parte do foguete volta para a Terra com os astronautas?', dica: 'É onde os astronautas ficam sentados.', opcoes: ['A cápsula', 'O primeiro estágio', 'A torre de lançamento'], certa: 0,
        explica: 'Só a cápsula volta. As outras partes ficam pelo caminho.' },
      { p: 'Por que o foguete leva oxigênio?', dica: 'O fogo precisa de oxigênio para queimar.', opcoes: ['Para o fogo queimar onde não tem ar', 'Para encher balões 🎈', 'Para refrescar os astronautas'], certa: 0,
        explica: 'Sem oxigênio não tem fogo, e sem fogo o motor não funciona.' },
      { p: 'O que acontece com os estágios vazios?', dica: 'Pense em tirar uma mochila pesada das costas.', opcoes: ['São soltos para o foguete ficar mais leve', 'Viram quartos', 'São pintados de novo'], certa: 0,
        explica: 'Mais leve, o foguete sobe com menos esforço.' },
      { p: 'O que ajuda a cápsula a pousar devagar?', dica: 'Fica guardado na pontinha da cápsula.', opcoes: ['Asas de borboleta 🦋', 'Paraquedas 🪂', 'Um guarda-chuva ☂️'], certa: 1,
        explica: 'Os paraquedas freiam a cápsula antes de chegar ao mar.' },
      { p: 'Como o foguete consegue subir?', dica: 'Lembra do balão que voa quando o ar sai?', opcoes: ['Os motores empurram gases para baixo', 'Puxado por uma corda', 'Com hélices gigantes'], certa: 0,
        explica: 'É a ação e reação: gases para baixo, foguete para cima!' },
    ],

    acao: {
      rotulo: '🚀 Lançar!',
      executar({ svg, palco, botao, som, lupiDiz }) {
        if (botao.disabled) return;
        botao.disabled = true;
        const cont = document.createElement('div');
        cont.className = 'contagem';
        palco.appendChild(cont);
        let n = 5;
        const passo = () => {
          if (n > 0) {
            cont.textContent = n;
            cont.classList.remove('pulo'); void cont.offsetWidth; cont.classList.add('pulo');
            som.tique();
            n--;
            setTimeout(passo, 900);
            return;
          }
          cont.textContent = 'Decolar! 🚀';
          cont.classList.remove('pulo'); void cont.offsetWidth; cont.classList.add('pulo');
          svg.classList.add('lancando');
          som.foguete();
          lupiDiz('Lá vai ele, rumo ao espaço! 🌌');
          setTimeout(() => {
            cont.remove();
            svg.classList.remove('lancando');
            svg.classList.add('voltando');
            setTimeout(() => { svg.classList.remove('voltando'); botao.disabled = false; }, 1200);
          }, 5200);
        };
        passo();
      },
    },
  });
})();

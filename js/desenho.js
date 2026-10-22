/* =========================================================
   Ferramentas de desenho usadas por todas as cenas.
   Cada cena é feita de camadas SVG (fundo, dentro, fora, frente)
   num quadro de 1200 x 760.
   ========================================================= */
window.CENAS = [];

const D = {
  /* Emoji ou texto centralizado em (x, y) */
  em(x, y, ch, tam = 28, classe = '') {
    return `<text class="em ${classe}" x="${x}" y="${y}" font-size="${tam}">${ch}</text>`;
  },

  /* Os "dentes" no alto de muralhas e torres */
  ameias(x, y, larg, alt = 18, passo = 24, fill = 'url(#p-pedra)') {
    let s = '';
    for (let i = x; i + passo / 2 <= x + larg + 0.1; i += passo) {
      s += `<rect x="${i}" y="${y}" width="${passo / 2}" height="${alt}" fill="${fill}" stroke="#b98a3a" stroke-width="1"/>`;
    }
    return s;
  },

  /* Janela com topo em arco */
  janela(x, y, larg = 18, alt = 30, cor = '#3b2a1a') {
    const r = larg / 2;
    return `<path d="M${x - r} ${y + alt} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y + r} V${y + alt}Z" fill="${cor}"/>`;
  },

  /* Fenda estreita para flechas */
  seteira(x, y) {
    return `<rect x="${x - 4}" y="${y}" width="8" height="30" rx="3" fill="#3b2a1a"/>`;
  },

  barril(x, y, e = 1) {
    return `<g transform="translate(${x} ${y}) scale(${e})">
      <rect x="-18" y="-24" width="36" height="48" rx="12" fill="#a0632d" stroke="#6b3f17" stroke-width="2"/>
      <path d="M-17 -12H17M-17 12H17" stroke="#5a3410" stroke-width="3"/>
      <path d="M0 -24V24" stroke="#8a5627" stroke-width="1.5"/></g>`;
  },

  saco(x, y) {
    return `<path d="M${x - 12} ${y + 14} Q${x - 17} ${y - 6} ${x - 5} ${y - 12} L${x - 7} ${y - 18} H${x + 7} L${x + 5} ${y - 12} Q${x + 17} ${y - 6} ${x + 12} ${y + 14}Z" fill="#e6d3a3" stroke="#b39b62" stroke-width="2"/>`;
  },

  nuvem(x, y, e = 1) {
    return `<g transform="translate(${x} ${y}) scale(${e})" fill="#fff" opacity=".95">
      <ellipse rx="52" ry="22"/><ellipse cx="-32" cy="8" rx="32" ry="18"/>
      <ellipse cx="34" cy="8" rx="36" ry="18"/><ellipse cx="4" cy="-14" rx="30" ry="22"/></g>`;
  },

  /* Grade de ferro com pontas (rastrilho) */
  grade(x, y, larg, alt) {
    let pontas = '';
    for (let i = Math.ceil((x - 7) / 14) * 14 + 7; i <= x + larg; i += 14) {
      pontas += `M${i - 4} ${y + alt} l4 10 l4 -10z`;
    }
    return `<rect x="${x}" y="${y}" width="${larg}" height="${alt}" fill="url(#p-grade)"/>
      <path d="${pontas}" fill="#3a2a1c"/>`;
  },

  /* Escada em caracol vista de lado */
  escada(x, y, larg, alt) {
    let d = '';
    for (let j = y + 10; j < y + alt; j += 12) d += `M${x} ${j}h${larg}`;
    return `<rect x="${x}" y="${y}" width="${larg}" height="${alt}" fill="#d9b878"/>
      <path d="${d}" stroke="#a88648" stroke-width="2"/>
      <rect x="${x + larg / 2 - 3}" y="${y}" width="6" height="${alt}" fill="#b8955a"/>`;
  },

  /* Roda com aro e raios; classe "roda" gira quando a máquina liga */
  roda(x, y, r, cor = '#2b2d42', aro = '#adb5bd') {
    return `<g class="roda"><circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/>
      <circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="${aro}"/>
      <path d="M${x - r * 0.5} ${y}H${x + r * 0.5}M${x} ${y - r * 0.5}V${y + r * 0.5}" stroke="${cor}" stroke-width="${Math.max(2, r * 0.12)}"/>
      <circle cx="${x}" cy="${y}" r="${r * 0.15}" fill="${cor}"/></g>`;
  },

  /* Retângulo arredondado */
  caixa(x, y, larg, alt, fill, extra = '') {
    return `<rect x="${x}" y="${y}" width="${larg}" height="${alt}" rx="6" fill="${fill}" ${extra}/>`;
  },

  /* Texto pequeno de legenda */
  rotulo(x, y, txt, cor = '#2b2d42', tam = 12) {
    return `<text x="${x}" y="${y}" font-size="${tam}" font-weight="800" text-anchor="middle" fill="${cor}" font-family="'Baloo 2', sans-serif">${txt}</text>`;
  },

  /* Fumaça que só aparece com a máquina ligada */
  fumacaLigada(x, y, cor = '#e9ecef') {
    return `<g class="so-ligado fumaca">${[0, 1, 2].map(i => `<circle cx="${x}" cy="${y}" r="${10 + i * 3}" fill="${cor}" style="animation-delay:${i}s"/>`).join('')}</g>`;
  },

  /* Céu estrelado sempre igual (números pseudoaleatórios com semente) */
  estrelas(n, larg, alt, semente = 7) {
    let r = semente, s = '';
    const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) {
      s += `<circle class="${i % 4 === 0 ? 'pisca' : ''}" cx="${(rnd() * larg).toFixed(1)}" cy="${(rnd() * alt).toFixed(1)}" r="${(rnd() * 1.6 + 0.5).toFixed(1)}" fill="#fff" opacity="${(rnd() * 0.6 + 0.4).toFixed(2)}" style="animation-delay:${(rnd() * 3).toFixed(2)}s"/>`;
    }
    return s;
  },
};

/* Gradientes e texturas compartilhados (definidos uma única vez na página) */
document.body.insertAdjacentHTML('afterbegin', `
<svg class="defs-globais" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="g-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec6ff"/><stop offset=".75" stop-color="#dff4ff"/></linearGradient>
  <linearGradient id="g-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5bc0eb"/><stop offset="1" stop-color="#1b6ca8"/></linearGradient>
  <linearGradient id="g-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48b5e8"/><stop offset="1" stop-color="#0d3b66"/></linearGradient>
  <linearGradient id="g-crepusculo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1033"/><stop offset=".5" stop-color="#2e2a6b"/><stop offset=".78" stop-color="#a4508b"/><stop offset=".95" stop-color="#f7a072"/></linearGradient>
  <linearGradient id="g-oceano" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b8fd6"/><stop offset=".5" stop-color="#0b4f8a"/><stop offset="1" stop-color="#04203f"/></linearGradient>
  <linearGradient id="g-cilindro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
  <linearGradient id="g-sub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#e9a23b"/></linearGradient>
  <radialGradient id="g-lente"><stop offset="0" stop-color="#000"/><stop offset=".8" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>

  <pattern id="p-pedra" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="#e9bd62"/><path d="M0 .5H48M0 12.5H48M12 0V12M36 12V24" stroke="#c48f35" stroke-width="1.5" fill="none"/></pattern>
  <pattern id="p-pedra-int" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="#f5e2b5"/><path d="M0 .5H48M0 12.5H48M12 0V12M36 12V24" stroke="#e3c78a" stroke-width="1.5" fill="none"/></pattern>
  <pattern id="p-pedra-cinza" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#a8a196"/><path d="M0 .5H40M0 10.5H40M10 0V10M30 10V20" stroke="#857e72" stroke-width="1.5" fill="none"/></pattern>
  <pattern id="p-madeira" width="64" height="12" patternUnits="userSpaceOnUse"><rect width="64" height="12" fill="#b5793f"/><path d="M0 11.5H64M24 0V12" stroke="#8a5627" stroke-width="1.5"/></pattern>
  <pattern id="p-madeira-clara" width="64" height="24" patternUnits="userSpaceOnUse"><rect width="64" height="24" fill="#ecd3a5"/><path d="M0 23.5H64M20 0V24M52 0V12" stroke="#d4b47c" stroke-width="1.5"/></pattern>
  <pattern id="p-terra" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#7a4a24"/><circle cx="10" cy="12" r="3" fill="#5e3818"/><circle cx="40" cy="34" r="4" fill="#8f5a2e"/><circle cx="46" cy="8" r="2" fill="#5e3818"/><circle cx="18" cy="48" r="2.5" fill="#8f5a2e"/></pattern>
  <pattern id="p-telha" width="18" height="12" patternUnits="userSpaceOnUse"><rect width="18" height="12" fill="#5b5f9e"/><path d="M0 12 Q4.5 3 9 12 Q13.5 3 18 12" stroke="#3d4078" stroke-width="1.5" fill="none"/></pattern>
  <pattern id="p-grade" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 0V14M0 7H14" stroke="#3a2a1c" stroke-width="3.5"/></pattern>
  <linearGradient id="g-deserto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9c784"/><stop offset=".8" stop-color="#ffe8c2"/></linearGradient>
  <linearGradient id="g-espaco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05071a"/><stop offset="1" stop-color="#1b1f4b"/></linearGradient>
  <linearGradient id="g-terra-planeta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc9f0"/><stop offset=".4" stop-color="#1d6fa5"/><stop offset="1" stop-color="#0b3c5d"/></linearGradient>
  <linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset=".5" stop-color="#ced4da"/><stop offset="1" stop-color="#868e96"/></linearGradient>
  <linearGradient id="g-tela" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4361ee"/><stop offset=".5" stop-color="#7209b7"/><stop offset="1" stop-color="#f72585"/></linearGradient>
  <pattern id="p-favo" width="24" height="41.6" patternUnits="userSpaceOnUse"><rect width="24" height="41.6" fill="#f4a300"/><path d="M12 0 L24 6.9 V20.8 L12 27.7 L0 20.8 V6.9Z M0 20.8 V34.7 L12 41.6 L24 34.7 V20.8" fill="#ffc94d" stroke="#c97c00" stroke-width="2"/></pattern>
  <pattern id="p-metal" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#dee2e6"/><path d="M0 .5H40M.5 0V40" stroke="#adb5bd"/><circle cx="5" cy="5" r="1.6" fill="#adb5bd"/></pattern>
  <pattern id="p-tabua-vermelha" width="20" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="40" fill="#c1121f"/><path d="M.5 0V40" stroke="#8d0b15" stroke-width="2"/></pattern>
  <pattern id="p-concreto" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#adb5bd"/><circle cx="7" cy="9" r="1.5" fill="#868e96"/><circle cx="22" cy="20" r="1.2" fill="#868e96"/></pattern>
  <pattern id="p-arenito" width="60" height="30" patternUnits="userSpaceOnUse"><rect width="60" height="30" fill="#e5b769"/><path d="M0 .5H60M0 15.5H60M20 0V15M50 15V30" stroke="#c39245" stroke-width="1.5"/></pattern>
</defs></svg>`);

/* =========================================================
   CASTELO MEDIEVAL
   ========================================================= */
CENAS.push({
  id: 'castelo',
  nome: 'Castelo Medieval',
  emoji: '🏰',
  cor: '#f4a261',
  categoria: 'Lugar',
  resumo: 'Atravesse a ponte levadiça e descubra como viviam cavaleiros, reis, cozinheiras e até o limpador de fossa.',
  intro: 'Bem-vindo ao castelo! Arraste a lupa mágica pelas paredes para espiar lá dentro. 🔍',

  fundo: `
    <rect width="1200" height="760" fill="url(#g-ceu)"/>
    <circle cx="1100" cy="70" r="58" fill="#ffd93d" opacity=".25"/><circle cx="1100" cy="70" r="40" fill="#ffd93d"/>
    <g class="nuvem">${D.nuvem(170, 95, 1)}${D.nuvem(440, 60, 0.7)}</g>
    <g class="nuvem lenta">${D.nuvem(900, 150, 0.9)}</g>
    <path d="M300 150 q8 -8 16 0 q8 -8 16 0 M350 175 q6 -6 12 0 q6 -6 12 0" stroke="#2b2d42" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M0 500 Q120 430 260 480 T560 470 T880 460 T1200 470 V560 H0Z" fill="#a8dd8a"/>
    <path d="M0 530 Q200 480 420 520 T860 510 T1200 515 V560 H0Z" fill="#7ccb5f"/>`,

  dentro: `
    <!-- terra cortada -->
    <rect x="0" y="558" width="1200" height="202" fill="url(#p-terra)"/>
    <rect x="0" y="558" width="1200" height="202" fill="#000" opacity=".15"/>
    <rect x="0" y="552" width="1200" height="10" fill="#5fb548"/>

    <!-- masmorra -->
    <rect x="165" y="588" width="155" height="132" rx="8" fill="url(#p-pedra-cinza)"/>
    <rect x="165" y="588" width="155" height="132" rx="8" fill="#1b1030" opacity=".35"/>
    <rect x="282" y="556" width="22" height="34" fill="#2a1a10"/>
    <path d="M190 640 q10 18 0 36" stroke="#777" stroke-width="3" fill="none" stroke-dasharray="4 3"/>
    <ellipse cx="282" cy="712" rx="30" ry="8" fill="#e2c76b"/>
    ${D.em(225, 682, '😟', 34)}${D.em(185, 610, '🔥', 18)}

    <!-- poço -->
    <rect x="436" y="558" width="24" height="180" fill="#2b1d12"/>
    <rect x="436" y="716" width="24" height="22" fill="#3a8fd1"/>

    <!-- despensa -->
    <rect x="552" y="586" width="258" height="136" rx="8" fill="url(#p-pedra-int)"/>
    <rect x="552" y="586" width="258" height="136" rx="8" fill="#3b2410" opacity=".25"/>
    <path d="M556 602 H806" stroke="#6b3f17" stroke-width="3"/>
    ${D.em(700, 620, '🍖', 20)}${D.em(735, 620, '🍖', 20)}${D.em(772, 620, '🧄', 18)}
    ${D.barril(582, 694)}${D.barril(622, 694)}${D.barril(602, 650)}
    ${D.saco(662, 702)}${D.saco(692, 706)}
    <rect x="720" y="662" width="80" height="5" fill="#6b3f17"/>
    ${D.em(740, 650, '🧀', 18)}${D.em(776, 650, '🍯', 18)}
    ${D.em(758, 700, '🧑‍🌾', 30)}

    <!-- fossa -->
    <path d="M1120 576 h80 v62 q-40 16 -80 0z" fill="#5a4a1f"/>
    ${D.em(1150, 602, '🪰', 14)}${D.em(1178, 592, '🪰', 12)}

    <!-- CASA DA GUARDA -->
    <rect x="150" y="240" width="180" height="320" fill="url(#p-pedra-int)"/>
    ${D.ameias(150, 222, 180)}
    <rect x="150" y="236" width="180" height="8" fill="url(#p-madeira)"/>
    <rect x="150" y="240" width="14" height="320" fill="url(#p-pedra)"/>
    <rect x="316" y="240" width="14" height="320" fill="url(#p-pedra)"/>
    <rect x="164" y="350" width="152" height="10" fill="url(#p-madeira)"/>
    <rect x="164" y="448" width="152" height="10" fill="url(#p-madeira)"/>
    ${D.em(200, 214, '💂', 28)}
    <!-- sala dos guardas -->
    ${D.janela(240, 262, 16, 28, '#8fd3ff')}
    <rect x="196" y="318" width="80" height="7" fill="#8a5627"/>
    <rect x="202" y="325" width="5" height="25" fill="#6b3f17"/><rect x="266" y="325" width="5" height="25" fill="#6b3f17"/>
    ${D.em(203, 306, '💂', 32)}${D.em(270, 306, '🧔', 30)}${D.em(238, 311, '🎲', 14)}
    <path d="M284 340 h26 l-5 10 h-16z" fill="#555"/>${D.em(297, 330, '🔥', 20)}
    ${D.em(180, 272, '🛡️', 20)}
    <!-- roda do rastrilho -->
    <g transform="translate(220 403)"><circle r="32" fill="none" stroke="#7a4a1f" stroke-width="7"/>
      <path d="M-32 0H32M0 -32V32M-22 -22L22 22M22 -22L-22 22" stroke="#7a4a1f" stroke-width="4"/><circle r="6" fill="#5a3410"/></g>
    <path d="M226 403 L240 458" stroke="#666" stroke-width="3" stroke-dasharray="5 3"/>
    ${D.em(285, 420, '🧑', 30)}
    <!-- passagem do portão -->
    <rect x="164" y="458" width="152" height="102" fill="#7a6648"/>
    <rect x="164" y="540" width="152" height="20" fill="#b8a07a"/>
    ${D.grade(186, 458, 110, 50)}
    ${D.em(285, 528, '🏇', 34)}${D.em(176, 480, '🔥', 14)}

    <!-- PÁTIO -->
    <rect x="330" y="330" width="210" height="230" fill="url(#p-pedra-int)"/>
    <rect x="330" y="330" width="210" height="230" fill="#7a5a2a" opacity=".12"/>
    ${D.ameias(330, 308, 210)}
    <rect x="330" y="324" width="210" height="9" fill="url(#p-madeira)"/>
    ${D.em(430, 300, '💂', 28)}
    <rect x="330" y="546" width="210" height="14" fill="#c9a46a"/>
    <!-- forja -->
    <path d="M332 472 L422 486 L422 494 L332 480Z" fill="#8a5627"/>
    <rect x="336" y="478" width="5" height="70" fill="#6b3f17"/><rect x="414" y="490" width="5" height="58" fill="#6b3f17"/>
    <rect x="344" y="520" width="42" height="28" fill="url(#p-pedra-cinza)"/>
    ${D.em(365, 512, '🔥', 24)}
    <path d="M392 548 v-12 h-6 v-6 h26 v6 h-6 v12z" fill="#3a3a3a"/>
    ${D.em(398, 508, '🧔‍♂️', 26)}
    <!-- poço (boca) -->
    <rect x="428" y="526" width="40" height="30" fill="url(#p-pedra-cinza)" stroke="#6d675c" stroke-width="2"/>
    <rect x="432" y="494" width="4" height="34" fill="#6b3f17"/><rect x="460" y="494" width="4" height="34" fill="#6b3f17"/>
    <path d="M424 498 L448 482 L472 498Z" fill="#a0522d"/>
    <path d="M448 498 V510" stroke="#555" stroke-width="2"/>${D.em(448, 516, '🪣', 13)}
    <!-- estábulo -->
    <path d="M474 486 L542 474 L542 481 L474 493Z" fill="#8a5627"/>
    <rect x="478" y="490" width="4" height="58" fill="#6b3f17"/>
    <ellipse cx="522" cy="546" rx="18" ry="9" fill="#e8c75a"/>
    ${D.em(503, 528, '🐎', 30)}

    <!-- TORRE DE MENAGEM -->
    <rect x="540" y="130" width="280" height="430" fill="url(#p-pedra-int)"/>
    <path d="M528 134 L680 30 L832 134Z" fill="url(#p-telha)"/>
    <path d="M556 128 L680 48 L804 128Z" fill="#6e4a26"/>
    <path d="M600 128 L680 76 L760 128 M680 48 V128" stroke="#4a2f14" stroke-width="5" fill="none"/>
    <rect x="592" y="110" width="26" height="18" fill="#8a5627"/><rect x="734" y="112" width="22" height="16" fill="#8a5627"/>
    <rect x="540" y="130" width="16" height="430" fill="url(#p-pedra)"/>
    <rect x="804" y="130" width="16" height="430" fill="url(#p-pedra)"/>
    <rect x="540" y="126" width="280" height="8" fill="url(#p-madeira)"/>
    <rect x="556" y="236" width="248" height="8" fill="url(#p-madeira)"/>
    <rect x="556" y="336" width="248" height="8" fill="url(#p-madeira)"/>
    <rect x="556" y="466" width="248" height="8" fill="url(#p-madeira)"/>
    ${D.escada(784, 134, 20, 426)}
    <!-- quarto -->
    ${D.janela(640, 148, 20, 34, '#8fd3ff')}
    <rect x="572" y="160" width="6" height="66" fill="#6b3f17"/><rect x="662" y="160" width="6" height="66" fill="#6b3f17"/>
    <rect x="566" y="154" width="108" height="12" rx="3" fill="#8e44ad"/>
    <path d="M578 166 h16 q-6 22 -16 40z" fill="#a569bd"/><path d="M662 166 h-16 q6 22 16 40z" fill="#a569bd"/>
    <rect x="574" y="204" width="92" height="20" rx="4" fill="#c0392b"/><rect x="576" y="199" width="24" height="10" rx="4" fill="#fff"/>
    ${D.em(620, 199, '😴', 22)}${D.em(686, 212, '👸', 28)}
    <rect x="700" y="134" width="7" height="102" fill="url(#p-madeira)"/>
    <!-- banho -->
    <path d="M718 202 h66 l-7 30 h-52z" fill="#a0632d" stroke="#6b3f17" stroke-width="2"/>
    <rect x="718" y="199" width="66" height="7" rx="3" fill="#7ec8e3"/>
    ${D.em(751, 190, '😊', 22)}
    <circle cx="728" cy="190" r="5" fill="#fff" opacity=".8"/><circle cx="774" cy="186" r="6" fill="#fff" opacity=".8"/><circle cx="766" cy="174" r="4" fill="#fff" opacity=".8"/>
    <!-- capela -->
    ${D.janela(615, 250, 28, 46, '#5dade2')}
    <circle cx="615" cy="266" r="6" fill="#f1c40f"/><rect x="604" y="276" width="8" height="16" fill="#e74c3c"/><rect x="618" y="276" width="8" height="16" fill="#27ae60"/>
    <rect x="590" y="304" width="52" height="32" fill="#f4f1e8" stroke="#c9b88f"/><rect x="590" y="304" width="52" height="8" fill="#c0392b"/>
    ${D.em(596, 296, '🕯️', 14)}${D.em(636, 296, '🕯️', 14)}${D.em(664, 318, '🧎', 26)}
    <rect x="680" y="244" width="7" height="92" fill="url(#p-madeira)"/>
    <!-- tesouro -->
    <rect x="696" y="266" width="44" height="4" fill="#6b3f17"/>${D.em(718, 256, '📚', 18)}
    <rect x="746" y="310" width="34" height="24" rx="3" fill="#8a5627" stroke="#5a3410" stroke-width="2"/>
    <rect x="746" y="318" width="34" height="4" fill="#f1c40f"/>
    ${D.em(763, 299, '💰', 20)}${D.em(712, 316, '🧐', 28)}
    <!-- grande salão -->
    <path d="M575 352 h26 v56 l-13 -10 l-13 10z" fill="#c0392b"/><rect x="581" y="362" width="14" height="14" fill="#f1c40f"/>
    <path d="M755 352 h26 v56 l-13 -10 l-13 10z" fill="#2e86c1"/><rect x="761" y="362" width="14" height="14" fill="#f1c40f"/>
    <path d="M680 344 V362" stroke="#555" stroke-width="2"/><path d="M658 364 h44" stroke="#555" stroke-width="3"/>
    ${D.em(662, 356, '🕯️', 11)}${D.em(680, 356, '🕯️', 11)}${D.em(698, 356, '🕯️', 11)}
    ${D.em(650, 410, '🤴', 32)}${D.em(706, 410, '👸', 32)}
    <rect x="600" y="430" width="160" height="7" fill="#fff"/><rect x="600" y="436" width="160" height="6" fill="#8a5627"/>
    <rect x="608" y="442" width="6" height="24" fill="#6b3f17"/><rect x="746" y="442" width="6" height="24" fill="#6b3f17"/>
    ${D.em(620, 422, '🍗', 18)}${D.em(678, 424, '🍷', 14)}${D.em(730, 422, '🥧', 18)}${D.em(752, 423, '🍇', 14)}
    ${D.em(580, 446, '🤹', 30)}${D.em(612, 386, '🎶', 18)}
    <!-- arsenal -->
    <rect x="574" y="530" width="196" height="5" fill="#6b3f17"/>
    ${D.em(598, 506, '⚔️', 28)}${D.em(642, 506, '🛡️', 28)}${D.em(694, 508, '🪓', 24)}${D.em(740, 508, '🏹', 24)}

    <!-- COZINHA -->
    <path d="M814 304 L905 248 L996 304Z" fill="url(#p-telha)"/>
    <rect x="860" y="236" width="30" height="70" fill="url(#p-pedra)"/>
    <rect x="820" y="300" width="170" height="260" fill="url(#p-pedra-int)"/>
    <rect x="976" y="300" width="14" height="260" fill="url(#p-pedra)"/>
    <!-- cisterna -->
    <rect x="836" y="316" width="128" height="46" rx="6" fill="#2d6f99"/>
    <rect x="840" y="326" width="120" height="32" rx="4" fill="#4aa8e0"/>
    <path d="M842 332 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t18 0" stroke="#bfe6ff" fill="none" stroke-width="2"/>
    <rect x="950" y="300" width="6" height="18" fill="#7f8c8d"/>
    <rect x="930" y="362" width="6" height="112" fill="#7f8c8d"/>
    <rect x="820" y="370" width="156" height="8" fill="url(#p-madeira)"/>
    <!-- lareira -->
    <rect x="862" y="378" width="26" height="34" fill="#4a3426"/>
    <path d="M830 470 h94 l-10 -60 h-74z" fill="url(#p-pedra-cinza)"/>
    <rect x="834" y="470" width="86" height="90" fill="#4a3426"/>
    <path d="M876 470 V502" stroke="#333" stroke-width="2"/>
    <path d="M856 504 a20 16 0 0 0 40 0z" fill="#2d2d2d"/><path d="M854 504 h44" stroke="#2d2d2d" stroke-width="3"/>
    ${D.em(876, 540, '🔥', 32)}
    <rect x="928" y="478" width="44" height="5" fill="#6b3f17"/>${D.em(944, 466, '🍞', 18)}${D.em(964, 467, '🥕', 15)}
    ${D.em(950, 522, '👩‍🍳', 34)}
    <rect x="926" y="545" width="46" height="5" fill="#8a5627"/>

    <!-- TORRE DE VIGIA -->
    <path d="M980 174 L1065 52 L1150 174Z" fill="url(#p-telha)"/>
    <rect x="990" y="170" width="150" height="390" fill="url(#p-pedra-int)"/>
    <rect x="990" y="170" width="14" height="390" fill="url(#p-pedra)"/>
    <rect x="1126" y="170" width="14" height="390" fill="url(#p-pedra)"/>
    <rect x="1004" y="280" width="122" height="8" fill="url(#p-madeira)"/>
    <rect x="1004" y="420" width="122" height="8" fill="url(#p-madeira)"/>
    <rect x="1126" y="206" width="14" height="36" fill="#8fd3ff"/>
    ${D.em(1040, 252, '💂', 32)}${D.em(1088, 246, '📯', 22)}${D.em(1110, 262, '🏹', 18)}
    <!-- alojamento -->
    <rect x="1012" y="340" width="70" height="10" fill="#8a5627"/><rect x="1012" y="334" width="70" height="8" rx="3" fill="#2e86c1"/>
    <rect x="1012" y="400" width="70" height="10" fill="#8a5627"/><rect x="1012" y="394" width="70" height="8" rx="3" fill="#27ae60"/>
    <rect x="1014" y="350" width="5" height="60" fill="#6b3f17"/><rect x="1076" y="350" width="5" height="60" fill="#6b3f17"/>
    ${D.em(1032, 326, '😴', 20)}${D.em(1060, 386, '😴', 20)}
    <!-- latrina (garderobe) -->
    <rect x="1126" y="334" width="14" height="42" fill="#3b2a1a"/>
    <rect x="1140" y="328" width="36" height="50" fill="url(#p-pedra-int)" stroke="#b98a3a" stroke-width="2"/>
    <rect x="1144" y="358" width="28" height="6" fill="#8a5627"/><ellipse cx="1158" cy="361" rx="6" ry="2.5" fill="#3b2a1a"/>
    <path d="M1140 378 h36 l-8 10 h-20z" fill="url(#p-pedra)"/>
    <rect x="1152" y="378" width="12" height="200" fill="#6b5233"/>
    <!-- depósito -->
    ${D.em(1030, 540, '🪵', 26)}${D.em(1060, 540, '🪵', 26)}${D.em(1045, 516, '🪵', 26)}${D.em(1102, 532, '🏹', 26)}`,

  fora: `
    <rect x="0" y="558" width="1200" height="202" fill="url(#p-terra)"/>
    <rect x="0" y="552" width="1200" height="10" fill="#5fb548"/>
    <ellipse cx="380" cy="640" rx="22" ry="12" fill="#9e9e9e"/><ellipse cx="900" cy="700" rx="30" ry="14" fill="#8d8d8d"/>
    <ellipse cx="1000" cy="620" rx="16" ry="9" fill="#9e9e9e"/>
    ${D.em(640, 690, '🪱', 22)}${D.em(260, 700, '🦴', 18)}

    <!-- casa da guarda -->
    <rect x="150" y="240" width="180" height="320" fill="url(#p-pedra)"/>
    ${D.ameias(150, 222, 180)}
    ${D.seteira(186, 280)}${D.seteira(294, 280)}${D.janela(240, 296, 22, 34)}${D.seteira(240, 380)}
    <path d="M168 560 V500 Q208 456 248 500 V560Z" fill="#3b2a1a"/>
    <path d="M168 545 V500 Q208 456 248 500 V545Z" fill="url(#p-grade)"/>
    <rect x="150" y="240" width="180" height="320" fill="#000" opacity=".04"/>

    <!-- muralha da frente -->
    <rect x="330" y="330" width="210" height="230" fill="url(#p-pedra)"/>
    ${D.ameias(330, 308, 210)}
    ${D.seteira(380, 380)}${D.seteira(490, 380)}
    <rect x="330" y="330" width="210" height="230" fill="#000" opacity=".07"/>

    <!-- torre de menagem -->
    <rect x="540" y="130" width="280" height="430" fill="url(#p-pedra)"/>
    <path d="M528 134 L680 30 L832 134Z" fill="url(#p-telha)"/>
    <path d="M528 134 L680 30 L832 134" stroke="#3d4078" stroke-width="4" fill="none"/>
    ${D.janela(610, 160, 20, 36)}${D.janela(750, 160, 20, 36)}${D.janela(610, 268, 18, 32)}${D.janela(750, 268, 18, 32)}
    ${D.janela(680, 370, 34, 58)}
    <path d="M575 352 h26 v56 l-13 -10 l-13 10z" fill="#c0392b"/><rect x="581" y="362" width="14" height="14" fill="#f1c40f"/>
    <path d="M755 352 h26 v56 l-13 -10 l-13 10z" fill="#2e86c1"/><rect x="761" y="362" width="14" height="14" fill="#f1c40f"/>
    <path d="M655 560 V505 Q680 478 705 505 V560Z" fill="#7a4a1f" stroke="#5a3410" stroke-width="4"/>
    <circle cx="696" cy="532" r="3" fill="#333"/>
    <rect x="790" y="130" width="30" height="430" fill="#000" opacity=".08"/>

    <!-- cozinha -->
    <path d="M814 304 L905 248 L996 304Z" fill="url(#p-telha)"/>
    <rect x="860" y="236" width="30" height="40" fill="url(#p-pedra)"/>
    <rect x="820" y="300" width="170" height="260" fill="url(#p-pedra)"/>
    ${D.janela(870, 420, 18, 30)}${D.janela(940, 420, 18, 30)}
    <path d="M890 560 V522 Q905 506 920 522 V560Z" fill="#7a4a1f"/>
    <rect x="820" y="300" width="170" height="260" fill="#000" opacity=".06"/>

    <!-- torre de vigia -->
    <path d="M980 174 L1065 52 L1150 174Z" fill="url(#p-telha)"/>
    <rect x="990" y="170" width="150" height="390" fill="url(#p-pedra)"/>
    <rect x="990" y="170" width="150" height="390" fill="url(#g-cilindro)"/>
    ${D.seteira(1065, 208)}${D.seteira(1030, 330)}${D.seteira(1100, 330)}${D.janela(1065, 460, 20, 34)}
    <rect x="1140" y="328" width="36" height="50" fill="url(#p-pedra)"/>
    <path d="M1140 378 h36 l-8 10 h-20z" fill="url(#p-pedra)"/>`,

  frente: `
    <!-- fosso e ponte levadiça -->
    <path d="M0 556 H152 V612 Q76 652 0 614Z" fill="url(#g-agua)"/>
    <path d="M10 580 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#bfe6ff" stroke-width="2" fill="none"/>
    <path class="correntes" d="M152 470 L16 548" stroke="#555" stroke-width="3" stroke-dasharray="6 3"/>
    <g class="ponte"><rect x="12" y="545" width="142" height="11" fill="url(#p-madeira)" stroke="#5a3410" stroke-width="2"/></g>
    <!-- bandeiras -->
    <path d="M300 222 V172" stroke="#5a3410" stroke-width="3"/><path class="bandeira" d="M300 172 l30 8 l-30 8z" fill="#2e86c1"/>
    <path d="M680 32 V4" stroke="#5a3410" stroke-width="3"/><path class="bandeira" d="M680 4 l30 8 l-30 8z" fill="#e63946"/>
    <path d="M1065 54 V20" stroke="#5a3410" stroke-width="3"/><path class="bandeira" d="M1065 20 l30 8 l-30 8z" fill="#f1c40f"/>
    <!-- fumaça da chaminé -->
    <g class="fumaca"><circle cx="875" cy="224" r="10" fill="#ddd"/><circle cx="875" cy="224" r="12" fill="#e8e8e8" style="animation-delay:1s"/><circle cx="875" cy="224" r="14" fill="#f2f2f2" style="animation-delay:2s"/></g>`,

  pontos: [
    { id: 'ponte', x: 70, y: 528, emoji: '🌉', titulo: 'Ponte levadiça e fosso',
      texto: 'Em volta do castelo havia um fosso: uma vala funda cheia de água. Para atravessar, só pela ponte levadiça, que era puxada para cima com correntes em poucos segundos. Aí ninguém entrava!',
      fato: 'O fosso também atrapalhava os inimigos que tentavam cavar túneis por baixo das muralhas. Debaixo da água não dá para cavar!' },
    { id: 'rastrilho', x: 240, y: 488, emoji: '🚧', titulo: 'O rastrilho',
      texto: 'Logo na entrada ficava uma grade enorme de madeira e ferro, com pontas afiadas embaixo. No andar de cima, os soldados giravam uma roda gigante para subir ou baixar a grade e prender os invasores.',
      fato: 'Muitos castelos tinham dois rastrilhos. O inimigo que entrava ficava preso entre eles, como numa armadilha!' },
    { id: 'guardas', x: 240, y: 290, emoji: '💂', titulo: 'Sala dos guardas',
      texto: 'Aqui os guardas descansavam, comiam e jogavam dados enquanto vigiavam a entrada. No frio, se esquentavam perto de um braseiro, uma bacia de metal cheia de carvão em brasa.',
      fato: 'Os guardas trocavam de turno a noite inteira. O castelo nunca dormia!' },
    { id: 'ameias', x: 484, y: 296, emoji: '🏹', titulo: 'Ameias e caminho de ronda',
      texto: 'No alto das muralhas havia um corredor chamado caminho de ronda. As ameias são esses “dentes” de pedra: os soldados se escondiam atrás deles e atiravam flechas pelos vãos.',
      fato: 'As seteiras são janelas fininhas. De dentro dava para mirar, mas de fora era quase impossível acertar uma flecha nelas!' },
    { id: 'forja', x: 368, y: 462, emoji: '⚒️', titulo: 'A forja do ferreiro',
      texto: 'O ferreiro esquentava o ferro no fogo até ficar vermelho e mole, e depois martelava em cima da bigorna. Assim fazia ferraduras, pregos e ferramentas, e consertava espadas e armaduras.',
      fato: 'Uma armadura completa pesava uns 25 quilos — mais ou menos o peso de uma criança de 7 anos!' },
    { id: 'estabulo', x: 520, y: 506, emoji: '🐎', titulo: 'O estábulo',
      texto: 'Os cavalos dos cavaleiros moravam aqui, com muito feno para comer. Um bom cavalo de guerra era caríssimo e muito bem cuidado.',
      fato: 'Os cavalos de guerra eram treinados para não ter medo de barulho, fogo e gritaria.' },
    { id: 'poco', x: 448, y: 640, emoji: '💧', titulo: 'O poço',
      texto: 'Água era o tesouro mais importante do castelo. O poço era bem fundo e ficava dentro das muralhas, para que ninguém de fora conseguisse estragar ou cortar a água.',
      fato: 'Alguns poços de castelo tinham mais de 50 metros de profundidade, a altura de um prédio de uns 17 andares!' },
    { id: 'masmorra', x: 200, y: 640, emoji: '⛓️', titulo: 'A masmorra',
      texto: 'Embaixo da terra, escura e úmida, ficava a prisão do castelo. Algumas celas tinham só um alçapão no teto: o prisioneiro descia por uma corda!',
      fato: 'Esse tipo de cela se chamava “oubliette”, que vem do francês “oublier”: esquecer. Que medo!' },
    { id: 'salao', x: 680, y: 390, emoji: '🍗', titulo: 'O Grande Salão',
      texto: 'O coração do castelo! Aqui todos comiam juntos em mesas compridas. O senhor e a senhora sentavam na mesa principal, enquanto músicos tocavam e o bobo da corte fazia todo mundo rir.',
      fato: 'Quase ninguém usava garfo! As pessoas comiam com faca, colher e com as mãos. Às vezes o prato era uma fatia grossa de pão.' },
    { id: 'capela', x: 568, y: 268, emoji: '🕯️', titulo: 'A capela',
      texto: 'A família do senhor tinha sua própria capela para rezar, com velas e janelas de vidro colorido chamadas vitrais.',
      fato: 'Os vitrais eram feitos com pedacinhos de vidro colorido presos com tiras de chumbo, como um quebra-cabeça de luz.' },
    { id: 'tesouro', x: 760, y: 268, emoji: '💰', titulo: 'Sala do tesouro',
      texto: 'Aqui trabalhava o bailio, que cuidava das contas do castelo. Ele anotava tudo, cobrava os impostos e guardava o dinheiro do senhor num baú bem trancado.',
      fato: 'Muitas vezes os impostos eram pagos com galinhas, ovos, trigo ou queijo, em vez de moedas!' },
    { id: 'quarto', x: 620, y: 140, emoji: '🛏️', titulo: 'O quarto do senhor',
      texto: 'O melhor quarto do castelo era do senhor e da senhora. A cama tinha cortinas grossas em volta, para segurar o calor nas noites geladas.',
      fato: 'Os castelos eram muito frios: as janelas quase nunca tinham vidro, só persianas de madeira.' },
    { id: 'banho', x: 740, y: 152, emoji: '🛁', titulo: 'Hora do banho',
      texto: 'Água era preciosa, então banho de banheira era um luxo. Os criados enchiam uma tina de madeira com baldes de água quente, um por um.',
      fato: 'Às vezes a família inteira usava a mesma água, um depois do outro. Quem ia por último pegava a água mais suja!' },
    { id: 'escada', x: 794, y: 440, emoji: '🌀', titulo: 'A escada em caracol',
      texto: 'As escadas das torres giravam como um caracol, subindo quase sempre no sentido do relógio. Assim, quem defendia lá de cima podia usar a espada na mão direita, e quem subia ficava espremido contra a coluna.',
      fato: 'A escada em caracol ocupa pouco espaço e é fácil de defender: só passa uma pessoa de cada vez.' },
    { id: 'arsenal', x: 668, y: 512, emoji: '⚔️', titulo: 'O arsenal',
      texto: 'Aqui ficavam guardadas as armas: espadas, escudos, machados e arcos. Quando o castelo era atacado, todo mundo corria para cá!',
      fato: 'Cada cavaleiro tinha um brasão — um desenho especial no escudo — para ser reconhecido no meio da confusão.' },
    { id: 'despensa', x: 660, y: 616, emoji: '🧀', titulo: 'A despensa',
      texto: 'Quando um exército cercava o castelo, ninguém podia sair para buscar comida. Por isso guardavam muita coisa aqui: sacos de grãos, barris, queijos e carne salgada, que demora para estragar.',
      fato: 'O sal era tão importante para guardar comida que já foi usado até como pagamento!' },
    { id: 'cisterna', x: 900, y: 318, emoji: '🌧️', titulo: 'A cisterna',
      texto: 'A água da chuva que caía nos telhados escorria por canos até este grande tanque. Depois, outros canos levavam a água para a cozinha.',
      fato: 'É parecida com uma caixa d’água de hoje, só que de pedra e sem torneira!' },
    { id: 'cozinha', x: 840, y: 400, emoji: '👩‍🍳', titulo: 'A cozinha',
      texto: 'Não existia fogão! As cozinheiras assavam carne no espeto em frente à lareira e faziam sopas em caldeirões enormes pendurados sobre o fogo.',
      fato: 'Em dias de banquete podiam servir até pavão assado, enfeitado com as próprias penas!' },
    { id: 'vigia', x: 1065, y: 202, emoji: '👀', titulo: 'A torre de vigia',
      texto: 'Do alto da torre, o vigia enxergava longe. Se visse um exército chegando, tocava a corneta para avisar todo mundo.',
      fato: 'À noite, fogueiras no alto das torres serviam para mandar avisos para outros castelos, como um sinal de luz.' },
    { id: 'latrina', x: 1160, y: 310, emoji: '🚽', titulo: 'O banheiro do castelo',
      texto: 'O banheiro era um buraco num banco de madeira, dentro de uma caixinha pendurada para fora da muralha. Tudo caía lá embaixo, numa fossa… ou direto no fosso! Esse banheiro se chamava “garderobe”.',
      fato: 'As pessoas penduravam roupas perto do garderobe porque achavam que o cheiro forte espantava as traças!' },
  ],

  escondidos: [
    { id: 'rato', x: 300, y: 702, emoji: '🐭', nome: 'Ratinho', achou: 'o ratinho da masmorra', tam: 18 },
    { id: 'gato', x: 722, y: 456, emoji: '🐱', nome: 'Gato', achou: 'o gato debaixo da mesa', tam: 18 },
    { id: 'chave', x: 524, y: 544, emoji: '🗝️', nome: 'Chave', achou: 'a chave perdida no feno', tam: 15 },
    { id: 'coruja', x: 680, y: 104, emoji: '🦉', nome: 'Coruja', achou: 'a coruja do sótão', tam: 18 },
    { id: 'sapo', x: 448, y: 722, emoji: '🐸', nome: 'Sapo', achou: 'o sapo no fundo do poço', tam: 16 },
  ],

  pessoas: [
    { emoji: '🤴', nome: 'O senhor do castelo', texto: 'Era o dono do castelo e das terras em volta. Protegia o povo e, em troca, recebia trabalho e impostos.' },
    { emoji: '👸', nome: 'A senhora do castelo', texto: 'Cuidava da casa e dos criados. Quando o senhor viajava, ela comandava o castelo inteirinho!' },
    { emoji: '🛡️', nome: 'O cavaleiro', texto: 'Lutava a cavalo e protegia o castelo. Começava a treinar ainda criança, como pajem, com uns 7 anos.' },
    { emoji: '🤹', nome: 'O bobo da corte', texto: 'Contava piadas, fazia malabarismos e cantava para divertir todo mundo nos banquetes.' },
    { emoji: '👩‍🍳', nome: 'A cozinheira', texto: 'Preparava comida para dezenas de pessoas todos os dias, sem geladeira e sem fogão.' },
    { emoji: '⚒️', nome: 'O ferreiro', texto: 'Fazia ferraduras e ferramentas e consertava armas e armaduras na forja.' },
    { emoji: '🧑‍🌾', nome: 'Os servos', texto: 'Plantavam e cuidavam das terras do senhor. Em troca, ficavam protegidos pelo castelo.' },
    { emoji: '🪣', nome: 'O limpador de fossa', texto: 'Tinha o trabalho mais fedido do castelo: limpar as fossas dos banheiros. Ufa!' },
  ],

  quiz: [
    { p: 'Para que servia o fosso em volta do castelo?', dica: 'Pense nos inimigos tentando chegar perto das muralhas…', opcoes: ['Para nadar nas férias 🏊', 'Para dificultar a chegada dos inimigos 🛡️', 'Para lavar roupa 👕'], certa: 1,
      explica: 'A água do fosso deixava o castelo muito mais difícil de atacar.' },
    { p: 'Como se chama a grade que descia para fechar a entrada?', dica: 'Olhe o segredo número 2, lá na entrada.', opcoes: ['Rastrilho', 'Escorregador', 'Chaminé'], certa: 0,
      explica: 'O rastrilho era subido e baixado com uma roda gigante.' },
    { p: 'Onde ficava a masmorra?', dica: 'Use a lupa bem embaixo, no chão do castelo.', opcoes: ['No alto da torre', 'Embaixo da terra', 'No jardim'], certa: 1,
      explica: 'A masmorra era escura, úmida e ficava no subsolo.' },
    { p: 'Como as pessoas tomavam banho no castelo?', dica: 'Naquela época não existia chuveiro!', opcoes: ['No chuveiro elétrico 🚿', 'Numa tina de madeira com água de baldes 🪣', 'Numa piscina aquecida'], certa: 1,
      explica: 'Os criados carregavam a água quente balde por balde.' },
    { p: 'De onde vinha a água da cisterna?', dica: 'Ela vinha lá de cima, dos telhados.', opcoes: ['Da chuva que caía no telhado 🌧️', 'De um caminhão-pipa 🚚', 'Do mar 🌊'], certa: 0,
      explica: 'Os canos levavam a água da chuva do telhado até o tanque.' },
  ],

  acao: {
    rotulo: '⛓️ Levantar a ponte',
    executar({ svg, botao, som, lupiDiz }) {
      const erguida = svg.classList.toggle('ponte-erguida');
      som.rangido();
      botao.textContent = erguida ? '⛓️ Baixar a ponte' : '⛓️ Levantar a ponte';
      lupiDiz(erguida ? 'A ponte subiu! Agora nenhum invasor consegue entrar. 🛡️' : 'A ponte desceu. Pode entrar, visitante! 👋');
    },
  },
});

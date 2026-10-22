/* =========================================================
   Conhecendo Por Dentro — o motor do site
   ========================================================= */
(() => {
  'use strict';

  const CENAS = window.CENAS;
  const app = document.getElementById('app');
  const painel = document.getElementById('painel');
  const modal = document.getElementById('modal');
  const R_LENTE = 115;
  const META_QUIZ = 0.7;
  const PERGUNTAS_POR_RODADA = 5;

  /* Cada aventura tem um banco de perguntas: as do arquivo da cena
     mais as extras de js/perguntas/. A cada rodada saem 5 sorteadas. */
  const bancoQuiz = cena => cena.quiz.concat((window.PERGUNTAS || {})[cena.id] || []);
  const tamanhoQuiz = cena => Math.min(PERGUNTAS_POR_RODADA, bancoQuiz(cena).length);

  /* Fases: a primeira já vem aberta; as outras abrem quando
     todas as aventuras da fase anterior forem concluídas. */
  const FASES = [
    { titulo: 'Primeiros passos', ids: ['castelo', 'fazenda', 'carro'] },
    { titulo: 'Rodas e velas', ids: ['navio', 'trem', 'caminhao'] },
    { titulo: 'Bichos e telas', ids: ['colmeia', 'formigueiro', 'tv'] },
    { titulo: 'Máquinas espertas', ids: ['computador', 'guindaste', 'metro'] },
    { titulo: 'Grandes mistérios', ids: ['piramide', 'estudio', 'submarino'] },
    { titulo: 'Rumo ao espaço', ids: ['foguete', 'estacao'] },
  ].map(f => ({ ...f, cenas: f.ids.map(id => CENAS.find(c => c.id === id)).filter(Boolean) }));
  const ORDEM = FASES.flatMap(f => f.cenas);
  const faseDe = cena => FASES.findIndex(f => f.cenas.includes(cena));

  /* ---------- Progresso guardado no navegador ---------- */
  const CHAVE = 'conhecendo-por-dentro';
  const ler = (chave, padrao) => {
    try { const v = localStorage.getItem(chave); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; }
  };
  const gravar = (chave, valor) => {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: segue sem salvar */ }
  };

  let progresso = ler(CHAVE, {});
  const prefs = Object.assign({ som: true }, ler(CHAVE + '-prefs', {}));
  const salvar = () => gravar(CHAVE, progresso);
  const salvarPrefs = () => gravar(CHAVE + '-prefs', prefs);

  function prog(id) {
    if (!progresso[id]) progresso[id] = { vistos: [], achados: [], quiz: 0 };
    return progresso[id];
  }
  const contar = (ids, itens) => itens.filter(i => ids.includes(i.id)).length;

  /* No celular a cena fica pequena demais para procurar objetos, então lá
     a caça aos objetos escondidos é desligada (tablets continuam com ela). */
  const ehCelular = (() => {
    try {
      const toque = matchMedia('(pointer: coarse)').matches;
      return toque && Math.min(screen.width, screen.height) <= 500;
    } catch (e) { return false; }
  })();
  const comCaca = !ehCelular;

  const MEDALHAS = [
    { chave: 'exploracao', emoji: '🔎', nome: 'Exploração', como: 'Descubra todos os segredos' },
    { chave: 'detetive', emoji: '🕵️', nome: 'Detetive', como: 'Ache todos os objetos escondidos' },
    { chave: 'sabetudo', emoji: '🧠', nome: 'Sabe-Tudo', como: 'Acerte todas as perguntas do quiz' },
  ];
  function conquistas(cena) {
    const p = prog(cena.id);
    return {
      exploracao: contar(p.vistos, cena.pontos) === cena.pontos.length,
      detetive: contar(p.achados, cena.escondidos) === cena.escondidos.length,
      sabetudo: p.quiz >= tamanhoQuiz(cena),
    };
  }
  const MEDALHAS_ATIVAS = comCaca ? MEDALHAS : MEDALHAS.filter(m => m.chave !== 'detetive');
  const nEstrelas = cena => { const g = conquistas(cena); return MEDALHAS_ATIVAS.filter(m => g[m.chave]).length; };

  /* Uma aventura está concluída quando quase todos os objetos foram achados
     (pode faltar 1, para a criança não ficar travada)
     e pelo menos 70% do quiz foi acertado. */
  const metaObjetos = cena => (comCaca ? Math.max(cena.escondidos.length - 1, 0) : 0);
  const metaQuiz = cena => Math.ceil(tamanhoQuiz(cena) * META_QUIZ);
  function concluida(cena) {
    const p = prog(cena.id);
    return contar(p.achados, cena.escondidos) >= metaObjetos(cena) && p.quiz >= metaQuiz(cena);
  }
  const faseLiberada = i => i <= 0 || FASES[i - 1].cenas.every(concluida);
  const liberada = cena => faseLiberada(faseDe(cena));
  const fasesLiberadas = () => FASES.filter((f, i) => faseLiberada(i)).length;

  /* ---------- Sons feitos na hora (sem arquivos) ---------- */
  let audio = null;
  function ctxAudio() {
    if (!audio) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      audio = new C();
    }
    if (audio.state === 'suspended') audio.resume();
    return audio;
  }
  function tom(freq, dur = 0.12, tipo = 'sine', vol = 0.12, atraso = 0, freqFim) {
    if (!prefs.som) return;
    const a = ctxAudio(); if (!a) return;
    const t = a.currentTime + atraso;
    const o = a.createOscillator(), g = a.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(freq, t);
    if (freqFim) o.frequency.exponentialRampToValueAtTime(freqFim, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function ruido(dur = 0.5, freq = 800, vol = 0.3, atraso = 0) {
    if (!prefs.som) return;
    const a = ctxAudio(); if (!a) return;
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination);
    s.start(a.currentTime + atraso);
  }
  const som = {
    pop: () => { tom(520, 0.08, 'triangle', 0.12); tom(880, 0.1, 'triangle', 0.1, 0.05); },
    clique: () => tom(700, 0.05, 'square', 0.035),
    tique: () => tom(880, 0.09, 'square', 0.05),
    lupa: () => tom(300, 0.25, 'sine', 0.08, 0, 900),
    acerto: () => [523, 659, 784].forEach((f, i) => tom(f, 0.16, 'triangle', 0.13, i * 0.08)),
    erro: () => { tom(220, 0.18, 'sawtooth', 0.05); tom(170, 0.25, 'sawtooth', 0.05, 0.12); },
    achou: () => [784, 988, 1175, 1568].forEach((f, i) => tom(f, 0.12, 'sine', 0.1, i * 0.06)),
    fanfarra: () => [[523, 0], [523, 0.12], [523, 0.24], [659, 0.36], [784, 0.6], [659, 0.78], [784, 0.9], [1047, 1.05]]
      .forEach(([f, t]) => tom(f, 0.22, 'triangle', 0.12, t)),
    bum: () => { ruido(1.2, 500, 0.5); tom(90, 0.5, 'sine', 0.3, 0, 40); },
    rangido: () => { tom(140, 0.9, 'sawtooth', 0.035, 0, 90); ruido(0.9, 300, 0.12); },
    bolhas: () => { for (let i = 0; i < 9; i++) tom(400 + Math.random() * 600, 0.07, 'sine', 0.06, i * 0.09, 900 + Math.random() * 500); },
    foguete: () => { ruido(4.8, 260, 0.55); tom(60, 4.5, 'sawtooth', 0.04, 0, 30); },
    motor: () => { tom(70, 1.2, 'sawtooth', 0.06, 0, 110); ruido(1, 400, 0.15); },
    sino: () => [1047, 1319].forEach((f, i) => tom(f, 0.5, 'sine', 0.1, i * 0.25)),
    zumbido: () => tom(220, 1.2, 'sawtooth', 0.03, 0, 260),
    desligar: () => tom(400, 0.3, 'sine', 0.08, 0, 120),
  };

  /* ---------- Lupi, o mascote ---------- */
  const lupi = document.getElementById('lupi');
  const balao = lupi.querySelector('.balao');
  let timerLupi;
  function lupiDiz(texto, ms = 7000) {
    balao.textContent = texto;
    lupi.classList.remove('falando'); void lupi.offsetWidth; lupi.classList.add('falando');
    clearTimeout(timerLupi);
    timerLupi = setTimeout(() => lupi.classList.remove('falando'), ms);
  }
  const DICAS = [
    'Dica: arraste a lupa mágica por cima das paredes para ver o que tem dentro! 🔍',
    'Os números são segredos. Clique neles para descobrir coisas incríveis!',
    'Quando terminar de explorar, faça o quiz e ganhe uma medalha! 🏅',
    'Travou numa pergunta do quiz? Peça uma dica para mim! 🔍',
  ];
  let dica = 0;
  lupi.querySelector('.lupi-corpo').addEventListener('click', () => { som.pop(); lupiDiz(DICAS[dica++ % DICAS.length]); });
  balao.addEventListener('click', () => lupi.classList.remove('falando'));

  /* ---------- Botões do topo ---------- */
  const btnSom = document.getElementById('btn-som');
  function pintarPrefs() {
    btnSom.innerHTML = prefs.som ? '🔔 <span>Sons</span>' : '🔕 <span>Sons</span>';
    btnSom.classList.toggle('desligado', !prefs.som);
    btnSom.setAttribute('aria-pressed', prefs.som);
  }
  btnSom.addEventListener('click', () => { prefs.som = !prefs.som; salvarPrefs(); pintarPrefs(); som.pop(); });
  pintarPrefs();

  /* ---------- Janelas (modal), painel e festa ---------- */
  function abrirModal(html, classe = '') {
    modal.innerHTML = `<div class="modal-fundo"></div>
      <div class="modal-caixa ${classe}" role="dialog" aria-modal="true">
        <button class="fechar" aria-label="Fechar">✕</button>
        <div class="modal-conteudo">${html}</div>
      </div>`;
    modal.classList.add('aberto');
    modal.querySelector('.fechar').onclick = fecharModal;
    modal.querySelector('.modal-fundo').onclick = fecharModal;
    return modal.querySelector('.modal-conteudo');
  }
  function fecharModal() {
    modal.classList.remove('aberto');
    modal.innerHTML = '';
  }
  function fecharPainel() {
    painel.classList.remove('aberto');
    if (atual) atual.svg.querySelectorAll('.ponto.atual').forEach(el => el.classList.remove('atual'));
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (modal.classList.contains('aberto')) fecharModal();
    else if (painel.classList.contains('aberto')) fecharPainel();
    else if (atual && atual.expandido) recolher();
  });

  function confete() {
    const c = document.createElement('div');
    c.className = 'confete';
    const cores = ['#ff6b6b', '#ffd93d', '#4cc38a', '#4d96ff', '#845ec2', '#ff9f1c'];
    for (let i = 0; i < 120; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = cores[i % cores.length];
      p.style.animationDuration = 2 + Math.random() * 2 + 's';
      p.style.animationDelay = Math.random() * 0.6 + 's';
      p.style.setProperty('--giro', Math.random() * 360 + 'deg');
      c.appendChild(p);
    }
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4800);
  }

  function ganhar(cena, chave) {
    const m = MEDALHAS.find(x => x.chave === chave);
    confete(); som.fanfarra();
    const c = abrirModal(`<div class="medalha-ganha">
        <div class="medalha-grande" style="--cor:${cena.cor}">${m.emoji}</div>
        <h2>Medalha ${m.nome}!</h2>
        <p>Você conquistou a medalha <b>${m.nome}</b> do ${cena.nome}. Parabéns! 🎉</p>
        <button class="btn grande verde">Oba! 🙌</button>
      </div>`, 'estreita');
    c.querySelector('.btn').onclick = fecharModal;
  }

  const embaralhar = lista => {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const sortear = lista => lista[Math.floor(Math.random() * lista.length)];

  /* ---------- Desenho das cenas ---------- */
  function anelLente(r) {
    return `<circle r="${r}" fill="none" stroke="#fff" stroke-width="10"/>
      <circle r="${r}" fill="none" stroke="#845ec2" stroke-width="5"/>
      <path d="M${-r * 0.62} ${-r * 0.3} A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.25} ${-r * 0.66}" stroke="#fff" stroke-width="7" fill="none" opacity=".8" stroke-linecap="round"/>
      <line x1="${r * 0.74}" y1="${r * 0.74}" x2="${r * 1.28}" y2="${r * 1.28}" stroke="#fff" stroke-width="30" stroke-linecap="round"/>
      <line x1="${r * 0.74}" y1="${r * 0.74}" x2="${r * 1.28}" y2="${r * 1.28}" stroke="#845ec2" stroke-width="22" stroke-linecap="round"/>`;
  }

  function svgCena(cena) {
    const pontos = cena.pontos.map((pt, i) => `
      <g class="ponto ${pt.movel || ''}" data-id="${pt.id}" tabindex="0" role="button" aria-label="Segredo ${i + 1}: ${pt.titulo}">
        <title>${pt.titulo}</title>
        <g transform="translate(${pt.x} ${pt.y})"><circle class="onda" r="17"/><circle class="bola" r="17"/><text class="num">${i + 1}</text></g>
      </g>`).join('');
    const escondidos = !comCaca ? '' : cena.escondidos.map(e =>
      `<g class="${e.movel || ''}"><text class="em escondido" data-id="${e.id}" x="${e.x}" y="${e.y}" font-size="${e.tam || 18}">${e.emoji}</text></g>`).join('');
    return `<svg class="cena-svg" viewBox="0 0 1200 760" role="img" aria-label="${cena.nome} visto por dentro">
      <defs><mask id="lente-${cena.id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="760">
        <rect width="1200" height="760" fill="#fff"/>
        <circle class="furo" cx="600" cy="380" r="${R_LENTE}" fill="url(#g-lente)"/>
      </mask></defs>
      <g class="camada-fundo">${cena.fundo}</g>
      <g class="camada-dentro">${cena.dentro}</g>
      <g class="camada-escondidos">${escondidos}</g>
      <g class="camada-fora">${cena.fora}</g>
      <g class="camada-frente">${cena.frente || ''}</g>
      <g class="lente-anel" transform="translate(600 380)">${anelLente(R_LENTE)}</g>
      <g class="camada-pontos">${pontos}</g>
    </svg>`;
  }

  const svgMini = cena => `<svg viewBox="0 0 1200 760" aria-hidden="true">
    <g>${cena.fundo}</g><g>${cena.dentro}</g><g class="mini-fora">${cena.fora}</g><g>${cena.frente || ''}</g></svg>`;

  function svgHero(cena) {
    const caminho = { values: '330 400;880 300;640 470;330 400', dur: '10s' };
    return `<svg viewBox="0 0 1200 760" aria-hidden="true">
      <defs><mask id="lente-hero" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="760">
        <rect width="1200" height="760" fill="#fff"/>
        <g><animateTransform attributeName="transform" type="translate" values="${caminho.values}" dur="${caminho.dur}" repeatCount="indefinite"/>
          <circle r="150" fill="url(#g-lente)"/></g>
      </mask></defs>
      <g>${cena.fundo}</g><g>${cena.dentro}</g><g mask="url(#lente-hero)">${cena.fora}</g><g>${cena.frente || ''}</g>
      <g><animateTransform attributeName="transform" type="translate" values="${caminho.values}" dur="${caminho.dur}" repeatCount="indefinite"/>${anelLente(150)}</g>
    </svg>`;
  }

  /* ---------- Página inicial ---------- */
  function cartao(cena) {
    const p = prog(cena.id), n = nEstrelas(cena);
    const aberta = liberada(cena), feita = concluida(cena);
    return `<a class="cartao ${aberta ? '' : 'trancado'}" href="#/lugar/${cena.id}" style="--cor:${cena.cor}">
      <div class="cartao-mini">${svgMini(cena)}${aberta ? '' : '<span class="cadeado">🔒</span>'}
        ${feita ? '<span class="selo-feito">✅ Concluída</span>' : ''}</div>
      <div class="cartao-info">
        <span class="etiqueta">${cena.categoria}</span>
        <h3>${cena.emoji} ${cena.nome}</h3>
        <p>${aberta ? cena.resumo : 'Trancada! Conclua as aventuras da fase anterior para abrir.'}</p>
        <div class="cartao-rodape">
          <span class="estrelas" aria-label="${n} de ${MEDALHAS_ATIVAS.length} medalhas">${'★'.repeat(n)}<i>${'★'.repeat(MEDALHAS_ATIVAS.length - n)}</i></span>
          <span>${contar(p.vistos, cena.pontos)}/${cena.pontos.length} segredos</span>
        </div>
      </div></a>`;
  }

  /* Lista do que falta para concluir uma aventura */
  function missoes(cena) {
    const p = prog(cena.id);
    const ach = contar(p.achados, cena.escondidos), tot = cena.escondidos.length;
    const okAch = ach >= metaObjetos(cena), okQuiz = p.quiz >= metaQuiz(cena);
    return `<ul class="missoes">
      ${!comCaca ? '' : `<li class="${okAch ? 'ok' : ''}">${okAch ? '✅' : '⬜'} Achar pelo menos ${metaObjetos(cena)} dos ${tot} objetos escondidos <b>(${ach}/${tot})</b></li>`}
      <li class="${okQuiz ? 'ok' : ''}">${okQuiz ? '✅' : '⬜'} Acertar ${metaQuiz(cena)} de ${tamanhoQuiz(cena)} no quiz <b>(melhor: ${p.quiz})</b></li>
    </ul>`;
  }

  const proximaAberta = () => ORDEM.find(c => liberada(c) && !concluida(c)) || ORDEM[0];

  function inicio() {
    atual = null;
    document.title = 'Conhecendo Por Dentro';
    const total = ORDEM.length * MEDALHAS_ATIVAS.length;
    const ganhas = ORDEM.reduce((s, c) => s + nEstrelas(c), 0);
    const seguinte = proximaAberta();
    const comecou = ORDEM.some(c => prog(c.id).vistos.length);
    const castelo = CENAS.find(c => c.id === 'castelo');
    app.innerHTML = `
      <section class="hero">
        <div class="hero-texto">
          <span class="selo">🔍 Uma aventura de descobertas</span>
          <h1>Conhecendo <span>Por Dentro</span></h1>
          <p>Pegue sua <b>lupa mágica</b> e espie o que existe dentro de castelos, fazendas, foguetes, colmeias, computadores e muito mais. ${comCaca ? 'Ache os objetos escondidos, acerte' : 'Descubra os segredos, acerte'} o quiz e libere novas fases!</p>
          <div class="hero-botoes">
            <a class="btn grande" href="#/lugar/${seguinte.id}">${seguinte.emoji} ${comecou ? 'Continuar' : 'Começar'}: ${seguinte.nome}</a>
            <button class="btn grande amarelo" id="ver-todos">🗺️ Ver o mapa de fases</button>
          </div>
        </div>
        <div class="hero-palco">${svgHero(castelo)}</div>
      </section>

      <h2 class="titulo-secao" id="aventuras">🗺️ Mapa de fases <small>${fasesLiberadas()} de ${FASES.length} fases abertas</small></h2>
      <p class="regra">🔓 Para abrir a próxima fase, conclua todas as aventuras da fase atual: ${comCaca ? '<b>ache os objetos escondidos (pode faltar 1)</b> e ' : ''}<b>acerte pelo menos 70% do quiz</b>.</p>
      ${FASES.map((f, i) => {
        const aberta = faseLiberada(i);
        const feitas = f.cenas.filter(concluida).length;
        return `<section class="fase ${aberta ? '' : 'fase-trancada'}">
          <div class="fase-cabeca">
            <span class="fase-num">${aberta ? i + 1 : '🔒'}</span>
            <div><h3>Fase ${i + 1} · ${f.titulo}</h3>
              <small>${aberta ? `${feitas} de ${f.cenas.length} aventuras concluídas` : `Conclua a Fase ${i} para abrir`}</small></div>
          </div>
          <div class="grade-cartoes">${f.cenas.map(cartao).join('')}</div>
        </section>`;
      }).join('')}

      <h2 class="titulo-secao">🏅 Minhas medalhas <small>${ganhas} de ${total}</small></h2>
      <div class="grade-medalhas">${ORDEM.map(c => {
        const g = conquistas(c);
        return `<div class="medalhas-cena" style="--cor:${c.cor}">
          <h4>${c.emoji} ${c.nome}</h4>
          <div class="medalhas-linha">${MEDALHAS_ATIVAS.map(m => `
            <div class="medalha ${g[m.chave] ? 'ganha' : ''}" title="${m.como}">
              <span>${g[m.chave] ? m.emoji : '🔒'}</span><small>${g[m.chave] ? m.nome : m.como}</small>
            </div>`).join('')}</div>
        </div>`;
      }).join('')}</div>
      <p class="recomecar"><button class="btn pequeno fantasma" id="recomecar">🔄 Apagar meu progresso</button></p>`;

    document.getElementById('ver-todos').onclick = () => document.getElementById('aventuras').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('recomecar').onclick = () => {
      if (!confirm('Apagar todas as medalhas e começar do zero?')) return;
      progresso = {}; salvar(); inicio();
    };
    lupiDiz('Oi! Eu sou o Lupi, sua lupa mágica. Escolha um lugar e vamos descobrir o que tem lá dentro! 👋');
  }

  /* ---------- Página de uma cena ---------- */
  let atual = null;

  function abrirCena(id) {
    const cena = CENAS.find(c => c.id === id);
    if (!liberada(cena)) return telaTrancada(cena);
    const p = prog(cena.id);
    const idx = ORDEM.indexOf(cena);
    const prox = ORDEM[idx + 1];
    document.title = `${cena.nome} · Conhecendo Por Dentro`;
    app.innerHTML = `
      <section class="cena" style="--cor:${cena.cor}">
        <div class="cena-topo">
          <a class="btn voltar" href="#/">⬅ <span>Mapa</span></a>
          <h1>${cena.emoji} ${cena.nome}</h1>
          <div class="modos" role="group" aria-label="Como olhar">
            <button class="modo" data-modo="fechado">🏠 <span>De fora</span></button>
            <button class="modo" data-modo="lupa">🔍 <span>Lupa</span></button>
            <button class="modo" data-modo="aberto">🪄 <span>Abrir tudo</span></button>
          </div>
          ${prox
            ? `<button class="btn verde btn-seguinte" id="btn-seguinte">${liberada(prox) ? '' : '🔒 '}<span>Próxima:</span> ${prox.emoji} ➜</button>`
            : '<a class="btn verde btn-seguinte" href="#/">🏁 <span>Fim! Ver mapa</span></a>'}
        </div>
        <div class="palco" data-modo="lupa">${svgCena(cena)}
          <button class="btn-expandir" type="button" aria-label="Ver em tela cheia">⛶ <span>Tela cheia</span></button>
          <div class="palco-barra">
            <button class="btn-recolher" type="button" aria-label="Sair da tela cheia">✕</button>
            <div class="modos" role="group" aria-label="Como olhar">
              <button class="modo" data-modo="fechado" aria-label="De fora">🏠</button>
              <button class="modo" data-modo="lupa" aria-label="Lupa">🔍</button>
              <button class="modo" data-modo="aberto" aria-label="Abrir tudo">🪄</button>
            </div>
            <button class="btn-barra btn-segredo" type="button" aria-label="Me mostre um segredo">✨</button>
          </div>
        </div>
        <div class="cena-baixo">
          <div class="caixa">
            <div class="caixa-titulo">🔎 Segredos descobertos <b class="cont-segredos"></b></div>
            <div class="barra"><div class="barra-cheia"></div></div>
            <button class="btn pequeno" id="btn-proximo">✨ Me mostre um segredo</button>
            <div class="caixa-titulo">🎯 Para concluir</div>
            <div class="lista-missoes"></div>
          </div>
          ${comCaca ? `<div class="caixa">
            <div class="caixa-titulo">🕵️ Objetos escondidos <b class="cont-achados"></b></div>
            <div class="caca-lista"></div>
          </div>` : ''}
          <div class="caixa atividades">
            ${cena.acao ? `<button class="btn acao" id="btn-acao">${cena.acao.rotulo}</button>` : ''}
            <button class="btn roxo" id="btn-pessoas">👥 Quem vive aqui?</button>
            <button class="btn amarelo" id="btn-quiz">❓ Fazer o quiz</button>
          </div>
        </div>
      </section>`;

    const palco = app.querySelector('.palco');
    const svg = palco.querySelector('svg');
    const elPontos = {};
    svg.querySelectorAll('.ponto').forEach(el => { elPontos[el.dataset.id] = el; });
    atual = {
      cena, palco, svg, elPontos,
      modo: 'lupa', lente: { x: 600, y: 380 }, desloc: {}, avisouPerto: false, timerMascara: null, raio: R_LENTE, expandido: false,
      furo: svg.querySelector('.furo'), anel: svg.querySelector('.lente-anel'), fora: svg.querySelector('.camada-fora'),
    };
    p.vistos.forEach(pid => elPontos[pid] && elPontos[pid].classList.add('visto'));
    p.achados.forEach(eid => { const el = svg.querySelector(`.escondido[data-id="${eid}"]`); if (el) el.classList.add('achado'); });

    app.querySelectorAll('.modo').forEach(b => b.addEventListener('click', () => { som.clique(); setModo(b.dataset.modo); }));

    svg.addEventListener('pointermove', e => {
      if (atual.modo !== 'lupa') return;
      if (e.pointerType === 'mouse' || e.buttons) { const q = alvoLente(e); moverLente(q.x, q.y); }
    });
    svg.addEventListener('pointerdown', e => {
      if (e.target.closest('.ponto, .escondido.visivel')) return;
      if (e.pointerType !== 'mouse') { try { svg.setPointerCapture(e.pointerId); } catch (erro) { /* segue sem captura */ } }
      const q = alvoLente(e);
      if (atual.modo === 'fechado') {
        setModo('lupa'); som.lupa();
        lupiDiz('Olha a lupa mágica! Arraste por cima para espiar lá dentro. 🔍');
      }
      if (atual.modo === 'lupa') moverLente(q.x, q.y);
    });
    svg.addEventListener('click', e => {
      const pt = e.target.closest('.ponto');
      if (pt) return abrirPonto(pt.dataset.id);
      const es = e.target.closest('.escondido');
      if (es) tentarAchar(es.dataset.id);
    });
    svg.addEventListener('keydown', e => {
      const pt = e.target.closest('.ponto');
      if (pt && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirPonto(pt.dataset.id); }
    });

    app.querySelector('#btn-proximo').onclick = () => irParaProximo(-1);
    palco.querySelector('.btn-expandir').onclick = expandir;
    palco.querySelector('.btn-recolher').onclick = recolher;
    palco.querySelector('.btn-segredo').onclick = () => irParaProximo(-1);
    app.querySelector('#btn-quiz').onclick = () => { som.pop(); abrirQuiz(cena); };
    app.querySelector('#btn-pessoas').onclick = () => { som.pop(); abrirPessoas(cena); };
    if (cena.acao) {
      const botao = app.querySelector('#btn-acao');
      const ctx = {
        svg, palco, botao, som, lupiDiz,
        deslocar: (grupo, dy) => { atual.desloc[grupo] = dy; atualizarVisiveis(); },
      };
      botao.onclick = () => (cena.acao.executar ? cena.acao.executar(ctx) : alternarMaquina(cena.acao, ctx));
    }
    const btnSeguinte = app.querySelector('#btn-seguinte');
    if (btnSeguinte && prox) btnSeguinte.onclick = () => irPara(prox);

    setModo('lupa');
    moverLente(600, 380);
    ajustarRaio();
    atualizarProgresso();
    lupiDiz(innerWidth < 760 ? `${cena.intro} Toque em ⛶ para ver bem grande!` : cena.intro);
  }

  /* Ação padrão das máquinas novas: liga e desliga (classe "ligado" no desenho) */
  function alternarMaquina(acao, { svg, botao, lupiDiz }) {
    const ligado = svg.classList.toggle('ligado');
    botao.textContent = ligado ? acao.rotuloLigado : acao.rotulo;
    if (ligado) (som[acao.som] || som.pop)(); else som.desligar();
    lupiDiz(ligado ? acao.falaLigar : acao.falaDesligar);
  }

  function irPara(cena) {
    if (liberada(cena)) { location.hash = `#/lugar/${cena.id}`; return; }
    som.erro();
    const anterior = FASES[faseDe(cena) - 1];
    const c = abrirModal(`<div class="trancada-caixa">
        <div class="cadeado-grande">🔒</div>
        <h2>${cena.emoji} ${cena.nome} ainda está trancada!</h2>
        <p>Para abrir, conclua todas as aventuras da fase <b>${anterior.titulo}</b>:</p>
        ${anterior.cenas.map(c2 => `<div class="trancada-item ${concluida(c2) ? 'ok' : ''}">
          <a href="#/lugar/${c2.id}"><b>${concluida(c2) ? '✅' : '👉'} ${c2.emoji} ${c2.nome}</b></a>${concluida(c2) ? '' : missoes(c2)}</div>`).join('')}
        <button class="btn verde">Entendi! 👍</button>
      </div>`, 'estreita');
    c.querySelector('.btn').onclick = fecharModal;
    c.querySelectorAll('a').forEach(a => a.addEventListener('click', fecharModal));
    lupiDiz('Essa aventura ainda está trancada. Vamos terminar as missões que faltam? 💪');
  }

  function telaTrancada(cena) {
    atual = null;
    const anterior = FASES[faseDe(cena) - 1];
    app.innerHTML = `<section class="tela-trancada" style="--cor:${cena.cor}">
      <div class="cadeado-grande">🔒</div>
      <h1>${cena.emoji} ${cena.nome}</h1>
      <p>Esta aventura abre quando você concluir todas as aventuras da fase <b>${anterior.titulo}</b>.</p>
      <div class="trancada-lista">${anterior.cenas.map(c2 => `<a class="trancada-item ${concluida(c2) ? 'ok' : ''}" href="#/lugar/${c2.id}">
        <b>${concluida(c2) ? '✅' : '👉'} ${c2.emoji} ${c2.nome}</b>${concluida(c2) ? '<small>Concluída!</small>' : missoes(c2)}</a>`).join('')}</div>
      <a class="btn grande" href="#/">🗺️ Voltar ao mapa</a>
    </section>`;
    lupiDiz('Ops, essa ainda está trancada! Clique numa aventura da lista para continuar. 🔑');
  }

  /* Confere se a aventura acabou de ser concluída e se abriu fase nova */
  function verificarConclusao(cena, fasesAntes) {
    if (!concluida(cena)) return false;
    const novas = fasesLiberadas() > fasesAntes;
    const prox = ORDEM[ORDEM.indexOf(cena) + 1];
    const btnSeguinte = app.querySelector('#btn-seguinte');
    if (btnSeguinte && prox && liberada(prox)) btnSeguinte.innerHTML = `<span>Próxima:</span> ${prox.emoji} ➜`;
    confete(); som.fanfarra();
    const c = abrirModal(`<div class="medalha-ganha">
        <div class="medalha-grande" style="--cor:${cena.cor}">${novas ? '🔓' : '🏁'}</div>
        <h2>${novas ? `Fase ${fasesLiberadas()} liberada!` : 'Aventura concluída!'}</h2>
        <p>${comCaca ? 'Você achou os objetos escondidos e mandou bem' : 'Você mandou bem'} no quiz do <b>${cena.nome}</b>. ${novas ? 'Novas aventuras te esperam!' : ''}</p>
        <div class="quiz-fim-botoes">
          ${prox && liberada(prox) ? `<button class="btn grande verde" data-a="prox">${prox.emoji} Ir para ${prox.nome} ➜</button>` : ''}
          <button class="btn grande amarelo" data-a="mapa">🗺️ Ver o mapa</button>
        </div></div>`, 'estreita');
    const bProx = c.querySelector('[data-a="prox"]');
    if (bProx) bProx.onclick = () => { fecharModal(); irPara(prox); };
    c.querySelector('[data-a="mapa"]').onclick = () => { fecharModal(); location.hash = '#/'; };
    return true;
  }

  function coordenadas(e) {
    const pt = atual.svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(atual.svg.getScreenCTM().inverse());
    return { x: q.x, y: q.y };
  }

  /* No toque, a criança segura a lupa pelo cabo: o vidro fica acima e à
     esquerda do dedo, para o dedo não tapar o que a lupa mostra. Perto das
     bordas de baixo e da direita o desvio diminui, para dar para ver tudo. */
  function alvoLente(e) {
    const q = coordenadas(e);
    if (e.pointerType === 'mouse') return q;
    const d = atual.raio * 1.05;
    const desvio = (v, limite) => v - d * Math.max(0, Math.min(1, (limite - v) / d));
    return { x: desvio(q.x, 1200), y: desvio(q.y, 760) };
  }

  /* A lupa fica maior em telas pequenas, para continuar fácil de usar. */
  function ajustarRaio() {
    if (!atual) return;
    const m = atual.svg.getScreenCTM();
    if (!m) return;
    const escala = Math.hypot(m.a, m.b);
    const raio = Math.round(Math.min(190, Math.max(R_LENTE, 70 / escala)));
    if (raio === atual.raio) return;
    atual.raio = raio;
    atual.furo.setAttribute('r', raio);
    atual.anel.innerHTML = anelLente(raio);
    atualizarVisiveis();
  }

  /* ---------- Tela cheia (e deitada no celular) ---------- */
  let telaCheiaReal = false;
  function ajustarGiro() {
    if (atual) atual.palco.classList.toggle('girado', atual.expandido && innerHeight > innerWidth);
  }
  function expandir() {
    const a = atual;
    if (!a || a.expandido) return;
    a.expandido = true;
    document.body.classList.add('tela-cheia');
    a.palco.classList.add('expandido');
    a.palco.append(painel, modal, lupi);
    ajustarGiro();
    som.lupa();
    const raiz = document.documentElement;
    if (raiz.requestFullscreen) {
      raiz.requestFullscreen({ navigationUI: 'hide' }).then(() => {
        telaCheiaReal = true;
        if (screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape').catch(() => {});
      }).catch(() => {});
    }
    setTimeout(ajustarRaio, 80);
  }
  function recolher() {
    const a = atual;
    if (!a || !a.expandido) return;
    a.expandido = false;
    document.body.classList.remove('tela-cheia');
    a.palco.classList.remove('expandido', 'girado');
    document.body.append(painel, modal, lupi);
    if (telaCheiaReal && document.fullscreenElement && document.exitFullscreen) {
      telaCheiaReal = false;
      document.exitFullscreen().catch(() => {});
    }
    telaCheiaReal = false;
    setTimeout(ajustarRaio, 80);
  }
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && telaCheiaReal) { telaCheiaReal = false; recolher(); }
  });
  window.addEventListener('resize', () => { ajustarGiro(); ajustarRaio(); });

  function setModo(m) {
    const a = atual;
    a.modo = m;
    a.palco.dataset.modo = m;
    clearTimeout(a.timerMascara);
    if (m === 'lupa') a.fora.setAttribute('mask', `url(#lente-${a.cena.id})`);
    else if (m === 'aberto') a.timerMascara = setTimeout(() => a.fora.removeAttribute('mask'), 700);
    else a.fora.removeAttribute('mask');
    app.querySelectorAll('.modo').forEach(b => b.classList.toggle('ativo', b.dataset.modo === m));
    if (m === 'aberto') som.lupa();
    atualizarVisiveis();
  }

  function moverLente(x, y) {
    const a = atual;
    a.lente = { x, y };
    a.furo.setAttribute('cx', x);
    a.furo.setAttribute('cy', y);
    a.anel.setAttribute('transform', `translate(${x} ${y})`);
    atualizarVisiveis();
  }

  function animarLente(x, y) {
    const x0 = atual.lente.x, y0 = atual.lente.y, t0 = performance.now(), dur = 500;
    const passo = t => {
      if (!atual) return;
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      moverLente(x0 + (x - x0) * e, y0 + (y - y0) * e);
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }

  const posicao = item => ({ x: item.x, y: item.y + ((item.movel && atual.desloc[item.movel]) || 0) });
  const naLente = (item, folga = 0) => {
    const q = posicao(item);
    return Math.hypot(q.x - atual.lente.x, q.y - atual.lente.y) < atual.raio + folga;
  };
  const estaVisivel = item => atual.modo === 'aberto' || (atual.modo === 'lupa' && naLente(item));

  function atualizarVisiveis() {
    const a = atual;
    let algum = false;
    a.cena.pontos.forEach(pt => {
      const perto = naLente(pt, 8);
      if (perto) algum = true;
      a.elPontos[pt.id].classList.toggle('perto', perto);
    });
    a.cena.escondidos.forEach(es => {
      const el = a.svg.querySelector(`.escondido[data-id="${es.id}"]`);
      if (el) el.classList.toggle('visivel', estaVisivel(es));
    });
    if (a.modo === 'lupa' && algum && !a.avisouPerto) {
      a.avisouPerto = true;
      lupiDiz('Achou um segredo! Clique no número para descobrir. 👆');
    }
  }

  function abrirPonto(id) {
    const a = atual, cena = a.cena;
    const i = cena.pontos.findIndex(x => x.id === id);
    const pt = cena.pontos[i];
    const p = prog(cena.id);
    const novo = !p.vistos.includes(id);
    if (novo) { p.vistos.push(id); salvar(); }
    a.svg.querySelectorAll('.ponto.atual').forEach(el => el.classList.remove('atual'));
    a.elPontos[id].classList.add('visto', 'atual');
    som.pop();

    painel.style.setProperty('--cor', cena.cor);
    painel.innerHTML = `
      <button class="fechar" aria-label="Fechar">✕</button>
      <div class="painel-cabeca">
        <div class="painel-emoji">${pt.emoji}</div>
        <div><div class="painel-num">Segredo ${i + 1} de ${cena.pontos.length}</div><h2>${pt.titulo}</h2></div>
      </div>
      <p class="painel-texto">${pt.texto}</p>
      <div class="sabia"><b>💡 Você sabia?</b><p>${pt.fato}</p></div>
      <div class="painel-botoes">
        <button class="btn pequeno verde proximo">Próximo ➜</button>
      </div>`;
    painel.classList.remove('aberto'); void painel.offsetWidth; painel.classList.add('aberto');
    painel.scrollTop = 0;
    painel.querySelector('.fechar').onclick = fecharPainel;
    painel.querySelector('.proximo').onclick = () => irParaProximo(i);
    atualizarProgresso();
    if (novo && contar(p.vistos, cena.pontos) === cena.pontos.length) setTimeout(() => ganhar(cena, 'exploracao'), 700);
  }

  function irParaProximo(i) {
    const cena = atual.cena, p = prog(cena.id), n = cena.pontos.length;
    let alvo = null;
    for (let k = 1; k <= n; k++) {
      const pt = cena.pontos[(i + k + n) % n];
      if (!p.vistos.includes(pt.id)) { alvo = pt; break; }
    }
    if (!alvo) alvo = cena.pontos[(i + 1 + n) % n];
    if (atual.modo === 'fechado') setModo('lupa');
    if (atual.modo === 'lupa') {
      const q = posicao(alvo);
      animarLente(q.x, q.y);
      setTimeout(() => atual && atual.cena === cena && abrirPonto(alvo.id), 520);
    } else {
      abrirPonto(alvo.id);
    }
  }

  function tentarAchar(id) {
    const a = atual, cena = a.cena;
    const item = cena.escondidos.find(e => e.id === id);
    if (!item || !estaVisivel(item)) return;
    const p = prog(cena.id);
    if (p.achados.includes(id)) return;
    const fasesAntes = fasesLiberadas();
    const jaConcluida = concluida(cena);
    p.achados.push(id); salvar();
    a.svg.querySelector(`.escondido[data-id="${id}"]`).classList.add('achado');
    som.achou();
    brilho(posicao(item));
    lupiDiz(`Uau! Você achou ${item.achou}! ${item.emoji}`);
    atualizarProgresso();
    const todos = contar(p.achados, cena.escondidos) === cena.escondidos.length;
    if (!jaConcluida && concluida(cena)) setTimeout(() => verificarConclusao(cena, fasesAntes), 900);
    else if (todos) setTimeout(() => ganhar(cena, 'detetive'), 900);
  }

  function brilho({ x, y }) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = `<g transform="translate(${x} ${y})"><text class="em brilho" font-size="60">✨</text></g>`;
    atual.svg.querySelector('.camada-pontos').appendChild(g);
    setTimeout(() => g.remove(), 1000);
  }

  function atualizarProgresso() {
    const cena = atual.cena, p = prog(cena.id);
    const v = contar(p.vistos, cena.pontos), t = cena.pontos.length;
    app.querySelector('.cont-segredos').textContent = `${v} de ${t}`;
    app.querySelector('.barra-cheia').style.width = (v / t * 100) + '%';
    app.querySelector('.lista-missoes').innerHTML = missoes(cena);
    if (!comCaca) return;
    app.querySelector('.cont-achados').textContent = `${contar(p.achados, cena.escondidos)} de ${cena.escondidos.length}`;
    app.querySelector('.caca-lista').innerHTML = cena.escondidos.map(e => {
      const ok = p.achados.includes(e.id);
      return `<span class="caca-item ${ok ? 'ok' : ''}" title="${ok ? 'Achou!' : 'Procure: ' + e.nome}">
        <span class="caca-emoji">${e.emoji}</span><small>${e.nome}</small></span>`;
    }).join('');
  }

  /* ---------- Quem vive aqui? ---------- */
  function abrirPessoas(cena) {
    const c = abrirModal(`<h2 class="modal-titulo">👥 Quem vive aqui?</h2>
      <p class="modal-sub">Clique em cada um para dar um oi!</p>
      <div class="pessoas">${cena.pessoas.map((x, i) => `
        <button class="pessoa" data-i="${i}" style="--cor:${cena.cor}">
          <span class="pessoa-emoji">${x.emoji}</span><b>${x.nome}</b><small>${x.texto}</small>
        </button>`).join('')}</div>`, 'larga');
    c.querySelectorAll('.pessoa').forEach(b => b.onclick = () => {
      const x = cena.pessoas[+b.dataset.i];
      som.pop();
      b.classList.remove('pula'); void b.offsetWidth; b.classList.add('pula');
    });
  }

  /* ---------- Quiz ---------- */
  /* Sorteia as perguntas da rodada, dando preferência às que não
     apareceram na rodada anterior. */
  function sortearPerguntas(cena) {
    const p = prog(cena.id);
    const ultimas = p.ultimas || [];
    const banco = embaralhar(bancoQuiz(cena));
    const novas = banco.filter(q => !ultimas.includes(q.p));
    const repetidas = banco.filter(q => ultimas.includes(q.p));
    const rodada = novas.concat(repetidas).slice(0, tamanhoQuiz(cena));
    p.ultimas = rodada.map(q => q.p);
    salvar();
    return rodada;
  }

  function abrirQuiz(cena) {
    let qs = sortearPerguntas(cena);
    let i = 0, acertos = 0;
    const c = abrirModal('', 'quiz');
    const cores = ['azul', 'coral', 'verde', 'roxo'];

    function mostrar() {
      const q = qs[i];
      const ops = embaralhar(q.opcoes.map((t, k) => ({ t, k })));
      c.innerHTML = `
        <div class="quiz-topo"><span>Pergunta ${i + 1} de ${qs.length}</span><span>${'⭐'.repeat(acertos)}</span></div>
        <div class="quiz-barra"><div style="width:${(i / qs.length) * 100}%"></div></div>
        <h2 class="quiz-pergunta">${q.p}</h2>
        <div class="quiz-opcoes">${ops.map((o, j) => `<button class="opcao ${cores[j % cores.length]}" data-k="${o.k}">${o.t}</button>`).join('')}</div>
        <div class="quiz-dica">
          <button class="btn pequeno roxo pedir-dica">🔍 Dica do Lupi</button>
          <div class="dica-balao" aria-live="polite" hidden></div>
        </div>
        <div class="quiz-retorno" aria-live="polite"></div>`;
      c.querySelector('.pedir-dica').onclick = () => darDica(q);
      c.querySelectorAll('.opcao').forEach(b => { b.onclick = () => responder(q, +b.dataset.k, b); });
    }

    /* A lupa ajuda: dá uma pista e risca uma resposta errada por vez */
    function darDica(q) {
      const balaoDica = c.querySelector('.dica-balao');
      const erradas = [...c.querySelectorAll('.opcao:not(.eliminada)')].filter(b => +b.dataset.k !== q.certa);
      let texto;
      if (erradas.length > 1) {
        const tirar = sortear(erradas);
        tirar.classList.add('eliminada');
        tirar.disabled = true;
        const nome = q.opcoes[+tirar.dataset.k];
        texto = !balaoDica.dataset.usou && q.dica
          ? `${q.dica} E olhei com a lupa: não é “${nome}”.`
          : `Olhei com a lupa: com certeza não é “${nome}”!`;
      } else {
        texto = q.dica && !balaoDica.dataset.usou ? q.dica : 'Agora só sobrou uma escolha difícil. Você consegue! 💪';
        c.querySelector('.pedir-dica').disabled = true;
      }
      balaoDica.dataset.usou = '1';
      balaoDica.hidden = false;
      balaoDica.innerHTML = `<span class="mini-lupi">🔍</span> ${texto}`;
      som.lupa();
    }

    function responder(q, k, botao) {
      c.querySelector('.pedir-dica').disabled = true;
      c.querySelectorAll('.opcao').forEach(b => {
        b.disabled = true;
        b.classList.add(+b.dataset.k === q.certa ? 'certa' : 'apagada');
      });
      const certo = k === q.certa;
      if (certo) { acertos++; som.acerto(); } else { botao.classList.add('errada'); som.erro(); }
      const ret = c.querySelector('.quiz-retorno');
      ret.innerHTML = `
        <p class="${certo ? 'sim' : 'nao'}">${certo ? sortear(['Isso aí! 🎉', 'Acertou! 🌟', 'Muito bem! 👏', 'Mandou bem! 🚀']) : 'Quase! A resposta certa está em verde. 💚'}</p>
        ${q.explica ? `<p class="explica">${q.explica}</p>` : ''}
        <button class="btn verde">${i + 1 < qs.length ? 'Próxima ➜' : 'Ver resultado 🏁'}</button>`;
      const seguir = ret.querySelector('.btn');
      seguir.onclick = () => { i++; if (i < qs.length) mostrar(); else fim(); };
      seguir.focus();
    }

    function fim() {
      const p = prog(cena.id);
      const jaTinha = p.quiz >= qs.length;
      const fasesAntes = fasesLiberadas();
      const jaConcluida = concluida(cena);
      if (acertos > p.quiz) { p.quiz = acertos; salvar(); }
      const passou = acertos >= metaQuiz(cena);
      const faltaObjetos = contar(p.achados, cena.escondidos) < metaObjetos(cena);
      if (!jaConcluida && concluida(cena)) setTimeout(() => verificarConclusao(cena, fasesAntes), 2200);
      const perfeito = acertos === qs.length;
      const bom = acertos >= qs.length / 2;
      c.innerHTML = `<div class="quiz-fim">
        <div class="quiz-fim-emoji">${perfeito ? '🏆' : bom ? '🌟' : '💪'}</div>
        <h2>${perfeito ? 'Perfeito!' : bom ? 'Muito bem!' : 'Boa tentativa!'}</h2>
        <p>Você acertou <b>${acertos} de ${qs.length}</b> perguntas.</p>
        <div class="quiz-fim-estrelas">${'⭐'.repeat(acertos)}<i>${'⭐'.repeat(qs.length - acertos)}</i></div>
        ${perfeito && !jaTinha ? `<div class="medalha-ganha"><div class="medalha-grande" style="--cor:${cena.cor}">🧠</div><p>Você ganhou a medalha <b>Sabe-Tudo</b>!</p></div>` : ''}
        <p class="explica">${passou
          ? (faltaObjetos ? `✅ Meta do quiz cumprida! Agora ache pelo menos ${metaObjetos(cena)} objetos escondidos para concluir a aventura.` : '✅ Meta do quiz cumprida!')
          : `Para concluir a aventura, acerte pelo menos ${metaQuiz(cena)} de ${qs.length}. Use as dicas do Lupi e tente de novo!`}
          ${!perfeito ? ' Acerte todas para ganhar a medalha Sabe-Tudo! 🧠' : ''}</p>
        <div class="quiz-fim-botoes">
          <button class="btn amarelo" data-a="denovo">🔄 Jogar de novo</button>
          <button class="btn verde" data-a="sair">🔍 Continuar explorando</button>
        </div></div>`;
      if (perfeito) { confete(); som.fanfarra(); } else som.acerto();
      c.querySelector('[data-a="denovo"]').onclick = () => { qs = sortearPerguntas(cena); i = 0; acertos = 0; mostrar(); };
      c.querySelector('[data-a="sair"]').onclick = fecharModal;
    }

    mostrar();
  }

  /* ---------- Navegação ---------- */
  function rota() {
    recolher();
    fecharPainel();
    fecharModal();
    const m = location.hash.match(/^#\/lugar\/([\w-]+)/);
    if (m && CENAS.some(c => c.id === m[1])) abrirCena(m[1]);
    else inicio();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', rota);
  rota();
})();

(() => {
  const desenhos = {
    coracao: '<path class="rosa" d="M49 78C35 66 15 51 16 35c0-17 22-23 34-6 13-17 34-10 35 6 1 16-18 33-36 43Z"/><path d="m22 49 16-1 6-10 7 20 8-12 19 1"/>',
    gota: '<path class="lilas" d="M50 13c-7 14-27 33-27 49a27 27 0 0 0 54 0C76 46 58 27 50 13Z"/><path d="M32 61q0 10 9 14m-7-26 4-6"/><path class="amarelo" d="m58 54 3 5 6 1-4 4 1 5-6-3-5 3 1-5-4-4 6-1Z"/>',
    pulmao: '<path class="rosa" d="M43 31C32 20 14 43 12 64c-2 16 18 19 31 8Zm14 0C68 20 86 43 88 64c2 16-18 19-31 8Z"/><path d="M49 18v28l-19 15m21-15 19 15M32 48l3 9m33-9-3 9"/>',
    mosquito: '<path class="agua" d="M49 47C29 12 14 15 19 33c3 10 14 14 30 14Zm4-1C74 12 87 17 81 34c-4 10-16 11-28 12Z"/><path class="amarelo" d="M51 42c12 2 8 23 0 33-9-8-12-29 0-33Z"/><path d="m50 43 1-14 6-7M42 50l-15 7-5 10m20-9L32 71v10m27-30 15 7 4 9m-19-9 9 13-1 10m-23-24 12 1m-10 6 9 1"/>',
    virus: '<path class="lilas" d="M51 25c15-1 26 12 25 26-1 15-13 24-27 24-16 0-26-13-25-26 1-14 12-23 27-24Z"/><path d="m50 25 1-9m-4 0 8 0m14 17 8-8m-3-3 6 6m-4 23 10 1m0-4v8M68 68l8 8m-3 3 6-6M49 75v10m-4 0h8M31 67l-8 8m-3-3 6 6m-2-28-10-1m0-4v8m17-20-8-7m-3 3 6-6"/><circle class="amarelo" cx="43" cy="43" r="4"/><circle class="rosa" cx="59" cy="56" r="6"/>',
    cerebro: '<path class="lilas" d="M50 26c-8-10-22-8-25 4-11 0-16 13-11 21-7 10 2 21 12 21 4 10 17 11 24 3 8 8 21 7 25-3 13-1 17-13 11-21 4-10-1-20-11-21-3-12-18-14-25-4Z"/><path d="M50 27q-2 28 0 47M25 30q0 8 10 10m-21 11q10-3 15 4m-3 17q8-2 11-11m38-31q-1 9-9 10m20 11q-10-3-15 4m4 17q-8-3-11-11"/>',
    ambulancia: '<path class="rosa" d="M12 36q-2-6 6-6h44l1 10h14l12 16v15H12Z"/><path class="agua" d="M65 45h9l9 12H65Z"/><path d="M31 40h8v8h8v8h-8v8h-8v-8h-8v-8h8ZM46 29v-8h12v8m-6-16v-4m10 9 5-4"/><circle class="papel" cx="29" cy="72" r="8"/><circle class="papel" cx="73" cy="72" r="8"/>',
    bisturi: '<path class="lilas" d="m20 77-5-5 37-38 9 9-32 34q-5 4-9 0Z"/><path class="agua" d="m53 34 11-12q8-8 21-5-2 14-24 26Z"/><path d="m27 67 20-20m18-13 10-10"/>',
    intestino: '<path class="rosa" d="M23 69c-8 2-11-4-11-10l1-28q0-11 12-10l50 1q12 0 12 11l-1 32q0 11-12 11H59v9H46V69q0-6 7-6h20V35l-47-1v25q0 7-3 10Z"/><path d="M33 42h30q6 0 4 5H38q-8 1-7 7h29q6 0 5 5H40m-17-30 1 4m48-5 2 6m4 34 4 2"/>',
    fogo: '<path class="rosa" d="M50 83c-22 0-32-15-27-33q3-11 10-18-1 12 7 13 10-13 7-31 20 10 22 34 5-3 6-10c14 23 3 45-25 45Z"/><path class="amarelo" d="M50 81c-14 0-18-11-13-20q2 6 8 6 7-9 7-17c15 12 17 31-2 31Z"/>',
    bebe: '<path class="amarelo" d="M24 45q-12-6-12 5t12 8m53-13q11-5 11 6t-12 8"/><path class="amarelo" d="M50 22c18-1 31 13 29 30-1 17-14 26-29 26S22 68 21 53c-1-18 11-31 29-31Z"/><path d="M48 22q-8-9 1-13 9-2 7 6m-21 35q3-5 7 0m16 0q4-5 7 0M44 61q6 6 12 0"/><path class="rosa" d="M29 58h6m30 0h6"/>',
    copo: '<path class="agua" d="m24 27 7 52q17 5 38 0l7-52Z"/><path class="papel" d="M24 27c0-9 52-9 52 0s-52 9-52 0Z"/><path d="M28 46q9-5 20 0t25 0m-38 6 2 15m23-41 8-16 12-1"/>',
    termometro: '<path class="agua" d="M45 62V25c0-10 18-10 18 0v37a16 16 0 1 1-18 0Z"/><path class="rosa" d="M52 69V38q3-5 5 0v31a7 7 0 1 1-5 0Z"/><path d="M64 30h7m-7 11h5m-5 11h7"/>',
    gestante: '<circle class="amarelo" cx="47" cy="20" r="10"/><path class="lilas" d="M44 31q-12 6-10 19l-8 28q20 7 48-1l-2-17q-3-14-16-15l-3-12Z"/><path d="M43 43q0 15 18 17M38 81l-2 8m22-9 2 9"/>',
    flor: '<path d="M50 48q-3 20 1 39"/><path class="agua" d="M49 77q-19 2-23-13 16-2 23 13Zm1-5q21 0 24-17-19 2-24 17Z"/><path class="rosa" d="M43 25c-13-18 17-22 15-4 18-12 27 14 8 16 12 14-9 27-16 11-9 17-29 2-17-11-17-4-6-25 10-12Z"/><circle class="amarelo" cx="50" cy="35" r="8"/>',
    predio: '<path class="lilas" d="m24 80 1-60 50 1 1 59Z"/><path class="amarelo" d="M33 31h10v10H33Zm23 0h10v10H56ZM33 50h10v10H33Zm23 0h10v10H56Z"/><path class="rosa" d="M44 80V68h13v12"/><path d="m17 81 66-1M30 20v-7h39v7"/>',
    casa: '<path class="amarelo" d="M23 44v35h54V44L50 22Z"/><path class="rosa" d="M14 47 49 16l38 30-6 6-31-25-30 25Z"/><path class="agua" d="M31 52h13v13H31Zm22 7h15v20H53Z"/><path d="m15 80 72-1"/>',
    lupa: '<path class="rosa" d="m65 58 19 17q7 8-1 12-4 1-8-3L58 65Z"/><path class="agua" d="M43 17a26 26 0 1 0 1 52 26 26 0 1 0-1-52Z"/><path d="M29 43q1-11 12-15m-8 25 1 2"/>',
    sino: '<path class="rosa" d="M44 71q0 13 8 13t8-13"/><path class="amarelo" d="M24 67q10-8 10-25c0-26 34-27 36 0q0 15 9 25 2 6-8 6H33q-10-1-9-6Z"/><path d="M48 22q-3-11 4-11t5 12M29 64l45 1M18 32l-6-4m11-7-4-7m60 18 8-5m-13-7 4-7"/>',
    balanca: '<path d="m50 18 1 61M22 30l56 1M25 31 13 57m13-26 12 26m36-26L62 57m13-26 12 26"/><path class="agua" d="M11 57h29q-2 14-15 14-11-1-14-14Zm49 0h29q-3 14-14 14-12-1-15-14Z"/><path class="lilas" d="M35 81q2-7 15-7t16 7Z"/><circle class="amarelo" cx="50" cy="30" r="5"/>',
    capacete: '<path class="amarelo" d="M19 61q0-36 30-37 31 0 32 36Z"/><path class="rosa" d="M15 61q30 3 68-1 6 0 6 6t-7 6H19q-9 0-8-6 0-4 4-5Z"/><path d="M42 56q-2-19 5-32m13 32q2-19-5-32"/>',
    grafico: '<path d="m17 19 1 61 67-1"/><path class="rosa" d="M27 61h12v18H27Z"/><path class="lilas" d="M46 49h12v30H46Z"/><path class="agua" d="M65 36h12v43H65Z"/><path d="m26 49 21-13 10 1 22-17m-12 0 12-1-2 10"/>'
  };

  const { areas, resumos } = window.DB;
  const params = new URLSearchParams(location.search);
  const letras = 'ABCD';
  const numero = value => String(value).padStart(2, '0');
  const escapar = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function ilustracao(tema) {
    return `<svg class="desenho" viewBox="0 0 120 110" aria-hidden="true" focusable="false">
      <path class="halo" d="M13 57C7 31 37 16 64 17c31 0 48 18 47 42-1 28-25 39-49 38C32 97 13 85 13 57Z"/>
      <g transform="translate(10 5)">${desenhos[tema]}</g>
      <path class="rabisco" d="m104 21 2-7m-5 3 8 2M9 79l-5 3m9 4-3 5m92-7 7 2m-4-5v8"/>
    </svg>`;
  }

  function assunto(resumo, posicao, apostila) {
    const { i, a, t, d, b, m, q } = resumo;
    const respostas = q.map(({ c, e }, index) =>
      `<span><strong>${index + 1}${letras[c]}</strong> · ${escapar(e)}</span>`
    ).join('');
    return `<article class="folha assunto tema-${a} ${posicao % 2 ? 'ilustra-esquerda' : ''}" id="assunto-${escapar(i)}">
      <header class="cabecalho">
        <div class="titulo">
          <p class="rotulo">${escapar(areas[a])}</p>
          <h1>${escapar(t)}</h1>
          <svg class="sublinhado" viewBox="0 0 180 13" aria-hidden="true"><path d="M3 9Q79-1 176 5M24 12q60-5 109-3"/></svg>
        </div>
        ${ilustracao(d)}
      </header>
      <div class="blocos">
        ${b.map(({ h, l }) => `<section class="bloco">
          <h2><span>${escapar(h)}</span></h2>
          <ul>${l.map(item => `<li>${escapar(item)}</li>`).join('')}</ul>
        </section>`).join('')}
      </div>
      <aside class="destaque"><span aria-hidden="true">✧</span><p>${escapar(m)}</p></aside>
      <section class="teste">
        <h2>Teste-se</h2>
        <ol class="questoes">${q.map(({q: pergunta, o}) => `<li>
          <p>${escapar(pergunta)}</p>
          <ol class="alternativas" type="A">${o.map((opcao, index) => `<li><span>${letras[index]})</span> ${escapar(opcao)}</li>`).join('')}</ol>
        </li>`).join('')}</ol>
      </section>
      <div class="fim">
        <details class="gabarito">
          <summary>Gabarito</summary>
          <div class="respostas">${respostas}</div>
        </details>
        <div class="gabarito gabarito-impresso"><b>Gabarito</b><div class="respostas">${respostas}</div></div>
        <footer><span>${escapar(areas[a])}</span><span>FabíolaBook${apostila ? ` <i>·</i> ${numero(posicao + 2)}` : ''}</span></footer>
      </div>
    </article>`;
  }

  const assuntosDaArea = a => resumos.filter(resumo => resumo.a === a);
  const simbolos = ['coracao', 'bisturi', 'bebe', 'flor', 'balanca'];

  function capa(a, assuntos) {
    return `<section class="folha capa tema-${a}">
      <header class="abertura">
        <p class="rotulo">FabíolaBook · Apostila de resumos</p>
        <h1>${escapar(areas[a])}</h1>
        ${ilustracao(simbolos[a])}
      </header>
      <nav class="sumario" aria-label="Sumário">
        <h2>Sumário</h2>
        <ol>${assuntos.map(({ i, t }, index) => `<li><a href="#assunto-${escapar(i)}">
          <span>${escapar(t)}</span><span class="pontilhado"></span><span>${numero(index + 2)}</span>
        </a></li>`).join('')}</ol>
      </nav>
      <footer><span>${escapar(areas[a])}</span><span>FabíolaBook <i>·</i> 01</span></footer>
    </section>`;
  }

  function indice(mensagem = '') {
    return `<section class="folha indice">
      <header class="abertura"><p class="rotulo">FabíolaBook</p><h1>Apostilas de<br>resumos</h1>${ilustracao('flor')}</header>
      ${mensagem ? `<p role="status">${mensagem}</p>` : ''}
      <nav class="colecao" aria-label="Apostilas por área">${areas.map((area, a) => {
        const total = assuntosDaArea(a).length;
        return `<a class="tema-${a}" href="?a=${a}">${ilustracao(simbolos[a])}
          <span><strong>${escapar(area)}</strong><small>${total} assuntos</small></span>
          <span class="seta" aria-hidden="true">↗</span>
        </a>`;
      }).join('')}</nav>
      <footer><span>Apostilas de resumos</span><span>FabíolaBook</span></footer>
    </section>`;
  }

  const raiz = document.querySelector('#resumos');
  if (params.has('id')) {
    const resumo = resumos.find(item => item.i === params.get('id'));
    raiz.innerHTML = resumo ? assunto(resumo, assuntosDaArea(resumo.a).indexOf(resumo), false) : indice('Assunto não encontrado.');
    if (resumo) document.title = `${resumo.t} · FabíolaBook`;
    // Em tela cheia (fora do app), arrastar para o lado troca de resumo dentro da mesma área.
    // Dentro do app (iframe) quem cuida do gesto é o próprio app.
    if (resumo && window.top === window) {
      const irmaos = assuntosDaArea(resumo.a), k = irmaos.indexOf(resumo), ant = irmaos[k - 1], prox = irmaos[k + 1];
      const vai = item => { if (item) location.replace(`?id=${encodeURIComponent(item.i)}`); };
      const barra = document.createElement('nav');
      barra.className = 'navega'; barra.setAttribute('aria-label', 'Trocar de resumo');
      barra.innerHTML = `<button type="button" ${ant ? '' : 'disabled'} aria-label="Resumo anterior">‹</button><span>${k + 1} de ${irmaos.length}</span><button type="button" ${prox ? '' : 'disabled'} aria-label="Próximo resumo">›</button>`;
      const [b1, b2] = barra.querySelectorAll('button');
      b1.addEventListener('click', () => vai(ant)); b2.addEventListener('click', () => vai(prox));
      document.body.append(barra);
      document.documentElement.style.touchAction = 'pan-y pinch-zoom';
      let x0 = null, y0 = 0;
      document.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
      document.addEventListener('touchcancel', () => { x0 = null; }, { passive: true });
      document.addEventListener('touchend', e => {
        if (x0 === null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) vai(dx < 0 ? prox : ant);
      }, { passive: true });
    }
  } else if (params.has('a')) {
    const a = areas.findIndex((_, index) => String(index) === params.get('a'));
    if (a < 0) {
      raiz.innerHTML = indice('Apostila não encontrada.');
    } else {
      const assuntos = assuntosDaArea(a);
      raiz.innerHTML = capa(a, assuntos) + assuntos.map((item, index) => assunto(item, index, true)).join('');
      document.title = `${areas[a]} · FabíolaBook`;
    }
  } else {
    raiz.innerHTML = indice();
  }

  window.pronto = (async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  })();
})();

// Atlas de ausculta: os sons são sintetizados por código (aproximações para estudo do padrão, não gravações reais).
// Cada som é gerado como um sinal de 8 segundos que toca em repetição. A mesma função desenha o traçado (fonograma).
(function () {
  const SR = 22050, DUR = 8, TAU = Math.PI * 2;

  // Ruído reprodutível e filtro passa-faixa simples (biquad), para dar timbre aos sons.
  const rng = seed => () => ((seed = seed * 16807 % 2147483647) / 2147483647) * 2 - 1;
  function banda(n, f0, q, seed) {
    const r = rng(seed), w = TAU * f0 / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al;
    const b0 = al / a0, b2 = -al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0;
    const out = new Float32Array(n); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) { const x = r(); const y = b0 * x + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; out[i] = y; }
    return out;
  }
  const N = SR * DUR;
  const ruido = {};
  const R = (f, q, s) => (ruido[f + "|" + q + "|" + s] ||= banda(N, f, q, s));

  // Bulha: oscilação grave e amortecida.
  const bulha = (t, t0, f, a, dec) => { const d = t - t0; return d < 0 || d > .12 ? 0 : a * Math.exp(-d / dec) * Math.sin(TAU * f * d) * Math.min(1, d / .004); };
  // Envoltórias dos sopros.
  const losango = (d, L) => d < 0 || d > L ? 0 : Math.sin(Math.PI * d / L) ** 1.5;
  const plato = (d, L) => d < 0 || d > L ? 0 : Math.min(1, d / .02, (L - d) / .02);
  const decresc = (d, L) => d < 0 || d > L ? 0 : Math.min(1, d / .01) * (1 - d / L) ** 1.3;

  // Coração: ciclo de 72 bpm (0,833 s); sístole ~0,30 s.
  const HR = 72, RR = 60 / HR, SIS = .3;
  function coracao(opt) {
    const n1 = R(220, 2.5, 3), n2 = R(opt.fs || 160, opt.q || 1.4, 5), n3 = R(70, 1.2, 9);
    return (t, i) => {
      const k = Math.floor(t / RR), c = t - k * RR; let y = 0;
      const resp = Math.sin(TAU * t / 4) > 0; // inspiração na metade de cada ciclo de 4 s
      y += bulha(c, 0, 55, opt.s1 ?? 1, .02) + bulha(c, .008, 90, .4 * (opt.s1 ?? 1), .015);
      const split = opt.split === "fixo" ? .045 : opt.split === "fisio" ? (resp ? .045 : .012) : opt.split === "paradoxal" ? (resp ? .012 : .045) : 0;
      y += bulha(c, SIS, 75, opt.s2 ?? .8, .015);
      if (split) y += bulha(c, SIS + split, 70, .55, .015);
      if (opt.s3) y += bulha(c, SIS + .15, 30, .55, .035);
      if (opt.s4) y += bulha(c - RR, -.09, 28, .5, .03) + bulha(c, RR - .09, 28, .5, .03);
      if (opt.estalido) y += bulha(c, SIS + .07, 160, .6, .008);
      if (opt.clique) y += bulha(c, .09, 180, .55, .006);
      const m = opt.sopro;
      if (m === "ejecao") y += .45 * losango(c - .05, SIS - .07) * n2[i];
      if (m === "holo") y += .4 * plato(c - .01, SIS - .005) * n2[i];
      if (m === "aortica") y += .38 * decresc(c - SIS - .005, RR - SIS - .12) * n1[i];
      if (m === "ruflar") { const d = c - SIS - .09; y += .9 * (decresc(d, .25) + (c > RR - .16 ? (c - (RR - .16)) / .16 : 0)) * n3[i]; }
      if (m === "continuo") { const fase = c < SIS ? c / SIS : 1 - (c - SIS) / (RR - SIS) * .7; y += .32 * (.35 + .65 * fase) * n2[i]; }
      if (opt.atrito) for (const t0 of [.05, .45, RR - .12]) y += .5 * plato(c - t0, .09) * n1[i];
      return y;
    };
  }

  // Respiração: ciclo de 4 s (inspiração 1,5 s, expiração 2,5 s).
  const CICLO = 4, INS = 1.5;
  const fase = t => { const c = t % CICLO; return c < INS ? ["i", c / INS, c] : ["e", (c - INS) / (CICLO - INS), c]; };
  const env = (p, sobe) => Math.sin(Math.PI * Math.min(1, p)) * (sobe ? 1 : 1);
  function pulmao(opt) {
    const v = R(opt.f || 280, opt.qb || .8, 11), w = R(900, 1, 13);
    const est = []; const r = rng(opt.seed || 17); r();
    if (opt.estertor) for (let c = 0; c < DUR; c += CICLO) { const n = opt.estertor === "finos" ? 9 : 6; for (let j = 0; j < n; j++) { const p = opt.estertor === "finos" ? .55 + .45 * Math.abs(r()) : .1 + .5 * Math.abs(r()); est.push(c + p * INS); } }
    return (t, i) => {
      const [f, p, c] = fase(t); let y = 0;
      const vi = opt.vi ?? .5, ve = opt.ve ?? .18;
      y += (f === "i" ? vi * env(p) : ve * env(p) * (opt.expLonga ? 1 : Math.max(0, 1 - p * 2.2))) * v[i];
      if (opt.sibilo && f === "e") { const e = env(p); y += .3 * e * (Math.sin(TAU * 420 * t) + .4 * Math.sin(TAU * 840 * t) + .25 * Math.sin(TAU * 560 * t + 1)); }
      if (opt.roncos && f === "e") { const e = env(p); y += .35 * e * Math.sign(Math.sin(TAU * 120 * t)) * (.6 + .4 * Math.sin(TAU * 7 * t)); }
      if (opt.estridor && f === "i") { const e = env(p); y += .4 * e * (Math.sin(TAU * 760 * t) + .5 * Math.sin(TAU * 1520 * t)) * (.7 + .3 * w[i]); }
      if (opt.atrito) { const e = env(p); y += .55 * e * (Math.abs(Math.sin(TAU * 9 * t)) > .8 ? 1 : 0) * w[i]; }
      for (const te of est) { const d = t - te; if (d >= 0 && d < .025) { const fr = opt.estertor === "finos" ? 650 : 220; y += (opt.estertor === "finos" ? .55 : .8) * Math.exp(-d / (opt.estertor === "finos" ? .003 : .008)) * Math.sin(TAU * fr * d); } }
      return y;
    };
  }

  // Abdome: ruídos hidroaéreos como surtos de borbulhas.
  function abdome(opt) {
    const r = rng(opt.seed || 23), g = R(opt.f || 380, 2, 29), surtos = [];
    for (let t = .2; t < DUR; t += opt.intervalo * (.5 + Math.abs(r()))) surtos.push([t, .08 + .25 * Math.abs(r()), .4 + .6 * Math.abs(r())]);
    return (t, i) => {
      let y = .02 * g[i];
      for (const [t0, L, a] of surtos) { const d = t - t0; if (d >= 0 && d < L) y += a * Math.sin(Math.PI * d / L) * g[i] * (.6 + .4 * Math.sin(TAU * 31 * d)); }
      if (opt.metalico) for (const [t0] of surtos) { const d = t - t0 - .03; if (d >= 0 && d < .06) y += .5 * Math.exp(-d / .012) * Math.sin(TAU * 1400 * d); }
      return y;
    };
  }
  // Sopro vascular sincronizado ao pulso (sistólico) ou contínuo.
  function vaso(opt) {
    const n = R(opt.f || 300, 1.2, 31);
    return (t, i) => { const c = t % RR; let y = 0;
      if (opt.continuo) y += .35 * (.45 + .55 * (c < SIS ? c / SIS : 1 - (c - SIS) / (RR - SIS) * .8)) * n[i];
      else y += .45 * losango(c - .06, .26) * n[i];
      y += bulha(c, .02, 40, .25, .02);
      return y; };
  }

  const L = [
    // Coração
    { i: "normal", g: "Coração", n: "Bulhas normais (B1 e B2)", f: coracao({}), foco: "Todos os focos", o: "Duas bulhas por ciclo: B1 (fechamento das valvas mitral e tricúspide) e B2 (aórtica e pulmonar). A sístole é o intervalo curto entre B1 e B2.", p: ["B1 coincide com o pulso carotídeo.", "B1 mais audível no ápice; B2 na base."] },
    { i: "desdob", g: "Coração", n: "Desdobramento fisiológico de B2", f: coracao({ split: "fisio" }), foco: "Foco pulmonar", o: "B2 se divide em dois componentes (A2 e P2) na inspiração e volta a ser única na expiração.", p: ["Fisiológico em jovens.", "Desdobramento fixo (não varia com a respiração): comunicação interatrial.", "Paradoxal (abre na expiração): bloqueio de ramo esquerdo e estenose aórtica grave."] },
    { i: "desdobfixo", g: "Coração", n: "Desdobramento fixo de B2", f: coracao({ split: "fixo" }), foco: "Foco pulmonar", o: "B2 permanece desdobrada na inspiração e na expiração.", p: ["Clássico da comunicação interatrial (CIA).", "Pode haver sopro sistólico pulmonar por hiperfluxo."] },
    { i: "b3", g: "Coração", n: "Terceira bulha (B3)", f: coracao({ s3: 1 }), foco: "Ápice, decúbito lateral esquerdo, campânula", o: "Som grave no início da diástole, logo depois de B2 (ritmo de galope, como 'Ken-tuc-ky').", p: ["Em adulto, sugere insuficiência cardíaca com sobrecarga de volume.", "Pode ser normal em crianças, jovens e gestantes.", "Ouvir com a campânula, apoiada de leve."] },
    { i: "b4", g: "Coração", n: "Quarta bulha (B4)", f: coracao({ s4: 1 }), foco: "Ápice, campânula", o: "Som grave no fim da diástole, logo antes de B1 (como 'Ten-nes-see').", p: ["Contração atrial contra ventrículo rígido: hipertensão, hipertrofia, isquemia.", "Não existe na fibrilação atrial (não há contração atrial)."] },
    { i: "ea", g: "Coração", n: "Estenose aórtica", f: coracao({ sopro: "ejecao", s2: .45, fs: 180 }), foco: "Foco aórtico, irradia para as carótidas", o: "Sopro sistólico de ejeção, em crescendo-decrescendo (em diamante), que começa depois de B1 e termina antes de B2.", p: ["Gravidade: pico tardio, B2 hipofonética e pulso parvus et tardus.", "Tríade de sintomas: angina, síncope e dispneia.", "Aumenta com agachamento; diminui com Valsalva."] },
    { i: "im", g: "Coração", n: "Insuficiência mitral", f: coracao({ sopro: "holo", fs: 260, q: 1.8 }), foco: "Ápice, irradia para a axila", o: "Sopro holossistólico, em platô, que ocupa toda a sístole de B1 a B2.", p: ["Aguda (ruptura de músculo papilar no infarto): edema agudo de pulmão.", "Comunicação interventricular também é holossistólica, mas na borda esternal esquerda."] },
    { i: "ia", g: "Coração", n: "Insuficiência aórtica", f: coracao({ sopro: "aortica" }), foco: "Borda esternal esquerda, paciente sentado e inclinado para a frente", o: "Sopro diastólico aspirativo, agudo, em decrescendo, que começa logo depois de B2.", p: ["Pressão de pulso ampla e pulso em martelo d'água.", "Sinais periféricos: Musset (cabeça), Quincke (unhas), Traube (femoral)."] },
    { i: "em", g: "Coração", n: "Estenose mitral", f: coracao({ sopro: "ruflar", estalido: 1, s1: 1.4 }), foco: "Ápice, decúbito lateral esquerdo, campânula", o: "B1 hiperfonética, estalido de abertura logo depois de B2 e ruflar diastólico grave, com reforço pré-sistólico.", p: ["Principal causa no Brasil: febre reumática.", "Quanto mais curto o intervalo B2-estalido, mais grave.", "Fibrilação atrial elimina o reforço pré-sistólico."] },
    { i: "pca", g: "Coração", n: "Persistência do canal arterial", f: coracao({ sopro: "continuo", fs: 200 }), foco: "Infraclavicular esquerdo", o: "Sopro contínuo, em maquinaria, que atravessa B2 com pico perto dela.", p: ["Mais comum em prematuros.", "Pulsos amplos."] },
    { i: "atrito", g: "Coração", n: "Atrito pericárdico", f: coracao({ atrito: 1 }), foco: "Borda esternal esquerda, paciente inclinado para a frente", o: "Som áspero, como couro raspando, com até três componentes por ciclo (sístole atrial, sístole e diástole).", p: ["Pericardite aguda.", "Persiste em apneia (diferente do atrito pleural)."] },
    { i: "clique", g: "Coração", n: "Prolapso da valva mitral", f: coracao({ clique: 1, sopro: null }), foco: "Ápice", o: "Clique mesossistólico agudo, às vezes seguido de sopro sistólico tardio.", p: ["Em pé ou na manobra de Valsalva, o clique fica mais precoce.", "Agachamento o atrasa."] },
    // Pulmão
    { i: "vesicular", g: "Pulmão", n: "Murmúrio vesicular normal", f: pulmao({}), foco: "Campos pulmonares periféricos", o: "Som suave e grave, mais audível na inspiração, que some no início da expiração.", p: ["Diminuído: derrame pleural, pneumotórax, enfisema, obesidade.", "Comparar sempre os dois lados, em pontos simétricos."] },
    { i: "bronquico", g: "Pulmão", n: "Sopro tubário (som brônquico na periferia)", f: pulmao({ f: 650, qb: 1.4, vi: .55, ve: .55, expLonga: 1 }), foco: "Área de consolidação", o: "Som alto e mais agudo, com expiração tão longa e forte quanto a inspiração.", p: ["Na periferia indica consolidação (pneumonia).", "Acompanha broncofonia e pectorilóquia fônica."] },
    { i: "crepfinos", g: "Pulmão", n: "Estertores finos (crepitantes)", f: pulmao({ estertor: "finos" }), foco: "Bases pulmonares", o: "Estalos curtos e agudos no fim da inspiração, como velcro ou cabelo atritado. Não mudam com a tosse.", p: ["Congestão pulmonar, pneumonia, fibrose pulmonar.", "Fibrose: estertores em velcro, bibasais."] },
    { i: "crepgrossos", g: "Pulmão", n: "Estertores grossos (bolhosos)", f: pulmao({ estertor: "grossos", seed: 29 }), foco: "Variável", o: "Estalos mais graves e longos, no início da inspiração e na expiração. Podem mudar com a tosse.", p: ["Secreção em vias aéreas maiores: bronquite, bronquiectasias.", "Mudam ou somem depois de tossir."] },
    { i: "sibilos", g: "Pulmão", n: "Sibilos", f: pulmao({ sibilo: 1, ve: .25, expLonga: 1 }), foco: "Difuso", o: "Som musical, agudo e contínuo, predominante na expiração, que pode ser prolongada.", p: ["Asma, DPOC, insuficiência cardíaca (asma cardíaca).", "Tórax silencioso na asma grave é sinal de gravidade."] },
    { i: "roncos", g: "Pulmão", n: "Roncos", f: pulmao({ roncos: 1, ve: .25, expLonga: 1 }), foco: "Vias aéreas maiores", o: "Som contínuo grave, como ronco, que costuma mudar ou desaparecer com a tosse.", p: ["Secreção em brônquios de maior calibre.", "Diferenciar de sibilos pelo tom grave."] },
    { i: "estridor", g: "Pulmão", n: "Estridor", f: pulmao({ estridor: 1 }), foco: "Pescoço (via aérea superior)", o: "Som agudo e intenso na inspiração, mais alto no pescoço do que no tórax.", p: ["Obstrução de via aérea superior: crupe, epiglotite, corpo estranho, edema de glote, anafilaxia.", "Sinal de alerta: preparar a via aérea."] },
    { i: "atritopleural", g: "Pulmão", n: "Atrito pleural", f: pulmao({ atrito: 1 }), foco: "Base e região axilar", o: "Som áspero, como couro, na inspiração e na expiração, localizado e às vezes doloroso.", p: ["Pleurite: pneumonia, embolia pulmonar, lúpus.", "Desaparece em apneia (diferente do atrito pericárdico)."] },
    // Circulação
    { i: "carotida", g: "Circulação", n: "Sopro carotídeo", f: vaso({ f: 320 }), foco: "Bifurcação da carótida, ângulo da mandíbula", o: "Sopro sistólico suave sobre a carótida, sincronizado ao pulso.", p: ["Sugere estenose carotídea; confirmar com Doppler.", "Ausência de sopro não afasta estenose grave."] },
    { i: "renal", g: "Circulação", n: "Sopro abdominal (artéria renal)", f: vaso({ f: 260 }), foco: "Epigástrio e flancos, 2 a 3 cm acima da cicatriz umbilical", o: "Sopro sistólico (às vezes com componente diastólico) sobre a aorta ou as artérias renais.", p: ["Sopro sistólico e diastólico no epigástrio em hipertenso jovem ou resistente: pensar em estenose de artéria renal.", "Sopro sistólico isolado pode ser normal em magros."] },
    { i: "fistula", g: "Circulação", n: "Fístula arteriovenosa", f: vaso({ f: 340, continuo: 1 }), foco: "Sobre a fístula de hemodiálise", o: "Sopro contínuo, em maquinaria, com frêmito palpável.", p: ["Fístula funcionante para hemodiálise tem sopro e frêmito contínuos.", "Sopro só sistólico ou ausência de frêmito sugere estenose ou trombose."] },
    // Abdome
    { i: "rha", g: "Abdome", n: "Ruídos hidroaéreos normais", f: abdome({ intervalo: .9 }), foco: "Um ponto do abdome, por pelo menos 1 minuto", o: "Borborigmos irregulares, de 5 a 30 por minuto.", p: ["Auscultar antes de palpar e percutir.", "Um único ponto basta: o som se propaga pelo abdome."] },
    { i: "rhaaumentado", g: "Abdome", n: "Ruídos aumentados", f: abdome({ intervalo: .22, seed: 41 }), foco: "Abdome", o: "Ruídos muito frequentes e altos.", p: ["Gastroenterite, diarreia, sangramento digestivo alto.", "Início de obstrução."] },
    { i: "metalico", g: "Abdome", n: "Ruídos metálicos (obstrução)", f: abdome({ intervalo: .5, f: 900, metalico: 1, seed: 47 }), foco: "Abdome distendido", o: "Ruídos agudos, com timbre metálico, em surtos, às vezes coincidindo com cólica.", p: ["Obstrução intestinal mecânica.", "Com o tempo e a distensão, podem desaparecer."] },
    { i: "rhaausente", g: "Abdome", n: "Ruídos ausentes", f: abdome({ intervalo: 30 }), foco: "Abdome", o: "Silêncio depois de 2 a 3 minutos de ausculta.", p: ["Íleo paralítico, peritonite, pós-operatório.", "Confirmar auscultando por tempo suficiente."] }
  ];

  // Gera o sinal uma vez e guarda.
  const cache = {};
  function sinal(id) {
    if (cache[id]) return cache[id];
    const s = L.find(x => x.i === id), out = new Float32Array(N); let pico = 0;
    for (let i = 0; i < N; i++) { const v = s.f(i / SR, i); out[i] = v; const a = Math.abs(v); if (a > pico) pico = a; }
    const k = pico ? .85 / pico : 1; for (let i = 0; i < N; i++) out[i] *= k;
    return (cache[id] = out);
  }
  // Fonograma em SVG: 4 segundos, envoltória máxima por coluna.
  function svg(id) {
    const x = sinal(id), W = 600, H = 120, seg = 4, col = Math.floor(SR * seg / W), pts = [];
    for (let c = 0; c < W; c++) { let m = 0; for (let j = 0; j < col; j++) m = Math.max(m, Math.abs(x[c * col + j])); pts.push(c + "," + (H / 2 - m * H * .46).toFixed(1)); }
    const baixo = pts.map(p => { const [a, b] = p.split(","); return a + "," + (H - b).toFixed(1); }).reverse();
    return `<svg class="fono" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Traçado do som"><polygon points="${pts.join(" ")} ${baixo.join(" ")}" /></svg>`;
  }
  // Realce para alto-falante de celular: bulhas e sopros graves (30 a 90 Hz) quase não saem no alto-falante pequeno.
  // A saturação suave cria harmônicos (3x, 5x...) da mesma forma de onda, e o filtro passa-alta tira o grave inaudível.
  function realce(x) {
    const y = new Float32Array(x.length); let hp = 0, prev = 0, pico = 0;
    const a = Math.exp(-2 * Math.PI * 120 / SR); // passa-alta de primeira ordem em ~120 Hz
    for (let i = 0; i < x.length; i++) {
      const s = Math.tanh(x[i] * 3.2) * .8 + x[i] * .35;
      hp = a * (hp + s - prev); prev = s; y[i] = hp; const m = Math.abs(hp); if (m > pico) pico = m;
    }
    const k = pico ? .9 / pico : 1; for (let i = 0; i < y.length; i++) y[i] *= k;
    return y;
  }
  // Monta um arquivo WAV (16 bits, mono) em memória.
  function wav(x) {
    const b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b);
    const s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    s(0, "RIFF"); v.setUint32(4, 36 + x.length * 2, true); s(8, "WAVE"); s(12, "fmt "); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, "data"); v.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
    return new Blob([b], { type: "audio/wav" });
  }
  // Toca como elemento de áudio comum (funciona com o iPhone no modo silencioso, ao contrário do Web Audio).
  const urls = {};
  let el = null;
  function tocar(id, alto = true) {
    parar();
    const k = id + (alto ? "|a" : "|f");
    urls[k] ||= URL.createObjectURL(wav(alto ? realce(sinal(id)) : sinal(id)));
    el = new Audio(urls[k]); el.loop = true; el.preload = "auto";
    const p = el.play(); if (p && p.catch) p.catch(() => {});
    return 0;
  }
  function parar() { if (el) { try { el.pause(); } catch (e) {} el = null; } }
  const tempo = () => el ? el.currentTime : 0;
  window.AUSC = { list: L, svg, tocar, parar, tempo, DUR };
})();

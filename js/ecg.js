// Atlas de ECG: os traçados são desenhados por código (esquemáticos, para estudo de padrões).
(function () {
  const G = (d, c, a, w) => a * Math.exp(-((d - c) ** 2) / (2 * w * w));
  const sig = x => 1 / (1 + Math.exp(-x));
  const TAU = Math.PI * 2, S = Math.sin;
  const N = { p: .12, pr: .16, q: .08, r: 1.1, s: .2, w: 1, st: 0, ta: .28, to: .28, tw: .055 };
  function beat(d, o) {
    let y = 0;
    if (o.p) y += G(d, -o.pr, o.p, .028);
    y += G(d, -.028 * o.w, -o.q, .009 * o.w) + G(d, 0, o.r, .012 * o.w) + G(d, .03 * o.w, -o.s, .013 * o.w);
    if (o.st) y += o.st * sig((d - .04 * o.w) / .008) * sig((o.to - d) / .03);
    if (o.delta) y += G(d, -.035, o.delta, .02);
    if (o.r2) y += G(d, .065 * o.w, o.r2, .012 * o.w);
    if (o.prd) y += G(d, -.065, -o.prd, .025);
    if (o.u) y += G(d, o.to + .17, o.u, .045);
    if (o.spk) y += G(d, -.045 * o.w, o.spk, .0025);
    return y + G(d, o.to, o.ta, o.tw);
  }
  const reg = (hr, o, t0 = .45) => { const b = [], rr = 60 / hr; for (let t = t0; t < 6.6; t += rr) b.push([t, { ...N, ...o }]); return b; };
  const rnd = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;

  const R = {
    sinusal: () => ({ b: reg(75) }),
    bradi: () => ({ b: reg(44) }),
    taqui: () => ({ b: reg(125, { to: .22, pr: .13 }) }),
    fa: () => { const r = rnd(7), b = []; for (let t = .3; t < 6.6; t += .36 + r() * .55) b.push([t, { ...N, p: 0 }]);
      return { b, base: t => .04 * S(TAU * 7 * t) + .03 * S(TAU * 11.3 * t + 1) + .025 * S(TAU * 5.1 * t + 2) }; },
    flutter: () => ({ b: reg(75, { p: 0, ta: 0, q: 0 }, .5), base: t => .16 * (1 - 2 * ((t * 5) % 1)) }),
    tsv: () => ({ b: reg(185, { p: 0, to: .17, ta: .15, tw: .035 }, .2) }),
    tv: () => ({ b: [], base: t => .95 * S(TAU * 2.9 * t) + .35 * S(TAU * 5.8 * t + .9) }),
    fv: () => ({ b: [], base: t => (.55 + .4 * S(TAU * .31 * t)) * (.5 * S(TAU * 4.7 * t) + .35 * S(TAU * 6.3 * t + 1) + .25 * S(TAU * 8.1 * t + 2)) }),
    assistolia: () => ({ b: [], base: t => .015 * S(TAU * .4 * t) }),
    bav1: () => ({ b: reg(68, { pr: .3 }) }),
    mobitz1: () => { const b = [], ps = [], prs = [.18, .27, .36, null]; let i = 0; for (let t = .3; t < 6.6; t += .8, i++) { ps.push(t); const pr = prs[i % 4]; if (pr) b.push([t + pr, { ...N, p: 0 }]); } return { b, ps }; },
    mobitz2: () => { const b = [], ps = []; let i = 0; for (let t = .3; t < 6.6; t += .8, i++) { ps.push(t); if (i % 3 !== 2) b.push([t + .18, { ...N, p: 0 }]); } return { b, ps }; },
    bavt: () => { const ps = []; for (let t = .15; t < 6.6; t += .7) ps.push(t); return { b: reg(37, { p: 0, w: 1.8, s: .45, ta: -.3, to: .34 }, .6), ps }; },
    supra: () => ({ b: reg(80, { st: .35, ta: .42, q: .22 }) }),
    isquemia: () => ({ b: reg(78, { st: -.18, ta: -.25 }) }),
    hiperk: () => ({ b: reg(62, { p: .03, w: 1.7, ta: .85, tw: .035, to: .26, s: .5 }) }),
    esv: () => { const b = reg(72), rr = 60 / 72; b[3] = [b[3][0] - .32 * rr, { ...N, p: 0, w: 2.2, r: 1.3, s: .6, ta: -.45, to: .32 }]; return { b }; },
    qtlongo: () => ({ b: reg(60, { to: .44, tw: .075 }) }),
    wpw: () => ({ b: reg(72, { pr: .09, delta: .38, w: 1.35, q: 0 }) }),
    brd: () => ({ b: reg(72, { r: .45, s: .35, r2: .95, w: 1.25, ta: -.22, q: 0 }) }),
    bre: () => ({ b: reg(72, { q: 0, r: .25, s: 1.05, w: 2.1, st: .2, ta: .38, to: .33 }) }),
    pericardite: () => ({ b: reg(92, { st: .17, ta: .3, prd: .07, q: 0 }) }),
    hipok: () => ({ b: reg(76, { ta: .07, tw: .06, u: .2, st: -.06 }) }),
    torsades: () => ({ b: [], base: t => (.25 + .8 * Math.abs(S(TAU * .33 * t))) * S(TAU * 3.9 * t) }),
    juncional: () => ({ b: reg(50, { p: 0 }) }),
    tam: () => { const r = rnd(11), b = []; for (let t = .35; t < 6.6; t += .46 + r() * .2) b.push([t, { ...N, p: .05 + r() * .14, pr: .11 + r() * .09 }]); return { b }; },
    marcapasso: () => ({ b: reg(70, { p: 0, spk: 1.6, w: 1.9, q: 0, r: 1, s: .5, ta: -.35, to: .34 }) }),
    brugada: () => ({ b: reg(72, { q: 0, r: .55, s: 0, st: .42, ta: -.3, to: .3, tw: .06 }) })
  };

  // Traçado de 6 s a 25 mm/s: 100 px por segundo e 40 px por mV.
  function svg(id, big) {
    const r = R[id](), W = 600, H = 150, y0 = 96, pts = [];
    for (let i = 0; i <= 1200; i++) {
      const t = i / 200; let y = r.base ? r.base(t) : 0;
      for (const [tb, o] of r.b) { const d = t - tb; if (d > -.5 && d < .8) y += beat(d, o); }
      if (r.ps) for (const tp of r.ps) y += G(t, tp, .12, .028);
      pts.push((t * 100).toFixed(1) + "," + (y0 - y * 40).toFixed(1));
    }
    return `<svg class="ecg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Traçado de ECG">
<defs><pattern id="g1${id}" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="var(--ecg-g1)" stroke-width=".5"/></pattern>
<pattern id="g2${id}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#g1${id})"/><path d="M20 0H0V20" fill="none" stroke="var(--ecg-g2)" stroke-width=".8"/></pattern></defs>
<rect width="${W}" height="${H}" fill="url(#g2${id})"/><polyline points="${pts.join(" ")}" fill="none" stroke="var(--ecg-ln)" stroke-width="${big ? 1.3 : 1.6}" stroke-linejoin="round"/></svg>`;
  }

  window.ECG = { svg, list: [
    { i: "sinusal", n: "Ritmo sinusal", c: ["Onda P positiva em D2 antes de cada QRS", "Frequência de 50 a 100 bpm", "PR de 120 a 200 ms; QRS menor que 120 ms"], x: "Padrão de referência para comparar os demais." },
    { i: "bradi", n: "Bradicardia sinusal", c: ["Ritmo sinusal com frequência abaixo de 50 bpm"], x: "Tratar só se houver sintomas ou instabilidade: atropina 1 mg EV (até 3 mg); sem resposta, marca-passo transcutâneo, dopamina ou adrenalina em infusão." },
    { i: "taqui", n: "Taquicardia sinusal", c: ["Ritmo sinusal com frequência acima de 100 bpm", "P visível antes de cada QRS"], x: "É resposta a algo: procurar dor, febre, hipovolemia, anemia, hipóxia, TEP, tireotoxicose. Trata-se a causa." },
    { i: "fa", n: "Fibrilação atrial", c: ["RR irregularmente irregular", "Ausência de onda P", "Linha de base com ondas f finas"], x: "Instável: cardioversão sincronizada. Estável: controle de frequência e decisão de anticoagulação pelo CHA2DS2-VASc." },
    { i: "flutter", n: "Flutter atrial", c: ["Ondas F em dente de serra, cerca de 300 por minuto", "Condução AV fixa (2:1, 3:1, 4:1)", "RR em geral regular"], x: "Conduta semelhante à da FA. Responde bem à cardioversão elétrica com baixa energia e à ablação." },
    { i: "tsv", n: "Taquicardia supraventricular", c: ["Taquicardia regular de QRS estreito, 150 a 250 bpm", "Onda P ausente ou retrógrada", "Início e término súbitos"], x: "Estável: manobra vagal (Valsalva modificada) e, se não reverter, adenosina 6 mg EV em bolus rápido, depois 12 mg. Instável: cardioversão sincronizada." },
    { i: "tv", n: "Taquicardia ventricular monomórfica", c: ["Taquicardia regular de QRS largo (120 ms ou mais)", "Dissociação AV, batimentos de fusão ou captura quando visíveis"], x: "Sem pulso: desfibrilar e RCP. Com pulso e instável: cardioversão sincronizada. Estável: amiodarona 150 mg EV em 10 min." },
    { i: "fv", n: "Fibrilação ventricular", c: ["Ondulações caóticas, sem QRS identificável", "Sem pulso"], x: "Desfibrilação imediata e RCP. Adrenalina após o 2º choque e amiodarona após o 3º." },
    { i: "assistolia", n: "Assistolia", c: ["Linha isoelétrica", "Confirmar cabos, ganho e derivações"], x: "Ritmo não chocável: RCP, adrenalina 1 mg a cada 3 a 5 min e busca de causas reversíveis." },
    { i: "bav1", n: "BAV de 1º grau", c: ["PR acima de 200 ms, constante", "Toda onda P conduz"], x: "Em geral benigno. Rever fármacos que deprimem o nó AV." },
    { i: "mobitz1", n: "BAV de 2º grau Mobitz I (Wenckebach)", c: ["PR aumenta progressivamente até uma P bloqueada", "Ciclos que se repetem"], x: "Costuma ser nodal e benigno. Tratar só se sintomático." },
    { i: "mobitz2", n: "BAV de 2º grau Mobitz II", c: ["PR constante nos batimentos conduzidos", "Onda P bloqueada de forma súbita"], x: "Bloqueio infranodal, com risco de evoluir para BAV total: indicação de marca-passo." },
    { i: "bavt", n: "BAV total (3º grau)", c: ["Ondas P e complexos QRS sem relação entre si", "Frequência atrial maior que a ventricular", "Escape lento, em geral de QRS largo"], x: "Sintomático: marca-passo transcutâneo como ponte, dopamina ou adrenalina, e marca-passo definitivo." },
    { i: "supra", n: "Infarto com supra de ST", c: ["Elevação do ponto J em duas derivações contíguas", "1 mm ou mais (critérios próprios em V2 e V3)", "Onda Q patológica e alterações recíprocas"], x: "Reperfusão imediata: angioplastia primária em até 90 a 120 min ou fibrinolítico em até 30 min." },
    { i: "isquemia", n: "Infra de ST e inversão de T", c: ["Infradesnivelamento horizontal ou descendente de ST", "Onda T invertida e simétrica"], x: "No contexto de dor torácica, síndrome coronariana sem supra: troponina seriada, antiagregação, anticoagulação e estratificação." },
    { i: "hiperk", n: "Hipercalemia", c: ["Onda T alta, apiculada e de base estreita", "Achatamento de P e aumento do PR", "Alargamento do QRS, até padrão sinusoidal"], x: "Gluconato de cálcio 10% 10 mL EV, insulina com glicose, salbutamol e remoção do potássio." },
    { i: "esv", n: "Extrassístole ventricular", c: ["Batimento precoce de QRS largo, sem P antes", "Onda T oposta ao QRS", "Pausa compensatória"], x: "Isolada e sem cardiopatia: tranquilizar. Frequente: investigar cardiopatia e eletrólitos." },
    { i: "wpw", n: "Pré-excitação (Wolff-Parkinson-White)", c: ["PR curto, abaixo de 120 ms", "Onda delta: início do QRS empastado", "QRS alargado"], x: "FA pré-excitada (irregular, de QRS largo e variável): não usar adenosina, betabloqueador, bloqueador de cálcio nem digoxina. Instável: cardioversão; estável: procainamida ou amiodarona. Definitivo: ablação da via acessória." },
    { i: "brd", n: "Bloqueio de ramo direito", c: ["QRS de 120 ms ou mais", "rSR' (orelha de coelho) em V1 e V2", "S empastada em DI e V6"], x: "Pode ser variante normal. Novo, com dor torácica ou dispneia: pensar em embolia pulmonar e isquemia." },
    { i: "bre", n: "Bloqueio de ramo esquerdo", c: ["QRS de 120 ms ou mais", "QS ou rS largo em V1", "R alargada e entalhada em DI, aVL, V5 e V6, sem q septal", "ST e T opostos ao QRS"], x: "Quase sempre indica cardiopatia. Com dor torácica, usar os critérios de Sgarbossa para infarto." },
    { i: "pericardite", n: "Pericardite aguda", c: ["Supra de ST difuso e côncavo, em várias paredes", "Infra do segmento PR", "Sem imagem em espelho (exceto aVR e V1)"], x: "AINE em dose alta ou AAS com colchicina por 3 meses. Ecocardiograma para derrame; troponina alta sugere miopericardite." },
    { i: "hipok", n: "Hipocalemia", c: ["Onda T achatada", "Onda U proeminente", "Infra de ST discreto e QT (QU) aparentemente longo"], x: "Repor potássio (e magnésio). Risco de arritmias, sobretudo com digoxina." },
    { i: "torsades", n: "Torsades de pointes", c: ["Taquicardia ventricular polimórfica", "QRS que mudam de amplitude girando em torno da linha de base", "Associada a QT longo"], x: "Sulfato de magnésio 2 g EV. Sem pulso: desfibrilar. Suspender fármacos que alargam o QT e corrigir potássio." },
    { i: "juncional", n: "Ritmo juncional", c: ["QRS estreito sem onda P antes", "Frequência de 40 a 60 bpm", "P retrógrada pode aparecer depois do QRS"], x: "Procurar causa: intoxicação digitálica, isquemia inferior, fármacos. Tratar se instável." },
    { i: "tam", n: "Taquicardia atrial multifocal", c: ["Ritmo irregular, acima de 100 bpm", "Pelo menos 3 morfologias diferentes de onda P", "PR variável"], x: "Típica de DPOC descompensada. Tratar a doença de base, corrigir hipóxia, potássio e magnésio. Cardioversão não funciona." },
    { i: "marcapasso", n: "Ritmo de marca-passo", c: ["Espícula antes do QRS", "QRS largo, com morfologia de bloqueio de ramo esquerdo (estimulação do VD)"], x: "Verificar captura (espícula seguida de QRS) e sensibilidade. Falha de captura: avaliar bateria e cabo." },
    { i: "brugada", n: "Padrão de Brugada (tipo 1)", c: ["Supra de ST de 2 mm ou mais em V1 e V2, descendente e convexo", "Seguido de onda T invertida", "Pode surgir com febre"], x: "Risco de morte súbita. Tratar febre, evitar fármacos desencadeantes e encaminhar para avaliação de cardiodesfibrilador." },
    { i: "qtlongo", n: "QT longo", c: ["QTc acima de 450 ms em homens e 460 ms em mulheres", "Risco alto com QTc de 500 ms ou mais"], x: "Rever fármacos, corrigir potássio e magnésio. Torsades: sulfato de magnésio 2 g EV." }
  ] };
})();

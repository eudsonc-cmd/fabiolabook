// Calculadoras. Cada item: {id, n, cat, d, f:[campos], r(v) -> {v, t, lv}}
// Campo: {k, l, t:"n" número | "s" seleção | "c" caixa | "d" data, u unidade, o opções [[rótulo, valor]], p pontos}
(function () {
  const ok = (...x) => x.every(n => typeof n === "number" && isFinite(n));
  const f1 = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  const f0 = n => Math.round(n).toLocaleString("pt-BR");
  const f2 = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  const sexo = { k: "sx", l: "Sexo", t: "s", o: [["Feminino", 0], ["Masculino", 1]] };
  const num = (k, l, u) => ({ k, l, t: "n", u });
  // Escore de caixas de seleção: itens [[rótulo, pontos]], interp(total) -> [texto, nível]
  const sc = (id, n, cat, d, items, interp) => ({
    id, n, cat, d, f: items.map((it, i) => ({ k: "i" + i, l: it[0], t: "c", p: it[1] })),
    r: v => { let s = 0; items.forEach((it, i) => { if (v["i" + i]) s += it[1]; }); const [t, lv] = interp(s); return { v: f1(s) + (s === 1 ? " ponto" : " pontos"), t, lv }; }
  });
  // Escore de seleções: campos com opções pontuadas
  const ss = (id, n, cat, d, fields, interp) => ({
    id, n, cat, d, f: fields.map((x, i) => ({ k: "s" + i, l: x[0], t: "s", o: x[1] })),
    r: v => { let s = 0; fields.forEach((x, i) => s += v["s" + i]); if (!ok(s)) return null; const [t, lv] = interp(s); return { v: f0(s) + " pontos", t, lv }; }
  });

  window.CALCS = [
    // ───────── Rim
    { id: "ckdepi", n: "TFG estimada (CKD-EPI 2021)", cat: "Rim", d: "Equação sem variável de raça, pela creatinina.",
      f: [num("cr", "Creatinina", "mg/dL"), num("id", "Idade", "anos"), sexo],
      r: v => { if (!ok(v.cr, v.id, v.sx) || v.cr <= 0) return null; const k = v.sx ? .9 : .7, a = v.sx ? -.302 : -.241;
        const g = 142 * Math.min(v.cr / k, 1) ** a * Math.max(v.cr / k, 1) ** -1.2 * .9938 ** v.id * (v.sx ? 1 : 1.012);
        const e = g >= 90 ? "G1: normal ou alta" : g >= 60 ? "G2: levemente reduzida" : g >= 45 ? "G3a: leve a moderada" : g >= 30 ? "G3b: moderada a grave" : g >= 15 ? "G4: gravemente reduzida" : "G5: falência renal";
        return { v: f0(g) + " mL/min/1,73 m²", t: e, lv: g >= 60 ? "ok" : g >= 30 ? "warn" : "bad" }; } },
    { id: "cg", n: "Clearance de creatinina (Cockcroft-Gault)", cat: "Rim", d: "Usada para ajuste de dose de medicamentos.",
      f: [num("cr", "Creatinina", "mg/dL"), num("id", "Idade", "anos"), num("p", "Peso", "kg"), sexo],
      r: v => { if (!ok(v.cr, v.id, v.p, v.sx) || v.cr <= 0) return null; const c = (140 - v.id) * v.p / (72 * v.cr) * (v.sx ? 1 : .85);
        return { v: f0(c) + " mL/min", t: c >= 60 ? "Sem ajuste para a maioria dos fármacos." : c >= 30 ? "Conferir ajuste de dose." : "Muitos fármacos exigem ajuste ou são contraindicados.", lv: c >= 60 ? "ok" : c >= 30 ? "warn" : "bad" }; } },
    // ───────── Geral
    { id: "imc", n: "Índice de massa corporal", cat: "Geral", d: "", f: [num("p", "Peso", "kg"), num("a", "Altura", "cm")],
      r: v => { if (!ok(v.p, v.a) || v.a <= 0) return null; const i = v.p / (v.a / 100) ** 2;
        const t = i < 18.5 ? "Baixo peso" : i < 25 ? "Eutrofia" : i < 30 ? "Sobrepeso" : i < 35 ? "Obesidade grau 1" : i < 40 ? "Obesidade grau 2" : "Obesidade grau 3";
        return { v: f1(i) + " kg/m²", t, lv: i >= 18.5 && i < 25 ? "ok" : i < 30 ? "warn" : "bad" }; } },
    { id: "sc", n: "Superfície corporal (Mosteller)", cat: "Geral", d: "", f: [num("p", "Peso", "kg"), num("a", "Altura", "cm")],
      r: v => ok(v.p, v.a) ? { v: f2(Math.sqrt(v.p * v.a / 3600)) + " m²", t: "Raiz quadrada de (peso × altura ÷ 3.600)." } : null },
    { id: "pesoideal", n: "Peso ideal (Devine)", cat: "Geral", d: "Útil para volume corrente e doses.", f: [num("a", "Altura", "cm"), sexo],
      r: v => { if (!ok(v.a, v.sx)) return null; const pi = (v.sx ? 50 : 45.5) + 2.3 * (v.a / 2.54 - 60);
        return { v: f1(pi) + " kg", t: "Volume corrente protetor (6 mL/kg): " + f0(pi * 6) + " mL." }; } },
    { id: "pam", n: "Pressão arterial média", cat: "Geral", d: "", f: [num("s", "Sistólica", "mmHg"), num("d", "Diastólica", "mmHg")],
      r: v => { if (!ok(v.s, v.d)) return null; const m = (v.s + 2 * v.d) / 3; return { v: f0(m) + " mmHg", t: m < 65 ? "Abaixo de 65 mmHg: hipoperfusão provável." : "Alvo na sepse: 65 mmHg ou mais.", lv: m < 65 ? "bad" : "ok" }; } },
    { id: "gotejamento", n: "Gotejamento de soro", cat: "Geral", d: "Macrogotas: 20 gotas por mL. Microgotas: 60 por mL.", f: [num("vol", "Volume", "mL"), num("h", "Tempo", "horas")],
      r: v => ok(v.vol, v.h) && v.h > 0 ? { v: f0(v.vol / (v.h * 3)) + " gotas/min", t: f0(v.vol / v.h) + " microgotas/min, igual a " + f0(v.vol / v.h) + " mL/h na bomba." } : null },
    { id: "ldl", n: "LDL (Friedewald)", cat: "Geral", d: "Válida com triglicerídeos abaixo de 400 mg/dL.", f: [num("ct", "Colesterol total", "mg/dL"), num("hdl", "HDL", "mg/dL"), num("tg", "Triglicerídeos", "mg/dL")],
      r: v => { if (!ok(v.ct, v.hdl, v.tg)) return null; if (v.tg >= 400) return { v: "Não se aplica", t: "Triglicerídeos de 400 ou mais: pedir LDL direto.", lv: "warn" };
        return { v: f0(v.ct - v.hdl - v.tg / 5) + " mg/dL", t: "Não-HDL: " + f0(v.ct - v.hdl) + " mg/dL." }; } },
    // ───────── Eletrólitos e gasometria
    { id: "nacorr", n: "Sódio corrigido pela glicemia", cat: "Eletrólitos e gasometria", d: "", f: [num("na", "Sódio", "mEq/L"), num("g", "Glicemia", "mg/dL")],
      r: v => ok(v.na, v.g) ? { v: f1(v.na + 1.6 * (v.g - 100) / 100) + " mEq/L", t: "Soma 1,6 mEq/L para cada 100 mg/dL de glicemia acima de 100." } : null },
    { id: "aniongap", n: "Ânion gap", cat: "Eletrólitos e gasometria", d: "", f: [num("na", "Sódio", "mEq/L"), num("cl", "Cloro", "mEq/L"), num("b", "Bicarbonato", "mEq/L"), num("alb", "Albumina (opcional)", "g/dL")],
      r: v => { if (!ok(v.na, v.cl, v.b)) return null; const ag = v.na - v.cl - v.b; const c = ok(v.alb) ? ag + 2.5 * (4 - v.alb) : null;
        return { v: f1(ag) + " mEq/L", t: (c !== null ? "Corrigido pela albumina: " + f1(c) + ". " : "") + "Normal de 8 a 12.", lv: (c ?? ag) > 12 ? "warn" : "ok" }; } },
    { id: "osm", n: "Osmolaridade sérica", cat: "Eletrólitos e gasometria", d: "", f: [num("na", "Sódio", "mEq/L"), num("g", "Glicemia", "mg/dL"), num("u", "Ureia", "mg/dL")],
      r: v => ok(v.na, v.g, v.u) ? { v: f0(2 * v.na + v.g / 18 + v.u / 6) + " mOsm/L", t: "Normal de 275 a 295. Osmolaridade efetiva: " + f0(2 * v.na + v.g / 18) + "." } : null },
    { id: "cacorr", n: "Cálcio corrigido pela albumina", cat: "Eletrólitos e gasometria", d: "", f: [num("ca", "Cálcio total", "mg/dL"), num("alb", "Albumina", "g/dL")],
      r: v => ok(v.ca, v.alb) ? { v: f1(v.ca + .8 * (4 - v.alb)) + " mg/dL", t: "Normal de 8,5 a 10,2." } : null },
    { id: "agualivre", n: "Déficit de água livre", cat: "Eletrólitos e gasometria", d: "Na hipernatremia.", f: [num("na", "Sódio", "mEq/L"), num("p", "Peso", "kg"), sexo],
      r: v => ok(v.na, v.p, v.sx) ? { v: f1((v.sx ? .6 : .5) * v.p * (v.na / 140 - 1)) + " L", t: "Corrigir no máximo 10 a 12 mEq/L em 24 h." } : null },
    { id: "winter", n: "pCO2 esperada (Winter)", cat: "Eletrólitos e gasometria", d: "Na acidose metabólica.", f: [num("b", "Bicarbonato", "mEq/L"), num("pc", "pCO2 medida (opcional)", "mmHg")],
      r: v => { if (!ok(v.b)) return null; const e = 1.5 * v.b + 8; let t = "Faixa esperada: " + f0(e - 2) + " a " + f0(e + 2) + " mmHg.";
        if (ok(v.pc)) t += v.pc > e + 2 ? " Medida acima: acidose respiratória associada." : v.pc < e - 2 ? " Medida abaixo: alcalose respiratória associada." : " Compensação adequada.";
        return { v: f0(e) + " mmHg", t }; } },
    { id: "pf", n: "Relação PaO2/FiO2", cat: "Eletrólitos e gasometria", d: "", f: [num("pa", "PaO2", "mmHg"), num("fi", "FiO2", "%")],
      r: v => { if (!ok(v.pa, v.fi) || v.fi <= 0) return null; const r = v.pa / (v.fi / 100);
        return { v: f0(r), t: r > 300 ? "Sem critério de SDRA pela oxigenação." : r > 200 ? "SDRA leve (com PEEP de 5 ou mais)." : r > 100 ? "SDRA moderada." : "SDRA grave.", lv: r > 300 ? "ok" : r > 200 ? "warn" : "bad" }; } },
    // ───────── Coração e vasos
    { id: "qtc", n: "QT corrigido (Bazett)", cat: "Coração e vasos", d: "", f: [num("qt", "Intervalo QT", "ms"), num("fc", "Frequência cardíaca", "bpm")],
      r: v => { if (!ok(v.qt, v.fc) || v.fc <= 0) return null; const q = v.qt / Math.sqrt(60 / v.fc);
        return { v: f0(q) + " ms", t: q >= 500 ? "Alto risco de torsades de pointes." : q > 460 ? "Prolongado (limite: 450 em homens, 460 em mulheres)." : "Dentro do limite.", lv: q >= 500 ? "bad" : q > 460 ? "warn" : "ok" }; } },
    sc("chads", "CHA2DS2-VASc", "Coração e vasos", "Risco de AVC na fibrilação atrial.",
      [["Insuficiência cardíaca", 1], ["Hipertensão", 1], ["Idade de 75 anos ou mais", 2], ["Diabetes", 1], ["AVC, AIT ou embolia prévios", 2], ["Doença vascular (infarto, doença arterial periférica, placa aórtica)", 1], ["Idade de 65 a 74 anos", 1], ["Sexo feminino", 1]],
      s => s >= 2 ? ["Anticoagulação indicada com 2 ou mais pontos em homens e 3 ou mais em mulheres; considerar com um ponto a menos.", "warn"] : ["Baixo risco. Sexo feminino isolado não indica anticoagulação.", "ok"]),
    sc("hasbled", "HAS-BLED", "Coração e vasos", "Risco de sangramento com anticoagulante.",
      [["Hipertensão não controlada (PAS acima de 160)", 1], ["Função renal alterada", 1], ["Função hepática alterada", 1], ["AVC prévio", 1], ["Sangramento prévio ou predisposição", 1], ["INR lábil", 1], ["Idade acima de 65 anos", 1], ["Uso de antiagregante ou AINE", 1], ["Álcool em excesso", 1]],
      s => s >= 3 ? ["Alto risco de sangramento: corrigir fatores modificáveis e acompanhar de perto. Não contraindica anticoagular.", "warn"] : ["Risco baixo a moderado.", "ok"]),
    ss("heart", "Escore HEART", "Coração e vasos", "Dor torácica no pronto atendimento.",
      [["História", [["Pouco suspeita", 0], ["Moderadamente suspeita", 1], ["Altamente suspeita", 2]]],
       ["ECG", [["Normal", 0], ["Alteração inespecífica de repolarização", 1], ["Desvio significativo de ST", 2]]],
       ["Idade", [["Menos de 45 anos", 0], ["45 a 64 anos", 1], ["65 anos ou mais", 2]]],
       ["Fatores de risco", [["Nenhum", 0], ["1 ou 2", 1], ["3 ou mais, ou aterosclerose conhecida", 2]]],
       ["Troponina", [["Normal", 0], ["1 a 3 vezes o limite", 1], ["Mais de 3 vezes o limite", 2]]]],
      s => s <= 3 ? ["Baixo risco: considerar alta com seguimento.", "ok"] : s <= 6 ? ["Risco intermediário: observar e investigar.", "warn"] : ["Alto risco: estratégia invasiva precoce.", "bad"]),
    sc("wellstep", "Wells para embolia pulmonar", "Coração e vasos", "",
      [["Sinais clínicos de TVP", 3], ["Diagnóstico alternativo menos provável que TEP", 3], ["Frequência cardíaca acima de 100", 1.5], ["Imobilização ou cirurgia nas últimas 4 semanas", 1.5], ["TVP ou TEP prévios", 1.5], ["Hemoptise", 1], ["Câncer ativo", 1]],
      s => s > 4 ? ["TEP provável: angiotomografia.", "bad"] : ["TEP improvável: D-dímero; se negativo, afasta.", "ok"]),
    sc("wellstvp", "Wells para trombose venosa profunda", "Coração e vasos", "",
      [["Câncer ativo", 1], ["Paralisia, paresia ou imobilização recente do membro", 1], ["Acamado por mais de 3 dias ou cirurgia grande em 12 semanas", 1], ["Dor à palpação do trajeto venoso profundo", 1], ["Edema de todo o membro", 1], ["Panturrilha mais de 3 cm maior que a outra", 1], ["Edema com cacifo só no membro sintomático", 1], ["Veias colaterais superficiais (não varicosas)", 1], ["TVP prévia documentada", 1], ["Diagnóstico alternativo tão ou mais provável", -2]],
      s => s >= 2 ? ["TVP provável: ultrassom com Doppler.", "bad"] : ["TVP improvável: D-dímero; se negativo, afasta.", "ok"]),
    // ───────── Infecção e pulmão
    sc("curb65", "CURB-65", "Infecção e pulmão", "Gravidade da pneumonia adquirida na comunidade.",
      [["Confusão mental", 1], ["Ureia acima de 50 mg/dL", 1], ["Frequência respiratória de 30 ou mais", 1], ["PAS abaixo de 90 ou PAD de 60 ou menos", 1], ["Idade de 65 anos ou mais", 1]],
      s => s <= 1 ? ["Baixo risco: tratamento ambulatorial.", "ok"] : s === 2 ? ["Risco moderado: considerar internação.", "warn"] : ["Alto risco: internar; avaliar UTI se 4 ou 5.", "bad"]),
    sc("qsofa", "qSOFA", "Infecção e pulmão", "Triagem de maior risco em infecção. Não serve para excluir sepse.",
      [["Frequência respiratória de 22 ou mais", 1], ["Alteração do nível de consciência", 1], ["PAS de 100 mmHg ou menos", 1]],
      s => s >= 2 ? ["Maior risco de desfecho ruim: procurar disfunção orgânica.", "bad"] : ["Não exclui sepse: manter vigilância.", "ok"]),
    { id: "centor", n: "Centor modificado (McIsaac)", cat: "Infecção e pulmão", d: "Probabilidade de faringite estreptocócica.",
      f: [{ k: "a", l: "Febre acima de 38 °C", t: "c" }, { k: "b", l: "Ausência de tosse", t: "c" }, { k: "c", l: "Adenopatia cervical anterior dolorosa", t: "c" }, { k: "d", l: "Exsudato ou edema de amígdalas", t: "c" },
          { k: "id", l: "Idade", t: "s", o: [["3 a 14 anos", 1], ["15 a 44 anos", 0], ["45 anos ou mais", -1]] }],
      r: v => { if (!ok(v.id)) return null; const s = (v.a ? 1 : 0) + (v.b ? 1 : 0) + (v.c ? 1 : 0) + (v.d ? 1 : 0) + v.id;
        return { v: s + (s === 1 ? " ponto" : " pontos"), t: s <= 1 ? "Baixa probabilidade: sem teste e sem antibiótico." : s <= 3 ? "Probabilidade intermediária: teste rápido ou cultura." : "Alta probabilidade: testar ou tratar.", lv: s <= 1 ? "ok" : s <= 3 ? "warn" : "bad" }; } },
    // ───────── Neurologia e trauma
    ss("glasgow", "Escala de coma de Glasgow", "Neurologia e trauma", "",
      [["Abertura ocular", [["Espontânea", 4], ["Ao som", 3], ["À pressão", 2], ["Ausente", 1]]],
       ["Resposta verbal", [["Orientada", 5], ["Confusa", 4], ["Palavras", 3], ["Sons", 2], ["Ausente", 1]]],
       ["Resposta motora", [["Obedece a comandos", 6], ["Localiza", 5], ["Flexão normal (retirada)", 4], ["Flexão anormal", 3], ["Extensão", 2], ["Ausente", 1]]]],
      s => s <= 8 ? ["Trauma grave: indicação de via aérea definitiva.", "bad"] : s <= 12 ? ["Trauma moderado.", "warn"] : ["Trauma leve.", "ok"]),
    { id: "parkland", n: "Parkland (queimados)", cat: "Neurologia e trauma", d: "Ringer lactato nas primeiras 24 h, contadas do momento da queimadura.", f: [num("p", "Peso", "kg"), num("q", "Superfície queimada (2º e 3º graus)", "%")],
      r: v => { if (!ok(v.p, v.q)) return null; const t = 4 * v.p * v.q; return { v: f0(t) + " mL em 24 h", t: f0(t / 2) + " mL nas primeiras 8 h e " + f0(t / 2) + " mL nas 16 h seguintes. Pelo ATLS atual (2 mL/kg/%): " + f0(t / 2) + " mL em 24 h. Ajustar pela diurese." }; } },
    // ───────── Fígado e abdome
    ss("child", "Child-Pugh", "Fígado e abdome", "",
      [["Bilirrubina total", [["Menor que 2 mg/dL", 1], ["2 a 3 mg/dL", 2], ["Maior que 3 mg/dL", 3]]],
       ["Albumina", [["Maior que 3,5 g/dL", 1], ["2,8 a 3,5 g/dL", 2], ["Menor que 2,8 g/dL", 3]]],
       ["INR", [["Menor que 1,7", 1], ["1,7 a 2,3", 2], ["Maior que 2,3", 3]]],
       ["Ascite", [["Ausente", 1], ["Leve", 2], ["Moderada a grave", 3]]],
       ["Encefalopatia", [["Ausente", 1], ["Graus 1 e 2", 2], ["Graus 3 e 4", 3]]]],
      s => s <= 6 ? ["Classe A: doença compensada.", "ok"] : s <= 9 ? ["Classe B: comprometimento funcional significativo.", "warn"] : ["Classe C: doença descompensada.", "bad"]),
    { id: "meld", n: "MELD", cat: "Fígado e abdome", d: "", f: [num("bi", "Bilirrubina total", "mg/dL"), num("inr", "INR", ""), num("cr", "Creatinina", "mg/dL")],
      r: v => { if (!ok(v.bi, v.inr, v.cr)) return null; const m = 3.78 * Math.log(Math.max(v.bi, 1)) + 11.2 * Math.log(Math.max(v.inr, 1)) + 9.57 * Math.log(Math.min(Math.max(v.cr, 1), 4)) + 6.43;
        return { v: f0(m) + " pontos", t: "Valores abaixo de 1 são considerados 1; creatinina limitada a 4.", lv: m >= 20 ? "bad" : m >= 10 ? "warn" : "ok" }; } },
    sc("alvarado", "Alvarado", "Fígado e abdome", "Probabilidade de apendicite aguda.",
      [["Migração da dor para a fossa ilíaca direita", 1], ["Anorexia", 1], ["Náuseas ou vômitos", 1], ["Dor à palpação na fossa ilíaca direita", 2], ["Descompressão brusca dolorosa", 1], ["Febre", 1], ["Leucocitose", 2], ["Desvio à esquerda", 1]],
      s => s <= 4 ? ["Apendicite improvável.", "ok"] : s <= 6 ? ["Possível: observar e considerar imagem.", "warn"] : ["Provável: avaliação cirúrgica.", "bad"]),
    // ───────── Pediatria e obstetrícia
    { id: "holliday", n: "Hidratação de manutenção (Holliday-Segar)", cat: "Pediatria e obstetrícia", d: "", f: [num("p", "Peso", "kg")],
      r: v => { if (!ok(v.p) || v.p <= 0) return null; const p = v.p, t = p <= 10 ? p * 100 : p <= 20 ? 1000 + (p - 10) * 50 : 1500 + (p - 20) * 20;
        return { v: f0(t) + " mL/dia", t: f0(t / 24) + " mL/h. 100 mL/kg nos primeiros 10 kg, 50 mL/kg nos 10 seguintes e 20 mL/kg acima de 20 kg." }; } },
    ss("apgar", "Apgar", "Pediatria e obstetrícia", "Avaliar no 1º e no 5º minuto.",
      [["Frequência cardíaca", [["Ausente", 0], ["Menor que 100", 1], ["100 ou mais", 2]]],
       ["Respiração", [["Ausente", 0], ["Irregular ou choro fraco", 1], ["Choro forte", 2]]],
       ["Tônus", [["Flácido", 0], ["Alguma flexão", 1], ["Movimentos ativos", 2]]],
       ["Irritabilidade reflexa", [["Sem resposta", 0], ["Careta", 1], ["Choro ou tosse", 2]]],
       ["Cor", [["Cianose ou palidez", 0], ["Cianose de extremidades", 1], ["Rosado", 2]]]],
      s => s >= 7 ? ["Boa vitalidade.", "ok"] : s >= 4 ? ["Asfixia moderada.", "warn"] : ["Asfixia grave.", "bad"]),
    { id: "dpp", n: "Idade gestacional e data provável do parto", cat: "Pediatria e obstetrícia", d: "Pela data da última menstruação.", f: [{ k: "dum", l: "Data da última menstruação", t: "d" }],
      r: v => { if (!v.dum) return null; const d = new Date(v.dum + "T12:00:00"); if (isNaN(d)) return null; const dias = Math.floor((Date.now() - d) / 864e5); if (dias < 0 || dias > 320) return { v: "Confira a data", t: "A data precisa estar nos últimos 10 meses.", lv: "warn" };
        const p = new Date(d.getTime() + 280 * 864e5);
        return { v: Math.floor(dias / 7) + " semanas e " + dias % 7 + " dias", t: "Data provável do parto: " + p.toLocaleDateString("pt-BR") + "." }; } }
  ];
})();

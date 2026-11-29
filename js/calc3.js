// Calculadoras, terceira parte.
(function () {
  const ok = (...x) => x.every(n => typeof n === "number" && isFinite(n));
  const f1 = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  const f2 = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  const f0 = n => Math.round(n).toLocaleString("pt-BR");
  const num = (k, l, u) => ({ k, l, t: "n", u });
  const pts = s => s + (s === 1 ? " ponto" : " pontos");
  const sc = (id, n, cat, d, items, interp) => ({
    id, n, cat, d, f: items.map((it, i) => ({ k: "i" + i, l: it[0], t: "c", p: it[1] })),
    r: v => { let s = 0; items.forEach((it, i) => { if (v["i" + i]) s += it[1]; }); const [t, lv] = interp(s); return { v: pts(s), t, lv }; }
  });
  const ss = (id, n, cat, d, fields, interp) => ({
    id, n, cat, d, f: fields.map((x, i) => ({ k: "s" + i, l: x[0], t: "s", o: x[1] })),
    r: v => { let s = 0; fields.forEach((x, i) => s += v["s" + i]); if (!ok(s)) return null; const [t, lv] = interp(s); return { v: pts(s), t, lv }; }
  });

  window.CALCS.push(
    sc("crb65", "CRB-65", "Infecção e pulmão", "Versão do CURB-65 sem ureia, para a atenção primária.",
      [["Confusão mental", 1], ["Frequência respiratória de 30 ou mais", 1], ["PAS abaixo de 90 ou PAD de 60 ou menos", 1], ["Idade de 65 anos ou mais", 1]],
      s => s === 0 ? ["Baixo risco: tratamento ambulatorial.", "ok"] : s <= 2 ? ["Risco intermediário: considerar encaminhar para avaliação hospitalar.", "warn"] : ["Alto risco: internação com urgência.", "bad"]),
    sc("pesis", "PESI simplificado", "Coração e vasos", "Risco de morte em 30 dias na embolia pulmonar.",
      [["Idade acima de 80 anos", 1], ["Câncer", 1], ["Doença cardiopulmonar crônica", 1], ["FC de 110 ou mais", 1], ["PAS abaixo de 100", 1], ["Saturação abaixo de 90%", 1]],
      s => s === 0 ? ["Baixo risco: pode ser candidato a tratamento ambulatorial se estável e sem outras contraindicações.", "ok"] : ["Não é baixo risco: internar; avaliar disfunção de VD e troponina.", "warn"]),
    sc("bisap", "BISAP", "Fígado e abdome", "Gravidade da pancreatite aguda nas primeiras 24 horas.",
      [["Ureia acima de 53 mg/dL (BUN acima de 25)", 1], ["Alteração do nível de consciência", 1], ["Dois ou mais critérios de SIRS", 1], ["Idade acima de 60 anos", 1], ["Derrame pleural", 1]],
      s => s <= 2 ? ["Baixo risco de mortalidade.", "ok"] : ["3 ou mais: risco aumentado de mortalidade e de falência orgânica.", "bad"]),
    { id: "blatchford", n: "Glasgow-Blatchford", cat: "Fígado e abdome", d: "Hemorragia digestiva alta: necessidade de intervenção.",
      f: [num("ur", "Ureia", "mg/dL"), num("hb", "Hemoglobina", "g/dL"), { k: "sx", l: "Sexo", t: "s", o: [["Feminino", 0], ["Masculino", 1]] }, num("pas", "PAS", "mmHg"),
          { k: "fc", l: "FC de 100 ou mais", t: "c" }, { k: "mel", l: "Melena", t: "c" }, { k: "sin", l: "Síncope", t: "c" }, { k: "hep", l: "Doença hepática", t: "c" }, { k: "icc", l: "Insuficiência cardíaca", t: "c" }],
      r: v => { if (!ok(v.ur, v.hb, v.sx, v.pas)) return null; let s = 0; const b = v.ur / 2.14;
        s += b >= 70 ? 6 : b >= 28 ? 4 : b >= 22.4 ? 3 : b >= 18.2 ? 2 : 0;
        s += v.sx ? (v.hb < 10 ? 6 : v.hb < 12 ? 3 : v.hb < 13 ? 1 : 0) : (v.hb < 10 ? 6 : v.hb < 12 ? 1 : 0);
        s += v.pas < 90 ? 3 : v.pas < 100 ? 2 : v.pas < 110 ? 1 : 0;
        s += (v.fc ? 1 : 0) + (v.mel ? 1 : 0) + (v.sin ? 2 : 0) + (v.hep ? 2 : 0) + (v.icc ? 2 : 0);
        return { v: pts(s), t: s <= 1 ? "0 a 1: baixo risco; pode ser candidato a manejo ambulatorial." : "Risco de necessitar de transfusão, endoscopia terapêutica ou cirurgia aumenta com a pontuação: internar e endoscopia.", lv: s <= 1 ? "ok" : s <= 6 ? "warn" : "bad" }; } },
    { id: "fib4", n: "FIB-4", cat: "Fígado e abdome", d: "Estima fibrose hepática avançada na esteatose e nas hepatites.",
      f: [num("id", "Idade", "anos"), num("ast", "AST (TGO)", "U/L"), num("alt", "ALT (TGP)", "U/L"), num("pl", "Plaquetas", "mil/mm³")],
      r: v => { if (!ok(v.id, v.ast, v.alt, v.pl) || v.alt <= 0 || v.pl <= 0) return null; const f = v.id * v.ast / (v.pl * Math.sqrt(v.alt));
        return { v: f2(f), t: f < 1.3 ? "Abaixo de 1,3: fibrose avançada improvável." : f > 2.67 ? "Acima de 2,67: fibrose avançada provável; encaminhar ao hepatologista." : "Indeterminado: elastografia.", lv: f < 1.3 ? "ok" : f > 2.67 ? "bad" : "warn" }; } },
    { id: "choque", n: "Índice de choque", cat: "Coração e vasos", d: "Frequência cardíaca dividida pela pressão sistólica.",
      f: [num("fc", "Frequência cardíaca", "bpm"), num("pas", "PAS", "mmHg")],
      r: v => { if (!ok(v.fc, v.pas) || v.pas <= 0) return null; const i = v.fc / v.pas;
        return { v: f2(i), t: i < .9 ? "Abaixo de 0,9: esperado." : i < 1.4 ? "0,9 a 1,4: alerta para perda volêmica (na hemorragia pós-parto, considerar a partir de 1)." : "1,4 ou mais: choque provável; considerar transfusão.", lv: i < .9 ? "ok" : i < 1.4 ? "warn" : "bad" }; } },
    { id: "itb", n: "Índice tornozelo-braquial", cat: "Coração e vasos", d: "Maior PAS do tornozelo dividida pela maior PAS dos braços.",
      f: [num("tor", "Maior PAS do tornozelo", "mmHg"), num("bra", "Maior PAS dos braços", "mmHg")],
      r: v => { if (!ok(v.tor, v.bra) || v.bra <= 0) return null; const i = v.tor / v.bra;
        return { v: f2(i), t: i > 1.4 ? "Acima de 1,4: artérias incompressíveis (calcificação); usar índice hálux-braquial." : i >= 1 ? "1,0 a 1,4: normal." : i >= .91 ? "0,91 a 0,99: limítrofe." : i >= .5 ? "0,5 a 0,9: doença arterial periférica." : "Abaixo de 0,5: doença grave; compressão contraindicada.", lv: i > 1.4 ? "warn" : i >= .91 ? "ok" : i >= .5 ? "warn" : "bad" }; } },
    { id: "news2", n: "NEWS2", cat: "Infecção e pulmão", d: "Escore de alerta precoce de deterioração clínica.",
      f: [{ k: "fr", l: "Frequência respiratória", t: "s", o: [["8 ou menos", 3], ["9 a 11", 1], ["12 a 20", 0], ["21 a 24", 2], ["25 ou mais", 3]] },
          { k: "sat", l: "Saturação (escala 1)", t: "s", o: [["91% ou menos", 3], ["92 a 93%", 2], ["94 a 95%", 1], ["96% ou mais", 0]] },
          { k: "o2", l: "Oxigênio suplementar", t: "s", o: [["Não", 0], ["Sim", 2]] },
          { k: "pas", l: "PAS", t: "s", o: [["90 ou menos", 3], ["91 a 100", 2], ["101 a 110", 1], ["111 a 219", 0], ["220 ou mais", 3]] },
          { k: "fc", l: "Frequência cardíaca", t: "s", o: [["40 ou menos", 3], ["41 a 50", 1], ["51 a 90", 0], ["91 a 110", 1], ["111 a 130", 2], ["131 ou mais", 3]] },
          { k: "cs", l: "Consciência", t: "s", o: [["Alerta", 0], ["Confusão nova, responde à voz, à dor ou não responde", 3]] },
          { k: "tp", l: "Temperatura", t: "s", o: [["35,0 °C ou menos", 3], ["35,1 a 36,0 °C", 1], ["36,1 a 38,0 °C", 0], ["38,1 a 39,0 °C", 1], ["39,1 °C ou mais", 2]] }],
      r: v => { const k = ["fr", "sat", "o2", "pas", "fc", "cs", "tp"]; if (!ok(...k.map(x => v[x]))) return null; const s = k.reduce((a, x) => a + v[x], 0), tres = k.some(x => v[x] === 3);
        return { v: pts(s), t: s >= 7 ? "7 ou mais: risco alto; avaliação de emergência e considerar UTI." : s >= 5 ? "5 a 6: risco médio; avaliação médica urgente." : tres ? "Um parâmetro com 3 pontos: avaliação médica urgente." : "0 a 4: risco baixo; manter monitorização.", lv: s >= 7 ? "bad" : s >= 5 || tres ? "warn" : "ok" }; } },
    ss("silverman", "Boletim de Silverman-Andersen", "Pediatria e obstetrícia", "Desconforto respiratório do recém-nascido.",
      [["Movimento tórax-abdome", [["Sincronizado", 0], ["Declínio inspiratório", 1], ["Balancim", 2]]],
       ["Tiragem intercostal", [["Ausente", 0], ["Discreta", 1], ["Intensa", 2]]],
       ["Retração xifoide", [["Ausente", 0], ["Discreta", 1], ["Intensa", 2]]],
       ["Batimento de asa nasal", [["Ausente", 0], ["Discreto", 1], ["Intenso", 2]]],
       ["Gemido expiratório", [["Ausente", 0], ["Audível com estetoscópio", 1], ["Audível sem estetoscópio", 2]]]],
      s => s === 0 ? ["Sem desconforto.", "ok"] : s <= 4 ? ["1 a 4: desconforto leve a moderado.", "warn"] : ["5 ou mais: desconforto grave.", "bad"]),
    { id: "tig", n: "Taxa de infusão de glicose (TIG)", cat: "Pediatria e obstetrícia", d: "Usada no recém-nascido e na hipoglicemia.",
      f: [num("vz", "Velocidade da infusão", "mL/h"), num("gl", "Concentração de glicose", "%"), num("p", "Peso", "kg")],
      r: v => { if (!ok(v.vz, v.gl, v.p) || v.p <= 0) return null; const t = v.vz * v.gl * 10 / (v.p * 60);
        return { v: f1(t) + " mg/kg/min", t: t < 4 ? "Abaixo do usual para o recém-nascido (4 a 8 mg/kg/min)." : t <= 8 ? "Faixa usual no recém-nascido: 4 a 8 mg/kg/min." : t <= 12 ? "Alta: pensar em hiperinsulinismo se precisar de mais de 8 a 10." : "Muito alta: acesso central e investigação.", lv: t <= 8 ? "ok" : "warn" }; } },
    { id: "pesoped", n: "Peso estimado da criança", cat: "Pediatria e obstetrícia", d: "Estimativa para emergência quando não é possível pesar.",
      f: [num("id", "Idade", "anos")],
      r: v => { if (!ok(v.id) || v.id < 1 || v.id > 10) return null; const p = v.id * 2 + 8;
        return { v: f0(p) + " kg", t: "Fórmula (idade × 2) + 8, válida de 1 a 10 anos. Prefira o peso real ou fita de Broselow." }; } },
    sc("kocher", "Critérios de Kocher", "Pediatria e obstetrícia", "Artrite séptica do quadril na criança com claudicação.",
      [["Febre acima de 38,5 °C", 1], ["Não consegue apoiar o membro", 1], ["VHS acima de 40 mm/h", 1], ["Leucócitos acima de 12.000", 1]],
      s => s <= 1 ? ["Probabilidade baixa de artrite séptica.", "ok"] : s === 2 ? ["Probabilidade intermediária: punção articular.", "warn"] : ["3 ou 4: probabilidade alta; punção e drenagem com urgência.", "bad"]),
    ss("braden", "Escala de Braden", "Geral", "Risco de lesão por pressão.",
      [["Percepção sensorial", [["Totalmente limitada", 1], ["Muito limitada", 2], ["Levemente limitada", 3], ["Sem limitação", 4]]],
       ["Umidade", [["Constantemente úmida", 1], ["Muito úmida", 2], ["Ocasionalmente úmida", 3], ["Raramente úmida", 4]]],
       ["Atividade", [["Acamado", 1], ["Confinado à cadeira", 2], ["Anda ocasionalmente", 3], ["Anda frequentemente", 4]]],
       ["Mobilidade", [["Imóvel", 1], ["Muito limitada", 2], ["Levemente limitada", 3], ["Sem limitação", 4]]],
       ["Nutrição", [["Muito pobre", 1], ["Provavelmente inadequada", 2], ["Adequada", 3], ["Excelente", 4]]],
       ["Fricção e cisalhamento", [["Problema", 1], ["Problema potencial", 2], ["Sem problema aparente", 3]]]],
      s => s <= 9 ? ["Risco muito alto.", "bad"] : s <= 12 ? ["Risco alto.", "bad"] : s <= 14 ? ["Risco moderado.", "warn"] : s <= 18 ? ["Risco baixo.", "warn"] : ["Sem risco relevante.", "ok"]),
    { id: "insbasal", n: "Dose inicial de insulina basal", cat: "Geral", d: "Início no diabetes tipo 2 ou no paciente internado.",
      f: [num("p", "Peso", "kg"), { k: "pf", l: "Perfil", t: "s", o: [["Tipo 2 ambulatorial (início)", .1], ["Internado: idoso, frágil ou renal", .15], ["Internado: demais", .25]] }],
      r: v => { if (!ok(v.p, v.pf) || v.p <= 0) return null; const d = v.p * v.pf;
        return { v: f0(d) + " UI/dia", t: v.pf === .1 ? "No tipo 2, 10 UI ou 0,1 a 0,2 UI/kg de basal à noite; ajustar pela glicemia de jejum a cada 3 dias." : "No internado, basal-bolus: metade como basal e metade em bolus antes das refeições, com correção. Ajustar diariamente." }; } },
    { id: "def_k", n: "Concentração do potássio na solução", cat: "Eletrólitos e gasometria", d: "Confere a concentração e a velocidade da reposição de KCl.",
      f: [num("ml", "Ampolas de KCl 19,1% (10 mL)", "ampolas"), num("vol", "Volume final da solução", "mL"), num("vz", "Velocidade", "mL/h")],
      r: v => { if (!ok(v.ml, v.vol, v.vz) || v.vol <= 0) return null; const meq = v.ml * 25, conc = meq / v.vol * 1000, h = meq * v.vz / v.vol;
        return { v: f0(conc) + " mEq/L · " + f1(h) + " mEq/h", t: (conc > 60 ? "Concentração acima de 60 mEq/L: só em veia central. " : "Concentração aceitável em veia periférica (até 40 a 60 mEq/L). ") + (h > 20 ? "Velocidade acima de 20 mEq/h: exige monitorização cardíaca e acesso central." : "Velocidade usual até 10 mEq/h (até 20 mEq/h com monitorização).") , lv: conc > 60 || h > 20 ? "bad" : h > 10 ? "warn" : "ok" }; } }
  );
})();

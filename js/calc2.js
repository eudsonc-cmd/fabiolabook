// Calculadoras, segunda parte.
(function () {
  const ok = (...x) => x.every(n => typeof n === "number" && isFinite(n));
  const f1 = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  const f0 = n => Math.round(n).toLocaleString("pt-BR");
  const num = (k, l, u) => ({ k, l, t: "n", u });
  const sc = (id, n, cat, d, items, interp) => ({
    id, n, cat, d, f: items.map((it, i) => ({ k: "i" + i, l: it[0], t: "c", p: it[1] })),
    r: v => { let s = 0; items.forEach((it, i) => { if (v["i" + i]) s += it[1]; }); const [t, lv] = interp(s); return { v: f1(s) + (s === 1 ? " ponto" : " pontos"), t, lv }; }
  });
  const ss = (id, n, cat, d, fields, interp) => ({
    id, n, cat, d, f: fields.map((x, i) => ({ k: "s" + i, l: x[0], t: "s", o: x[1] })),
    r: v => { let s = 0; fields.forEach((x, i) => s += v["s" + i]); if (!ok(s)) return null; const [t, lv] = interp(s); return { v: f0(s) + " pontos", t, lv }; }
  });

  window.CALCS.push(
    { id: "fena", n: "Fração de excreção de sódio", cat: "Rim", d: "Na oligúria, sem uso de diurético.",
      f: [num("nau", "Sódio urinário", "mEq/L"), num("nap", "Sódio sérico", "mEq/L"), num("cru", "Creatinina urinária", "mg/dL"), num("crp", "Creatinina sérica", "mg/dL")],
      r: v => { if (!ok(v.nau, v.nap, v.cru, v.crp) || !v.nap || !v.cru) return null; const f = v.nau * v.crp / (v.nap * v.cru) * 100;
        return { v: f1(f) + "%", t: f < 1 ? "Abaixo de 1%: sugere causa pré-renal." : f > 2 ? "Acima de 2%: sugere necrose tubular aguda." : "Entre 1 e 2%: indeterminado.", lv: f < 1 ? "ok" : "warn" }; } },
    { id: "gasa", n: "Gradiente de albumina soro-ascite", cat: "Fígado e abdome", d: "", f: [num("s", "Albumina sérica", "g/dL"), num("a", "Albumina no líquido ascítico", "g/dL")],
      r: v => { if (!ok(v.s, v.a)) return null; const g = v.s - v.a;
        return { v: f1(g) + " g/dL", t: g >= 1.1 ? "1,1 ou mais: hipertensão portal (cirrose, insuficiência cardíaca, Budd-Chiari)." : "Abaixo de 1,1: sem hipertensão portal (carcinomatose, tuberculose, pancreatite, síndrome nefrótica)." }; } },
    sc("abcd2", "ABCD2", "Neurologia e trauma", "Risco de AVC após ataque isquêmico transitório.",
      [["Idade de 60 anos ou mais", 1], ["PA de 140/90 mmHg ou mais", 1], ["Fraqueza unilateral", 2], ["Alteração de fala sem fraqueza", 1], ["Duração de 60 minutos ou mais", 2], ["Duração de 10 a 59 minutos", 1], ["Diabetes", 1]],
      s => s <= 3 ? ["Risco baixo em 2 dias, mas todo AIT merece investigação rápida.", "ok"] : s <= 5 ? ["Risco moderado: investigar em 24 h.", "warn"] : ["Risco alto: internar e investigar.", "bad"]),
    sc("perc", "PERC", "Coração e vasos", "Só se aplica quando a probabilidade clínica de embolia pulmonar é baixa.",
      [["Idade de 50 anos ou mais", 1], ["Frequência cardíaca de 100 ou mais", 1], ["SpO2 abaixo de 95% em ar ambiente", 1], ["Edema unilateral de perna", 1], ["Hemoptise", 1], ["Cirurgia ou trauma em 4 semanas", 1], ["TVP ou TEP prévios", 1], ["Uso de estrogênio", 1]],
      s => s === 0 ? ["Todos negativos: embolia pulmonar afastada sem D-dímero.", "ok"] : ["Algum critério presente: pedir D-dímero.", "warn"]),
    ss("bishop", "Índice de Bishop", "Pediatria e obstetrícia", "Avalia o colo antes da indução do parto.",
      [["Dilatação", [["Fechado", 0], ["1 a 2 cm", 1], ["3 a 4 cm", 2], ["5 cm ou mais", 3]]],
       ["Apagamento", [["0 a 30%", 0], ["40 a 50%", 1], ["60 a 70%", 2], ["80% ou mais", 3]]],
       ["Altura da apresentação (De Lee)", [["−3", 0], ["−2", 1], ["−1 ou 0", 2], ["+1 ou +2", 3]]],
       ["Consistência", [["Firme", 0], ["Intermediária", 1], ["Amolecida", 2]]],
       ["Posição", [["Posterior", 0], ["Intermediária", 1], ["Centralizada", 2]]]],
      s => s >= 9 ? ["Colo favorável: indução com ocitocina.", "ok"] : s >= 6 ? ["Intermediário.", "warn"] : ["Colo desfavorável: preparo cervical antes da ocitocina.", "bad"]),
    { id: "tapse", n: "Dose de alteplase no AVC", cat: "Neurologia e trauma", d: "0,9 mg/kg, com máximo de 90 mg.", f: [num("p", "Peso", "kg")],
      r: v => { if (!ok(v.p) || v.p <= 0) return null; const t = Math.min(v.p * .9, 90);
        return { v: f1(t) + " mg no total", t: f1(t * .1) + " mg em bolus em 1 minuto e " + f1(t * .9) + " mg em 60 minutos." }; } },
    { id: "nacl3", n: "Variação do sódio com a infusão (Adrogué-Madias)", cat: "Eletrólitos e gasometria", d: "Estimativa do efeito de 1 litro da solução.",
      f: [num("na", "Sódio sérico", "mEq/L"), num("p", "Peso", "kg"), { k: "sx", l: "Sexo", t: "s", o: [["Feminino", .5], ["Masculino", .6]] },
          { k: "sol", l: "Solução", t: "s", o: [["NaCl 3% (513 mEq/L)", 513], ["SF 0,9% (154 mEq/L)", 154], ["Ringer lactato (130 mEq/L)", 130], ["NaCl 0,45% (77 mEq/L)", 77], ["SG 5% (0 mEq/L)", 0]] }],
      r: v => { if (!ok(v.na, v.p, v.sx, v.sol)) return null; const d = (v.sol - v.na) / (v.sx * v.p + 1);
        return { v: (d > 0 ? "+" : "") + f1(d) + " mEq/L por litro", t: "Para variar 1 mEq/L: " + f0(Math.abs(1000 / d)) + " mL. É uma estimativa: dosar o sódio de novo em 2 a 4 h." }; } }
  );
})();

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
      r: v => { if (!ok(v.s, v.a)) return null; const g = Math.round((v.s - v.a) * 10) / 10;
        return { v: f1(g) + " g/dL", t: g >= 1.1 ? "1,1 ou mais: hipertensão portal (cirrose, insuficiência cardíaca, Budd-Chiari)." : "Abaixo de 1,1: sem hipertensão portal (carcinomatose, tuberculose, pancreatite, síndrome nefrótica)." }; } },
    { id: "abcd2", n: "ABCD2", cat: "Neurologia e trauma", d: "Risco de AVC após ataque isquêmico transitório.",
      f: [{ k: "id", l: "Idade de 60 anos ou mais", t: "c", p: 1 }, { k: "pa", l: "PA de 140/90 mmHg ou mais", t: "c", p: 1 }, { k: "dm", l: "Diabetes", t: "c", p: 1 },
          { k: "cl", l: "Quadro clínico", t: "s", o: [["Fraqueza unilateral", 2], ["Alteração de fala sem fraqueza", 1], ["Outros sintomas", 0]] },
          { k: "du", l: "Duração dos sintomas", t: "s", o: [["60 minutos ou mais", 2], ["10 a 59 minutos", 1], ["Menos de 10 minutos", 0]] }],
      r: v => { if (!ok(v.cl, v.du)) return null; const s = (v.id ? 1 : 0) + (v.pa ? 1 : 0) + (v.dm ? 1 : 0) + v.cl + v.du;
        return { v: s + (s === 1 ? " ponto" : " pontos"), t: s <= 3 ? "Risco baixo em 2 dias, mas todo AIT merece investigação rápida." : s <= 5 ? "Risco moderado: investigar em 24 h." : "Risco alto: internar e investigar.", lv: s <= 3 ? "ok" : s <= 5 ? "warn" : "bad" }; } },
    { id: "perc", n: "PERC", cat: "Coração e vasos", d: "Regra para dispensar o D-dímero. Só vale com probabilidade clínica baixa de embolia pulmonar.",
      f: [{ k: "pb", l: "A probabilidade clínica de embolia pulmonar é baixa?", t: "s", o: [["Sim", 1], ["Não", 0]] },
          ...["Idade de 50 anos ou mais", "Frequência cardíaca de 100 ou mais", "SpO2 abaixo de 95% em ar ambiente", "Edema unilateral de perna", "Hemoptise", "Cirurgia ou trauma em 4 semanas", "TVP ou TEP prévios", "Uso de estrogênio"].map((l, i) => ({ k: "c" + i, l, t: "s", o: [["Não", 0], ["Sim", 1]] }))],
      r: v => { const c = [0, 1, 2, 3, 4, 5, 6, 7].map(i => v["c" + i]); if (!ok(v.pb, ...c)) return null;
        if (!v.pb) return { v: "Não se aplica", t: "A regra só vale com probabilidade clínica baixa. Use o escore de Wells e siga para D-dímero ou imagem.", lv: "warn" };
        const s = c.reduce((a, b) => a + b, 0);
        return s === 0 ? { v: "PERC negativo", t: "Os oito critérios ausentes: embolia pulmonar afastada sem D-dímero.", lv: "ok" } : { v: s + (s === 1 ? " critério presente" : " critérios presentes"), t: "A regra não afasta: pedir D-dímero.", lv: "warn" }; } },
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
      r: v => { if (!ok(v.na, v.p, v.sx, v.sol) || v.p <= 0 || v.na <= 0) return null; const d = (v.sol - v.na) / (v.sx * v.p + 1);
        if (Math.abs(d) < .05) return { v: "Sem variação", t: "A solução tem praticamente o mesmo sódio do paciente: não se espera mudança." };
        return { v: (d > 0 ? "+" : "") + f1(d) + " mEq/L por litro", t: "Para variar 1 mEq/L: " + f0(Math.abs(1000 / d)) + " mL. É uma estimativa: dosar o sódio de novo em 2 a 4 h." }; } }
  );
})();

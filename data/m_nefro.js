// Módulo: Nefrologia.
(function () {
  const a = "Nefrologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("nf-drc", "Doença renal crônica", "Taxa de filtração abaixo de 60 ou albuminúria por mais de 3 meses.",
    ["Estadiamento KDIGO: G1 a G5 pela filtração e A1 a A3 pela albuminúria", "Causas principais: diabetes e hipertensão", "Hemoglobina, cálcio, fósforo, PTH, vitamina D, bicarbonato, potássio"],
    [["Tratamento", "Pressão abaixo de 130/80.", "IECA ou BRA se albuminúria.", "Inibidor de SGLT2 (dapagliflozina 10 mg) com filtração de 20 ou mais.", "Diabético com albuminúria: finerenona.", "Estatina.", "Ajustar doses de remédios pela função renal.", "Anemia: ferro e eritropoetina se hemoglobina abaixo de 10.", "Fósforo alto: dieta e quelante; acidose: bicarbonato.", "Filtração abaixo de 30: nefrologista e preparo para terapia renal substitutiva."]],
    ["Evitar anti-inflamatórios, contraste desnecessário e metformina com filtração abaixo de 30.", "Indicações de diálise de urgência: acidose, hipercalemia, congestão refratária, uremia (pericardite, encefalopatia) e intoxicações dialisáveis."], ["dapagliflozina", "losartana", "enalapril", "bicarbonato"]);

  C("nf-acidobase", "Distúrbios ácido-base", "Interpretação em passos da gasometria arterial.",
    ["pH, PaCO2 e bicarbonato", "Ânion gap = Na − (Cl + HCO3); normal de 8 a 12", "Compensação esperada"],
    [["Passos", "pH abaixo de 7,35 é acidose; acima de 7,45 é alcalose.", "Acidose metabólica: PaCO2 esperada = 1,5 × HCO3 + 8 (± 2) (Winter).", "Gap aumentado: cetoacidose, lactato, insuficiência renal, intoxicações (metanol, etilenoglicol, salicilato).", "Gap normal: diarreia, acidose tubular renal, soro fisiológico em excesso.", "Gap aumentado: calcular delta-delta para distúrbio associado.", "Alcalose metabólica: vômitos, diuréticos; avaliar cloro urinário."]],
    ["Bicarbonato na acidose metabólica só em pH muito baixo ou perda de bicarbonato."], ["bicarbonato"]);

  C("nf-hipercalcemia", "Hipercalcemia", "Mais de 90% por hiperparatireoidismo primário ou câncer.",
    ["Cálcio corrigido pela albumina ou cálcio iônico", "PTH: alto (hiperparatireoidismo) ou suprimido (câncer, vitamina D, granulomas)", "Sintomas: poliúria, constipação, confusão, cálculos"],
    [["Grave (acima de 14 ou com sintomas)", "Soro fisiológico 200 a 300 mL/h, ajustando para diurese de 100 a 150 mL/h.", "Ácido zoledrônico 4 mg EV em 15 min (ação em 2 a 4 dias).", "Calcitonina 4 UI/kg a cada 12 h nas primeiras 48 h.", "Furosemida só depois de hidratar, se congestão.", "Granulomas ou linfoma: corticoide.", "Refratária ou insuficiência renal: diálise."]],
    ["Hiperparatireoidismo primário: cirurgia se sintomas, cálcio 1 acima do normal, osteoporose, cálculo ou menos de 50 anos."]);

  C("nf-hipernatremia", "Hipernatremia", "Sódio acima de 145 mEq/L. Quase sempre falta de água livre.",
    ["Volemia; acesso à água (idoso acamado, criança)", "Diabetes insípido: urina diluída com poliúria"],
    [["Tratamento", "Déficit de água livre = água corporal total × (Na/140 − 1).", "Repor com água por sonda ou soro glicosado 5%.", "Velocidade: queda de até 10 a 12 mEq/L em 24 h nas crônicas.", "Choque: soro fisiológico antes.", "Diabetes insípido central: desmopressina."]],
    ["Correção rápida demais causa edema cerebral."]);

  C("nf-hipomag", "Hipomagnesemia e hipofosfatemia", "Comuns em alcoolismo, diarreia, diuréticos e realimentação.",
    ["Magnésio baixo dificulta corrigir potássio e cálcio", "Fósforo abaixo de 1 mg/dL: fraqueza, insuficiência respiratória, hemólise"],
    [["Tratamento", "Magnésio grave ou com arritmia: sulfato de magnésio 1 a 2 g EV em 15 a 60 min.", "Leve: reposição oral.", "Fósforo grave: fosfato de potássio EV.", "Realimentação: progredir devagar e repor."]],
    ["Torsades de pointes: sulfato de magnésio 2 g EV."], ["sulfatomagnesio"]);

  C("nf-glomerulo", "Síndromes glomerulares no adulto", "Nefrítica (hematúria, hipertensão, edema) e nefrótica (proteinúria acima de 3,5 g ao dia, albumina baixa, edema, dislipidemia).",
    ["Urina com dismorfismo e cilindros hemáticos; proteinúria de 24 h ou relação proteína/creatinina", "Complemento, FAN, anti-DNA, ANCA, anti-MBG, sorologias (hepatites, HIV, sífilis), eletroforese de proteínas", "Biópsia renal"],
    [["Principais", "Nefrótica no adulto: glomeruloesclerose segmentar e focal, nefropatia membranosa (anti-PLA2R), lesão mínima, diabetes, amiloidose.", "Nefrítica: nefropatia por IgA, lúpus, vasculites ANCA, pós-infecciosa.", "Glomerulonefrite rapidamente progressiva: pulso de corticoide e encaminhar com urgência.", "Medidas gerais: IECA ou BRA, estatina, diurético, dieta sem sal; anticoagular se albumina muito baixa na membranosa."]],
    ["Hemorragia pulmonar com insuficiência renal: síndrome pulmão-rim, urgência."], ["prednisona", "furosemida", "losartana"]);
})();

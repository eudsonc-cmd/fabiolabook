// Módulo: Reumatologia.
(function () {
  const a = "Reumatologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("re-ar", "Artrite reumatoide", "Poliartrite simétrica de pequenas articulações das mãos, com rigidez matinal acima de 1 hora.",
    ["Fator reumatoide e anti-CCP; VHS e PCR", "Radiografia de mãos e pés: erosões", "Antes do tratamento: hemograma, função hepática e renal, hepatites B e C, tuberculose latente"],
    [["Tratamento", "Metotrexato 15 mg por semana, aumentando até 25 mg, com ácido fólico 5 mg por semana (outro dia).", "Prednisona em dose baixa como ponte por poucos meses.", "Meta: remissão ou baixa atividade (DAS28 ou CDAI) em 6 meses.", "Sem resposta: associar leflunomida, sulfassalazina ou hidroxicloroquina, ou biológico (anti-TNF)."]],
    ["Metotrexato: teratogênico; evitar álcool; acompanhar hemograma e transaminases.", "Rastrear tuberculose latente antes de biológico."], ["prednisona", "acidofolico"]);

  C("re-les", "Lúpus eritematoso sistêmico", "Doença autoimune multissistêmica, mais comum em mulheres jovens.",
    ["FAN (sensível), anti-DNA e anti-Sm (específicos), complemento", "Critérios EULAR/ACR 2019", "Urina e proteinúria em todas as consultas (nefrite)"],
    [["Tratamento", "Hidroxicloroquina 5 mg/kg/dia para todos (exame oftalmológico anual depois de 5 anos).", "Fotoproteção.", "Corticoide na menor dose possível.", "Nefrite: micofenolato ou ciclofosfamida com corticoide.", "Refratário: belimumabe ou rituximabe."]],
    ["Gestação planejada com doença inativa por 6 meses; anticorpos antifosfolípides e anti-Ro mudam o seguimento."], ["prednisona"]);

  C("re-espondilo", "Espondiloartrites", "Lombalgia inflamatória em jovem: começa antes dos 40, insidiosa, melhora com exercício, piora em repouso, acorda à noite.",
    ["Sacroiliíte na radiografia ou ressonância", "HLA-B27", "Uveíte, psoríase, doença inflamatória intestinal, entesite, dactilite"],
    [["Tratamento", "Anti-inflamatório em dose plena: primeira linha.", "Fisioterapia e exercício.", "Sem resposta a 2 anti-inflamatórios: anti-TNF ou anti-IL-17.", "Artrite periférica: sulfassalazina ou metotrexato."]],
    ["Artrite reativa: depois de infecção urinária ou intestinal, com conjuntivite e uretrite."], ["naproxeno", "ibuprofeno"]);

  C("re-artrose", "Osteoartrite", "Dor mecânica em joelhos, quadris e mãos; piora com uso, rigidez curta.",
    ["Diagnóstico clínico; radiografia confirma", "Afastar artrite inflamatória"],
    [["Tratamento", "Perda de peso e exercício de fortalecimento: base do tratamento.", "Anti-inflamatório tópico (diclofenaco gel) no joelho e mãos.", "Anti-inflamatório oral por períodos curtos; paracetamol tem efeito pequeno.", "Infiltração com corticoide nas crises.", "Duloxetina na dor crônica.", "Prótese se dor e limitação refratárias."]],
    ["Glucosamina e condroitina têm benefício incerto."], ["diclofenaco", "paracetamol"]);

  C("re-vasculite", "Arterite de células gigantes e polimialgia reumática", "Acima de 50 anos. Cefaleia nova, claudicação de mandíbula e alteração visual (arterite) ou dor e rigidez de cinturas (polimialgia).",
    ["VHS e PCR muito altos", "Biópsia ou ultrassom de artéria temporal"],
    [["Tratamento", "Arterite sem perda visual: prednisona 40 a 60 mg ao dia.", "Com perda visual: metilprednisolona 500 a 1.000 mg EV por 3 dias.", "Polimialgia: prednisona 12,5 a 25 mg ao dia, com redução lenta em 1 a 2 anos.", "Tocilizumabe para poupar corticoide."]],
    ["Não esperar biópsia para iniciar o corticoide.", "Proteger osso: cálcio, vitamina D e bisfosfonato."], ["prednisona", "alendronato"]);

  C("re-esclero", "Esclerose sistêmica e miopatias inflamatórias", "Raynaud com espessamento da pele (esclerodermia); fraqueza proximal com CPK alta (polimiosite e dermatomiosite).",
    ["Esclerose: anticentrômero (limitada), anti-Scl-70 (difusa); capilaroscopia", "Dermatomiosite: heliótropo e pápulas de Gottron; rastrear câncer"],
    [["Condutas", "Raynaud: proteção do frio e anlodipino ou nifedipino.", "Crise renal esclerodérmica: IECA (captopril) mesmo com creatinina alta.", "Pulmão: micofenolato; hipertensão pulmonar com especialista.", "Miopatia: prednisona 1 mg/kg e imunossupressor."]],
    ["Evitar corticoide em dose alta na esclerose sistêmica (precipita crise renal)."], ["nifedipino", "anlodipino", "captopril"]);

  C("re-fibro", "Fibromialgia", "Dor difusa por mais de 3 meses com fadiga, sono não reparador e alteração cognitiva.",
    ["Critérios ACR 2016 (índice de dor difusa e escala de gravidade)", "Exames básicos: hemograma, VHS, PCR, TSH, CPK"],
    [["Tratamento", "Educação e exercício aeróbico gradual.", "Higiene do sono.", "Amitriptilina 10 a 25 mg à noite, ciclobenzaprina, duloxetina ou pregabalina.", "Terapia cognitivo-comportamental."]],
    ["Evitar opioides e corticoide."], ["amitriptilina", "ciclobenzaprina", "pregabalina"]);
})();

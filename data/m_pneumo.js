// Módulo: Pneumologia.
(function () {
  const a = "Pneumologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("pn-asma", "Asma: tratamento de manutenção", "Estratégia GINA: corticoide inalatório para todos, de preferência com formoterol.",
    ["Controle nas últimas 4 semanas: sintomas diurnos, despertares, uso de resgate, limitação", "Espirometria com prova broncodilatadora", "Técnica inalatória e adesão a cada consulta"],
    [["Etapas (via preferencial)", "Etapas 1 e 2: budesonida-formoterol 160/4,5 por demanda.", "Etapa 3: budesonida-formoterol em dose baixa de manutenção e resgate.", "Etapa 4: dose média de manutenção e resgate.", "Etapa 5: associar tiotrópio; avaliar biológico.", "Controlada por 3 meses: reduzir uma etapa."]],
    ["Salbutamol sozinho, sem corticoide inalatório, aumenta risco de morte.", "Crise grave prévia ou intubação: risco alto."], ["budesonidaformoterol", "beclometasona", "salbutamol", "montelucaste"]);

  C("pn-dpoc", "DPOC: tratamento de manutenção", "Obstrução não totalmente reversível: VEF1/CVF abaixo de 0,7 depois do broncodilatador.",
    ["Sintomas (mMRC ou CAT) e exacerbações no último ano: grupos A, B e E (GOLD)", "Eosinófilos no sangue", "Saturação; gasometria se abaixo de 92%"],
    [["Tratamento", "Parar de fumar e vacinas (influenza, pneumococo, VSR, covid).", "Grupo A: broncodilatador de longa ação.", "Grupo B: LABA com LAMA (formoterol com tiotrópio, por exemplo).", "Grupo E: LABA com LAMA; associar corticoide inalatório se eosinófilos de 300 ou mais.", "Reabilitação pulmonar.", "Oxigênio domiciliar: PaO2 de 55 ou menos, ou saturação de 88% ou menos (ou até 59 com cor pulmonale ou policitemia), por 15 h ou mais ao dia."]],
    ["Corticoide inalatório aumenta pneumonia na DPOC."]);

  C("pn-tep", "Embolia pulmonar: estratificação", "Complemento da conduta de trombose e embolia.",
    ["Wells ou Genebra; D-dímero se probabilidade baixa ou intermediária", "Angiotomografia", "Risco: instabilidade (alto), disfunção de VD e troponina (intermediário), PESI"],
    [["Conduta", "Alto risco (choque): trombólise com alteplase 100 mg em 2 h.", "Intermediário-alto: anticoagulação e monitorização; trombólise de resgate se deteriorar.", "Baixo risco: anticoagulante oral, pode ser ambulatorial.", "Tempo: 3 meses se fator transitório; prolongado se sem causa ou câncer."]],
    ["Contraindicação à trombólise com choque: embolectomia cirúrgica ou por cateter."], ["alteplase", "enoxaparina", "rivaroxabana", "apixabana", "heparina"]);

  C("pn-intersticial", "Doença pulmonar intersticial", "Dispneia progressiva, tosse seca, estertores em velcro e baqueteamento.",
    ["Tomografia de alta resolução: padrão de pneumonia intersticial usual (faveolamento basal)", "Exposições: amianto, aves, mofo, fármacos (amiodarona, nitrofurantoína, metotrexato)", "Autoanticorpos: doenças do tecido conjuntivo"],
    [["Conduta", "Afastar exposições.", "Fibrose pulmonar idiopática: nintedanibe ou pirfenidona.", "Pneumonite de hipersensibilidade: afastar antígeno e corticoide.", "Oxigênio e reabilitação.", "Avaliar transplante pulmonar."]],
    ["Corticoide não trata fibrose pulmonar idiopática."]);

  C("pn-tosse", "Tosse crônica", "Mais de 8 semanas. Causas principais: síndrome da tosse das vias aéreas superiores, asma, refluxo e IECA.",
    ["Radiografia de tórax", "Tabagismo e uso de IECA", "Espirometria"],
    [["Conduta", "Suspender IECA (melhora em até 4 semanas).", "Gotejamento pós-nasal: corticoide nasal e anti-histamínico.", "Asma: corticoide inalatório.", "Refluxo: medidas e inibidor de bomba por 8 semanas.", "Sem causa: tomografia e broncoscopia."]],
    ["Hemoptise, perda de peso ou tabagista: investigar câncer.", "Tosse por mais de 3 semanas: pedir baciloscopia ou teste rápido de tuberculose."], ["budesonidanasal", "omeprazol"]);

  C("pn-hemoptise", "Hemoptise", "Sangue vindo das vias aéreas. Maciça: mais de 100 a 600 mL em 24 h, ou qualquer volume que comprometa a respiração.",
    ["Diferenciar de hematêmese e sangramento nasal", "Causas: bronquiectasias, tuberculose, câncer, infecção, embolia", "Tomografia de tórax; broncoscopia"],
    [["Maciça", "Deitar sobre o lado que sangra.", "Intubação com tubo grosso ou seletiva para o lado sadio.", "Ácido tranexâmico.", "Arteriografia com embolização das artérias brônquicas.", "Cirurgia se falhar."]],
    ["A morte vem por asfixia, não por perda de sangue."], ["tranexamico"]);

  C("pn-sdra", "Síndrome do desconforto respiratório agudo", "Hipoxemia grave com infiltrado bilateral, em até 1 semana de um insulto.",
    ["Relação PaO2/FiO2: 200 a 300 leve, 100 a 200 moderada, abaixo de 100 grave", "Afastar edema cardiogênico", "Causas: pneumonia, sepse, aspiração, pancreatite, trauma"],
    [["Ventilação protetora", "Volume corrente de 6 mL/kg do peso predito.", "Pressão de platô abaixo de 30 e driving pressure abaixo de 15 cmH2O.", "PEEP ajustada à FiO2.", "PaO2/FiO2 abaixo de 150: posição prona por 16 h ou mais ao dia.", "Bloqueio neuromuscular nas primeiras 48 h em casos selecionados.", "Balanço hídrico conservador."]],
    ["Hipercapnia permissiva é aceitável se pH acima de 7,2."]);
})();

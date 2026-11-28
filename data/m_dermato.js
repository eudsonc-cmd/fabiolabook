// Módulo: Dermatologia.
(function () {
  const a = "Dermatologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("de-acne", "Acne vulgar", "Comedões, pápulas, pústulas e nódulos em face e tronco.",
    ["Grau: comedoniana, papulopustulosa leve a moderada, nodulocística", "Mulher com irregularidade menstrual e hirsutismo: pensar em SOP"],
    [["Tratamento", "Comedoniana: retinoide tópico (adapaleno 0,1%) à noite.", "Papulopustulosa: adapaleno com peróxido de benzoíla; associar clindamicina tópica.", "Moderada a grave: doxiciclina 100 mg ao dia por até 3 meses, sempre com tópico.", "Mulheres: anticoncepcional combinado ou espironolactona.", "Nodulocística ou cicatrizes: isotretinoína 0,5 mg/kg/dia (dermatologista)."]],
    ["Isotretinoína é teratogênica: dois métodos contraceptivos e teste de gravidez.", "Não usar antibiótico tópico sozinho (resistência)."], ["doxiciclina"]);

  C("de-psoriase", "Psoríase", "Placas eritematosas com escamas prateadas em cotovelos, joelhos, couro cabeludo e região lombar.",
    ["Extensão (superfície corporal, PASI)", "Artrite psoriásica: dor articular, dactilite, alteração das unhas", "Síndrome metabólica associada"],
    [["Tratamento", "Leve: corticoide tópico (clobetasol no corpo, menos potente na face e dobras) com calcipotriol.", "Hidratação da pele.", "Moderada a grave: fototerapia, metotrexato, acitretina, ciclosporina.", "Refratária: biológicos (anti-TNF, anti-IL-17, anti-IL-23)."]],
    ["Corticoide sistêmico pode desencadear psoríase pustulosa grave ao suspender."]);

  C("de-micoses", "Micoses superficiais", "Tinha do corpo, dos pés, das unhas, da cabeça, pitiríase versicolor e candidíase.",
    ["Exame micológico direto se dúvida", "Tinha da cabeça na criança: sempre tratamento oral"],
    [["Tratamento", "Tinha do corpo e pés: terbinafina ou clotrimazol creme por 2 a 4 semanas.", "Extensas: terbinafina 250 mg ao dia por 2 semanas ou fluconazol 150 mg por semana.", "Tinha da cabeça: griseofulvina 20 a 25 mg/kg/dia por 6 a 8 semanas ou terbinafina.", "Unhas: terbinafina 250 mg ao dia por 6 semanas (mãos) ou 12 semanas (pés).", "Pitiríase versicolor: cetoconazol xampu ou fluconazol 450 mg dose única.", "Candidíase intertriginosa: nistatina ou azol tópico e manter seco."]],
    ["Terbinafina oral: avaliar função hepática.", "Não usar creme com corticoide em micose (tinha incógnita)."], ["fluconazol", "nistatina"]);

  C("de-urticaria", "Urticária e angioedema", "Placas que somem em menos de 24 h. Crônica se mais de 6 semanas.",
    ["Sinais de anafilaxia", "Gatilhos: alimentos, fármacos (anti-inflamatórios), infecções", "Angioedema sem urticária: IECA ou angioedema hereditário"],
    [["Tratamento", "Anti-histamínico de segunda geração (loratadina, cetirizina, fexofenadina, bilastina) em dose padrão.", "Sem controle: até 4 vezes a dose em 2 a 4 semanas.", "Crise intensa: prednisona 20 a 40 mg por 3 a 5 dias.", "Crônica refratária: omalizumabe."]],
    ["Angioedema por IECA ou hereditário não responde a anti-histamínico e corticoide: icatibanto ou inibidor de C1.", "Anafilaxia: adrenalina IM."], ["loratadina", "prednisona", "adrenalina"]);

  C("de-melanoma", "Lesões de pele suspeitas de câncer", "Carcinoma basocelular, espinocelular e melanoma.",
    ["ABCDE: assimetria, bordas irregulares, várias cores, diâmetro acima de 6 mm, evolução", "Sinal do patinho feio: lesão diferente das outras", "Dermatoscopia"],
    [["Conduta", "Lesão suspeita de melanoma: biópsia excisional com margem estreita.", "Basocelular: pérola com telangiectasias; excisão.", "Espinocelular: lesão crostosa que sangra em área exposta; excisão.", "Ceratose actínica: crioterapia ou 5-fluorouracila tópico.", "Fotoproteção diária."]],
    ["Não fazer biópsia por raspagem em suspeita de melanoma (impede medir a espessura)."]);

  C("de-farmaco", "Farmacodermias graves", "Stevens-Johnson, necrólise epidérmica tóxica e DRESS.",
    ["Stevens-Johnson e necrólise: febre, lesões em alvo atípicas, descolamento de pele, mucosas", "DRESS: exantema, febre, eosinofilia, linfonodos e lesão de órgãos 2 a 8 semanas depois do fármaco", "Fármacos: alopurinol, anticonvulsivantes (carbamazepina, lamotrigina, fenitoína), sulfas, nevirapina"],
    [["Conduta", "Suspender o fármaco suspeito.", "Necrólise: unidade de queimados, cuidados de pele, olhos e mucosas, hidratação.", "DRESS: corticoide sistêmico.", "Registrar a alergia de forma bem visível."]],
    ["Envolvimento ocular: oftalmologista no início."], ["prednisona"]);

  C("de-hanseniase", "Hanseníase", "Manchas com alteração de sensibilidade, nervos espessados e dor.",
    ["Sensibilidade térmica, dolorosa e tátil nas lesões", "Palpação de nervos (ulnar, fibular, tibial)", "Baciloscopia de raspado; classificação operacional: paucibacilar (até 5 lesões) ou multibacilar"],
    [["Tratamento (PQT-U)", "Paucibacilar: 6 doses mensais de rifampicina, dapsona e clofazimina.", "Multibacilar: 12 doses mensais.", "Reação tipo 1 e neurite: prednisona 1 mg/kg.", "Eritema nodoso hansênico: talidomida (contraindicada em mulheres que podem engravidar) ou prednisona.", "Examinar contatos e vacinar com BCG.", "Notificar."]],
    ["Prevenção de incapacidades: avaliação neurológica no início, durante e na alta."], ["prednisona"]);

  C("de-impetigo", "Impetigo e foliculite", "Infecções bacterianas superficiais da pele.",
    ["Impetigo: crostas cor de mel; bolhoso por estafilococo", "Extensão e sinais sistêmicos"],
    [["Tratamento", "Localizado: mupirocina ou ácido fusídico 3 vezes ao dia por 5 a 7 dias.", "Extenso: cefalexina 25 a 50 mg/kg/dia (adulto 500 mg a cada 6 h) por 7 dias.", "Higiene e afastar da escola por 24 h depois do início."]],
    ["Glomerulonefrite pós-estreptocócica pode ocorrer depois de impetigo."], ["cefalexina"]);
})();

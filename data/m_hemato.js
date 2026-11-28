// Módulo: Hematologia.
(function () {
  const a = "Hematologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("hm-anemia", "Anemia: abordagem", "Classificar pelo VCM e pelos reticulócitos.",
    ["Microcítica: ferro, talassemia, doença crônica, sideroblástica", "Normocítica: doença crônica, renal, sangramento agudo, hemólise", "Macrocítica: B12, folato, álcool, hipotireoidismo, mielodisplasia, fármacos", "Reticulócitos altos: hemólise ou sangramento; baixos: produção"],
    [["Condutas", "Ferropriva: sulfato ferroso 40 a 60 mg de ferro elementar em dias alternados ou diário; procurar a causa (sangramento digestivo, menstrual).", "Ferro EV: intolerância, má absorção, doença renal, gestação no 2º e 3º trimestres com anemia importante.", "Deficiência de B12: cianocobalamina 1.000 mcg IM diário por 1 semana, semanal por 1 mês e mensal; ou oral em dose alta.", "Folato: ácido fólico 5 mg ao dia por 4 meses."]],
    ["Não dar ácido fólico sozinho em deficiência de B12 (piora o quadro neurológico).", "Homem ou mulher na pós-menopausa com ferropriva: investigar o tubo digestivo."], ["sulfatoferroso", "acidofolico"]);

  C("hm-falciforme", "Doença falciforme", "Crises vaso-oclusivas, anemia hemolítica, infecções e sequestro esplênico.",
    ["Eletroforese de hemoglobina (teste do pezinho)", "Na crise: hemograma, reticulócitos, radiografia de tórax se sintomas respiratórios"],
    [["Crise dolorosa", "Analgesia potente e rápida (morfina se necessário), em até 30 min.", "Hidratação sem excesso.", "Oxigênio se saturação baixa."],
     ["Síndrome torácica aguda", "Febre, dor torácica e infiltrado novo.", "Antibiótico (ceftriaxona com macrolídeo), oxigênio, analgesia, transfusão."],
     ["Manutenção", "Hidroxiureia.", "Penicilina profilática até 5 anos.", "Vacinas especiais (pneumococo, meningococo, Haemophilus).", "Doppler transcraniano de 2 a 16 anos."]],
    ["Febre na criança falciforme: emergência (asplenia funcional).", "Priapismo e AVC: urgências."], ["morfina", "ceftriaxona", "azitromicina", "acidofolico"]);

  C("hm-plaquetas", "Trombocitopenia", "Plaquetas abaixo de 150.000. Sangramento espontâneo é raro acima de 20.000.",
    ["Pseudotrombocitopenia por EDTA: repetir em citrato", "Esfregaço de sangue periférico: esquizócitos (microangiopatia)", "Causas: PTI, fármacos (heparina), infecção (dengue, HIV, hepatite C), hiperesplenismo, medula"],
    [["Condutas", "PTI com plaquetas abaixo de 30.000 ou sangramento: prednisona 1 mg/kg ou dexametasona 40 mg por 4 dias.", "Sangramento grave: imunoglobulina e transfusão de plaquetas.", "Trombocitopenia induzida por heparina (queda de 50% entre o 5º e 10º dia): suspender toda heparina e usar anticoagulante não heparínico.", "Púrpura trombocitopênica trombótica (anemia hemolítica com esquizócitos, plaquetas baixas, alterações neurológicas): plasmaférese urgente."]],
    ["Não transfundir plaquetas na PTT e na trombocitopenia por heparina sem sangramento grave."], ["prednisona", "dexametasona"]);

  C("hm-transfusao", "Transfusão de hemocomponentes", "Indicar pelo quadro clínico e não só pelo número.",
    ["Consentimento, tipagem e prova cruzada", "Reações: febre, urticária, sobrecarga, TRALI, hemolítica"],
    [["Indicações", "Hemácias: hemoglobina abaixo de 7 g/dL na maioria; abaixo de 8 em cardiopatas e cirurgia cardíaca. 1 concentrado sobe cerca de 1 g/dL.", "Plaquetas: abaixo de 10.000 profilático; abaixo de 50.000 para procedimento ou sangramento; abaixo de 100.000 em neurocirurgia. 1 unidade por 10 kg.", "Plasma: sangramento com INR acima de 1,5, transfusão maciça.", "Crioprecipitado: fibrinogênio abaixo de 150 a 200 mg/dL com sangramento."]],
    ["Reação hemolítica aguda (febre, dor lombar, hipotensão): parar a transfusão, manter acesso, hidratar e investigar."]);

  C("hm-anticoag", "Anticoagulação: manejo e reversão", "Escolha, ajuste e o que fazer em sangramento.",
    ["Função renal, peso, interações", "Varfarina: INR alvo 2 a 3 (2,5 a 3,5 em prótese mitral mecânica)"],
    [["Varfarina com INR alto", "INR acima do alvo sem sangramento: suspender doses e ajustar.", "INR acima de 10 sem sangramento: vitamina K 2,5 a 5 mg VO.", "Sangramento grave: vitamina K 10 mg EV e complexo protrombínico (ou plasma)."],
     ["Anticoagulantes diretos", "Sangramento grave: suspender, carvão ativado se ingestão recente.", "Dabigatrana: idarucizumabe.", "Rivaroxabana e apixabana: andexanete ou complexo protrombínico."]],
    ["Anticoagulantes diretos são contraindicados em prótese mecânica e estenose mitral moderada a grave."], ["varfarina", "rivaroxabana", "apixabana", "enoxaparina"]);

  C("hm-leucemia", "Suspeita de leucemia e linfoma", "Pancitopenia, blastos no sangue, linfonodos aumentados, sintomas B (febre, sudorese noturna, perda de peso).",
    ["Hemograma com esfregaço; LDH, ácido úrico", "Mielograma e imunofenotipagem", "Linfonodo acima de 2 cm, duro, por mais de 4 a 6 semanas: biópsia excisional"],
    [["Conduta", "Leucemia aguda: encaminhar com urgência ao hematologista.", "Leucemia promielocítica (coagulação intravascular): ácido transretinoico imediato.", "Prevenir lise tumoral: hidratação e alopurinol ou rasburicase.", "Hiperleucocitose com sintomas: leucoaférese ou citorredução."]],
    ["Síndrome de lise tumoral: ácido úrico, potássio e fósforo altos, cálcio baixo, insuficiência renal."], ["alopurinol"]);

  C("hm-mieloma", "Mieloma múltiplo", "Idoso com anemia, dor óssea, insuficiência renal e hipercalcemia (CRAB).",
    ["Eletroforese e imunofixação de proteínas no sangue e na urina, cadeias leves livres", "Radiografia de esqueleto ou tomografia de corpo inteiro de baixa dose", "Mielograma"],
    [["Conduta", "Encaminhar ao hematologista.", "Esquemas com bortezomibe, lenalidomida e dexametasona; transplante autólogo em elegíveis.", "Bisfosfonato para doença óssea.", "Hidratação e evitar anti-inflamatórios e contraste."]],
    ["Compressão medular: dexametasona e radioterapia urgentes."], ["dexametasona"]);
})();

// Módulo: Medicina de família e comunidade.
(function () {
  const a = "Medicina de família e comunidade";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("mf-rastreio", "Rastreamento no adulto", "O que rastrear em pessoas sem sintomas, conforme o Ministério da Saúde e o INCA. Rastrear só o que tem benefício comprovado.",
    ["Idade, sexo, história familiar, tabagismo e comorbidades", "Rastrear não é o mesmo que fazer check-up com muitos exames"],
    [["Recomendados", "Pressão arterial: a partir de 18 anos, a cada 1 a 2 anos se normal; todo ano se 40 anos ou mais ou com fatores de risco.", "Diabetes: adultos com pressão acima de 135/80 ou com sobrepeso e outro fator de risco; a partir de 35 a 45 anos em todos.", "Dislipidemia: homens a partir de 35 anos e mulheres a partir de 45 anos; antes, se houver risco cardiovascular.", "Câncer do colo do útero: citologia de 25 a 64 anos, a cada 3 anos depois de 2 exames anuais normais. Onde houver teste de DNA-HPV, a cada 5 anos.", "Câncer de mama: mamografia de 50 a 69 anos a cada 2 anos (o SUS ampliou o acesso a partir dos 40 anos, por decisão compartilhada).", "Câncer colorretal: de 50 a 75 anos, pesquisa de sangue oculto nas fezes anual ou colonoscopia a cada 10 anos.", "HIV, sífilis e hepatites B e C: ao menos uma vez na vida e conforme o risco.", "Tabagismo, uso de álcool e depressão: perguntar em toda consulta.", "Aneurisma de aorta: ultrassom uma vez em homens de 65 a 75 anos que já fumaram.", "Osteoporose: densitometria em mulheres a partir de 65 anos e antes, se houver risco."]],
    ["PSA de rotina não é recomendado pelo Ministério da Saúde: se o homem pedir, explicar os riscos e benefícios.", "Não rastrear câncer de colo antes dos 25 anos nem depois dos 64 com exames normais.", "Exames sem indicação geram achados incidentais e cascata de procedimentos."]);

  C("mf-vacina", "Calendário de vacinação do adulto e do idoso", "Conferir o cartão em toda consulta. Calendário do Programa Nacional de Imunizações.",
    ["Cartão de vacina, gestação, doenças crônicas, imunossupressão e profissão"],
    [["Adulto", "Hepatite B: 3 doses (0, 1 e 6 meses) se não vacinado.", "Difteria e tétano (dT): 3 doses se não vacinado; reforço a cada 10 anos.", "Febre amarela: dose única se nunca vacinado, conforme a área.", "Tríplice viral: 2 doses até 29 anos e 1 dose de 30 a 59 anos.", "Influenza: anual para os grupos prioritários.", "Covid-19: conforme a orientação vigente para cada grupo.", "HPV: conforme a faixa etária e os grupos ampliados pelo PNI."],
     ["Idoso", "Influenza todo ano.", "Pneumocócica 23-valente para idosos acamados ou institucionalizados.", "dT a cada 10 anos.", "Vírus sincicial respiratório e herpes-zóster: conforme disponibilidade e recomendação vigentes."],
     ["Gestante", "dTpa a partir de 20 semanas, em toda gestação.", "Hepatite B e influenza.", "Vírus sincicial respiratório no fim da gestação, conforme o PNI.", "Não aplicar tríplice viral, febre amarela (exceto em risco alto) e varicela."]],
    ["Vacinas de vírus vivo são contraindicadas em gestantes e imunossuprimidos.", "O calendário muda com frequência: conferir a versão mais recente do PNI."]);

  C("mf-ferimento", "Profilaxia do tétano e da raiva", "Indicação depende do tipo de ferimento, da situação vacinal e, na raiva, do animal.",
    ["Vacinação antitetânica: quantas doses e quando foi a última", "Ferimento limpo e superficial ou de risco (sujo, profundo, com tecido desvitalizado, mordedura)", "Raiva: espécie, local da mordida, gravidade e se o cão ou gato pode ser observado por 10 dias"],
    [["Tétano", "3 doses ou mais e última há menos de 5 anos: nada.", "Última dose entre 5 e 10 anos: reforço só se o ferimento for de risco.", "Última dose há mais de 10 anos: reforço.", "Menos de 3 doses ou não sabe: vacina; se o ferimento for de risco, também soro ou imunoglobulina antitetânica.", "Limpeza com água e sabão e desbridamento."],
     ["Raiva", "Lavar o ferimento com água e sabão em abundância.", "Cão ou gato observável e sem sinais: observar o animal por 10 dias, sem vacinar se ele seguir saudável (acidentes leves).", "Animal desaparecido, com sinais ou morto: vacina; nos acidentes graves, também soro ou imunoglobulina antirrábica.", "Morcego e animais silvestres: sempre vacina e soro, qualquer que seja o tipo de contato.", "Esquema de vacina do Ministério: 4 doses nos dias 0, 3, 7 e 14.", "Notificar todo atendimento antirrábico."]],
    ["Acidente grave: mordida na cabeça, rosto, pescoço, mãos ou pés; lesões múltiplas ou profundas; lambedura de mucosa.", "Evitar suturar mordeduras; se for necessário, aproximar e infiltrar o soro antes."]);

  C("mf-hiperdia", "Acompanhamento de hipertensão e diabetes na atenção primária", "Consultas regulares, metas e prevenção de lesão de órgão-alvo.",
    ["Estratificar o risco cardiovascular", "Exames anuais: creatinina e taxa de filtração, albumina na urina, potássio, lipídios, glicemia e hemoglobina glicada, ECG, fundo de olho", "Exame dos pés do diabético todo ano: sensibilidade com monofilamento, pulsos e deformidades"],
    [["Metas", "Pressão abaixo de 130/80 na maioria; abaixo de 140/90 no idoso frágil.", "Hemoglobina glicada abaixo de 7%; até 8% no idoso frágil ou com hipoglicemias.", "LDL conforme o risco: abaixo de 100, 70 ou 50 mg/dL."],
     ["Rotina", "Hemoglobina glicada a cada 3 meses se fora da meta e a cada 6 meses se dentro.", "Estatina no diabético de 40 a 75 anos.", "Inibidor da ECA ou BRA se houver albuminúria.", "Diabético com doença cardiovascular ou renal: inibidor de SGLT2 ou análogo de GLP-1.", "Plano de atividade física, alimentação e cessação do tabagismo.", "Educação sobre hipoglicemia e cuidados com os pés."]],
    ["Pé diabético com perda de sensibilidade: calçado adequado e retorno mais frequente.", "Glicemia muito alta com perda de peso no diagnóstico: considerar insulina."], ["metformina", "losartana", "enalapril", "sinvastatina", "dapagliflozina"]);

  C("mf-puericultura", "Puericultura: consultas e marcos", "Acompanhamento da criança saudável: crescimento, desenvolvimento, vacinas, alimentação e prevenção de acidentes.",
    ["Consultas: 1ª semana, 1, 2, 4, 6, 9, 12, 18 e 24 meses; depois todo ano", "Peso, comprimento e perímetro cefálico nas curvas da OMS", "Marcos do desenvolvimento na Caderneta da Criança", "Testes do pezinho, da orelhinha, do olhinho, do coraçãozinho e da linguinha"],
    [["Marcos", "2 meses: sorriso social, fixa o olhar.", "4 meses: sustenta a cabeça, segura objetos.", "6 meses: senta com apoio, rola.", "9 meses: senta sem apoio, engatinha, estranha pessoas.", "12 meses: anda com apoio, primeiras palavras.", "18 meses: anda sozinho, fala várias palavras.", "24 meses: frases de duas palavras, corre."],
     ["Orientações", "Aleitamento materno exclusivo até 6 meses e complementado até 2 anos ou mais.", "Ferro profilático de 6 a 24 meses (1 mg/kg/dia); antes se prematuro ou baixo peso.", "Vitamina D 400 UI ao dia no primeiro ano, conforme a orientação local.", "Dormir de barriga para cima, em berço sem objetos.", "Cadeirinha no carro, proteção de janelas, escadas e piscinas."]],
    ["Perda de marcos já alcançados em qualquer idade: avaliação urgente.", "Sinais de autismo (sem contato visual, sem apontar, sem resposta ao nome): aplicar M-CHAT entre 16 e 30 meses."], ["sulfatoferroso"]);

  C("mf-idoso", "Avaliação global do idoso", "Rastreia síndromes geriátricas que não aparecem na consulta comum.",
    ["Funcionalidade: atividades básicas (Katz) e instrumentais (Lawton)", "Cognição: mini-exame do estado mental ou teste do relógio", "Humor: escala geriátrica de depressão", "Quedas no último ano e teste levantar e andar (mais de 12 segundos indica risco)", "Visão, audição, continência, nutrição e peso", "Lista completa dos remédios em uso"],
    [["Conduta", "Revisar e reduzir remédios inapropriados (critérios de Beers e STOPP).", "Prevenção de quedas: exercício de força e equilíbrio, revisão da casa, tratar hipotensão postural, visão e calçados.", "Vacinas atualizadas.", "Vitamina D e cálcio quando houver risco.", "Planejar cuidados futuros com o paciente e a família."]],
    ["Queda com perda de função: procurar causa clínica.", "Confusão aguda é delirium até prova em contrário: investigar a causa."]);

  C("mf-saudemental", "Saúde mental na atenção primária", "A maioria das queixas de ansiedade e depressão pode ser cuidada pela equipe da unidade.",
    ["PHQ-9 para depressão e GAD-7 para ansiedade", "Risco de suicídio, uso de álcool e drogas", "Rede de apoio, violência e condições sociais"],
    [["Conduta", "Escuta, plano de cuidado compartilhado e retorno programado.", "Apoio matricial do NASF ou eMulti e do CAPS.", "Grupos terapêuticos e práticas integrativas.", "Antidepressivo nos quadros moderados a graves.", "CAPS para casos graves e persistentes; CAPS AD para álcool e drogas; CAPS i para crianças."]],
    ["Risco alto de suicídio ou psicose aguda: atendimento de urgência.", "Evitar a prescrição crônica de benzodiazepínico; planejar a retirada nos usuários de longa data."], ["sertralina", "fluoxetina"]);

  C("mf-lombalgia", "Dor crônica na atenção primária", "Dor por mais de 3 meses. O objetivo é função e qualidade de vida, não zerar a dor.",
    ["Tipo de dor: nociceptiva, neuropática ou nociplástica (fibromialgia)", "Humor, sono, medo de se mexer e fatores no trabalho", "Uso de opioides e outros remédios"],
    [["Conduta", "Educação sobre a dor e combinação de metas de função.", "Exercício físico gradual: a medida com mais evidência.", "Fibromialgia: exercício aeróbico, higiene do sono e amitriptilina 10 a 25 mg à noite, ou duloxetina, ou pregabalina.", "Dor neuropática: amitriptilina, gabapentina ou pregabalina.", "Psicoterapia (cognitivo-comportamental)."]],
    ["Opioide por tempo prolongado na dor crônica não oncológica traz mais risco do que benefício.", "Anti-inflamatório contínuo: atenção ao rim, estômago e pressão."], ["amitriptilina", "gabapentina", "pregabalina"]);

  C("mf-obesidade", "Obesidade no adulto", "IMC de 30 ou mais. A circunferência da cintura ajuda a estimar o risco.",
    ["IMC e cintura (risco aumentado acima de 80 cm em mulheres e 94 cm em homens)", "Glicemia, lipídios, pressão, transaminases (esteatose), TSH se houver sintomas", "Apneia do sono, artrose, depressão e compulsão alimentar"],
    [["Conduta", "Meta inicial de perder 5 a 10% do peso.", "Plano alimentar com déficit de 500 a 750 kcal ao dia, sem dieta da moda.", "Atividade física de 150 a 300 minutos por semana.", "Fármaco se IMC de 30 ou mais, ou de 27 ou mais com comorbidade: semaglutida, liraglutida, tirzepatida, orlistate ou sibutramina.", "Cirurgia bariátrica: IMC de 40 ou mais, ou de 35 ou mais com comorbidade, depois de falha do tratamento clínico."]],
    ["Evitar fórmulas manipuladas para emagrecer.", "Sibutramina é contraindicada em doença cardiovascular."], ["liraglutida", "metformina"]);

  C("mf-violencia", "Violência doméstica, sexual e contra crianças e idosos", "Perguntar com privacidade. A notificação é compulsória.",
    ["Lesões sem explicação coerente, em diferentes fases de cicatrização, idas repetidas ao serviço", "Risco imediato: arma em casa, ameaça de morte, escalada da violência", "Na violência sexual: horário do ocorrido para definir as profilaxias"],
    [["Conduta", "Acolher sem julgar e garantir sigilo.", "Notificar no SINAN; crianças e adolescentes: também ao Conselho Tutelar.", "Idosos: comunicar ao Conselho do Idoso ou Ministério Público.", "Violência sexual até 72 h: profilaxia do HIV, das ISTs e das hepatites, e contracepção de emergência.", "Orientar a rede: CREAS, Delegacia da Mulher, Casa da Mulher Brasileira, Ligue 180."]],
    ["Na violência sexual, o atendimento de saúde não depende de boletim de ocorrência.", "Aborto previsto em lei depois de estupro não exige boletim de ocorrência."], ["levonorgestrel"]);

  C("mf-parasitose", "Parasitoses intestinais", "Comuns em regiões sem saneamento. Dor abdominal, diarreia, anemia e prurido anal.",
    ["Exame parasitológico de fezes em 3 amostras", "Anemia por ancilostomíase, prolapso retal por tricuríase", "Larva migrans cutânea: trajeto serpiginoso e pruriginoso na pele"],
    [["Tratamento", "Ascaridíase, ancilostomíase e tricuríase: albendazol 400 mg dose única (tricuríase: 3 dias).", "Enterobíase: albendazol 400 mg, repetir em 2 semanas; tratar toda a família.", "Estrongiloidíase: ivermectina 200 mcg/kg dose única, repetir em 2 semanas.", "Giardíase: metronidazol 250 mg a cada 8 h por 5 a 7 dias, ou secnidazol 2 g dose única.", "Amebíase: metronidazol 500 a 750 mg a cada 8 h por 7 a 10 dias.", "Teníase: praziquantel 5 a 10 mg/kg dose única.", "Larva migrans: ivermectina dose única ou albendazol por 3 dias."]],
    ["Antes de corticoide ou imunossupressor em área endêmica: tratar estrongiloidíase de forma empírica.", "Albendazol é contraindicado no primeiro trimestre da gestação."], ["albendazol", "ivermectina", "metronidazol", "secnidazol"]);

  C("mf-pesoexame", "Exames pré-participação e atestados", "Avaliação antes de atividade física e emissão de atestados.",
    ["História de síncope ou dor no esforço, morte súbita em parente jovem, sopro", "Pressão, ausculta cardíaca e pulsos femorais"],
    [["Conduta", "Atividade leve a moderada em pessoa sem sintomas: não exige exames.", "ECG em atletas competitivos e conforme o risco.", "Teste ergométrico: sintomas no esforço ou risco cardiovascular alto antes de atividade intensa.", "Atestado: escrever o que foi avaliado; CID só com autorização do paciente."]],
    ["Sopro que aumenta em pé ou na manobra de Valsalva: pensar em cardiomiopatia hipertrófica e pedir ecocardiograma."]);

  C("mf-gestacao", "Planejamento reprodutivo e cuidados pré-concepção", "Começar o cuidado antes da gestação.",
    ["Desejo de engravidar e prazo", "Doenças crônicas e remédios que precisam ser trocados", "Vacinas, sorologias e citologia em dia"],
    [["Conduta", "Ácido fólico 0,4 mg ao dia de 30 dias antes até 12 semanas; 4 a 5 mg se filho prévio com defeito do tubo neural ou uso de anticonvulsivante.", "Trocar fármacos que causam malformação: inibidores da ECA, BRA, varfarina, valproato, isotretinoína, metotrexato.", "Controlar diabetes (glicada abaixo de 6,5%), hipertensão e tireoide.", "Atualizar hepatite B, tríplice viral e dT.", "Sorologias: HIV, sífilis, hepatites, toxoplasmose e rubéola."]],
    ["Depois da tríplice viral, evitar gravidez por 30 dias."], ["acidofolico", "metildopa"]);
})();

// Módulo: Psiquiatria.
(function () {
  const a = "Psiquiatria";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("ps-agitacao", "Agitação psicomotora", "Inquietação, hostilidade ou agressividade. Antes de pensar em doença psiquiátrica, afastar causa orgânica.",
    ["Glicemia capilar, sinais vitais e saturação", "Causas orgânicas: hipoglicemia, hipóxia, intoxicação ou abstinência, infecção, trauma craniano, delirium", "Segurança da equipe: ambiente calmo, saída livre, sem objetos soltos"],
    [["Passos", "Abordagem verbal: tom calmo, frases curtas, oferecer água, ouvir a queixa.", "Aceita via oral: risperidona 2 mg ou haloperidol 5 mg, com ou sem lorazepam 2 mg.", "Recusa: haloperidol 5 mg IM, com prometazina 25 a 50 mg IM. Repetir em 30 min se preciso (máximo de 20 mg de haloperidol ao dia).", "Alternativa: midazolam 5 a 15 mg IM, com monitorização respiratória.", "Contenção mecânica só se as outras medidas falharem, pelo menor tempo, com reavaliação a cada 30 min e registro em prontuário."]],
    ["Intoxicação por álcool ou sedativos: evitar benzodiazepínico; preferir haloperidol.", "Abstinência alcoólica e intoxicação por estimulantes: benzodiazepínico é a primeira escolha.", "Idoso com delirium: haloperidol 0,5 a 1 mg; evitar benzodiazepínico.", "Distonia aguda pelo haloperidol: biperideno 5 mg IM."], ["haloperidol", "prometazina", "midazolam", "risperidona", "biperideno"]);

  C("ps-suicidio", "Risco de suicídio", "Toda ideação deve ser perguntada de forma direta. Perguntar não aumenta o risco.",
    ["Ideação, plano, acesso a meios, intenção e tentativas prévias", "Fatores de risco: transtorno mental, uso de álcool, tentativa prévia, doença crônica, perda recente, isolamento, sexo masculino, idoso", "Fatores de proteção: vínculos, filhos, religiosidade, adesão ao tratamento", "Depois de tentativa: estabilizar a parte clínica (intoxicação, ferimentos) antes da avaliação psiquiátrica"],
    [["Conduta", "Risco baixo (ideação sem plano): acolher, tratar o transtorno de base, retorno em até 7 dias e contato com a família.", "Risco médio (plano sem intenção imediata): acionar a família, restringir meios, avaliação psiquiátrica em poucos dias e plano de segurança por escrito.", "Risco alto (plano, meios e intenção, ou tentativa recente): não deixar sozinho, avaliação psiquiátrica de urgência e internação.", "Notificar a tentativa de suicídio em até 24 h (notificação compulsória)."]],
    ["Plano de segurança: sinais de alerta, o que fazer sozinho, quem procurar e o telefone do CVV (188).", "Melhora súbita do humor depois de uma fase grave pode significar decisão tomada.", "Contrato de não suicídio não protege."]);

  C("ps-panico", "Ataque de pânico e transtorno de pânico", "Crises súbitas de medo intenso com palpitação, falta de ar, tremor e sensação de morte, com pico em 10 minutos.",
    ["Na primeira crise, afastar causa orgânica: ECG, glicemia, saturação; pensar em arritmia, embolia, hipertireoidismo e uso de estimulantes", "Transtorno de pânico: crises repetidas e inesperadas, com medo de novas crises e esquiva"],
    [["Na crise", "Ambiente calmo, explicar o que está acontecendo, respiração lenta com expiração prolongada.", "Se não ceder: clonazepam 0,5 a 1 mg VO ou diazepam 5 a 10 mg VO."],
     ["Manutenção", "Sertralina 25 mg ao dia por 1 semana, depois 50 mg; ajustar até 100 a 200 mg. Ou escitalopram 5 mg, depois 10 a 20 mg.", "Avisar que a ansiedade pode piorar nas 2 primeiras semanas.", "Clonazepam 0,25 a 0,5 mg a cada 12 h só nas primeiras 2 a 4 semanas, com retirada gradual.", "Terapia cognitivo-comportamental.", "Manter por 12 meses depois da remissão."]],
    ["Benzodiazepínico por tempo prolongado causa dependência.", "Reduzir cafeína e álcool."], ["sertralina", "escitalopram", "clonazepam", "diazepam"]);

  C("ps-tag", "Transtorno de ansiedade generalizada", "Preocupação excessiva e difícil de controlar na maior parte dos dias, por 6 meses ou mais, com tensão, insônia e fadiga.",
    ["Escala GAD-7: 10 pontos ou mais sugere o transtorno", "Afastar hipertireoidismo, uso de estimulantes e abstinência", "Rastrear depressão e uso de álcool"],
    [["Prescrição", "Sertralina 50 a 200 mg, escitalopram 10 a 20 mg ou venlafaxina 75 a 225 mg ao dia. Começar com metade da dose.", "Resposta em 4 a 6 semanas; manter por 12 meses depois da melhora.", "Terapia cognitivo-comportamental, atividade física e higiene do sono.", "Opções: buspirona 15 a 60 mg ao dia ou pregabalina 150 a 600 mg ao dia."]],
    ["Benzodiazepínico só como ponte por poucas semanas.", "Retirar o antidepressivo aos poucos para evitar sintomas de descontinuação."], ["sertralina", "escitalopram", "venlafaxina", "pregabalina"]);

  C("ps-insonia", "Insônia", "Dificuldade para iniciar ou manter o sono, com prejuízo durante o dia, 3 vezes por semana ou mais, por 3 meses.",
    ["Diário do sono por 2 semanas", "Causas: depressão, ansiedade, apneia do sono, pernas inquietas, dor, noctúria, cafeína, álcool, corticoide e outros fármacos"],
    [["Conduta", "Higiene do sono: horário fixo para acordar, sem telas e cafeína à noite, cama só para dormir.", "Controle de estímulos: sair da cama se não dormir em 20 minutos.", "Terapia cognitivo-comportamental para insônia é a primeira escolha.", "Fármaco por até 4 semanas: zolpidem 5 a 10 mg ao deitar (5 mg em mulheres e idosos).", "Com depressão ou ansiedade: trazodona 50 a 100 mg ou mirtazapina 15 mg à noite.", "Melatonina 2 a 3 mg em idosos."]],
    ["Benzodiazepínicos e zolpidem aumentam quedas e confusão em idosos.", "Zolpidem pode causar sonambulismo e comportamentos complexos durante o sono.", "Ronco e sonolência diurna: investigar apneia antes de prescrever sedativo."], ["zolpidem"]);

  C("ps-psicose", "Primeiro episódio psicótico e esquizofrenia", "Delírios, alucinações, desorganização do pensamento e sintomas negativos.",
    ["Afastar causa orgânica: drogas, delirium, epilepsia, encefalite, tireoide, HIV, sífilis, lúpus", "Exames: hemograma, eletrólitos, função renal e hepática, TSH, sorologias, toxicológico; neuroimagem se início atípico", "Risco de suicídio e de agressão"],
    [["Prescrição", "Risperidona 1 a 2 mg ao dia, com aumento até 4 a 6 mg. Ou olanzapina 5 a 20 mg, ou aripiprazol 10 a 30 mg.", "Avaliar a resposta em 4 a 6 semanas, em dose adequada.", "Manter por 1 a 2 anos depois do primeiro episódio; por tempo indeterminado se houver recaídas.", "Má adesão: antipsicótico injetável de depósito.", "Falha de dois antipsicóticos: clozapina, com hemogramas seriados."]],
    ["Acompanhar peso, glicemia, lipídios e prolactina.", "Febre, rigidez e confusão em uso de antipsicótico: síndrome neuroléptica maligna, suspender e internar.", "Acatisia: reduzir a dose ou associar propranolol."], ["risperidona", "haloperidol", "quetiapina", "biperideno"]);

  C("ps-bipolar", "Transtorno bipolar", "Episódios de mania ou hipomania alternados com depressão.",
    ["Mania: humor elevado ou irritável por 1 semana, com menos necessidade de sono, fala acelerada, grandiosidade e gastos", "Em toda depressão, perguntar por episódios prévios de euforia", "Antes do lítio: creatinina, TSH, cálcio, ECG e teste de gravidez"],
    [["Mania aguda", "Suspender antidepressivos.", "Lítio 300 mg a cada 12 h, ajustando para litemia de 0,8 a 1,2 mEq/L; ou valproato 500 mg a cada 12 h.", "Associar antipsicótico: olanzapina, risperidona ou quetiapina.", "Insônia e agitação: clonazepam por poucos dias."],
     ["Depressão bipolar", "Quetiapina 300 mg à noite, lamotrigina com aumento lento, ou lítio.", "Antidepressivo só junto com estabilizador do humor."],
     ["Manutenção", "Lítio (litemia de 0,6 a 0,8 mEq/L), valproato, lamotrigina ou quetiapina."]],
    ["Lítio: dosar 12 h depois da última dose. Intoxicação causa tremor grosseiro, ataxia, vômitos e confusão.", "Anti-inflamatórios, diuréticos tiazídicos e inibidores da ECA elevam a litemia.", "Valproato é contraindicado em mulheres que podem engravidar.", "Lamotrigina: aumentar devagar pelo risco de reação cutânea grave."], ["litio", "valproato", "quetiapina", "risperidona", "clonazepam"]);

  C("ps-tabaco", "Cessação do tabagismo", "Abordagem em toda consulta: perguntar, aconselhar, avaliar a motivação, ajudar e acompanhar.",
    ["Teste de Fagerström: 6 pontos ou mais indica dependência elevada", "Motivação e tentativas anteriores", "Contraindicações: epilepsia (bupropiona), evento cardiovascular recente (nicotina em dose alta)"],
    [["Prescrição", "Marcar a data de parada e oferecer apoio comportamental.", "Adesivo de nicotina: 21 mg ao dia por 4 semanas, 14 mg por 4 semanas e 7 mg por 4 semanas, para quem fuma 20 cigarros ou mais.", "Goma ou pastilha de 2 ou 4 mg para a fissura, até 15 ao dia.", "Bupropiona 150 mg pela manhã por 3 dias, depois 150 mg a cada 12 h por 12 semanas; parar de fumar na segunda semana.", "Vareniclina 0,5 mg ao dia por 3 dias, 0,5 mg a cada 12 h até o 7º dia e 1 mg a cada 12 h por 12 semanas."]],
    ["Bupropiona: contraindicada em epilepsia, bulimia e anorexia.", "A combinação de adesivo com goma funciona melhor do que cada um sozinho.", "Recaída faz parte do processo: retomar sem culpa."]);

  C("ps-alcool", "Transtorno por uso de álcool", "Consumo com perda de controle, tolerância, abstinência e prejuízos.",
    ["Rastreio com AUDIT ou CAGE", "Hemograma (VCM), gama-GT, transaminases, função hepática", "Risco de abstinência grave: uso diário intenso, convulsão ou delirium prévios"],
    [["Conduta", "Intervenção breve: devolver o resultado do rastreio, aconselhar e combinar metas.", "Abstinência: ver a conduta de síndrome de abstinência alcoólica.", "Tiamina 300 mg ao dia VO.", "Prevenção de recaída: naltrexona 50 mg ao dia, ou dissulfiram 250 mg ao dia com supervisão e consentimento.", "Encaminhar ao CAPS AD e a grupos de apoio; envolver a família."]],
    ["Naltrexona: não usar com opioides nem na hepatite aguda.", "Dissulfiram com álcool causa reação grave: o paciente precisa saber e concordar.", "Não oferecer benzodiazepínico para uso contínuo."], ["tiamina", "diazepam"]);

  C("ps-tdah", "Transtorno do déficit de atenção e hiperatividade", "Desatenção, hiperatividade e impulsividade desde antes dos 12 anos, em dois ou mais ambientes.",
    ["Relato dos pais e da escola; escala SNAP-IV", "Afastar déficit visual ou auditivo, distúrbio do sono, ansiedade, depressão e dificuldade específica de aprendizagem", "Antes do estimulante: pressão, frequência cardíaca, peso, altura e história cardíaca pessoal e familiar"],
    [["Conduta", "Orientação aos pais e à escola; rotina e reforço positivo.", "A partir de 6 anos: metilfenidato de liberação imediata 5 mg pela manhã e ao meio-dia, com ajuste semanal (até 1 mg/kg/dia, máximo de 60 mg).", "Formulações de ação longa em dose única pela manhã.", "Alternativas: lisdexanfetamina 30 a 70 mg pela manhã ou atomoxetina.", "Acompanhar apetite, sono, peso, altura e pressão."]],
    ["Menores de 6 anos: treinamento dos pais antes de qualquer fármaco.", "Síncope, dor torácica ou morte súbita na família: avaliar o coração antes."]);

  C("ps-demencia", "Sintomas comportamentais na demência", "Agitação, agressividade, perambulação, delírios e inversão do sono no idoso com demência.",
    ["Procurar a causa: dor, infecção urinária, constipação, retenção urinária, fármaco novo, mudança de ambiente", "Diferenciar de delirium: início agudo e flutuação da atenção"],
    [["Conduta", "Medidas não farmacológicas primeiro: rotina, luz durante o dia, música, evitar confronto, orientar o cuidador.", "Tratar a dor: paracetamol em horário fixo.", "Agressividade ou psicose com risco: risperidona 0,25 a 1 mg ao dia ou quetiapina 12,5 a 100 mg, na menor dose e pelo menor tempo.", "Reavaliar a cada 6 a 12 semanas e tentar a retirada."]],
    ["Antipsicóticos aumentam AVC e mortalidade em idosos com demência: explicar o risco à família.", "Demência com corpos de Lewy: sensibilidade grave aos antipsicóticos; usar quetiapina em dose mínima.", "Evitar benzodiazepínicos e anticolinérgicos."], ["risperidona", "quetiapina", "paracetamol"]);

  C("ps-toc", "Transtorno obsessivo-compulsivo", "Obsessões (pensamentos intrusivos) e compulsões (rituais) que tomam mais de 1 hora por dia.",
    ["Tipo e tempo gasto com os sintomas; crítica do paciente", "Depressão e tiques associados"],
    [["Prescrição", "Terapia de exposição e prevenção de resposta.", "Sertralina até 200 mg ou fluoxetina até 60 a 80 mg ao dia: doses mais altas do que na depressão.", "Resposta em 8 a 12 semanas.", "Resposta parcial: trocar para clomipramina ou associar risperidona em dose baixa."]],
    ["Crianças com início súbito depois de infecção estreptocócica: encaminhar."], ["sertralina", "fluoxetina", "risperidona"]);

  C("ps-luto", "Luto e reação aguda ao estresse", "Tristeza, saudade, insônia e ondas de choro depois de uma perda são esperadas e não são doença.",
    ["Diferenciar de depressão: culpa generalizada, sentimento de inutilidade, ideação suicida e prejuízo persistente", "Luto prolongado: sintomas intensos por mais de 12 meses, com prejuízo funcional"],
    [["Conduta", "Escuta, validação e orientação de que a intensidade oscila.", "Estimular a rede de apoio e a rotina; retorno em poucas semanas.", "Insônia intensa: indutor do sono por poucos dias.", "Depressão associada ou luto prolongado: psicoterapia e antidepressivo."]],
    ["Evitar benzodiazepínico de uso contínuo.", "Perguntar sobre ideação suicida."]);

  C("ps-tept", "Transtorno de estresse pós-traumático", "Revivescências, pesadelos, esquiva e hipervigilância por mais de 1 mês depois de um evento traumático.",
    ["Tipo de trauma e se a pessoa ainda está exposta ao risco (violência doméstica, por exemplo)", "Depressão, uso de substâncias e risco de suicídio"],
    [["Prescrição", "Psicoterapia focada no trauma: primeira escolha.", "Sertralina 50 a 200 mg ou paroxetina 20 a 50 mg ao dia.", "Pesadelos: prazosina 1 mg à noite, com aumento gradual."]],
    ["Benzodiazepínicos não tratam e podem piorar a evolução.", "Violência contra mulher, criança ou idoso: notificar e acionar a rede de proteção."], ["sertralina"]);
})();

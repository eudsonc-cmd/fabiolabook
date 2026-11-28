// Módulos: Urologia, Cirurgia vascular, Coloproctologia, Cirurgia torácica, Cabeça e pescoço, Cirurgia plástica.
(function () {
  let a;
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  a = "Urologia";
  C("ur-retencao", "Retenção urinária aguda", "Impossibilidade de urinar com bexiga palpável e dolorosa.",
    ["Causas: hiperplasia de próstata, fármacos (anticolinérgicos, opioides), constipação, coágulos, estenose", "Ultrassom de bexiga se disponível; creatinina"],
    [["Conduta", "Sondagem vesical de alívio ou de demora.", "Iniciar tansulosina 0,4 mg ao dia e tentar retirar a sonda em 2 a 3 dias.", "Hematúria com coágulos: sonda de três vias e irrigação.", "Impossível passar a sonda: cistostomia por punção."]],
    ["Hematúria depois de esvaziar uma bexiga muito cheia é comum e passa.", "Retenção com dor lombar e déficit neurológico: síndrome da cauda equina."], ["tansulosina"]);

  C("ur-hpb", "Hiperplasia prostática benigna", "Jato fraco, esforço, gotejamento, noctúria e urgência em homens acima de 50 anos.",
    ["Escore de sintomas (IPSS), toque retal, urina tipo 1 e creatinina", "PSA se a decisão mudar a conduta e houver expectativa de vida acima de 10 anos", "Resíduo pós-miccional no ultrassom"],
    [["Tratamento", "Leve: reduzir líquidos à noite, cafeína e álcool.", "Moderado a grave: tansulosina 0,4 mg ao dia.", "Próstata acima de 30 a 40 g: associar finasterida 5 mg ao dia (reduz o PSA à metade).", "Urgência predominante: associar antimuscarínico ou mirabegrona, se o resíduo for baixo.", "Cirurgia: retenção recorrente, cálculo vesical, hematúria recorrente, insuficiência renal, falha clínica."]],
    ["Tansulosina causa hipotensão postural e síndrome da íris flácida na cirurgia de catarata: avisar o oftalmologista."], ["tansulosina"]);

  C("ur-escroto", "Escroto agudo", "Dor testicular aguda. Torção é a principal preocupação.",
    ["Torção: dor súbita e intensa, testículo alto e horizontal, reflexo cremastérico ausente, mais comum de 12 a 18 anos", "Torção de apêndice testicular: dor no polo superior, ponto azulado", "Orquiepididimite: dor gradual, febre, sintomas urinários, sinal de Prehn positivo", "Doppler se não atrasar a cirurgia"],
    [["Conduta", "Suspeita de torção: exploração cirúrgica imediata, sem esperar exame. Até 6 h, a chance de salvar o testículo é acima de 90%.", "Fixar também o testículo do outro lado.", "Epididimite em menor de 35 anos: ceftriaxona 500 mg IM dose única com doxiciclina 100 mg a cada 12 h por 10 a 14 dias.", "Acima de 35 anos ou sexo anal insertivo: levofloxacino 500 mg ao dia por 10 dias."]],
    ["Gangrena de Fournier: dor e edema no períneo com crepitação; desbridamento e antibiótico de amplo espectro com urgência."], ["ceftriaxona", "doxiciclina", "levofloxacino"]);

  C("ur-hematuria", "Hematúria", "Visível ou só no exame. Em adulto, pensar em câncer de bexiga e rim.",
    ["Confirmar: 3 ou mais hemácias por campo em 2 exames", "Afastar menstruação, exercício, infecção", "Hemácias dismórficas, cilindros e proteinúria: origem glomerular", "Risco de câncer: mais de 40 anos, tabagismo, exposição ocupacional, hematúria visível"],
    [["Conduta", "Origem glomerular: nefrologista.", "Risco de câncer: tomografia de abdome com fase excretora (urotomografia) e cistoscopia.", "Baixo risco: ultrassom e repetir urina."]],
    ["Anticoagulante não explica hematúria: investigar igual."]);

  C("ur-litiase", "Litíase urinária: tratamento e prevenção", "Complemento da conduta de cólica renal.",
    ["Cálculo menor que 5 mm: eliminação espontânea na maioria; até 10 mm, terapia médica expulsiva", "Obstrução com infecção: urgência"],
    [["Conduta", "Tansulosina 0,4 mg ao dia até 4 semanas para cálculos distais de 5 a 10 mm.", "Cálculo maior que 10 mm, dor refratária ou sem eliminação em 4 a 6 semanas: ureteroscopia ou litotripsia.", "Obstrução com febre: drenagem com cateter duplo J ou nefrostomia e antibiótico.", "Prevenção: mais de 2,5 L de líquido ao dia, menos sal e proteína animal, cálcio normal na dieta; citrato de potássio e tiazídico conforme análise."]],
    ["Restringir cálcio na dieta aumenta a formação de cálculos."], ["tansulosina", "cetorolaco", "dipirona"]);

  C("ur-psa", "PSA alterado e câncer de próstata", "O Ministério da Saúde não recomenda rastreio populacional; a decisão é compartilhada.",
    ["Toque retal; PSA livre/total", "PSA acima de 4 (ou acima de 2,5 em jovens), velocidade de aumento ou toque alterado: ressonância multiparamétrica e biópsia"],
    [["Conduta", "Baixo risco: vigilância ativa.", "Intermediário e alto: prostatectomia radical ou radioterapia com bloqueio hormonal.", "Metastático: bloqueio hormonal com associações."]],
    ["Finasterida reduz o PSA à metade: multiplicar por 2."]);

  a = "Cirurgia vascular";
  C("va-dap", "Doença arterial periférica", "Claudicação intermitente: dor na panturrilha ao andar que melhora com repouso.",
    ["Índice tornozelo-braquial abaixo de 0,9 confirma", "Isquemia crítica: dor em repouso, úlcera ou gangrena", "Fatores de risco: tabagismo, diabetes, hipertensão, dislipidemia"],
    [["Conduta", "Parar de fumar.", "AAS 100 mg ou clopidogrel 75 mg ao dia; estatina de alta intensidade.", "Caminhada supervisionada: 30 a 45 min, 3 vezes por semana.", "Cilostazol 100 mg a cada 12 h se a claudicação limitar (contraindicado na insuficiência cardíaca).", "Isquemia crítica: angiografia e revascularização."]],
    ["Úlcera em pé de diabético com pulso ausente: avaliar perfusão antes de qualquer desbridamento grande."], ["aas", "clopidogrel", "atorvastatina"]);

  C("va-oclusao", "Oclusão arterial aguda", "Os 6 Ps: dor, palidez, ausência de pulso, parestesia, paralisia e frialdade.",
    ["Embolia (fibrilação atrial, início súbito) ou trombose (doença prévia)", "Classificação de Rutherford: viável, ameaçado ou irreversível"],
    [["Conduta", "Heparina não fracionada 80 UI/kg EV em bolus e infusão.", "Analgesia e manter o membro aquecido, sem calor direto.", "Membro ameaçado: embolectomia com cateter de Fogarty ou revascularização em poucas horas.", "Depois de reperfusão: atenção à síndrome compartimental e à hipercalemia."]],
    ["Paralisia e perda de sensibilidade indicam membro ameaçado de forma imediata."], ["heparina"]);

  C("va-aorta", "Aneurisma de aorta abdominal", "Dilatação de 3 cm ou mais. Fatores de risco: homem, tabagismo, idade e história familiar.",
    ["Rastreio: ultrassom em homens de 65 a 75 anos que já fumaram", "Rotura: dor abdominal ou lombar súbita, hipotensão, massa pulsátil"],
    [["Conduta", "3 a 3,9 cm: ultrassom a cada 2 a 3 anos.", "4 a 5,4 cm: ultrassom a cada 6 a 12 meses.", "5,5 cm ou mais (5 cm em mulheres), crescimento de mais de 1 cm por ano ou sintomas: cirurgia aberta ou endovascular.", "Parar de fumar, controlar pressão, estatina."],
     ["Rotura", "Hipotensão permissiva (PAS 70 a 90) e cirurgia imediata."]],
    ["Cólica renal à esquerda no idoso: afastar aneurisma."]);

  C("va-varizes", "Doença venosa crônica e úlcera venosa", "Varizes, edema, hiperpigmentação, eczema e úlcera perto do maléolo medial.",
    ["Classificação CEAP", "Índice tornozelo-braquial antes de compressão", "Duplex venoso"],
    [["Conduta", "Elevação dos membros e exercício da panturrilha.", "Meia elástica de média compressão (20 a 30 mmHg).", "Úlcera: compressão (bota de Unna ou bandagem) e curativo úmido; tratar infecção se houver.", "Cirurgia ou ablação das safenas para reduzir recidiva."]],
    ["Compressão é contraindicada se o índice tornozelo-braquial for abaixo de 0,5."]);

  C("va-pediab", "Pé diabético", "Úlcera, infecção ou gangrena por neuropatia, isquemia ou ambos.",
    ["Sensibilidade com monofilamento, pulsos, índice tornozelo-braquial", "Profundidade (toca osso?), infecção (classificação IWGDF/IDSA)", "Radiografia: osteomielite, gás, corpo estranho"],
    [["Conduta", "Retirar a carga do pé (bota ou sandália de alívio).", "Desbridar tecido desvitalizado e curativo.", "Infecção leve: cefalexina ou amoxicilina com clavulanato por 1 a 2 semanas.", "Moderada a grave: internar e antibiótico EV de amplo espectro; drenar abscesso.", "Isquemia: avaliar revascularização.", "Educação, calçado e controle da glicemia."]],
    ["Infecção grave com gás ou necrose: desbridamento cirúrgico de urgência."], ["cefalexina", "amoxclav", "clindamicina", "piptazo"]);

  a = "Coloproctologia";
  C("cp-hemorroida", "Doença hemorroidária", "Sangramento vivo ao evacuar, prolapso e desconforto. Trombose externa causa dor intensa.",
    ["Internas: grau I (sangra), II (prolapsa e volta), III (volta com a mão), IV (não volta)", "Anuscopia; colonoscopia se mais de 45 a 50 anos, anemia ou mudança do hábito intestinal"],
    [["Conduta", "Fibras (25 a 35 g ao dia), água e evitar esforço evacuatório.", "Banho de assento morno.", "Graus I a III: ligadura elástica.", "Graus III e IV ou falha: hemorroidectomia.", "Trombose externa nas primeiras 72 h: excisão do trombo sob anestesia local; depois, tratamento clínico."]],
    ["Não atribuir sangramento à hemorroida sem descartar câncer nos grupos de risco."]);

  C("cp-fissura", "Fissura anal", "Dor intensa ao evacuar, com sangue vivo no papel. Quase sempre na linha média posterior.",
    ["Inspeção afastando as nádegas; evitar toque se a dor for intensa", "Fissura fora da linha média: pensar em Crohn, HIV, sífilis, tuberculose ou câncer"],
    [["Conduta", "Fibras, água e banho de assento.", "Pomada de diltiazem 2% ou nitroglicerina 0,2% a cada 12 h por 6 a 8 semanas.", "Lidocaína tópica antes de evacuar.", "Crônica sem resposta: toxina botulínica ou esfincterotomia lateral interna."]],
    ["Nitroglicerina causa cefaleia; diltiazem é mais bem tolerado."]);

  C("cp-abscesso", "Abscesso e fístula perianal", "Dor perianal contínua, edema, febre. A fístula aparece em cerca de um terço depois da drenagem.",
    ["Abscesso profundo (isquiorretal, supraelevador): dor sem abaulamento visível; tomografia ou ressonância", "Diabetes e imunossupressão"],
    [["Conduta", "Drenagem cirúrgica assim que diagnosticado.", "Antibiótico só se celulite extensa, imunossupressão, diabetes ou prótese valvar.", "Fístula: fistulotomia (simples) ou sedenho (complexa)."]],
    ["Não esperar flutuação para drenar."], ["amoxclav", "metronidazol"]);

  C("cp-ccr", "Câncer colorretal: suspeita e estadiamento", "Sangramento, mudança do hábito intestinal, anemia ferropriva e perda de peso.",
    ["Colonoscopia com biópsia", "CEA, tomografia de tórax e abdome; ressonância de pelve no câncer de reto", "Síndromes hereditárias: Lynch e polipose adenomatosa familiar"],
    [["Conduta", "Cólon: colectomia com linfadenectomia; quimioterapia adjuvante no estágio III e no II de alto risco.", "Reto: radioterapia e quimioterapia antes da cirurgia nos tumores localmente avançados.", "Metástase hepática ressecável: pode ser curável.", "Seguimento com CEA, tomografia e colonoscopia."]],
    ["Anemia ferropriva em homem ou mulher na pós-menopausa: colonoscopia e endoscopia."]);

  a = "Cirurgia torácica";
  C("ct-pneumotorax", "Pneumotórax", "Dor torácica súbita e dispneia. Espontâneo primário (jovem alto e magro, fumante) ou secundário (DPOC).",
    ["Hipertensivo: hipotensão, desvio da traqueia, turgência jugular; diagnóstico clínico", "Radiografia ou ultrassom (ausência de deslizamento pleural)"],
    [["Conduta", "Hipertensivo: descompressão imediata com agulha no 4º ou 5º espaço intercostal na linha axilar média (ou 2º espaço na hemiclavicular), depois dreno.", "Primário pequeno e sem sintomas: observação e oxigênio.", "Primário grande ou com sintomas: aspiração por agulha ou dreno fino.", "Secundário: dreno de tórax e internação.", "Recorrência ou fuga aérea persistente: videotoracoscopia com pleurodese."]],
    ["Não esperar radiografia no pneumotórax hipertensivo.", "Evitar voo e mergulho até a resolução."]);

  C("ct-derrame", "Derrame pleural", "Transudato (insuficiência cardíaca, cirrose, nefrótica) ou exsudato (pneumonia, câncer, tuberculose, embolia).",
    ["Toracocentese com proteínas, LDH, glicose, pH, celularidade, Gram, cultura, ADA e citologia", "Critérios de Light: exsudato se proteína líquido/soro acima de 0,5, LDH líquido/soro acima de 0,6 ou LDH acima de 2/3 do limite do soro", "ADA acima de 40 com linfócitos: tuberculose"],
    [["Conduta", "Parapneumônico complicado (pH abaixo de 7,2, glicose abaixo de 60, Gram positivo) ou empiema: drenagem.", "Empiema loculado: fibrinolítico intrapleural ou videotoracoscopia.", "Neoplásico recorrente: pleurodese ou cateter pleural de longa permanência.", "Insuficiência cardíaca: tratar a causa; puncionar só se atípico."]],
    ["Retirar no máximo 1,5 L de uma vez para evitar edema de reexpansão."]);

  C("ct-nodulo", "Nódulo pulmonar", "Lesão arredondada de até 3 cm. A maioria é benigna.",
    ["Tamanho, aspecto (sólido, vidro fosco, misto), bordas espiculadas, calcificação", "Tabagismo, idade e câncer prévio", "Tomografias antigas para comparar"],
    [["Conduta", "Seguir as recomendações de Fleischner conforme tamanho e risco.", "Sólido abaixo de 6 mm e baixo risco: sem seguimento.", "Sólido de 6 a 8 mm: tomografia em 6 a 12 meses.", "Acima de 8 mm: PET-CT, biópsia ou ressecção conforme risco.", "Calcificação benigna (central, em pipoca) ou estável por 2 anos: benigno."]],
    ["Rastreio de câncer de pulmão com tomografia de baixa dose: 50 a 80 anos com carga tabágica de 20 maços-ano ou mais, conforme disponibilidade."]);

  a = "Cabeça e pescoço";
  C("cc-nodtireoide", "Nódulo de tireoide", "Muito comum; cerca de 5 a 10% são malignos.",
    ["TSH primeiro: suprimido, cintilografia (nódulo quente é quase sempre benigno)", "Ultrassom com classificação TI-RADS", "Punção aspirativa conforme TI-RADS e tamanho; resultado pela classificação de Bethesda"],
    [["Conduta", "Bethesda II (benigno): seguimento com ultrassom.", "Bethesda III e IV: repetir punção, teste molecular ou lobectomia diagnóstica.", "Bethesda V e VI: tireoidectomia.", "Carcinoma papilar de baixo risco abaixo de 1 cm: vigilância ativa é uma opção."]],
    ["Nódulo com crescimento rápido, rouquidão ou linfonodo: punção com prioridade."]);

  C("cc-massa", "Massa cervical", "Em criança, a maioria é inflamatória ou congênita; em adulto acima de 40 anos, câncer até prova em contrário.",
    ["Tempo de evolução, febre, tabagismo e álcool", "Exame completo de boca, faringe e laringe", "Ultrassom e punção aspirativa; tomografia"],
    [["Diagnósticos", "Cisto do ducto tireoglosso: linha média, sobe ao colocar a língua para fora.", "Cisto branquial: lateral, na borda anterior do esternocleidomastoideo.", "Linfonodo reacional: menos de 2 a 3 semanas, móvel, doloroso.", "Metástase de carcinoma de células escamosas: adulto fumante, endurecido e fixo."]],
    ["Não fazer biópsia excisional de massa suspeita sem antes examinar a via aerodigestiva: preferir punção."]);

  C("cc-oral", "Lesões da boca e câncer oral", "Úlcera que não cicatriza em 2 a 3 semanas precisa de biópsia.",
    ["Leucoplasia (placa branca) e eritroplasia (placa vermelha) são lesões pré-malignas", "Tabagismo, álcool e HPV"],
    [["Conduta", "Afta recorrente: corticoide tópico; investigar doença celíaca, Behçet, deficiências.", "Candidíase oral: nistatina suspensão 4 a 6 vezes ao dia por 7 a 14 dias.", "Lesão suspeita: biópsia e encaminhar ao cirurgião de cabeça e pescoço."]],
    ["Eritroplasia tem risco maior de malignidade do que leucoplasia."], ["nistatina"]);

  a = "Cirurgia plástica";
  C("pl-feridas", "Feridas e suturas", "Limpeza, fechamento e cuidado das lacerações.",
    ["Mecanismo, tempo, contaminação, corpo estranho", "Tendões, nervos e vasos: testar função antes da anestesia", "Profilaxia do tétano"],
    [["Conduta", "Irrigação abundante com soro.", "Anestesia: lidocaína 1% (máximo 4,5 mg/kg; 7 mg/kg com adrenalina).", "Fechar em até 6 a 8 h (face até 24 h); feridas sujas ou mordeduras podem ficar abertas.", "Retirar pontos: face 5 dias, couro cabeludo 7 a 10, tronco e membros 10 a 14, mãos e pés 14.", "Adesivo cutâneo para feridas pequenas e sem tensão."]],
    ["Lidocaína com adrenalina pode ser usada em dedos, desde que sem doença vascular.", "Mordedura de cão e gato na mão: amoxicilina com clavulanato profilático."], ["amoxclav"]);

  C("pl-ulcera", "Lesão por pressão", "Lesão de pele e tecidos sobre proeminências ósseas por pressão contínua.",
    ["Estágio 1: eritema que não some; 2: perda parcial da pele; 3: perda total da pele; 4: exposição de músculo ou osso; não classificável: coberta por necrose", "Escala de Braden para risco"],
    [["Conduta", "Mudar de posição a cada 2 h e colchão de redistribuição.", "Nutrição e proteína adequadas.", "Curativo conforme o leito: hidrocoloide, alginato, espuma.", "Desbridar necrose (exceto escara seca e estável no calcanhar).", "Estágio 3 e 4 grandes: retalho cirúrgico."]],
    ["Osteomielite em lesão de estágio 4: biópsia de osso."]);

  C("pl-mao", "Infecções da mão", "Paroníquia, panarício e tenossinovite flexora.",
    ["Sinais de Kanavel na tenossinovite: dedo em leve flexão, edema fusiforme, dor na extensão passiva, dor no trajeto do tendão"],
    [["Conduta", "Paroníquia aguda: compressas mornas; drenar se houver pus; cefalexina se celulite.", "Panarício (polpa do dedo): drenagem cirúrgica.", "Tenossinovite flexora: urgência cirúrgica, antibiótico EV e drenagem."]],
    ["Mordida humana na mão (inclusive soco na boca): exploração e amoxicilina com clavulanato."], ["cefalexina", "amoxclav"]);
})();

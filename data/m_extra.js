// Condutas extras para os módulos mais curtos. Carregado antes de mods.js.
(function () {
  let a;
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  a = "Cirurgia vascular";
  C("va-tvp", "Trombose venosa profunda: tratamento", "Edema, dor e empastamento de panturrilha; confirmar com Doppler.",
    ["Escore de Wells e D-dímero quando a probabilidade é baixa", "Doppler venoso de membros inferiores", "Risco de sangramento, função renal, câncer, gestação"],
    [["Prescrição", "Anticoagulante oral direto: rivaroxabana 15 mg a cada 12 h por 21 dias, depois 20 mg/dia; ou apixabana 10 mg a cada 12 h por 7 dias, depois 5 mg a cada 12 h.", "Ou enoxaparina 1 mg/kg a cada 12 h com transição para varfarina (INR 2 a 3).", "Gestante: enoxaparina durante toda a gestação e 6 semanas pós-parto.", "Duração: 3 meses se fator transitório; prolongada se sem causa ou câncer ativo.", "Deambulação precoce; meia elástica para sintomas."]],
    ["TVP distal isolada sem sintomas graves pode ser acompanhada com Doppler seriado em casos selecionados.", "Filtro de veia cava só se anticoagulação contraindicada."], ["rivaroxabana", "apixabana", "enoxaparina", "varfarina"]);
  C("va-varizes2", "Insuficiência venosa: classificação e encaminhamento", "Classificação CEAP de C0 a C6.",
    ["C1 telangiectasias; C2 varizes; C3 edema; C4 alterações de pele; C5 úlcera cicatrizada; C6 úlcera ativa", "Doppler venoso antes de procedimento"],
    [["Conduta", "Todos: elevação, exercício e controle de peso.", "Sintomáticos: meia de compressão 20 a 30 mmHg.", "C4 a C6 ou varizes sintomáticas refratárias: avaliação para escleroterapia, ablação ou cirurgia.", "Úlcera: compressão e curativo; encaminhar."]],
    ["Varicorragia: elevação e compressão direta."]);
  C("va-pe-isquemico", "Isquemia crítica de membro", "Dor em repouso, úlcera ou gangrena por doença arterial.",
    ["ITB abaixo de 0,4 ou pressão de tornozelo abaixo de 50 mmHg", "Diabéticos: índice hálux-braquial (calcificação)", "Angiotomografia ou arteriografia"],
    [["Conduta", "Encaminhar com urgência para revascularização.", "Analgesia adequada.", "AAS e estatina de alta intensidade.", "Cuidar da ferida e tratar infecção.", "Amputação se inviável ou infecção grave."]],
    ["Não fazer compressão.", "Gangrena úmida com sepse: amputação de urgência."], ["aas", "atorvastatina"]);

  a = "Coloproctologia";
  C("cp-prurido", "Prurido anal", "Muito comum; quase sempre por higiene, umidade ou dermatite.",
    ["Afastar parasitoses (oxiúros), fungos, dermatite de contato, hemorroidas, fissura e psoríase", "Lesões persistentes: biópsia"],
    [["Conduta", "Higiene suave com água, sem papel áspero nem sabonete perfumado.", "Secar bem; evitar cremes desnecessários.", "Fibras para regularizar as fezes.", "Oxiúros: albendazol e tratar a família.", "Corticoide de baixa potência por poucos dias se dermatite."]],
    ["Lesão que não cicatriza: pensar em neoplasia."], ["albendazol"]);
  C("cp-sangramento", "Sangramento anal: abordagem", "Sangue vivo nas fezes ou no papel.",
    ["Idade, mudança do hábito, perda de peso, anemia, história familiar", "Inspeção, toque retal e anoscopia"],
    [["Conduta", "Abaixo de 40 a 45 anos, sem alarme e com causa anal visível: tratar a causa.", "Sinais de alarme ou acima de 45 a 50 anos: colonoscopia.", "Sangramento volumoso com instabilidade: abordagem de hemorragia digestiva baixa."]],
    ["Não atribuir sangramento à hemorroida sem afastar câncer nos grupos de risco."]);
  C("cp-pilonidal", "Doença pilonidal", "Cisto e abscesso na região sacrococcígea, mais comum em homens jovens e com pelos.",
    ["Abscesso agudo x doença crônica com fístulas"],
    [["Conduta", "Abscesso: drenagem com incisão lateral à linha média.", "Doença crônica: excisão cirúrgica.", "Depilação e higiene reduzem recorrência."]],
    ["Antibiótico só se celulite extensa ou imunossupressão."]);

  a = "Cirurgia torácica";
  C("ct-empiema", "Empiema pleural", "Pus no espaço pleural, em geral após pneumonia.",
    ["Toracocentese: pus, pH abaixo de 7,2, glicose abaixo de 60 ou Gram positivo", "Ultrassom ou tomografia: loculações"],
    [["Conduta", "Drenagem torácica.", "Antibiótico com cobertura para anaeróbios (por exemplo, ampicilina-sulbactam).", "Loculado: fibrinolítico intrapleural ou videotoracoscopia.", "Duração do antibiótico: 2 a 6 semanas conforme evolução."]],
    ["Atraso na drenagem leva a encarceramento pulmonar."], ["ampisulbactam", "clindamicina"]);
  C("ct-dreno", "Dreno de tórax: cuidados", "Indicações e manejo do sistema em selo d'água.",
    ["Indicações: pneumotórax grande ou hipertensivo após descompressão, hemotórax, empiema, derrame recorrente", "Local: 4º ou 5º espaço intercostal, linha axilar média, borda superior da costela"],
    [["Cuidados", "Frasco sempre abaixo do tórax.", "Oscilação na coluna: dreno pérvio.", "Borbulhamento contínuo: fuga aérea.", "Não clampear de rotina no transporte.", "Retirada: sem fuga aérea, débito baixo e pulmão expandido."]],
    ["Hemotórax com mais de 1.500 mL inicial ou 200 mL/h: toracotomia."]);
  C("ct-cancer", "Massa pulmonar: investigação", "Nódulo ou massa suspeita em fumante.",
    ["Tomografia de tórax com contraste", "PET-CT para estadiamento", "Biópsia: broncoscopia, punção transtorácica ou de linfonodo (EBUS)", "Testes moleculares no adenocarcinoma"],
    [["Conduta", "Estágios iniciais: cirurgia (lobectomia) quando a função pulmonar permite.", "Avançados: quimioterapia, imunoterapia ou terapia-alvo conforme biologia.", "Parar de fumar em qualquer estágio."]],
    ["Síndrome da veia cava superior e compressão medular: urgência."]);

  a = "Cabeça e pescoço";
  C("cc-parotida", "Parotidite e tumores de parótida", "Aumento doloroso agudo (infeccioso) ou massa indolor (tumor).",
    ["Bilateral em criança: caxumba", "Unilateral, dor, pus no ducto: parotidite bacteriana (idoso desidratado)", "Massa indolor: ultrassom e punção aspirativa"],
    [["Conduta", "Caxumba: suporte; afastar da escola por 5 dias.", "Bacteriana: hidratação, sialogogos e antibiótico antiestafilocócico.", "Tumor: a maioria é adenoma pleomórfico benigno; parotidectomia preservando o nervo facial."]],
    ["Paralisia facial com massa de parótida sugere malignidade."], ["cefalexina", "amoxclav"]);
  C("cc-tireoidectomia", "Pós-operatório de tireoidectomia", "Complicações que exigem atenção.",
    ["Cálcio sérico nas primeiras 24 a 48 h após total", "Voz e respiração", "Volume cervical"],
    [["Complicações", "Hipocalcemia: parestesia perioral, Chvostek e Trousseau; gluconato de cálcio EV se sintomas, cálcio oral com calcitriol.", "Hematoma compressivo: abrir a ferida à beira do leito e reoperar.", "Lesão do laríngeo recorrente: rouquidão; bilateral, estridor e via aérea.", "Levotiroxina após tireoidectomia total."]],
    ["Estridor após tireoidectomia é emergência."], ["gluconatocalcio", "levotiroxina"]);

  a = "Cirurgia plástica";
  C("pl-queimadura-amb", "Queimaduras pequenas: tratamento ambulatorial", "Queimaduras de 1º e 2º grau superficial de pequena extensão.",
    ["Profundidade e extensão (regra dos 9 ou palma da mão do paciente = 1%)", "Locais especiais: face, mãos, pés, períneo, articulações", "Mecanismo: elétrica, química, inalatória"],
    [["Conduta", "Resfriar com água corrente por 20 minutos (até 3 h após).", "Limpar e manter bolhas pequenas íntegras.", "Curativo com sulfadiazina de prata ou curativo não aderente.", "Analgesia; profilaxia do tétano.", "Reavaliar em 48 h."]],
    ["Encaminhar a centro de queimados: mais de 10% de 2º grau, 3º grau, locais especiais, elétrica, química, inalatória, extremos de idade."], ["dipirona"]);
  C("pl-cicatriz", "Cicatrizes hipertróficas e queloides", "Hipertrófica respeita os limites da ferida; queloide ultrapassa.",
    ["Mais comuns em peles negras, orelhas, tórax e ombros"],
    [["Conduta", "Prevenção: tensão mínima na sutura, silicone em gel ou placa.", "Infiltração de corticoide (triancinolona) intralesional.", "Queloide: excisão isolada recidiva muito; associar corticoide ou radioterapia."]],
    ["Lesão que muda de aspecto em cicatriz antiga: biópsia (úlcera de Marjolin)."]);

  a = "Urologia";
  C("ur-priapismo", "Priapismo", "Ereção dolorosa por mais de 4 horas sem estímulo sexual.",
    ["Isquêmico (rígido, doloroso, sangue escuro na gasometria) ou não isquêmico (pós-trauma)", "Causas: anemia falciforme, fármacos intracavernosos, antipsicóticos, trazodona"],
    [["Isquêmico", "Emergência urológica.", "Aspiração dos corpos cavernosos.", "Injeção intracavernosa de fenilefrina.", "Falciforme: hidratação, oxigênio, analgesia e transfusão em conjunto."]],
    ["Após 24 a 48 h, alto risco de disfunção erétil."]);
  C("ur-parafimose", "Parafimose", "Prepúcio retraído que não volta, com edema da glande.",
    ["Comum após sondagem vesical ou exame"],
    [["Conduta", "Analgesia e compressão manual da glande para reduzir o edema.", "Redução manual do prepúcio.", "Falha: incisão dorsal; depois, postectomia eletiva."]],
    ["Sempre reposicionar o prepúcio após sondagem."]);

  a = "Nefrologia";
  C("nf-lra2", "Lesão renal aguda: abordagem", "Aumento de creatinina de 0,3 mg/dL em 48 h ou de 50% em 7 dias, ou oligúria.",
    ["Pré-renal (FENa abaixo de 1%), renal (necrose tubular, nefrite) ou pós-renal (obstrução)", "Ultrassom de rins e vias urinárias", "Urina tipo 1, sódio urinário, eletrólitos, gasometria"],
    [["Conduta", "Pré-renal: repor volume.", "Pós-renal: desobstruir (sonda, duplo J, nefrostomia).", "Suspender nefrotóxicos (AINE, aminoglicosídeo, contraste desnecessário) e ajustar doses.", "Tratar hipercalemia e acidose.", "Diálise se indicação clínica."]],
    ["Indicações de diálise: hipercalemia refratária, acidose grave, congestão refratária, uremia sintomática, intoxicação dialisável."], ["furosemida", "bicarbonato"]);
  C("nf-hipercalemia2", "Hipercalemia: passo a passo", "Potássio acima de 5,5 mEq/L.",
    ["ECG: onda T apiculada, alargamento do QRS, perda da onda P", "Afastar pseudo-hipercalemia (hemólise)", "Causas: insuficiência renal, IECA/BRA, espironolactona, acidose, rabdomiólise"],
    [["Estabilizar", "Gluconato de cálcio 10% 10 mL EV em 5 a 10 min se alteração no ECG; repetir se necessário."],
     ["Deslocar para dentro", "Insulina regular 10 UI EV com glicose 50% 50 mL (ou SG 10%).", "Salbutamol inalatório em dose alta."],
     ["Remover", "Furosemida se volume adequado.", "Resinas de troca.", "Diálise se refratária ou insuficiência renal grave."]],
    ["Dosar glicemia após insulina pelo risco de hipoglicemia."], ["gluconatocalcio", "insulinaregular", "salbutamol", "furosemida"]);

  a = "Hematologia";
  C("hm-neutropenia", "Neutropenia febril", "Neutrófilos abaixo de 500 (ou queda prevista) com febre de 38,3 °C ou 38 °C por 1 hora.",
    ["Hemoculturas de veia periférica e do cateter", "Foco: pulmão, pele, cateter, mucosite, períneo", "Escore MASCC para risco"],
    [["Conduta", "Antibiótico em até 1 hora: cefepime 2 g EV a cada 8 h ou piperacilina-tazobactam.", "Associar vancomicina se instabilidade, cateter infectado, pele ou pneumonia.", "Febre persistente por 4 a 7 dias: investigar fungos.", "Baixo risco selecionado: tratamento oral."]],
    ["Não fazer toque retal.", "É emergência oncológica."], ["cefepime", "piptazo", "vancomicina"]);
  C("hm-trombofilia", "Quando investigar trombofilia", "Pesquisa raramente muda a conduta na trombose provocada.",
    ["Considerar: trombose sem causa em jovem, locais incomuns, recorrência, perdas gestacionais", "Síndrome antifosfolípide: anticoagulante lúpico, anticardiolipina e anti-beta-2-glicoproteína, repetidos em 12 semanas"],
    [["Conduta", "Não investigar na fase aguda nem em uso de anticoagulante (falsos resultados).", "Síndrome antifosfolípide: varfarina; anticoagulantes diretos não são recomendados na forma tripla positiva.", "Gestante com SAF: AAS e heparina."]],
    ["Contraceptivo combinado é contraindicado com trombofilia ou trombose prévia."], ["varfarina", "enoxaparina", "aas"]);

  a = "Geriatria e cuidados paliativos";
  C("gr-demencia-av", "Investigação de declínio cognitivo", "Queixa de memória em idoso.",
    ["Mini-exame do estado mental ou MoCA, teste do relógio, fluência verbal", "Funcionalidade (AVD e AIVD)", "Exames: hemograma, B12, TSH, função renal e hepática, cálcio, glicemia, sorologia para sífilis e HIV", "Neuroimagem (tomografia ou ressonância)"],
    [["Conduta", "Afastar depressão, delirium e fármacos anticolinérgicos.", "Tratar causas reversíveis.", "Alzheimer: anticolinesterásico (donepezila) e, se moderada a grave, memantina.", "Orientar família, segurança e planejamento de cuidados."]],
    ["Declínio rápido em semanas: investigar outras causas (encefalites, priônica, neoplasia)."], ["donepezila", "memantina"]);
  C("gr-dor-idoso", "Dor no idoso", "Subtratada; afeta função, sono e humor.",
    ["Escalas adaptadas para quem tem demência (observação de comportamento)", "Função renal e interações"],
    [["Conduta", "Paracetamol em horário fixo como base.", "Evitar AINE de uso contínuo.", "Opioide em dose baixa quando necessário, com laxante.", "Dor neuropática: gabapentina ou pregabalina em dose reduzida; evitar amitriptilina.", "Fisioterapia e medidas não farmacológicas."]],
    ["Tramadol em idosos: confusão, hiponatremia, convulsão e interação serotoninérgica."], ["paracetamol", "gabapentina", "morfina"]);

  a = "Oncologia";
  C("on-mucosite", "Mucosite e náuseas da quimioterapia", "Efeitos comuns que comprometem o tratamento.",
    ["Grau da mucosite e capacidade de ingerir", "Risco emetogênico do esquema"],
    [["Mucosite", "Higiene oral com escova macia e bochechos com soro ou bicarbonato.", "Analgesia; lidocaína viscosa tópica.", "Laser de baixa potência.", "Candidíase associada: nistatina ou fluconazol."],
     ["Náuseas", "Ondansetrona e dexametasona antes da quimioterapia.", "Alto risco: associar aprepitanto e olanzapina 5 mg.", "Náusea tardia: dexametasona e olanzapina."]],
    ["Mucosite com febre e neutropenia: tratar como neutropenia febril."], ["ondansetrona", "dexametasona", "olanzapina", "nistatina"]);
  C("on-lise", "Síndrome de lise tumoral", "Liberação de conteúdo celular após quimioterapia de tumores de crescimento rápido.",
    ["Laboratório: ácido úrico, potássio e fósforo altos, cálcio baixo, creatinina subindo", "Risco alto: leucemias agudas, linfoma de Burkitt"],
    [["Prevenção e tratamento", "Hidratação vigorosa (2 a 3 L/m²/dia), diurese alta.", "Alopurinol no risco intermediário; rasburicase no risco alto.", "Tratar hipercalemia.", "Diálise se insuficiência renal ou distúrbios refratários."]],
    ["Não corrigir hipocalcemia assintomática (risco de precipitação de fosfato de cálcio)."], ["alopurinol"]);

  a = "Neonatologia";
  C("ne-apneia", "Apneia da prematuridade", "Pausa respiratória de 20 segundos ou mais, ou menor com bradicardia ou dessaturação.",
    ["Afastar sepse, hipoglicemia, distúrbios eletrolíticos, hemorragia intracraniana, convulsão e refluxo"],
    [["Conduta", "Estímulo tátil e posicionamento.", "Cafeína: ataque 20 mg/kg e manutenção 5 a 10 mg/kg/dia.", "CPAP ou ventilação se frequente ou grave."]],
    ["Apneia em recém-nascido a termo sempre exige investigação."]);
  C("ne-enterocolite", "Enterocolite necrosante", "Principal emergência gastrointestinal do prematuro.",
    ["Distensão abdominal, resíduo gástrico, sangue nas fezes, instabilidade", "Radiografia: pneumatose intestinal, gás no sistema porta, pneumoperitônio"],
    [["Conduta", "Jejum e sonda gástrica aberta.", "Nutrição parenteral.", "Antibiótico de amplo espectro com cobertura para anaeróbios.", "Radiografias seriadas.", "Perfuração: cirurgia ou drenagem peritoneal."]],
    ["Leite materno reduz o risco."]);
})();

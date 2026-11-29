// Condutas extras, segunda leva. Carregado antes de mods.js.
(function () {
  let a;
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  a = "Emergência";
  C("x2-paracetamol", "Intoxicação por paracetamol", "Pode ser assintomática nas primeiras 24 h; a lesão hepática aparece entre 24 e 72 h.",
    ["Dose ingerida: risco acima de 150 mg/kg (ou 7,5 g no adulto)", "Hora da ingestão", "Paracetamol sérico a partir de 4 h, plotado no nomograma de Rumack-Matthew", "Transaminases, INR, creatinina, glicemia, gasometria"],
    [["Conduta", "Carvão ativado 1 g/kg se até 1 a 2 h da ingestão e via aérea protegida.", "N-acetilcisteína EV: 150 mg/kg em 1 h, 50 mg/kg em 4 h e 100 mg/kg em 16 h (esquema de 21 h).", "Iniciar NAC sem esperar o nível se a ingestão passou de 8 h ou o horário é desconhecido.", "Contato com o Centro de Informação e Assistência Toxicológica (CIATox)."]],
    ["NAC é mais eficaz até 8 h da ingestão, mas ainda tem benefício depois.", "Critérios do King's College: avaliar transplante hepático."], ["nacetilcisteina", "carvao"]);

  a = "Cardiologia";
  C("x2-disseccao", "Dissecção aguda de aorta", "Dor torácica súbita, lancinante, que irradia para o dorso; diferença de pulso ou PA entre os braços.",
    ["Angiotomografia de aorta (ou ecotransesofágico se instável)", "Raio X: alargamento do mediastino", "ECG e troponina para diferenciar de SCA", "Stanford A: aorta ascendente · Stanford B: só descendente"],
    [["Controle imediato", "Analgesia com opioide.", "Betabloqueador EV primeiro (esmolol ou metoprolol): FC abaixo de 60.", "Depois vasodilatador se necessário (nitroprussiato): PAS 100 a 120 mmHg.", "Não usar vasodilatador antes do betabloqueador (taquicardia reflexa)."],
     ["Definitivo", "Stanford A: cirurgia de emergência.", "Stanford B não complicada: tratamento clínico; complicada (isquemia, ruptura): endoprótese."]],
    ["Trombolítico e anticoagulante são contraindicados.", "Pode simular IAM inferior se a dissecção atingir a coronária direita."], ["esmolol", "metoprolol", "nitroprussiato", "morfina"]);

  a = "Gastroenterologia";
  C("x2-dispepsia", "Dispepsia e Helicobacter pylori", "Dor ou queimação epigástrica, plenitude pós-prandial ou saciedade precoce.",
    ["Sinais de alarme: idade acima de 40 a 45 anos com sintoma novo, perda de peso, disfagia, anemia, sangramento, vômitos persistentes, massa", "Com alarme: endoscopia", "Sem alarme: testar e tratar H. pylori (teste respiratório, antígeno fecal ou biópsia)"],
    [["Erradicação do H. pylori", "Esquema padrão: IBP em dose dobrada + amoxicilina 1 g + claritromicina 500 mg, 2 vezes ao dia por 14 dias.", "Alergia à penicilina: trocar amoxicilina por metronidazol.", "Falha: esquema com levofloxacino ou quádruplo com bismuto.", "Confirmar a erradicação 4 semanas após o fim do antibiótico e 2 semanas sem IBP."],
     ["Dispepsia funcional", "IBP por 4 a 8 semanas.", "Se não responder: antidepressivo tricíclico em dose baixa ou procinético."]],
    ["Úlcera péptica, linfoma MALT e câncer gástrico em parente de primeiro grau: sempre pesquisar e tratar H. pylori."], ["omeprazol", "amoxicilina", "claritromicina", "metronidazol", "levofloxacino"]);
  C("x2-cdiff", "Diarreia por Clostridioides difficile", "Diarreia (3 ou mais evacuações líquidas em 24 h) após uso de antibiótico ou internação.",
    ["Pesquisa de toxina ou PCR nas fezes, só em fezes diarreicas", "Gravidade: leucócitos acima de 15.000 ou creatinina acima de 1,5", "Fulminante: hipotensão, íleo, megacólon"],
    [["Tratamento", "Suspender o antibiótico desencadeante se possível.", "Vancomicina 125 mg VO a cada 6 h por 10 dias (ou fidaxomicina).", "Metronidazol oral só se não houver as outras opções, em caso não grave.", "Fulminante: vancomicina 500 mg VO a cada 6 h + metronidazol EV; avaliar colectomia."],
     ["Prevenção", "Precaução de contato e lavagem das mãos com água e sabão (álcool não mata esporos).", "Evitar antidiarreicos."]],
    ["Vancomicina EV não trata C. difficile (não chega ao cólon)."], ["vancomicina", "metronidazol"]);
  C("x2-pbe", "Peritonite bacteriana espontânea", "Cirrótico com ascite e febre, dor abdominal, encefalopatia ou piora renal sem outra causa.",
    ["Paracentese diagnóstica em todo cirrótico com ascite internado", "PBE: polimorfonucleares no líquido 250/mm³ ou mais", "Cultura em frasco de hemocultura à beira do leito", "Secundária: múltiplos germes, glicose baixa, proteína alta: investigar perfuração"],
    [["Tratamento", "Ceftriaxona 2 g/dia (ou cefotaxima) por 5 a 7 dias.", "Albumina 1,5 g/kg no dia 1 e 1 g/kg no dia 3 (reduz síndrome hepatorrenal).", "Suspender betabloqueador se hipotensão ou lesão renal."],
     ["Profilaxia", "Secundária após o 1º episódio: norfloxacino 400 mg/dia ou alternativa (SMX-TMP).", "Primária na HDA do cirrótico: ceftriaxona por até 7 dias."]],
    ["Paracentese é segura mesmo com INR alargado; não precisa corrigir a coagulação."], ["ceftriaxona", "albumina", "smxtmp"]);

  a = "Pneumologia";
  C("x2-pnh", "Pneumonia hospitalar e associada à ventilação", "Pneumonia que surge 48 h ou mais após a internação, ou 48 h ou mais após a intubação.",
    ["Novo infiltrado + febre, secreção purulenta, leucocitose ou piora da oxigenação", "Culturas de secreção traqueal e hemoculturas antes do antibiótico", "Risco de multirresistente: antibiótico EV nos 90 dias, choque, ventilação, colonização prévia"],
    [["Antibiótico empírico (ajustar à flora local)", "Sem risco de resistência: piperacilina-tazobactam ou cefepime.", "Risco de MRSA: associar vancomicina ou linezolida.", "Risco de Pseudomonas resistente ou choque: dois antipseudomonas de classes diferentes.", "Duração usual: 7 dias; descalonar pelas culturas."]],
    ["Cabeceira elevada, interrupção diária da sedação e higiene oral reduzem pneumonia associada à ventilação."], ["piptazo", "cefepime", "vancomicina", "linezolida", "meropenem"]);

  a = "Infectologia";
  C("x2-influenza", "Influenza (síndrome gripal e SRAG)", "Febre de início súbito com tosse ou dor de garganta, e cefaleia, mialgia ou artralgia.",
    ["SRAG: síndrome gripal com dispneia, SatO2 abaixo de 95% ou desconforto respiratório", "Grupos de risco: gestantes e puérperas, menores de 5 anos, 60 anos ou mais, doentes crônicos, imunossuprimidos, indígenas, obesos (IMC 40 ou mais)", "Teste molecular quando disponível; não atrasar o tratamento"],
    [["Oseltamivir", "Indicado em SRAG e em síndrome gripal de grupo de risco, idealmente nas primeiras 48 h (benefício mesmo depois na SRAG).", "Adulto: 75 mg VO a cada 12 h por 5 dias.", "Criança: dose por peso; ajustar pela função renal."],
     ["Medidas", "SRAG: internação, notificação e precaução por gotículas.", "Vacinação anual dos grupos prioritários."]],
    ["AAS contraindicado em crianças e adolescentes (síndrome de Reye)."], ["oseltamivir", "paracetamol", "dipirona"]);

  a = "Cirurgia geral";
  C("x2-fasciite", "Fasciite necrosante", "Dor desproporcional ao exame, edema que passa da área de eritema, bolhas, crepitação, toxemia.",
    ["Diagnóstico é clínico: não atrasar a cirurgia por exame", "Fatores de risco: diabetes, imunossupressão, obesidade, trauma ou cirurgia recente", "Gangrena de Fournier: períneo e genitais"],
    [["Conduta", "Desbridamento cirúrgico amplo de emergência, com reabordagens.", "Antibiótico de amplo espectro: piperacilina-tazobactam ou carbapenêmico + vancomicina + clindamicina (inibe toxinas).", "Suporte do choque séptico."]],
    ["Cada hora de atraso no desbridamento aumenta a mortalidade."], ["piptazo", "meropenem", "vancomicina", "clindamicina"]);

  a = "Nefrologia";
  C("x2-rabdo", "Rabdomiólise", "Dor e fraqueza muscular, urina escura, após esforço extremo, trauma, convulsão, imobilização ou fármacos.",
    ["CPK acima de 5 vezes o normal (em geral acima de 5.000)", "Urina com sangue no dipstick sem hemácias no sedimento (mioglobina)", "Potássio, cálcio, fósforo, creatinina, gasometria"],
    [["Conduta", "Hidratação vigorosa com cristaloide: alvo de diurese de 200 a 300 mL/h.", "Tratar hipercalemia; não repor cálcio se hipocalcemia assintomática.", "Investigar síndrome compartimental.", "Diálise se hipercalemia refratária, acidose grave, hipervolemia ou uremia."]],
    ["Suspender estatinas e outros fármacos causadores."], ["gluconatocalcio", "bicarbonato"]);

  a = "Neurologia";
  C("x2-mal-epileptico", "Estado de mal epiléptico", "Crise com 5 minutos ou mais, ou crises repetidas sem recuperar a consciência entre elas.",
    ["ABC, oxigênio, glicemia capilar", "Acesso venoso; exames: eletrólitos, cálcio, magnésio, nível de anticonvulsivantes, toxicológico", "Tiamina antes da glicose em etilista ou desnutrido"],
    [["Passo a passo", "0 a 5 min: estabilizar, glicemia.", "5 a 20 min: benzodiazepínico (diazepam 10 mg EV ou midazolam 10 mg IM); pode repetir 1 vez.", "20 a 40 min: fenitoína 20 mg/kg EV (máx. 50 mg/min), ou valproato 40 mg/kg, ou levetiracetam 60 mg/kg.", "Refratário (acima de 40 min): intubação e infusão contínua de midazolam ou propofol, com EEG."]],
    ["Fenitoína: infundir em SF, com monitor (arritmia e hipotensão)."], ["diazepam", "midazolam", "fenitoina", "valproato", "levetiracetam", "tiamina"]);

  a = "Pediatria";
  C("x2-invaginacao", "Invaginação intestinal", "Lactente de 6 meses a 2 anos com cólica intermitente intensa, vômitos, letargia entre as crises e fezes em geleia de framboesa.",
    ["Massa em salsicha no abdome", "Ultrassom: imagem em alvo (padrão-ouro inicial)"],
    [["Conduta", "Hidratação, sonda gástrica se vômitos.", "Redução hidrostática ou pneumática guiada por imagem, se estável e sem peritonite.", "Cirurgia se peritonite, perfuração, choque ou falha da redução."]],
    ["Acima de 2 anos, procurar ponto de reparo (divertículo de Meckel, linfoma, pólipo)."], ["sro", "dipirona"]);
  C("x2-piloro", "Estenose hipertrófica do piloro", "Lactente de 2 a 8 semanas com vômitos em jato, não biliosos, logo após mamar, e fome persistente.",
    ["Oliva pilórica palpável e ondas peristálticas visíveis", "Ultrassom: espessura do músculo de 3 mm ou mais e canal de 15 mm ou mais", "Alcalose metabólica hipoclorêmica e hipocalêmica"],
    [["Conduta", "Corrigir primeiro a desidratação e a alcalose (SF e depois soro com glicose e potássio).", "Depois piloromiotomia (Ramstedt)."]],
    ["Cirurgia não é emergência: só operar com eletrólitos corrigidos."], ["kcl"]);
  C("x2-coqueluche", "Coqueluche", "Tosse paroxística com guincho inspiratório, vômitos após a tosse; no lactente pequeno, apneia e cianose.",
    ["Fases: catarral, paroxística e convalescença", "Leucocitose com linfocitose", "PCR ou cultura de nasofaringe", "Lactentes menores de 6 meses: internar"],
    [["Tratamento", "Azitromicina por 5 dias (é a opção em menores de 1 mês).", "Alternativa: claritromicina ou SMX-TMP (acima de 2 meses).", "Quimioprofilaxia dos contatos próximos com o mesmo esquema.", "Notificação compulsória."]],
    ["Vacinar a gestante com dTpa a partir de 20 semanas em toda gestação protege o recém-nascido."], ["azitromicina", "claritromicina", "smxtmp"]);
  C("x2-desnutricao", "Desnutrição grave na criança", "Peso para estatura abaixo de −3 escores Z, edema bilateral (kwashiorkor) ou emagrecimento acentuado (marasmo).",
    ["Sinais de perigo: hipoglicemia, hipotermia, desidratação, infecção", "Glicemia, eletrólitos, hemograma, investigar infecções"],
    [["Estabilização (OMS, 10 passos)", "Tratar hipoglicemia e hipotermia.", "Hidratar com cuidado (ReSoMal oral), evitando sobrecarga.", "Antibiótico de rotina, mesmo sem sinais de infecção.", "Corrigir micronutrientes; ferro só na fase de reabilitação.", "Realimentar devagar (F-75), depois F-100."]],
    ["Síndrome de realimentação: hipofosfatemia, hipocalemia e insuficiência cardíaca."], ["amoxicilina", "vitaminaa"]);

  a = "Obstetrícia";
  C("x2-tireoide-gest", "Tireoide na gestação", "Alterações de TSH são comuns e o hCG suprime o TSH no 1º trimestre.",
    ["Hipotireoidismo clínico: TSH acima do limite da gestação com T4 livre baixo", "Subclínico: tratar se TSH acima de 4 (ou acima de 2,5 com anti-TPO positivo, conforme protocolo)", "Hipertireoidismo: diferenciar Graves de tireotoxicose gestacional transitória (hiperêmese)"],
    [["Conduta", "Já em uso de levotiroxina: aumentar a dose em 25 a 30% ao confirmar a gestação.", "Controle de TSH a cada 4 semanas até a metade da gestação.", "Graves: propiltiouracil no 1º trimestre e metimazol depois.", "Tireotoxicose gestacional transitória: suporte, sem antitireoidiano."]],
    ["Iodo radioativo é contraindicado na gestação."], ["levotiroxina", "propiltiouracil", "metimazol", "propranolol"]);
  C("x2-colestase", "Colestase intra-hepática da gestação", "Prurido intenso em palmas e plantas, pior à noite, no 3º trimestre, sem lesões de pele.",
    ["Ácidos biliares séricos acima de 10 µmol/L", "Transaminases podem subir", "Excluir hepatites, pré-eclâmpsia e esteatose aguda"],
    [["Conduta", "Ácido ursodesoxicólico 10 a 15 mg/kg/dia para o prurido.", "Vigilância fetal.", "Parto entre 36 e 39 semanas conforme os ácidos biliares (antes se acima de 100 µmol/L)."]],
    ["Risco de óbito fetal, sobretudo com ácidos biliares muito altos.", "Some após o parto e costuma recorrer em outra gestação."], ["ursodesoxicolico", "hidroxizina"]);

  a = "Ginecologia";
  C("x2-bartholin", "Bartholinite e abscesso da glândula de Bartholin", "Tumoração dolorosa no terço inferior do grande lábio, unilateral.",
    ["Cisto: indolor, sem sinais inflamatórios", "Abscesso: dor, calor, flutuação", "Acima de 40 anos: biópsia para excluir neoplasia"],
    [["Conduta", "Cisto assintomático: observar.", "Abscesso: drenagem com cateter de Word ou marsupialização (preferível à incisão simples, que recorre).", "Antibiótico se celulite extensa ou risco: cefalexina; pesquisar gonococo e clamídia.", "Banhos de assento e analgesia."]],
    ["Recorrências: marsupialização."], ["cefalexina", "ibuprofeno"]);
})();

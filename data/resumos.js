// Resumos de uma página por assunto, no estilo de caderno, organizados por grande área (índice de DB.areas).
// i: id · a: área · t: título · d: desenho (palavra-chave para a ilustração) · b: blocos [h: subtítulo, l: itens]
// m: frase para destacar (marca-texto) · q: até 3 questões {q, o, c, e}
DB.resumos = [];
(function () {
  const R = (a, i, t, d, b, m, q) => DB.resumos.push({ i, a, t, d, b: b.map(x => ({ h: x[0], l: x.slice(1) })), m, q: q.map(x => ({ q: x[0], o: x[1], c: x[2], e: x[3] })) });

  // ════════ Clínica médica
  R(0, "has", "Hipertensão arterial", "coracao", [
    ["Diagnóstico", "Consultório: 140/90 ou mais em 2 ocasiões", "MAPA e MRPA: 130/80 ou mais", "Avental branco: alta só no consultório", "Mascarada: normal no consultório, alta fora"],
    ["Tratamento", "Estágio 1 baixo risco: 1 fármaco ou estilo de vida", "Demais: 2 classes juntas, de preferência em 1 comprimido", "1ª linha: IECA/BRA, bloqueador de cálcio, tiazídico", "Meta: abaixo de 130/80 na maioria"],
    ["Escolhas certas", "Diabetes ou albuminúria: IECA ou BRA", "Negros: bloqueador de cálcio ou tiazídico", "Gestante: metildopa, nifedipino (nunca IECA/BRA)", "Resistente: 4º fármaco é espironolactona"],
    ["Secundária", "Hipocalemia espontânea: hiperaldosteronismo", "Picos com cefaleia, sudorese e palpitação: feocromocitoma", "Ronco e sonolência: apneia do sono"]],
    "Emergência hipertensiva = lesão AGUDA de órgão-alvo, e não o número da PA.",
    [["PA 210/120, assintomático, sem lesão aguda. Conduta?", ["Nitroprussiato EV", "Anti-hipertensivo oral e retorno breve", "Furosemida EV", "Internar em UTI"], 1, "Urgência hipertensiva: via oral, sem redução brusca."],
     ["Diabético com albuminúria. Primeira escolha?", ["Hidroclorotiazida", "IECA ou BRA", "Atenolol", "Clonidina"], 1, "Nefroproteção pelo bloqueio do sistema renina-angiotensina."]]);
  R(0, "dm", "Diabetes mellitus tipo 2", "gota", [
    ["Diagnóstico (repetir)", "Jejum de 126 ou mais", "HbA1c de 6,5% ou mais", "TOTG 2 h de 200 ou mais", "Casual de 200 ou mais com sintomas"],
    ["Pré-diabetes", "Jejum 100 a 125", "HbA1c 5,7 a 6,4%", "TOTG 2 h 140 a 199"],
    ["Tratamento", "Metformina + estilo de vida", "Doença cardiovascular ou renal: iSGLT2 ou aGLP-1", "HbA1c muito alta com catabolismo: insulina", "Meta HbA1c abaixo de 7% (até 8% no idoso frágil)"],
    ["Seguimento anual", "Fundo de olho", "Albuminúria e creatinina", "Exame dos pés com monofilamento", "Lipídios: estatina de 40 a 75 anos"]],
    "Metformina: suspender com TFG abaixo de 30; reduzir entre 30 e 45.",
    [["Diabético com infarto prévio, HbA1c 8%, em metformina. Associar?", ["Glibenclamida", "iSGLT2 ou aGLP-1", "Pioglitazona", "Acarbose"], 1, "Benefício cardiovascular comprovado."],
     ["Critério que confirma DM em assintomático (se repetido):", ["Jejum 118", "HbA1c 6,6%", "Casual 190 sem sintomas", "TOTG 2 h 170"], 1, "HbA1c de 6,5% ou mais."]]);
  R(0, "ic", "Insuficiência cardíaca", "coracao", [
    ["Fração de ejeção", "Reduzida: 40% ou menos", "Levemente reduzida: 41 a 49%", "Preservada: 50% ou mais"],
    ["4 pilares (FE reduzida)", "Betabloqueador", "Sacubitril-valsartana (ou IECA/BRA)", "Espironolactona", "iSGLT2", "Diurético só alivia congestão"],
    ["Descompensação", "Quente e úmido: diurético + vasodilatador", "Frio e úmido: inotrópico, depois diurético", "Frio e seco: volume com cautela", "EAP: VNI + nitrato + furosemida"],
    ["Piora a IC", "AINE", "Diltiazem e verapamil (FE reduzida)", "Glitazonas", "Má adesão (causa mais comum)"]],
    "BNP normal torna IC improvável como causa da dispneia.",
    [["Perfil frio e úmido. Tratamento inicial?", ["Furosemida isolada", "Inotrópico (dobutamina) e depois diurético", "Betabloqueador EV", "Volume"], 1, "Hipoperfusão com congestão."],
     ["Qual NÃO reduz mortalidade na IC FE reduzida?", ["Carvedilol", "Furosemida", "Espironolactona", "Dapagliflozina"], 1, "Diurético melhora sintomas."]]);
  R(0, "sca", "Síndrome coronariana aguda", "coracao", [
    ["Porta", "ECG em até 10 min", "Supra de ST: IAM com supra", "BRE (novo ou não): critérios de Sgarbossa + clínica; instável = tratar como supra", "Sem supra: troponina seriada; sobe/cai + quadro isquêmico = IAM sem supra"],
    ["Topografia", "V1-V4: anterior (DA)", "DII, DIII, aVF: inferior (CD)", "DI, aVL, V5, V6: lateral (Cx)", "Inferior: pedir V3R/V4R"],
    ["Terapia", "AAS + 2º antiagregante", "Anticoagulante", "Estatina alta intensidade", "O2 só se Sat abaixo de 90%"],
    ["Reperfusão (até 12 h)", "Angioplastia: porta-balão até 90 min", "Sem hemodinâmica em 120 min: trombólise em 30 min", "Depois da trombólise: cateterismo em 2 a 24 h"]],
    "IAM inferior + hipotensão + pulmão limpo = VD: volume, sem nitrato.",
    [["IAM com supra, hemodinâmica só em 3 h. Conduta?", ["Aguardar angioplastia", "Trombólise em até 30 min e transferir", "Só AAS", "Heparina isolada"], 1, "Atraso acima de 120 min favorece trombólise."],
     ["Contraindicação absoluta à trombólise:", ["HAS controlada", "AVC hemorrágico prévio", "Idade acima de 75", "Diabetes"], 1, "Também sangramento ativo e dissecção."]]);
  R(0, "pac", "Pneumonia adquirida na comunidade", "pulmao", [
    ["CURB-65", "Confusão · Ureia acima de 50", "FR 30 ou mais · PA baixa · 65 anos ou mais", "0-1: casa · 2: considerar internar · 3+: internar/UTI"],
    ["Antibiótico", "Casa sem comorbidade: amoxicilina ou macrolídeo", "Casa com comorbidade: amoxi-clav + macrolídeo ou quinolona", "Enfermaria: ceftriaxona + azitromicina", "5 dias se estável"],
    ["Pistas do agente", "Etilista, lobo superior, geleia de groselha: Klebsiella", "Pós-gripe, cavitação: S. aureus", "Diarreia, hiponatremia: Legionella", "Jovem, arrastado: Mycoplasma"]],
    "Sem melhora em 72 h: pensar em derrame complicado, empiema, TB ou embolia.",
    [["CRB-65 = 0, jovem sem comorbidade. Tratamento?", ["Internar", "Amoxicilina ambulatorial", "Ceftriaxona IM diária", "Levofloxacino EV"], 1, "Baixo risco."],
     ["Pneumonia com diarreia, hiponatremia e confusão:", ["Pneumococo", "Legionella", "Klebsiella", "Haemophilus"], 1, "Tratar com macrolídeo ou quinolona."]]);
  R(0, "tb", "Tuberculose", "pulmao", [
    ["Quem investigar", "Tosse por 3 semanas ou mais", "Populações vulneráveis: qualquer tempo de tosse", "Febre vespertina, sudorese, emagrecimento"],
    ["Diagnóstico", "Teste rápido molecular (detecta resistência à rifampicina)", "Baciloscopia onde não houver TRM", "Cultura nos casos especiais"],
    ["Esquema básico", "2 RHZE + 4 RH", "Meningite e osteoarticular: 2 RHZE + 10 RH", "Criança abaixo de 10 anos: sem etambutol"],
    ["Efeitos", "R: urina laranja, reduz ACO", "H: neuropatia (piridoxina), hepatite", "Z: hiperuricemia", "E: neurite óptica"]],
    "HIV + TB: iniciar antirretroviral em até 2 semanas (meningite: 4 a 8 semanas).",
    [["Contato assintomático, RX normal, PPD 12 mm:", ["Nada", "Tratar infecção latente", "RHZE", "Repetir PPD em 1 ano"], 1, "PPD de 5 mm ou mais em contato."],
     ["Efeito adverso típico do etambutol:", ["Hiperuricemia", "Neurite óptica", "Urina laranja", "Neuropatia periférica"], 1, ""]]);
  R(0, "dengue", "Dengue", "mosquito", [
    ["Fases", "Febril", "Crítica (3º ao 7º dia, quando a febre cai)", "Recuperação"],
    ["Grupos", "A: sem alarme nem risco → casa", "B: sangramento de pele, prova do laço + ou condição especial → hemograma", "C: sinais de alarme → EV 10 mL/kg na 1ª hora", "D: choque → 20 mL/kg em 20 min, até 3x, UTI"],
    ["Sinais de alarme", "Dor abdominal intensa · vômitos persistentes", "Acúmulo de líquidos · sangramento de mucosa", "Hipotensão postural · letargia", "Hepatomegalia · hematócrito subindo"],
    ["Não fazer", "AAS, AINE, corticoide", "Febre e dor: dipirona ou paracetamol"]],
    "Grupo A: 60 mL/kg/dia de líquidos no adulto, 1/3 com SRO.",
    [["Dengue com dor abdominal intensa e vômitos persistentes, PA normal:", ["Grupo B", "Grupo C", "Grupo D", "Grupo A"], 1, "Sinal de alarme sem choque."],
     ["Hidratação no grupo D:", ["10 mL/kg em 1 h", "20 mL/kg em 20 min", "Oral 60 mL/kg/dia", "Albumina"], 1, "Repetir até 3 vezes; UTI."]]);
  R(0, "sepse", "Sepse e choque séptico", "virus", [
    ["Definições", "Sepse: disfunção orgânica por resposta desregulada à infecção (SOFA +2)", "Choque: vasopressor para PAM 65 + lactato acima de 2 apesar de volume", "qSOFA: FR 22+, PAS 100 ou menos, alteração mental"],
    ["Pacote da 1ª hora", "Lactato", "Hemoculturas (sem atrasar)", "Antibiótico amplo", "Cristaloide 30 mL/kg se hipotensão ou lactato 4+", "Noradrenalina se PAM abaixo de 65"],
    ["Depois", "Vasopressina se dose subir", "Hidrocortisona se choque persiste", "Controle do foco", "Descalonar pelas culturas"]],
    "Noradrenalina é o vasopressor de 1ª escolha (não dopamina).",
    [["Após volume, PAM 55. Vasopressor?", ["Dopamina", "Noradrenalina", "Dobutamina", "Adrenalina isolada"], 1, ""],
     ["Bicarbonato na acidose lática com pH 7,25:", ["Sempre", "Não indicado", "Só se lactato acima de 4", "Antes do antibiótico"], 1, "Sem benefício com pH acima de 7,2."]]);
  R(0, "avc", "AVC isquêmico", "cerebro", [
    ["Na chegada", "Glicemia capilar", "TC sem contraste: afastar sangramento", "Hora do início ou última vez bem", "NIHSS"],
    ["Trombólise", "Até 4,5 h", "Alteplase 0,9 mg/kg (máx 90), 10% em bolus", "PA abaixo de 185/110 antes, 180/105 depois", "Sem antitrombótico por 24 h"],
    ["Trombectomia", "Oclusão de grande vaso", "Até 6 h (selecionados até 24 h)"],
    ["Sem trombólise", "Tolerar PA até 220/120", "AAS em 24 a 48 h", "AVC menor/AIT: AAS + clopidogrel por 21 dias", "FA: anticoagular"]],
    "TC normal nas primeiras horas NÃO afasta AVC isquêmico.",
    [["AVC há 2 h, TC sem sangramento, PA 170/95:", ["AAS e observar", "Alteplase", "Heparina plena", "Manitol"], 1, "Dentro da janela, PA abaixo de 185/110."],
     ["AIT de alto risco. Antiagregação?", ["AAS isolado 1 ano", "AAS + clopidogrel 21 dias", "Varfarina", "Nada"], 1, ""]]);
  R(0, "eletrolitos", "Sódio e potássio", "gota", [
    ["Hiponatremia", "Grave sintomática: NaCl 3% 100 mL em bolus (até 3x)", "Subir 4 a 6 mEq/L resolve sintomas", "Limite 8 a 10 mEq/L em 24 h (desmielinização)"],
    ["Hipercalemia", "ECG alterado: gluconato de cálcio 10% 10 mL", "Deslocar: insulina + glicose, salbutamol", "Remover: diurético, resina, diálise"],
    ["Hipocalemia", "Repor potássio e magnésio", "KCl periférico até 40 a 60 mEq/L", "Até 10 mEq/h (20 com monitor)"],
    ["Ácido-base", "Ânion gap = Na − (Cl + HCO3)", "Winter: PaCO2 = 1,5 × HCO3 + 8 ± 2"]],
    "Cálcio estabiliza a membrana: não baixa o potássio.",
    [["K 7,2 com QRS largo. Primeiro passo?", ["Furosemida", "Gluconato de cálcio", "Resina", "Bicarbonato"], 1, ""],
     ["Na 116 com convulsão:", ["Restrição hídrica", "NaCl 3% em bolus", "SF 0,9% 2 L", "Tolvaptana"], 1, ""]]);

  // ════════ Cirurgia
  R(1, "atls", "Trauma: ATLS", "ambulancia", [
    ["XABCDE", "X: hemorragia exsanguinante (torniquete)", "A: via aérea + coluna cervical", "B: ventilação", "C: circulação", "D: neurológico · E: exposição"],
    ["Tórax que mata", "Pneumotórax hipertensivo: agulha, sem RX", "Hemotórax maciço: 1.500 mL ou 200 mL/h → toracotomia", "Tamponamento: tríade de Beck"],
    ["Choque hemorrágico", "I até 15% · II 15-30% (taquicardia)", "III 30-40% (hipotensão) · IV acima de 40%", "Ácido tranexâmico em até 3 h"],
    ["Glasgow", "O4 V5 M6 = 15", "8 ou menos: intubar"]],
    "Hipotensão no trauma = hemorragia até prova em contrário.",
    [["Desvio de traqueia, MV abolido e hipotensão. Conduta:", ["RX de tórax", "Descompressão com agulha", "Intubação", "FAST"], 1, ""],
     ["Instável com FAST positivo:", ["TC", "Laparotomia", "Observação", "Lavado"], 1, ""]]);
  R(1, "apendicite", "Apendicite aguda", "bisturi", [
    ["Clínica", "Dor periumbilical que migra para FID", "Anorexia, náusea, febre baixa", "Blumberg, Rovsing"],
    ["Alvarado", "7 ou mais: alta probabilidade → cirurgia", "4 a 6: imagem", "Gestante: ressonância", "Criança: ultrassom"],
    ["Complicada", "Plastrão/abscesso: drenagem + antibiótico", "Colonoscopia depois dos 40 anos"]],
    "No idoso o quadro é pobre e a perfuração é mais comum.",
    [["Alvarado 8 em jovem:", ["Tomografia obrigatória", "Apendicectomia", "Antibiótico e alta", "Colonoscopia"], 1, ""],
     ["Gestante com suspeita, US inconclusivo:", ["TC com contraste", "Ressonância", "RX", "Observar"], 1, ""]]);
  R(1, "vias-biliares", "Colecistite e colangite", "bisturi", [
    ["Colecistite", "Dor no HCD por mais de 6 h, febre, Murphy", "US: parede espessa, líquido, cálculo", "Colecistectomia precoce (mesma internação)"],
    ["Colangite", "Charcot: febre + icterícia + dor", "Reynolds: + confusão + choque", "Antibiótico + drenagem biliar (CPRE)"],
    ["Coledocolitíase", "Icterícia, FA e GGT altas, colédoco dilatado", "CPRE e depois colecistectomia"]],
    "Courvoisier: vesícula palpável indolor + icterícia = tumor periampular.",
    [["Febre, icterícia, dor e hipotensão:", ["Colecistite", "Colangite grave", "Hepatite", "Pancreatite"], 1, "Drenagem urgente."],
     ["Pólipo de vesícula de 12 mm:", ["Observar", "Colecistectomia", "Ursodesoxicólico", "US em 5 anos"], 1, ""]]);
  R(1, "pancreatite", "Pancreatite aguda", "bisturi", [
    ["Diagnóstico (2 de 3)", "Dor epigástrica em faixa", "Amilase ou lipase 3x o normal", "Imagem compatível"],
    ["Gravidade (Atlanta)", "Leve: sem falência", "Moderada: falência transitória ou complicação local", "Grave: falência acima de 48 h"],
    ["Tratamento", "Hidratação e analgesia", "Nutrição enteral precoce", "Antibiótico só se necrose infectada", "Biliar leve: colecistectomia na mesma internação"]],
    "TC não é necessária para diagnosticar; serve para complicações após 72 h.",
    [["Pancreatite grave no 3º dia. Nutrição?", ["Jejum", "Enteral precoce", "Parenteral total", "Oral livre"], 1, ""],
     ["Antibiótico profilático na pancreatite:", ["Sempre", "Não indicado", "Se amilase acima de 1.000", "Na biliar"], 1, ""]]);
  R(1, "obstrucao", "Obstrução intestinal", "intestino", [
    ["Sinais", "Cólica · vômitos · distensão · parada de gases e fezes"],
    ["Imagem", "Delgado: central, pregas que cruzam toda a alça", "Cólon: periférico, haustrações", "Níveis hidroaéreos em degrau"],
    ["Causas", "Operado: bridas", "Idoso sem cirurgia: câncer de cólon", "Grão de café: volvo de sigmoide"],
    ["Quando operar", "Dor contínua, febre, peritonite, lactato alto", "Falha do conservador em 48 a 72 h"]],
    "Bridas sem sofrimento: jejum, sonda e hidratação primeiro.",
    [["Volvo de sigmoide sem isquemia:", ["Colectomia de urgência", "Destorção endoscópica", "Laxantes", "Enema baritado"], 1, ""],
     ["Obstrução por bridas com dor contínua e febre:", ["Observar 72 h", "Cirurgia", "Colonoscopia", "Laxante"], 1, "Sinais de sofrimento."]]);
  R(1, "hernias", "Hérnias", "bisturi", [
    ["Inguinal", "Indireta: lateral aos epigástricos (anel profundo)", "Direta: medial (Hesselbach)", "Sintomática: cirurgia eletiva"],
    ["Femoral", "Abaixo do ligamento inguinal", "Mulher idosa", "Alto risco de estrangular: sempre operar"],
    ["Outras", "Richter: só parte da parede da alça", "Littré: divertículo de Meckel", "Umbilical na criança: fecha até 4-5 anos"]],
    "Estrangulada: não tentar reduzir → cirurgia.",
    [["Mulher de 75 anos, abaulamento abaixo do ligamento inguinal, irredutível:", ["Observar", "Cirurgia de urgência", "Faixa", "US ambulatorial"], 1, ""]]);
  R(1, "queimaduras", "Queimaduras", "fogo", [
    ["Profundidade", "1º: eritema", "2º superficial: bolha, dor", "2º profunda: pálida, menos dor", "3º: branca/escura, indolor"],
    ["Regra dos 9 (adulto)", "Cabeça 9 · cada braço 9", "Tronco anterior 18 · posterior 18", "Cada perna 18 · períneo 1"],
    ["Parkland", "4 mL × kg × % (2º e 3º)", "Metade nas primeiras 8 h", "Alvo: diurese 0,5 mL/kg/h"],
    ["Inalação", "Rouquidão, escarro carbonáceo, queimadura de face", "Intubação precoce"]],
    "Circunferencial com restrição: escarotomia.",
    [["70 kg, 27% de SCQ. Volume nas 1as 8 h (Parkland):", ["2.520 mL", "3.780 mL", "7.560 mL", "1.890 mL"], 1, ""]]);
  R(1, "tce", "Trauma cranioencefálico", "cerebro", [
    ["Glasgow", "Leve 13-15 · moderado 9-12 · grave 3-8", "Grave: via aérea definitiva"],
    ["Hematomas", "Epidural: biconvexo, intervalo lúcido, artéria meníngea média", "Subdural: crescente, veias ponte, idosos e etilistas"],
    ["Cuidados", "Evitar hipotensão e hipóxia", "Cabeceira a 30°", "HIC: manitol ou salina hipertônica", "Anticoagulado: limiar baixo para TC"]],
    "Anisocoria + rebaixamento = herniação: tratar já.",
    [["Lentiforme na TC após trauma temporal:", ["Subdural", "Epidural", "HSA", "Contusão"], 1, ""],
     ["Glasgow O2 V3 M5 =", ["8", "10", "11", "9"], 1, ""]]);

  // ════════ Pediatria
  R(2, "reanimacao", "Reanimação neonatal", "bebe", [
    ["3 perguntas", "Termo? Respira ou chora? Tônus bom?", "Sim: pele a pele, clampeamento em 1 a 3 min"],
    ["Passos iniciais (30 s)", "Calor · posicionar · aspirar só se preciso · secar"],
    ["VPP em até 60 s", "Apneia, respiração irregular ou FC abaixo de 100", "Termo: ar ambiente", "Oxímetro na mão direita"],
    ["Massagem e adrenalina", "FC abaixo de 60 após 30 s de VPP efetiva: intubar + massagem 3:1 com O2 100%", "Ainda abaixo de 60 após 60 s de massagem: adrenalina 0,01-0,03 mg/kg EV (umbilical)"]],
    "Ventilar é o passo mais importante.",
    [["RN em apneia após passos iniciais:", ["Massagem", "VPP com máscara", "Adrenalina", "Intubar e aspirar traqueia"], 1, ""],
     ["Relação compressão-ventilação no RN:", ["15:2", "3:1", "30:2", "5:1"], 1, ""]]);
  R(2, "ictericia", "Icterícia neonatal", "bebe", [
    ["Sinais de alerta", "Antes de 24 h: patológica (hemólise)", "Subida rápida", "Direta acima de 1 mg/dL ou 20%: colestase"],
    ["Fisiológica x leite", "Fisiológica: 2º-3º dia", "Leite materno: tardia, benigna, manter aleitamento"],
    ["Conduta", "Nomograma por horas de vida", "Fototerapia pelas curvas", "Exsanguinotransfusão em níveis muito altos"],
    ["Atresia biliar", "Acolia + colúria", "Kasai antes de 60 dias"]],
    "Icterícia com fezes claras = investigar já.",
    [["Icterícia com 18 h de vida:", ["Fisiológica", "Doença hemolítica", "Leite materno", "Gilbert"], 1, ""]]);
  R(2, "bronquiolite", "Bronquiolite e asma", "pulmao", [
    ["Bronquiolite", "Menor de 2 anos, 1º chiado, VSR", "Suporte: aspiração, O2 se Sat abaixo de 90-92%, hidratação", "NÃO: broncodilatador, corticoide, antibiótico de rotina"],
    ["Crise de asma", "Salbutamol + espaçador a cada 20 min", "Ipratrópio nas moderadas/graves", "Prednisolona 1-2 mg/kg 3 a 5 dias", "Refratária: MgSO4 EV"],
    ["Manutenção", "Corticoide inalatório dose baixa", "Plano de ação escrito"]],
    "Tórax silencioso = crise grave.",
    [["Lactente de 4 meses, 1º chiado após coriza:", ["Salbutamol e corticoide", "Suporte", "Antibiótico", "Adrenalina de rotina"], 1, ""]]);
  R(2, "desidratacao", "Diarreia e desidratação", "copo", [
    ["Plano A", "Casa: mais líquidos, SRO após evacuações", "Zinco 10-14 dias"],
    ["Plano B", "SRO 50-100 mL/kg em 4-6 h na unidade"],
    ["Plano C", "Expansão: SF 20 mL/kg em 30 min (abaixo de 5 anos)", "Reavaliar após cada etapa; repetir até sair dos sinais de desidratação", "Depois: manutenção + reposição EV", "SRO assim que conseguir beber; hidratada → plano A"],
    ["Antibiótico", "Só disenteria com comprometimento, cólera grave, imunossuprimido", "Antidiarreico: contraindicado"]],
    "Diarreia com sangue + palidez + oligúria = SHU.",
    [["Criança irritada, sedenta, olhos fundos, prega lenta:", ["Plano A", "Plano B", "Plano C", "Antibiótico"], 1, ""]]);
  R(2, "marcos", "Crescimento e desenvolvimento", "bebe", [
    ["Marcos", "2 m: sorriso social", "4 m: sustenta a cabeça", "6 m: senta com apoio", "9 m: senta sem apoio, engatinha, estranha", "12 m: anda com apoio, 1as palavras", "24 m: frases de 2 palavras"],
    ["Alertas", "Perda de marcos: avaliação urgente", "Não aponta, não responde ao nome: M-CHAT", "Puberdade antes de 8 (menina) ou 9 (menino): precoce"],
    ["Ferro", "1 mg/kg/dia de 6 a 24 meses"]],
    "Aleitamento exclusivo até 6 meses.",
    [["Criança de 9 meses que senta sem apoio e engatinha:", ["Atraso", "Adequada", "Avançada", "Autismo"], 1, ""]]);
  R(2, "febre", "Febre sem sinais localizatórios", "termometro", [
    ["Até 28 dias", "Internar sempre", "Culturas + líquor", "Ampicilina + gentamicina (ou cefotaxima)"],
    ["29 a 90 dias", "Exames e estratificar risco", "Alto risco: líquor e ceftriaxona"],
    ["3 a 36 meses", "Bom estado e vacinado: urina", "Retorno 24-48 h"],
    ["Pegadinhas", "Febre 5+ dias: Kawasaki", "Petéquias + febre: meningococcemia"]],
    "Urina por sondagem; saco coletor só vale se negativo.",
    [["Lactente de 20 dias com 38,2 °C, bom estado:", ["Antitérmico e alta", "Internar, culturas e antibiótico EV", "Urina e alta", "Observar em casa"], 1, ""]]);
  R(2, "exantemas", "Doenças exantemáticas", "virus", [
    ["Sarampo", "Tosse, coriza, conjuntivite, Koplik", "Exantema craniocaudal", "Notificação imediata + vitamina A"],
    ["Outras", "Exantema súbito: surge quando a febre some", "Eritema infeccioso: face esbofeteada", "Escarlatina: lixa, framboesa, Pastia → amoxicilina", "Varicela: lesões em vários estágios"],
    ["Kawasaki", "Febre 5+ dias + 4 de 5 critérios", "Imunoglobulina + AAS (até o 10º dia)", "Risco: aneurisma coronário"]],
    "Varicela: nunca AAS (síndrome de Reye).",
    [["Exantema que aparece quando a febre cede, em lactente:", ["Sarampo", "Exantema súbito", "Escarlatina", "Rubéola"], 1, ""]]);

  // ════════ GO
  R(3, "prenatal", "Pré-natal", "gestante", [
    ["Rotina", "Mínimo 6 consultas", "Ácido fólico até 12 sem; ferro a partir de 20 sem", "dTpa a partir de 20 sem, toda gestação"],
    ["Exames", "Testes rápidos HIV, sífilis, hepatites (1º, 3º tri e parto)", "Urocultura: bacteriúria assintomática → tratar", "Toxoplasmose: suscetível → orientar e repetir"],
    ["Rh negativo", "Coombs indireto", "Anti-D com 28 sem e até 72 h pós-parto"],
    ["Sífilis", "Só penicilina benzatina conta", "Latente ignorada: 3 doses semanais", "Tratar parceria"]],
    "Altura uterina = IG em cm entre 18 e 32 semanas.",
    [["Gestante Rh neg, Coombs neg, 28 sem:", ["Nada", "Imunoglobulina anti-D", "Cordocentese", "Coombs semanal"], 1, ""],
     ["Vacina contraindicada na gestação:", ["Influenza", "Tríplice viral", "dTpa", "Hepatite B"], 1, ""]]);
  R(3, "dmg", "Diabetes na gestação", "gestante", [
    ["Diagnóstico", "Jejum 92-125: DMG", "Jejum 126+: diabetes prévio", "TOTG 24-28 sem: 92 / 180 / 153 (basta 1)"],
    ["Metas", "Jejum abaixo de 95", "1 h abaixo de 140 · 2 h abaixo de 120"],
    ["Tratamento", "Dieta + atividade", "Fora da meta em 1-2 sem: insulina", "Metformina: alternativa"],
    ["Puerpério", "TOTG 6-12 semanas pós-parto"]],
    "Filho de diabética: hipoglicemia nas primeiras horas.",
    [["Jejum de 98 com 10 semanas:", ["Normal", "DMG", "Diabetes prévio", "Repetir em 1 mês"], 1, ""]]);
  R(3, "pre-eclampsia", "Pré-eclâmpsia", "gestante", [
    ["Diagnóstico", "PA 140/90+ após 20 sem", "+ proteinúria (P/C 0,3+) ou lesão de órgão"],
    ["Gravidade", "PA 160/110+", "Cefaleia, escotomas, epigastralgia", "Plaquetas abaixo de 100 mil, TGO 2x, creatinina alta", "HELLP"],
    ["MgSO4", "Zuspan: 4 g EV + 1-2 g/h", "Intoxicação: arreflexia, FR abaixo de 12 → gluconato de cálcio"],
    ["Crise e parto", "Hidralazina EV ou nifedipino VO", "Sem gravidade: parto 37 sem", "Com gravidade: a partir de 34 sem"]],
    "Prevenção: AAS 100-150 mg de 12 a 36 semanas.",
    [["Reflexo patelar abolido com MgSO4:", ["Aumentar a dose", "Suspender e gluconato de cálcio", "Furosemida", "Manter"], 1, ""],
     ["Proibido na gestação:", ["Metildopa", "Losartana", "Nifedipino", "Hidralazina"], 1, ""]]);
  R(3, "hpp", "Hemorragia pós-parto", "gestante", [
    ["Definição", "500 mL+ (vaginal) ou 1.000 mL+ (cesárea)", "Índice de choque (FC/PAS) 1+: alerta"],
    ["4 Ts", "Tônus (70%) · Trauma · Tecido · Trombina"],
    ["Conduta", "Ocitocina profilática 10 UI IM", "Massagem bimanual", "Ácido tranexâmico 1 g em até 3 h", "Metilergometrina (não em hipertensa) · misoprostol", "Balão · suturas · histerectomia"]],
    "Atonia é a causa mais comum.",
    [["Uterotônico contraindicado na pré-eclâmpsia:", ["Ocitocina", "Metilergometrina", "Misoprostol", "Tranexâmico"], 1, ""]]);
  R(3, "sangramento1", "Sangramento na 1ª metade", "gestante", [
    ["Abortamento", "Ameaça: colo fechado, embrião vivo", "Inevitável: colo aberto", "Incompleto · completo · retido", "AMIU ou misoprostol"],
    ["Ectópica", "Beta + e útero vazio", "Instável: cirurgia", "Metotrexato: estável, beta até 5.000, massa abaixo de 3,5 cm, sem BCF"],
    ["Mola", "Útero grande, beta muito alto, flocos de neve", "Aspiração + beta até negativar"]],
    "Rh negativo: anti-D após aborto, ectópica e mola.",
    [["8 sem, sangramento, colo fechado, BCF presente:", ["Aborto inevitável", "Ameaça de aborto", "Incompleto", "Retido"], 1, ""]]);
  R(3, "sangramento2", "Sangramento na 2ª metade", "gestante", [
    ["Placenta prévia", "Indolor, vermelho vivo, útero mole", "Sem toque antes do US", "Cesárea programada 36-37 sem"],
    ["DPP", "Dor, hipertonia, sangue escuro, sofrimento fetal", "Hipertensão e cocaína", "Parto pela via mais rápida"],
    ["Rotura uterina", "Dor súbita, para a contração, partes palpáveis", "Cesárea prévia", "Laparotomia"]],
    "DPP grave: risco de coagulação intravascular.",
    [["Sangramento indolor, vermelho vivo, 33 sem:", ["Toque vaginal", "US antes do toque", "Amniotomia", "Ocitocina"], 1, ""]]);
  R(3, "vulvovaginites", "Corrimentos e ISTs", "flor", [
    ["Vaginose", "Cinza, odor de peixe, pH acima de 4,5", "Metronidazol; não tratar parceiro"],
    ["Candidíase", "Grumoso, prurido, pH abaixo de 4,5", "Fluconazol 150 mg dose única"],
    ["Tricomoníase", "Amarelo-esverdeado, bolhoso, colo em framboesa", "Metronidazol + tratar parceria"],
    ["DIP", "Dor à mobilização do colo e anexos", "Ceftriaxona + doxiciclina + metronidazol 14 dias"]],
    "Sífilis primária: úlcera indolor e endurecida.",
    [["Corrimento com odor de peixe e células-guia:", ["Candidíase", "Vaginose bacteriana", "Tricomoníase", "Cervicite"], 1, ""]]);
  R(3, "rastreio-gine", "Rastreio de colo e mama", "flor", [
    ["Colo", "Onde implantado: DNA-HPV 25 a 64 anos, a cada 5 anos se negativo", "Sem DNA-HPV: citologia a cada 3 anos após 2 normais", "HPV 16/18 ou HSIL: colposcopia"],
    ["Mama", "Mamografia 50-74 anos a cada 2 anos", "40-49: decisão compartilhada", "BI-RADS 0: complementar · 3: 6 meses · 4-5: biópsia"],
    ["Endométrio", "Sangramento pós-menopausa + endométrio acima de 4 mm: biópsia"]],
    "Antes de 25 anos não se rastreia colo.",
    [["HSIL na citologia:", ["Repetir em 6 meses", "Colposcopia", "Histerectomia", "Nada"], 1, ""]]);

  // ════════ Preventiva
  R(4, "sus", "SUS: princípios e leis", "predio", [
    ["Doutrinários", "Universalidade", "Integralidade", "Equidade (≠ igualdade)"],
    ["Organizativos", "Descentralização", "Regionalização e hierarquização", "Participação popular"],
    ["Leis", "8.080: organiza o SUS", "8.142: participação social e financiamento", "Conselhos: 50% usuários, 25% trabalhadores, 25% gestores/prestadores", "Conferências a cada 4 anos"]],
    "Iniciativa privada no SUS é complementar.",
    [["Tratar desigualmente os desiguais:", ["Universalidade", "Equidade", "Integralidade", "Regionalização"], 1, ""],
     ["Lei que trata da participação social:", ["8.080", "8.142", "141", "9.656"], 1, ""]]);
  R(4, "aps", "Atenção primária", "casa", [
    ["Starfield", "Essenciais: primeiro contato, longitudinalidade, integralidade, coordenação", "Derivados: orientação familiar, comunitária, competência cultural"],
    ["ESF", "Médico, enfermeiro, técnico, ACS", "2.000 a 3.500 pessoas", "eMulti (antigo NASF): apoio matricial"],
    ["Prevenção", "Primária: vacina", "Secundária: rastreio", "Terciária: reabilitação", "Quaternária: evitar excessos"]],
    "Longitudinalidade = vínculo ao longo do tempo.",
    [["Rastreio de câncer de mama é prevenção:", ["Primária", "Secundária", "Terciária", "Quaternária"], 1, ""]]);
  R(4, "testes", "Testes diagnósticos", "lupa", [
    ["Conceitos", "Sensibilidade: + entre doentes", "Especificidade: − entre sadios", "Rastreio: sensível · confirmação: específico"],
    ["Valores preditivos", "Dependem da prevalência", "Prevalência ↑: VPP ↑ e VPN ↓", "Monte a tabela 2x2 com 1.000 pessoas"],
    ["RV", "RV+ = S/(1−E)", "RV− = (1−S)/E", "Acima de 10 ou abaixo de 0,1: muda muito"]],
    "S e E não mudam com a prevalência.",
    [["S 90%, E 80%, prevalência 10%. VPP aprox.:", ["90%", "33%", "80%", "10%"], 1, "90/(90+180)."]]);
  R(4, "estudos", "Desenhos e medidas", "lupa", [
    ["Desenhos", "Transversal: prevalência", "Caso-controle: odds ratio (doença rara)", "Coorte: incidência, RR", "Ensaio clínico: randomização", "Ecológico: falácia ecológica"],
    ["Contas", "RR = risco expostos ÷ não expostos", "RA = diferença de riscos", "RRR = RA ÷ risco controle", "NNT = 1 ÷ RA"],
    ["Vieses", "Memória: caso-controle", "Lead time: rastreio", "Confundimento: randomizar ou ajustar"]],
    "IC de razão que inclui 1 = não significativo.",
    [["Controle 20%, intervenção 15%. NNT:", ["5", "20", "15", "25"], 1, ""]]);
  R(4, "vigilancia", "Vigilância e notificação", "sino", [
    ["Regras", "Notificar a SUSPEITA", "Qualquer profissional pode", "Notificação = dever legal (quebra sigilo)"],
    ["Imediatas (24 h)", "Sarampo, rubéola, pólio, raiva", "Febre amarela, cólera, botulismo", "Eventos inusitados"],
    ["Semanais", "Tuberculose, hanseníase, dengue (casos comuns)"],
    ["Violência", "Sempre notificar", "Criança: Conselho Tutelar"]],
    "Sarampo: bloqueio vacinal em até 72 h.",
    [["Suspeita de sarampo deve ser notificada:", ["Semanalmente", "Em até 24 h", "Após confirmação", "Mensalmente"], 1, ""]]);
  R(4, "etica", "Ética médica", "balanca", [
    ["Sigilo", "Quebra: justa causa, dever legal, consentimento escrito", "Persiste após a morte", "Vale para adolescente capaz"],
    ["Óbito", "Natural com assistência: médico assistente", "Sem assistência: SVO ou médico local", "Violenta: IML", "Causa básica: última linha da parte I"],
    ["Autonomia", "Adulto capaz pode recusar", "Menor em risco de morte: agir"]],
    "Atestado: CID só com autorização do paciente.",
    [["Morte violenta: quem emite a DO?", ["Médico assistente", "IML", "SVO", "Qualquer médico"], 1, ""]]);
  R(4, "trabalhador", "Saúde do trabalhador", "capacete", [
    ["CAT", "Empresa até o 1º dia útil", "Omissão: trabalhador, sindicato, médico", "Inclui acidente de trajeto e doença ocupacional"],
    ["Agravos", "PAIR: entalhe em 4.000 Hz", "LER/DORT", "Silicose: risco de TB", "Agrotóxico: notificar"],
    ["Material biológico", "Lavar sem espremer", "PEP até 72 h (ideal 2 h)", "Notificar + CAT"]],
    "Afastamento acima de 15 dias: perícia do INSS.",
    [["Perda auditiva com entalhe em 4 kHz em exposto a ruído:", ["Presbiacusia", "PAIR", "Otosclerose", "Surdez súbita"], 1, ""]]);
  R(4, "indicadores", "Indicadores de saúde", "grafico", [
    ["Fórmulas", "Prevalência ≈ incidência × duração", "Letalidade: mortes entre doentes", "Mortalidade proporcional: entre todos os óbitos"],
    ["Mortalidade", "Infantil: por 1.000 nascidos vivos", "Materna: por 100.000 nascidos vivos", "Componente principal hoje: neonatal precoce"],
    ["Curvas", "Nelson de Moraes em J: bom nível", "Swaroop-Uemura: % de óbitos com 50+ anos"]],
    "Transição brasileira: tripla carga de doenças.",
    [["Doença crônica com tratamento que prolonga a vida, sem curar. Prevalência:", ["Cai", "Aumenta", "Não muda", "Zera"], 1, ""]]);

  // Rotação fixa das alternativas (determinística), para a resposta certa não cair sempre na mesma letra.
  // ════════ Sexta leva (acrescentada no fim para não mudar a ordem das alternativas antigas)
  R(0, "fa", "Fibrilação atrial", "coracao", [
    ["ECG", "Irregularmente irregular", "Sem onda P, com ondas f", "QRS estreito (salvo bloqueio)"],
    ["Instável", "Hipotensão, angina, EAP, rebaixamento", "Cardioversão elétrica sincronizada já"],
    ["Estável", "Frequência: betabloqueador ou diltiazem (FE preservada)", "Digoxina: IC ou idoso sedentário", "Ritmo: anticoagular antes; menos de 24 h e baixo risco pode cardioverter", "24 h ou mais: 3 sem de anticoagulação antes (ou ETE) e 4 sem depois"],
    ["Anticoagular (CHA2DS2-VASc)", "Homem 2 ou mais, mulher 3 ou mais", "Idade 75 ou mais e AVC/AIT valem 2", "Preferir anticoagulante direto", "Varfarina: prótese mecânica ou estenose mitral moderada/grave"]],
    "AAS NÃO substitui anticoagulação. HAS-BLED corrige riscos, não contraindica.",
    [["Homem, 68 anos, hipertenso, FA não valvar. Conduta?", ["AAS", "Anticoagular", "Nada", "Clopidogrel"], 1, "Idade 65 a 74 + HAS = 2 pontos."],
     ["FA com PA 70/40 e confusão:", ["Amiodarona oral", "Cardioversão elétrica sincronizada", "Digoxina", "Observar"], 1, "Instabilidade."]]);
  R(0, "hda", "Hemorragia digestiva alta", "intestino", [
    ["Chegada", "2 acessos calibrosos, cristaloide com cautela", "Transfundir se Hb abaixo de 7 (8 se coronariopata)", "Glasgow-Blatchford 0 a 1: alta com EDA ambulatorial"],
    ["Úlcera péptica", "IBP EV em dose alta", "EDA em até 24 h", "Forrest Ia, Ib, IIa: terapia endoscópica", "Erradicar H. pylori"],
    ["Varizes (cirrótico)", "Terlipressina ou octreotida", "Ceftriaxona 1 g/dia até 7 dias", "EDA em até 12 h: ligadura elástica", "Falha: balão como ponte e TIPS"],
    ["Depois", "Propranolol ou carvedilol + ligadura seriada", "Lactulose se encefalopatia"]],
    "Forrest: Ia jato · Ib babação · IIa vaso visível · IIb coágulo · IIc hematina · III base limpa.",
    [["Cirrótico com hematêmese. Antes da EDA, reduz mortalidade:", ["Vitamina K", "Ceftriaxona + terlipressina", "Plasma", "Omeprazol oral"], 1, "Antibiótico profilático e vasoconstritor."]]);
  R(0, "dpoc", "DPOC", "pulmao", [
    ["Diagnóstico", "Exposição (tabaco, lenha) + sintomas", "Espirometria: VEF1/CVF abaixo de 0,7 pós-broncodilatador"],
    ["Estável", "Broncodilatador de longa: LAMA ou LABA", "Dupla LAMA + LABA se persistir", "Corticoide inalatório se eosinófilos altos e exacerbações", "Vacinas, reabilitação"],
    ["Reduzem mortalidade", "Parar de fumar", "O2 domiciliar: PaO2 até 55 ou SatO2 até 88%, 15 h/dia ou mais"],
    ["Exacerbação", "Broncodilatador de curta", "Prednisona 40 mg por 5 dias", "Antibiótico se escarro purulento", "Alvo de SatO2 88 a 92%", "VNI se pH abaixo de 7,35 e PaCO2 alta"]],
    "Muito oxigênio no retentor de CO2 piora a hipercapnia.",
    [["Exacerbação com pH 7,28 e PaCO2 68, consciente:", ["O2 a 100%", "Ventilação não invasiva", "Alta", "Teofilina"], 1, "Acidose respiratória: VNI."]]);
  R(0, "hepatites", "Hepatites virais", "virus", [
    ["Hepatite B: sorologia", "HBsAg: infecção atual", "Anti-HBc IgM: aguda", "Anti-HBc total + anti-HBs: cura", "Só anti-HBs: vacina", "HBeAg: replicação"],
    ["Cronicidade", "HBsAg por mais de 6 meses", "Recém-nascido cronifica em até 90%"],
    ["Hepatite C", "Anti-HCV rastreia, RNA-HCV confirma", "Cura com antivirais de ação direta", "Rastrear uma vez na vida adultos"],
    ["Hepatite A", "Fecal-oral, autolimitada", "Anti-HAV IgM: aguda"]],
    "RN de mãe HBsAg positivo: vacina + imunoglobulina nas primeiras 12 horas.",
    [["HBsAg negativo, anti-HBc total positivo, anti-HBs positivo:", ["Vacinação", "Infecção curada", "Aguda", "Crônica"], 1, ""]]);
  R(0, "hiv", "HIV", "virus", [
    ["Diagnóstico", "2 testes rápidos de fabricantes diferentes", "Carga viral e CD4 no início"],
    ["Tratamento", "Para todos, o mais cedo possível", "Inicial: tenofovir + lamivudina + dolutegravir", "Meta: carga viral indetectável"],
    ["Profilaxias", "SMX-TMP se CD4 abaixo de 200", "Tratar TB latente (PPD 5 mm ou mais)", "PEP até 72 h · PrEP para alto risco"],
    ["Com tuberculose", "Começar pela TB", "TARV em até 2 semanas se CD4 abaixo de 50", "Meningite TB ou criptocócica: adiar TARV"]],
    "Indetectável = intransmissível por via sexual.",
    [["Exposição sexual de risco há 30 horas:", ["Aguardar sorologia em 30 dias", "Iniciar PEP por 28 dias", "PrEP", "Nada"], 1, "PEP até 72 h."]]);
  R(0, "tireoide", "Tireoide", "lupa", [
    ["Hipotireoidismo", "TSH alto, T4L baixo", "Causa principal: Hashimoto (anti-TPO)", "Levotiroxina em jejum", "Idoso e coronariopata: dose baixa"],
    ["Subclínico", "TSH alto, T4L normal: repetir", "Tratar se TSH acima de 10, gestação ou desejo de gestar"],
    ["Hipertireoidismo", "Graves: bócio difuso, oftalmopatia, TRAb", "Metimazol + betabloqueador", "1º trimestre da gestação: propiltiouracil", "Tireoidite subaguda: dor, VHS alta, captação baixa"],
    ["Nódulo", "TSH primeiro: suprimido, cintilografia", "Ultrassom (TI-RADS) define a punção"]],
    "Nódulo com TSH baixo é quente e quase nunca maligno.",
    [["Tireotoxicose com tireoide dolorosa após virose e captação baixa:", ["Graves", "Tireoidite subaguda", "Plummer", "Hashimoto"], 1, "Tratar com AINE e betabloqueador."]]);
  R(1, "trauma-torax", "Trauma torácico", "capacete", [
    ["Pneumotórax hipertensivo", "Desvio de traqueia, MV abolido, hipotensão", "Diagnóstico clínico: descomprimir já", "Agulha no 5º EIC (adulto) e dreno"],
    ["Hemotórax maciço", "Mais de 1.500 mL na drenagem", "Ou mais de 200 mL/h por 2 a 4 h", "Toracotomia"],
    ["Tamponamento", "Tríade de Beck: hipotensão, jugular cheia, bulhas abafadas", "FAST confirma", "Janela ou toracotomia"],
    ["Outros", "Tórax instável: analgesia e ventilação", "Pneumotórax aberto: curativo de 3 pontas"]],
    "Pneumotórax hipertensivo não espera raio X.",
    [["Facada em tórax, hipotensão, jugulares túrgidas, MV presente:", ["Drenagem", "Tamponamento: janela pericárdica", "Raio X", "Observar"], 1, "Tríade de Beck."]]);
  R(2, "imunizacao", "Imunização na infância", "bebe", [
    ["Ao nascer", "BCG", "Hepatite B nas primeiras 12-24 h"],
    ["Regras", "Doença leve não contraindica", "Vivas: cuidado na imunossupressão grave e gestação", "Atrasada: não reiniciar esquema", "Vivas parenterais: juntas ou com 30 dias de intervalo"],
    ["Vivas atenuadas", "BCG, tríplice viral, varicela", "Febre amarela, rotavírus, VOP"],
    ["Eventos adversos", "Febre e dor local: comuns", "Anafilaxia: contraindica nova dose", "Notificar eventos graves"]],
    "Confira o calendário vigente do PNI: ele muda com frequência.",
    [["Lactente com resfriado e febre de 37,8 °C no dia da vacina:", ["Adiar 30 dias", "Vacinar", "Só oral", "Reiniciar esquema"], 1, ""]]);
  R(2, "convulsao", "Convulsão febril", "cerebro", [
    ["Simples", "6 meses a 5 anos", "Generalizada, menos de 15 min", "1 episódio em 24 h"],
    ["Complexa", "Focal, mais de 15 min ou repetida em 24 h", "Investigar mais"],
    ["Conduta", "Achar o foco da febre", "Sem EEG, sem TC na simples", "Sem anticonvulsivante contínuo", "Punção se sinais meníngeos ou menor de 12 meses sem vacinas"],
    ["Crise em curso", "Mais de 5 min: benzodiazepínico", "Midazolam bucal/IM ou diazepam retal"]],
    "Antitérmico não previne recorrência da convulsão febril.",
    [["Criança de 2 anos, crise generalizada de 3 min com febre, bem depois:", ["EEG e fenobarbital", "Tratar a febre e orientar", "TC de crânio", "Internar em UTI"], 1, "Simples."]]);
  R(3, "sifilis", "Sífilis na gestação", "gestante", [
    ["Rastreio", "1ª consulta, 3º trimestre, parto", "Teste rápido positivo: tratar já"],
    ["Tratamento", "Recente: benzatina 2,4 milhões UI dose única", "Tardia ou ignorada: 3 doses semanais", "Intervalo ideal 7 dias; reiniciar se passar de 9", "Alergia: dessensibilizar", "Tratar a parceria"],
    ["Seguimento", "VDRL mensal", "Queda de 2 diluições = resposta", "Subida de 2 diluições = falha ou reinfecção"],
    ["Recém-nascido", "VDRL do RN (periférico) e da mãe", "Mãe não tratada: hemograma, RX ossos longos, líquor", "Neurossífilis: cristalina 10 dias"]],
    "Só a penicilina trata o feto.",
    [["Gestante alérgica à penicilina com sífilis:", ["Azitromicina", "Dessensibilizar e penicilina", "Doxiciclina", "Ceftriaxona"], 1, ""]]);
  R(3, "contracepcao", "Contracepção", "flor", [
    ["Mais eficazes (LARC)", "DIU de cobre, DIU hormonal, implante", "Indicados também para adolescentes e nulíparas"],
    ["Estrogênio contraindicado (OMS 4)", "35 anos ou mais e 15 cigarros/dia ou mais", "Enxaqueca com aura", "TEV, AVC, cardiopatia isquêmica", "Puerpério com amamentação até 6 semanas", "Câncer de mama atual"],
    ["Só progestagênio", "Seguro em quase todos os casos", "Efeito: sangramento irregular"],
    ["Emergência", "Levonorgestrel até 72 h (até 120 h)", "DIU de cobre até 5 dias: o mais eficaz"]],
    "Enxaqueca com aura = nada de estrogênio.",
    [["Mulher de 37 anos, fuma 20 cigarros/dia. Contraindicado:", ["DIU de cobre", "Pílula combinada", "Implante", "Desogestrel"], 1, ""]]);
  R(3, "climaterio", "Climatério", "flor", [
    ["Menopausa", "12 meses sem menstruar", "FSH alto ajuda se dúvida"],
    ["Terapia hormonal", "Fogachos moderados a intensos", "Antes dos 60 anos ou até 10 anos da menopausa", "Com útero: estrogênio + progestagênio", "Sem útero: estrogênio isolado"],
    ["Contraindicações", "Câncer de mama ou endométrio", "Sangramento sem diagnóstico", "TEV, AVC, coronariopatia", "Hepatopatia grave"],
    ["Sem hormônio", "ISRS, venlafaxina, gabapentina", "Atrofia vaginal: estrogênio local"]],
    "Útero presente = sempre proteger o endométrio com progestagênio.",
    [["52 anos, fogachos intensos, histerectomizada:", ["Estrogênio + progestagênio", "Estrogênio isolado", "Tibolona obrigatória", "Nada"], 1, ""]]);
  DB.resumos.forEach((r, ri) => r.q.forEach((q, qi) => {
    const n = q.o.length, k = (ri * 3 + qi * 2 + r.i.length) % n; if (!k) return;
    q.o = q.o.slice(k).concat(q.o.slice(0, k)); q.c = (q.c - k + n) % n;
  }));
})();

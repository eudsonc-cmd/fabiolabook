// Flashcards autorais para memorização (temas mais cobrados no Enare e no PSU).
// i: identificador fixo (o progresso é guardado por ele) · a: área (índice de DB.areas) · t: tema · f: frente · b: verso
(function () {
  const F = [];
  const add = (a, t, cards) => cards.forEach(([f, b], k) => F.push({ i: t.toLowerCase().replace(/[^a-z0-9]+/g, "") + "-" + k, a, t, f, b }));

  // ───── Clínica médica
  add(0, "Hipertensão", [
    ["Meta de PA na maioria dos hipertensos (Diretriz Brasileira)", "Abaixo de 130/80 mmHg; no idoso frágil, abaixo de 140/90."],
    ["Quando começar com dois anti-hipertensivos?", "Estágio 1 com risco moderado ou alto, e estágios 2 e 3. De preferência em comprimido único."],
    ["Hipertensão com hipocalemia espontânea: qual causa investigar e como?", "Hiperaldosteronismo primário: relação aldosterona/renina."],
    ["Urgência x emergência hipertensiva", "Emergência tem lesão aguda de órgão-alvo (redução controlada EV). Urgência não tem (redução em 24 a 48 h por via oral)."],
    ["Hipertensão resistente: definição", "PA fora da meta com 3 fármacos em dose plena, um deles diurético; ou controlada com 4 ou mais."]]);
  add(0, "Diabetes", [
    ["Critérios diagnósticos de diabetes", "Jejum de 126 ou mais; glicada de 6,5% ou mais; TOTG de 2 h de 200 ou mais (repetir); casual de 200 ou mais com sintomas."],
    ["Pré-diabetes", "Jejum de 100 a 125; glicada de 5,7 a 6,4%; TOTG de 2 h de 140 a 199."],
    ["Diabético com doença cardiovascular: o que associar à metformina?", "iSGLT2 ou análogo de GLP-1 com benefício cardiovascular comprovado."],
    ["Cetoacidose: quando NÃO iniciar insulina?", "Potássio abaixo de 3,5 mEq/L (consenso de 2024; antes 3,3): repor potássio antes."],
    ["Cetoacidose: quando dar bicarbonato?", "Só com pH abaixo de 7,0 (consenso de 2024; antes 6,9)."],
    ["Estado hiperosmolar: diferença para cetoacidose", "Glicemia muito alta (acima de 600), osmolalidade acima de 320, sem acidose importante e sem cetose relevante. Prioridade: hidratação."],
    ["Metformina: quando suspender pela função renal?", "Taxa de filtração abaixo de 30; reduzir a dose entre 30 e 45."]]);
  add(0, "Insuficiência cardíaca", [
    ["Os quatro pilares da IC com fração reduzida", "Betabloqueador, antagonista mineralocorticoide, iSGLT2 e sacubitril-valsartana (ou IECA/BRA)."],
    ["Perfil frio e úmido (C)", "Má perfusão com congestão: inotrópico (dobutamina) e depois diurético."],
    ["Perfil quente e úmido (B)", "O mais comum: diurético e vasodilatador."],
    ["Intervalo entre IECA e sacubitril-valsartana", "36 horas, pelo risco de angioedema."]]);
  add(0, "Síndrome coronariana", [
    ["Tempo porta-balão e porta-agulha", "Angioplastia primária em até 90 min (120 min se transferência). Trombólise em até 30 min."],
    ["Infarto inferior com hipotensão e pulmão limpo", "Infarto de VD: volume; evitar nitrato, morfina e diurético. Pedir V3R e V4R."],
    ["Parede e artéria: V1 a V4; DII, DIII e aVF; DI, aVL, V5 e V6", "Anterior (descendente anterior); inferior (coronária direita em geral); lateral (circunflexa)."],
    ["Contraindicação ao nitrato", "Hipotensão, infarto de VD e uso de sildenafila (24 h) ou tadalafila (48 h)."]]);
  add(0, "Arritmias", [
    ["Taquicardia instável com pulso", "Cardioversão elétrica sincronizada."],
    ["Taquicardia supraventricular estável", "Manobra vagal; depois adenosina 6 mg e 12 mg em bolus rápido."],
    ["CHA2DS2-VASc: componentes", "IC (1), hipertensão (1), idade 75 ou mais (2), diabetes (1), AVC/AIT (2), doença vascular (1), 65 a 74 anos (1), sexo feminino (1)."],
    ["Quando anticoagular na FA?", "CHA2DS2-VASc de 2 ou mais em homens e 3 ou mais em mulheres; considerar com 1 (homem) ou 2 (mulher)."],
    ["Torsades de pointes", "Sulfato de magnésio 2 g EV."],
    ["Bradicardia instável", "Atropina 1 mg (até 3 mg); sem resposta, marca-passo transcutâneo ou dopamina/adrenalina."]]);
  add(0, "Pneumologia", [
    ["CURB-65", "Confusão, ureia acima de 50 mg/dL, FR de 30 ou mais, PAS abaixo de 90 ou PAD de 60 ou menos, idade de 65 ou mais. 0-1: ambulatorial; 2: considerar internar; 3 ou mais: internar, avaliar UTI."],
    ["Esquema básico da tuberculose", "2RHZE + 4RH. Meningoencefalite e osteoarticular: 2RHZE + 10RH."],
    ["Prova tuberculínica positiva para tratar ILTB", "5 mm ou mais (contatos, HIV, imunossuprimidos); IGRA positivo também vale."],
    ["DPOC: indicação de VNI", "Acidose respiratória (pH entre 7,25 e 7,35 com PaCO2 acima de 45)."],
    ["Oxigênio domiciliar na DPOC", "PaO2 de 55 ou menos, ou saturação de 88% ou menos; ou PaO2 56 a 59 com cor pulmonale ou policitemia."],
    ["Critérios de Light", "Exsudato se proteína líquido/soro acima de 0,5, LDH líquido/soro acima de 0,6 ou LDH acima de 2/3 do limite superior do soro."],
    ["ADA no líquido pleural acima de 40 com linfócitos", "Tuberculose pleural."]]);
  add(0, "Nefrologia e eletrólitos", [
    ["Hiponatremia grave sintomática", "Salina 3% 100 mL em bolus (até 3 vezes). Limite de correção de 8 a 10 mEq/L em 24 h."],
    ["Hipercalemia com alteração no ECG: primeiro passo", "Gluconato de cálcio 10% 10 mL EV."],
    ["Ânion gap", "Na − (Cl + HCO3). Normal de 8 a 12."],
    ["Fórmula de Winter", "PaCO2 esperada = 1,5 × HCO3 + 8 (± 2)."],
    ["FENa abaixo de 1%", "Lesão pré-renal (acima de 2%: necrose tubular aguda)."],
    ["Indicações de diálise de urgência (AEIOU)", "Acidose, eletrólitos (hipercalemia), intoxicação, sobrecarga de volume (overload) e uremia."]]);
  add(0, "Endocrinologia", [
    ["Hipotireoidismo: como dar levotiroxina", "1,6 mcg/kg/dia em jejum; idoso ou coronariopata começa com 12,5 a 25 mcg."],
    ["Hipertireoidismo na gestação, 1º trimestre", "Propiltiouracil; depois, metimazol."],
    ["Crise adrenal", "Hidrocortisona 100 mg EV imediatamente e soro fisiológico."],
    ["Rastreio de Cushing", "Cortisol salivar noturno, cortisol urinário de 24 h ou supressão com 1 mg de dexametasona."]]);
  add(0, "Infectologia", [
    ["HIV: esquema inicial no Brasil", "Tenofovir + lamivudina + dolutegravir."],
    ["Profilaxia de pneumocistose no HIV", "CD4 abaixo de 200: sulfametoxazol-trimetoprima."],
    ["Dengue: sinais de alarme", "Dor abdominal intensa, vômitos persistentes, acúmulo de líquidos, sangramento de mucosa, hipotensão postural, letargia, hepatomegalia acima de 2 cm, aumento do hematócrito."],
    ["Dengue grupo C: hidratação", "10 mL/kg de cristaloide na primeira hora, EV, com reavaliação."],
    ["Sífilis recente: tratamento", "Penicilina benzatina 2,4 milhões UI dose única."],
    ["Sífilis tardia ou de duração ignorada", "Penicilina benzatina 2,4 milhões UI por semana, 3 semanas."],
    ["Meningite bacteriana acima de 50 anos: esquema", "Ceftriaxona + ampicilina (Listeria) + dexametasona antes ou junto da primeira dose."]]);
  add(0, "Neurologia", [
    ["Janela da trombólise no AVC isquêmico", "Até 4,5 horas; PA abaixo de 185/110 antes de começar."],
    ["Alteplase no AVC: dose", "0,9 mg/kg (máximo 90 mg), 10% em bolus e o resto em 60 min."],
    ["AVC menor ou AIT de alto risco", "AAS + clopidogrel por 21 dias."],
    ["Estado de mal epiléptico: primeira linha", "Benzodiazepínico (midazolam IM 10 mg, ou diazepam/lorazepam EV)."],
    ["Hemorragia subaracnóidea: prevenção do vasoespasmo", "Nimodipino 60 mg VO a cada 4 h por 21 dias."]]);
  add(0, "Hematologia e reumatologia", [
    ["Deficiência de B12 x folato", "B12 tem alteração neurológica. Não dar só ácido fólico na deficiência de B12."],
    ["Anemia ferropriva em homem ou mulher pós-menopausa", "Investigar o tubo digestivo (endoscopia e colonoscopia)."],
    ["Artrite reumatoide: fármaco âncora", "Metotrexato, com ácido fólico."],
    ["Anticorpos específicos do lúpus", "Anti-DNA de dupla hélice e anti-Sm."],
    ["Gota em anticoagulado: tratar a crise com", "Colchicina ou corticoide (evitar AINE). Não iniciar alopurinol na crise."]]);

  // ───── Cirurgia
  add(1, "Trauma", [
    ["Sequência do ATLS", "X (hemorragia exsanguinante), A (via aérea com proteção cervical), B, C, D, E."],
    ["Glasgow: componentes e pontuação máxima", "Ocular 4, verbal 5, motor 6 = 15. Mínimo 3. Intubar com 8 ou menos."],
    ["Tríade de Beck", "Hipotensão, turgência jugular e bulhas abafadas: tamponamento cardíaco."],
    ["Hemotórax maciço: indicação de toracotomia", "1.500 mL na drenagem inicial ou 200 mL/h por 2 a 4 h."],
    ["Classes de choque hemorrágico", "I até 15%; II 15 a 30% (taquicardia); III 30 a 40% (hipotensão); IV acima de 40%."],
    ["Ácido tranexâmico no trauma", "1 g em 10 min + 1 g em 8 h, iniciado em até 3 h."],
    ["Parkland", "4 mL × peso × % SCQ (2.º e 3.º graus) em 24 h; metade nas primeiras 8 h."],
    ["Regra dos 9 no adulto", "Cabeça 9, cada membro superior 9, tronco anterior 18, posterior 18, cada membro inferior 18, períneo 1."],
    ["Hematoma epidural x subdural na TC", "Epidural: biconvexo (lentiforme), não cruza suturas. Subdural: crescente, cruza suturas."]]);
  add(1, "Abdome agudo", [
    ["Escore de Alvarado: itens", "Migração da dor, anorexia, náuseas, dor na FID (2), descompressão dolorosa, febre, leucocitose (2), desvio à esquerda. 7 ou mais: alta probabilidade."],
    ["Tríade de Charcot e pêntade de Reynolds", "Febre, icterícia e dor (colangite). Reynolds acrescenta confusão e hipotensão."],
    ["Pancreatite: critérios diagnósticos", "2 de 3: dor típica, amilase ou lipase acima de 3 vezes o normal, imagem compatível."],
    ["Pancreatite grave: nutrição", "Enteral precoce. Antibiótico só se necrose infectada."],
    ["Hinchey", "I abscesso pericólico; II abscesso pélvico/distante; III peritonite purulenta; IV peritonite fecal."],
    ["Volvo de sigmoide sem isquemia", "Destorção endoscópica e sigmoidectomia eletiva depois."],
    ["Sinal de Courvoisier-Terrier", "Vesícula palpável e indolor com icterícia: tumor periampular."]]);
  add(1, "Hérnias e proctologia", [
    ["Hérnia indireta x direta", "Indireta: lateral aos vasos epigástricos inferiores (anel profundo). Direta: medial, triângulo de Hesselbach."],
    ["Hérnia femoral", "Abaixo do ligamento inguinal, mulher idosa, alto risco de estrangular: sempre operar."],
    ["Fissura anal aguda: tratamento", "Fibras, banho de assento, diltiazem ou nitroglicerina tópicos."],
    ["Regra de Goodsall", "Orifício anterior: trajeto reto e radial. Posterior: trajeto curvo até a linha média posterior."]]);
  add(1, "Cirurgia vascular e urologia", [
    ["Aneurisma de aorta: quando operar", "5,5 cm ou mais (5 cm em mulheres), crescimento acima de 1 cm/ano ou sintomas."],
    ["Os 6 Ps da oclusão arterial aguda", "Dor, palidez, ausência de pulso, parestesia, paralisia e frialdade (poiquilotermia)."],
    ["Torção testicular", "Exploração imediata; salvamento acima de 90% até 6 h. Fixar os dois lados."],
    ["Rim obstruído e infectado", "Drenar com urgência (duplo J ou nefrostomia) e antibiótico."]]);
  add(1, "Pré e pós-operatório", [
    ["Jejum pré-operatório", "2 h para líquidos claros; 6 h refeição leve; 8 h gordurosa."],
    ["Suspensão de antiagregantes antes de cirurgia", "Clopidogrel 5 dias; prasugrel 7 dias; AAS em geral mantido."],
    ["Febre no pós-operatório pelo dia", "1-2: inflamação e atelectasia; 3-5: urina, pneumonia, flebite; 5-7: ferida, abscesso, fístula; após 7: trombose."],
    ["Síndrome de realimentação", "Hipofosfatemia, hipocalemia e hipomagnesemia. Progredir devagar e dar tiamina."]]);

  // ───── Pediatria
  add(2, "Neonatologia", [
    ["Três perguntas ao nascer", "Termo? Respira ou chora? Tônus bom? Se sim para todas, contato pele a pele."],
    ["Quando iniciar VPP?", "Apneia, respiração irregular ou FC abaixo de 100 após os passos iniciais, em até 60 segundos."],
    ["Massagem na reanimação neonatal", "FC abaixo de 60 após 30 s de ventilação adequada. Relação 3:1, com O2 a 100%."],
    ["Icterícia nas primeiras 24 horas", "Sempre patológica (hemólise)."],
    ["Colestase neonatal com acolia", "Atresia de vias biliares: Kasai antes de 60 dias."],
    ["Teste do coraçãozinho alterado", "Saturação abaixo de 95% ou diferença de 3% ou mais entre mão direita e pé, confirmada: ecocardiograma."],
    ["Filho de mãe HBsAg positivo", "Vacina + imunoglobulina nas primeiras 12 a 24 h. Pode amamentar."]]);
  add(2, "Crescimento e desenvolvimento", [
    ["Marcos: 2, 4, 6, 9 e 12 meses", "Sorriso social; sustenta a cabeça; senta com apoio; senta sem apoio e engatinha; anda com apoio e primeiras palavras."],
    ["Puberdade precoce", "Antes de 8 anos na menina e 9 no menino."],
    ["Ferro profilático", "1 mg/kg/dia dos 6 aos 24 meses (antes se prematuro ou baixo peso)."]]);
  add(2, "Imunização", [
    ["Vacinas aos 2 meses", "Pentavalente, VIP, pneumocócica 10 e rotavírus."],
    ["Limites da vacina de rotavírus", "1ª dose até 3 meses e 15 dias; 2ª até 7 meses e 29 dias."],
    ["Vacinas de vírus vivo", "Tríplice viral, varicela, febre amarela, rotavírus e BCG (bactéria viva): contraindicadas na imunossupressão grave e na gestação."]]);
  add(2, "Infecções", [
    ["Bronquiolite: tratamento", "Suporte: aspiração nasal, oxigênio se saturação abaixo de 90 a 92%, hidratação."],
    ["Crupe moderado a grave", "Dexametasona + adrenalina nebulizada."],
    ["Otite média: quando dar antibiótico de imediato", "Menores de 6 meses; 6 a 24 meses com doença bilateral ou grave; otorreia; sintomas graves em qualquer idade."],
    ["Kawasaki: critérios", "Febre por 5 dias + 4 de 5: conjuntivite sem secreção, alterações de boca, exantema, alterações de mãos e pés, linfonodo cervical acima de 1,5 cm."],
    ["Exantema que surge quando a febre some", "Exantema súbito (HHV-6)."],
    ["Febre em menor de 28 dias", "Internar, colher culturas e líquor, antibiótico EV."],
    ["Faringite estreptocócica", "Penicilina benzatina dose única ou amoxicilina por 10 dias (previne febre reumática)."]]);
  add(2, "Gastro e nefro", [
    ["Plano B de hidratação", "SRO 50 a 100 mL/kg em 4 a 6 h, na unidade."],
    ["Plano C", "Soro fisiológico EV (menores de 5 anos: 20 mL/kg em 30 min, repetir)."],
    ["Zinco na diarreia", "10 mg até 6 meses e 20 mg depois, por 10 a 14 dias."],
    ["Glomerulonefrite pós-estreptocócica", "Hematúria, edema e hipertensão; C3 baixo que normaliza em até 8 semanas."],
    ["Síndrome nefrótica na criança", "Quase sempre lesão mínima: prednisolona sem biópsia inicial."],
    ["Estenose hipertrófica de piloro: gasometria", "Alcalose metabólica hipoclorêmica e hipocalêmica."]]);

  // ───── Ginecologia e obstetrícia
  add(3, "Pré-natal", [
    ["Diabetes gestacional pela glicemia de jejum", "92 a 125 mg/dL em qualquer fase da gestação."],
    ["TOTG 75 g na gestação", "Jejum 92, 1 h 180, 2 h 153 ou mais (basta um valor)."],
    ["Imunoglobulina anti-D", "28 semanas e até 72 h após o parto (RN Rh positivo), e em eventos sensibilizantes."],
    ["dTpa na gestação", "A partir de 20 semanas, em toda gestação."],
    ["Bacteriúria assintomática na gestante", "Tratar sempre e repetir a urocultura."],
    ["Sífilis na gestação: único tratamento adequado", "Penicilina benzatina, iniciada até 30 dias antes do parto."]]);
  add(3, "Hipertensão na gestação", [
    ["Pré-eclâmpsia: definição", "PA de 140/90 ou mais após 20 semanas com proteinúria ou lesão de órgão-alvo."],
    ["Sinais de gravidade", "PA de 160/110 ou mais, sintomas neurológicos ou visuais, dor epigástrica, plaquetas abaixo de 100 mil, creatinina alta, transaminases o dobro, edema pulmonar."],
    ["Intoxicação por magnésio", "Arreflexia, FR abaixo de 12, diurese baixa: suspender e dar gluconato de cálcio."],
    ["Anti-hipertensivos proibidos na gestação", "IECA, BRA e atenolol."],
    ["Prevenção da pré-eclâmpsia", "AAS 100 a 150 mg à noite de 12 a 36 semanas e cálcio se ingestão baixa."]]);
  add(3, "Sangramentos", [
    ["Placenta prévia x DPP", "Prévia: indolor, vermelho vivo, útero mole. DPP: dor, hipertonia, sangue escuro, sofrimento fetal."],
    ["Os 4 Ts da hemorragia pós-parto", "Tônus (o mais comum), trauma, tecido e trombina."],
    ["Metotrexato na ectópica", "Estável, beta-hCG até 5.000, massa abaixo de 3,5 cm, sem BCF."],
    ["Ameaça de aborto", "Sangramento com colo fechado e embrião vivo."]]);
  add(3, "Parto", [
    ["Fase ativa (OMS)", "A partir de 6 cm."],
    ["Desaceleração tardia (DIP II)", "Insuficiência uteroplacentária."],
    ["Distocia de ombro: primeira manobra", "McRoberts com pressão suprapúbica. Nunca Kristeller."],
    ["Corticoide antenatal", "Entre 24 e 34 semanas: betametasona 12 mg IM, 2 doses com 24 h."],
    ["Sulfato de magnésio para neuroproteção", "Abaixo de 32 semanas com parto iminente."]]);
  add(3, "Ginecologia", [
    ["Vaginose x tricomoníase x candidíase", "Vaginose: odor de peixe, pH acima de 4,5, células-guia. Tricomoníase: corrimento amarelo-esverdeado bolhoso, colo em framboesa. Candidíase: grumos, prurido, pH abaixo de 4,5."],
    ["Rastreio do câncer de colo", "25 a 64 anos, a cada 3 anos depois de 2 exames anuais normais."],
    ["HSIL na citologia", "Colposcopia."],
    ["Categoria 4 para anticoncepcional combinado", "Enxaqueca com aura, trombose prévia, tabagismo acima de 35 anos, câncer de mama atual, hipertensão grave."],
    ["Rotterdam para SOP", "2 de 3: oligo/anovulação, hiperandrogenismo, ovários policísticos."],
    ["Sangramento na pós-menopausa", "Endométrio acima de 4 mm: biópsia."],
    ["BI-RADS 3 x 4", "3: controle em 6 meses. 4 e 5: biópsia."]]);

  // ───── Preventiva
  add(4, "Epidemiologia", [
    ["Sensibilidade e especificidade", "Sensibilidade: positivos entre doentes. Especificidade: negativos entre sadios."],
    ["Valores preditivos e prevalência", "Prevalência maior aumenta o VPP e diminui o VPN."],
    ["NNT", "1 dividido pela redução absoluta do risco."],
    ["Coorte x caso-controle", "Coorte parte da exposição e mede incidência (risco relativo). Caso-controle parte do desfecho (odds ratio)."],
    ["Prevalência e incidência", "Prevalência ≈ incidência × duração."],
    ["Viés de lead time", "Diagnóstico antecipado aumenta a sobrevida aparente sem mudar a data da morte."],
    ["Curva de Nelson de Moraes em J", "Nível de saúde elevado."]]);
  add(4, "SUS", [
    ["Princípios doutrinários", "Universalidade, integralidade e equidade."],
    ["Lei 8.080 x Lei 8.142", "8.080 organiza o SUS. 8.142: participação social (conselhos e conferências) e financiamento."],
    ["Composição dos conselhos de saúde", "50% usuários, 25% trabalhadores, 25% gestores e prestadores."],
    ["Atributos essenciais da APS (Starfield)", "Primeiro contato, longitudinalidade, integralidade e coordenação."],
    ["Prevenção quaternária", "Evitar intervenções desnecessárias e a sobremedicalização."]]);
  add(4, "Vigilância e ética", [
    ["Notificação imediata (24 h): exemplos", "Sarampo, rubéola, poliomielite, raiva, febre amarela, cólera, botulismo, eventos inusitados."],
    ["Quando notificar?", "Na suspeita, sem esperar confirmação."],
    ["Quebra de sigilo médico", "Justa causa, dever legal ou consentimento escrito do paciente. Persiste após a morte."],
    ["Morte natural sem assistência médica", "SVO; onde não houver, médico do serviço público ou qualquer médico da localidade. Violenta: IML."],
    ["Causa básica na declaração de óbito", "Última linha preenchida da parte I."],
    ["PAIR", "Entalhe em 3, 4 ou 6 kHz. Notificar no SINAN e emitir CAT."]]);

  DB.flash = F;
  // Temas que já têm ilustração em img/flash/<tema>.webp (preenchido quando as imagens entram no projeto).
  DB.flashImg = ["abdome-agudo", "arritmias", "cirurgia-vascular-e-urologia", "crescimento-e-desenvolvimento", "diabetes", "endocrinologia", "epidemiologia", "gastro-e-nefro", "ginecologia", "hematologia-e-reumatologia", "hernias-e-proctologia", "hipertensao", "hipertensao-na-gestacao", "imunizacao", "infeccoes", "infectologia", "insuficiencia-cardiaca", "nefrologia-e-eletrolitos", "neonatologia", "neurologia", "parto", "pneumologia", "pre-e-pos-operatorio", "pre-natal", "sangramentos", "sindrome-coronariana", "sus", "trauma"];
})();

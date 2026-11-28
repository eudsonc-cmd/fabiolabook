// Módulo: Endocrinologia.
(function () {
  const a = "Endocrinologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("en-hipotireo", "Hipotireoidismo", "TSH alto com T4 livre baixo. Causa principal: tireoidite de Hashimoto.",
    ["TSH e T4 livre; anti-TPO", "Subclínico: TSH alto com T4 normal"],
    [["Tratamento", "Levotiroxina 1,6 mcg/kg/dia em jejum, 30 a 60 min antes do café.", "Idoso ou coronariopata: começar com 12,5 a 25 mcg e aumentar a cada 4 a 6 semanas.", "TSH em 6 a 8 semanas depois de cada ajuste.", "Subclínico: tratar se TSH acima de 10, gestação, desejo de gestar ou sintomas.", "Gestante: aumentar a dose em 25 a 30% ao confirmar a gravidez."]],
    ["Ferro, cálcio e omeprazol reduzem a absorção: separar em 4 h.", "Coma mixedematoso: hidrocortisona antes da levotiroxina EV."], ["levotiroxina"]);

  C("en-hipertireo", "Hipertireoidismo e tempestade tireoidiana", "TSH suprimido com T4 e T3 altos. Causas: Graves, bócio multinodular tóxico, adenoma tóxico, tireoidites.",
    ["TRAb, cintilografia com captação", "Graves: bócio difuso, oftalmopatia e mixedema pré-tibial", "Tireoidite: captação baixa, transitória"],
    [["Tratamento", "Sintomas: propranolol 20 a 40 mg a cada 6 a 8 h.", "Metimazol 10 a 30 mg ao dia (primeira escolha).", "Propiltiouracil no primeiro trimestre da gestação e na tempestade.", "Definitivo: iodo radioativo ou tireoidectomia.", "Tireoidite: só betabloqueador."],
     ["Tempestade tireoidiana", "UTI. Propranolol, propiltiouracil 500 a 1.000 mg de ataque e 250 mg a cada 4 h.", "Iodo (lugol) 1 h depois da tionamida.", "Hidrocortisona 100 mg a cada 8 h.", "Resfriar e tratar o desencadeante."]],
    ["Tionamidas: agranulocitose; febre ou dor de garganta, suspender e pedir hemograma.", "Iodo radioativo piora a oftalmopatia: proteger com corticoide."], ["metimazol", "propranolol", "hidrocortisona"]);

  C("en-adrenal", "Insuficiência adrenal e crise adrenal", "Fraqueza, perda de peso, hipotensão, hiponatremia e hipercalemia (primária).",
    ["Cortisol às 8 h: abaixo de 3 confirma; acima de 15 a 18 afasta", "ACTH alto e hiperpigmentação na primária (Addison)", "Teste da cortrosina se duvidoso", "Causa mais comum de secundária: suspensão de corticoide"],
    [["Crise adrenal", "Hidrocortisona 100 mg EV imediatamente, depois 50 mg a cada 6 h.", "Soro fisiológico 1 L rápido e glicose se hipoglicemia.", "Não atrasar o tratamento para colher exames."],
     ["Manutenção", "Hidrocortisona 15 a 25 mg ao dia, divididos.", "Primária: fludrocortisona 0,05 a 0,1 mg ao dia.", "Dobrar ou triplicar a dose em febre e doença; injetável em vômitos."]],
    ["Pacientes em uso crônico de corticoide precisam de dose de estresse em cirurgia e doença grave."], ["hidrocortisona", "dexametasona"]);

  C("en-cushing", "Síndrome de Cushing", "Excesso de cortisol: obesidade central, estrias violáceas largas, fraqueza proximal, hipertensão, diabetes.",
    ["Causa mais comum: corticoide exógeno", "Rastreio: cortisol salivar à noite, urinário de 24 h, ou supressão com 1 mg de dexametasona", "ACTH: alto (hipófise ou ectópico) ou baixo (adrenal)"],
    [["Tratamento", "Exógeno: reduzir o corticoide aos poucos.", "Doença de Cushing (hipófise): cirurgia transesfenoidal.", "Adrenal: adrenalectomia.", "Controlar diabetes, pressão e osteoporose."]],
    ["Suspender corticoide de uso prolongado de forma abrupta causa insuficiência adrenal."]);

  C("en-osteoporose", "Osteoporose", "Densitometria com T-score de −2,5 ou menos, ou fratura por fragilidade.",
    ["FRAX para risco em 10 anos", "Cálcio, fósforo, vitamina D, PTH, creatinina, TSH; eletroforese se fratura sem explicação", "Causas secundárias: corticoide, hipogonadismo, hipertireoidismo, doença celíaca"],
    [["Tratamento", "Cálcio 1.000 a 1.200 mg ao dia (preferir dieta) e vitamina D para nível acima de 30.", "Exercício de força e prevenção de quedas.", "Alendronato 70 mg uma vez por semana, em jejum, com água, sentado por 30 min.", "Intolerância ou alto risco: ácido zoledrônico anual, denosumabe.", "Muito alto risco: teriparatida ou romosozumabe.", "Bisfosfonato por 5 anos (oral) ou 3 anos (EV) e reavaliar."]],
    ["Denosumabe não pode ser interrompido sem bisfosfonato: risco de fraturas vertebrais múltiplas.", "Avaliação odontológica antes do bisfosfonato (osteonecrose de mandíbula)."], ["alendronato"]);

  C("en-prolactina", "Hiperprolactinemia e incidentaloma hipofisário", "Galactorreia, amenorreia, infertilidade e redução de libido.",
    ["Afastar gravidez, hipotireoidismo, fármacos (antipsicóticos, metoclopramida, domperidona), insuficiência renal", "Macroprolactina se sem sintomas", "Ressonância de sela"],
    [["Tratamento", "Prolactinoma: cabergolina 0,25 a 0,5 mg 2 vezes por semana, mesmo nos macroadenomas.", "Induzida por fármaco: trocar se possível.", "Incidentaloma: dosar hormônios e avaliar campo visual se macroadenoma."]],
    ["Macroadenoma com alteração visual: atenção à apoplexia hipofisária."]);

  C("en-dm1", "Diabetes tipo 1 e insulinoterapia", "Deficiência absoluta de insulina. Esquema basal-bolus.",
    ["Peptídeo C, anticorpos (anti-GAD)", "Hemoglobina glicada e glicemias capilares ou sensor"],
    [["Esquema", "Dose total: 0,5 a 0,8 UI/kg/dia (menos no início).", "Metade basal (glargina, degludeca, ou NPH 2 a 3 vezes ao dia) e metade em bolus antes das refeições (lispro, asparte ou regular).", "Fator de sensibilidade: 1.800 ÷ dose total (quanto 1 UI baixa a glicemia).", "Relação insulina/carboidrato: 500 ÷ dose total.", "Ajustar a basal pelo jejum e o bolus pelas glicemias depois das refeições."]],
    ["Hipoglicemia: regra dos 15 (15 g de carboidrato e repetir em 15 min).", "Nunca suspender a insulina basal, mesmo sem comer."], ["glargina", "lispro", "insulinanph", "insulinaregular"]);

  C("en-hipoglicemia-intra", "Glicemia no paciente internado", "Controle da glicemia em enfermaria e UTI.",
    ["Meta: 140 a 180 mg/dL na maioria", "Hemoglobina glicada na internação"],
    [["Esquema", "Evitar escala móvel isolada (só correção).", "Basal-bolus: 0,2 a 0,3 UI/kg/dia se idoso ou insuficiência renal; 0,4 a 0,5 nos demais.", "Paciente em jejum: só basal com correção.", "Crítico: insulina EV contínua.", "Suspender metformina e iSGLT2 nas situações agudas."]],
    ["Hipoglicemia abaixo de 70: revisar o esquema no mesmo dia."], ["glargina", "insulinanph", "insulinaregular"]);
})();

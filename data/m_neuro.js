// Módulo: Neurologia.
(function () {
  const a = "Neurologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("nr-hsa", "Hemorragia subaracnóidea", "Cefaleia súbita, a pior da vida, atingindo o máximo em segundos a minutos.",
    ["Tomografia sem contraste: sensível nas primeiras 6 h", "Tomografia normal com suspeita: punção lombar (xantocromia)", "Angiotomografia para aneurisma", "Escalas de Hunt-Hess e Fisher"],
    [["Conduta", "UTI, cabeceira a 30 graus, analgesia.", "PAS abaixo de 160 até tratar o aneurisma.", "Nimodipino 60 mg VO a cada 4 h por 21 dias (previne vasoespasmo).", "Tratar o aneurisma em até 24 a 72 h (embolização ou clipagem).", "Hidrocefalia: derivação ventricular."]],
    ["Vasoespasmo entre o 4º e o 14º dia: piora neurológica.", "Hiponatremia por perda cerebral de sal: não restringir água."]);

  C("nr-avch", "AVC hemorrágico intraparenquimatoso", "Déficit súbito com cefaleia e vômitos; tomografia mostra sangue no parênquima.",
    ["Causas: hipertensão (núcleos da base, tálamo, ponte, cerebelo), angiopatia amiloide (lobar no idoso), anticoagulante", "Escore ICH para prognóstico"],
    [["Conduta", "PAS entre 140 e 160 mmHg.", "Reverter anticoagulação: varfarina com complexo protrombínico e vitamina K; dabigatrana com idarucizumabe.", "Hematoma cerebelar acima de 3 cm ou com compressão: cirurgia.", "Glicemia normal, febre controlada, profilaxia de trombose mecânica."]],
    ["Não usar corticoide.", "Anticonvulsivante só se houver crise."]);

  C("nr-cefaleia", "Cefaleias primárias: manutenção", "Enxaqueca, cefaleia tensional e em salvas.",
    ["Diário de cefaleia; uso de analgésicos (abuso: 10 a 15 dias por mês)", "Sinais de alarme (SNOOP): sistêmicos, neurológicos, início súbito, mais de 50 anos, mudança de padrão, posicional, Valsalva, papiledema"],
    [["Profilaxia da enxaqueca", "Indicar se 4 ou mais crises por mês ou crises incapacitantes.", "Propranolol 40 a 160 mg ao dia, amitriptilina 10 a 50 mg, topiramato 50 a 100 mg ou flunarizina 5 a 10 mg.", "Avaliar em 2 a 3 meses.", "Refratária: anticorpos anti-CGRP ou toxina botulínica (crônica)."],
     ["Tensional", "Analgésico simples na crise; amitriptilina se frequente."],
     ["Salvas", "Crise: oxigênio 100% 12 a 15 L/min por 15 min ou sumatriptano SC.", "Profilaxia: verapamil."]],
    ["Cefaleia por abuso de analgésico: suspender e iniciar profilaxia.", "Topiramato e valproato: teratogênicos."], ["propranolol", "amitriptilina", "sumatriptano"]);

  C("nr-epilepsia", "Epilepsia: primeira crise e tratamento", "Crise não provocada; epilepsia se 2 crises ou 1 com alto risco de recorrência.",
    ["Afastar causas provocadas: hipoglicemia, eletrólitos, álcool, drogas, febre", "EEG e ressonância", "Orientar sobre direção, trabalho em altura e banho de banheira"],
    [["Tratamento", "Focal: carbamazepina, oxcarbazepina, lamotrigina ou levetiracetam.", "Generalizada: valproato (evitar em mulheres que podem engravidar), lamotrigina ou levetiracetam.", "Ausência: etossuximida ou valproato.", "Monoterapia em dose crescente; trocar se falhar."]],
    ["Carbamazepina piora ausência e mioclonia.", "Mulher em idade fértil: ácido fólico e atenção às interações com anticoncepcional."], ["carbamazepina", "valproato", "levetiracetam", "fenitoina"]);

  C("nr-parkinson", "Doença de Parkinson", "Bradicinesia com tremor de repouso ou rigidez, assimétrica.",
    ["Diagnóstico clínico", "Afastar parkinsonismo por fármacos (antipsicóticos, metoclopramida, flunarizina)", "Sinais atípicos: quedas precoces, simetria, demência precoce, disautonomia grave"],
    [["Tratamento", "Levodopa com carbidopa ou benserazida: a mais eficaz; começar 50 a 100 mg 3 vezes ao dia.", "Jovens: agonista dopaminérgico (pramipexol) ou inibidor da MAO-B.", "Flutuações: fracionar levodopa, entacapona, agonista.", "Fisioterapia e fonoterapia."]],
    ["Não suspender levodopa de forma abrupta: risco de síndrome semelhante à neuroléptica maligna.", "Psicose no Parkinson: quetiapina ou clozapina; evitar haloperidol."], ["quetiapina", "biperideno"]);

  C("nr-demencia", "Demência", "Declínio cognitivo que prejudica a autonomia. Alzheimer é a mais comum.",
    ["Mini-exame do estado mental, MoCA", "Causas reversíveis: B12, TSH, sífilis, HIV, depressão, fármacos, hidrocefalia de pressão normal", "Neuroimagem"],
    [["Tratamento", "Alzheimer leve a moderada: donepezila 5 a 10 mg, rivastigmina ou galantamina.", "Moderada a grave: associar memantina.", "Controle de fatores cardiovasculares, audição, atividade física e social.", "Planejamento de cuidados e apoio ao cuidador."]],
    ["Anticolinesterásicos causam bradicardia e síncope."]);

  C("nr-gbs", "Síndrome de Guillain-Barré", "Fraqueza ascendente e simétrica com arreflexia, dias a semanas depois de infecção.",
    ["Líquor: proteína alta com celularidade normal (dissociação), depois da primeira semana", "Eletroneuromiografia", "Capacidade vital, força cervical e deglutição"],
    [["Conduta", "Internar com monitorização.", "Imunoglobulina 0,4 g/kg/dia por 5 dias ou plasmaférese.", "UTI e intubação se capacidade vital abaixo de 20 mL/kg.", "Profilaxia de trombose e fisioterapia."]],
    ["Corticoide não ajuda.", "Disautonomia causa arritmias e variação de pressão."]);

  C("nr-miastenia", "Miastenia gravis", "Fraqueza flutuante que piora com o uso: ptose, diplopia, disfagia.",
    ["Anticorpo antirreceptor de acetilcolina; teste do gelo na ptose", "Tomografia de tórax: timoma"],
    [["Tratamento", "Piridostigmina 30 a 60 mg a cada 4 a 6 h.", "Corticoide e imunossupressor (azatioprina).", "Timectomia em casos selecionados.", "Crise miastênica: UTI, imunoglobulina ou plasmaférese."]],
    ["Piora com aminoglicosídeos, quinolonas, macrolídeos, magnésio e betabloqueadores."]);

  C("nr-em", "Esclerose múltipla", "Surtos de déficit neurológico em adulto jovem: neurite óptica, mielite, alteração sensitiva.",
    ["Ressonância com lesões disseminadas no tempo e no espaço", "Bandas oligoclonais no líquor"],
    [["Tratamento", "Surto: metilprednisolona 1 g EV por 3 a 5 dias.", "Modificadores da doença: interferon, glatirâmer, fingolimode, natalizumabe e outros conforme atividade.", "Reabilitação e controle de sintomas."]],
    ["Fenômeno de Uhthoff: piora com calor, não é surto."]);
})();

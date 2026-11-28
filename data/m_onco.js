// Módulo: Oncologia.
(function () {
  const a = "Oncologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("on-emergencias", "Emergências oncológicas", "Compressão medular, síndrome da veia cava superior, hipercalcemia, lise tumoral e neutropenia febril.",
    ["Dor nas costas em paciente com câncer: compressão medular até prova em contrário", "Edema de face e braços com veias no tórax: veia cava superior"],
    [["Condutas", "Compressão medular: dexametasona 10 mg EV e depois 4 mg a cada 6 h; ressonância de toda a coluna em 24 h; radioterapia ou cirurgia.", "Veia cava superior: cabeceira elevada, biópsia antes de corticoide se o diagnóstico não estiver feito; stent endovascular se grave.", "Hipercalcemia: hidratação e bisfosfonato (ver hipercalcemia).", "Lise tumoral: hidratação intensa, alopurinol ou rasburicase, tratar o potássio.", "Neutropenia febril: antibiótico em até 1 h (ver infectologia)."]],
    ["Fraqueza e alteração de esfíncter já são sinais tardios da compressão medular."], ["dexametasona", "alopurinol", "cefepime"]);

  C("on-mama", "Câncer de mama", "O câncer mais comum na mulher brasileira (fora pele não melanoma).",
    ["Biópsia com imuno-histoquímica: receptores hormonais, HER2, Ki-67", "Estadiamento conforme o tamanho e a axila", "Mutação BRCA: história familiar forte ou jovem"],
    [["Tratamento", "Cirurgia: conservadora com radioterapia ou mastectomia; linfonodo sentinela.", "Hormônio positivo: tamoxifeno (pré-menopausa) ou inibidor de aromatase (pós-menopausa) por 5 a 10 anos.", "HER2 positivo: trastuzumabe.", "Triplo negativo e tumores grandes: quimioterapia antes da cirurgia."]],
    ["Tamoxifeno aumenta trombose e câncer de endométrio: investigar sangramento."]);

  C("on-pulmao", "Câncer de pulmão", "Principal causa de morte por câncer. Tabagismo é o maior fator de risco.",
    ["Tosse persistente, hemoptise, perda de peso, pneumonia que não resolve", "Tomografia, PET-CT, biópsia com testes moleculares (EGFR, ALK, PD-L1)", "Síndromes paraneoplásicas: hipercalcemia (escamoso), SIADH e Cushing (pequenas células)"],
    [["Tratamento", "Não pequenas células inicial: cirurgia (lobectomia).", "Localmente avançado: quimiorradioterapia e imunoterapia.", "Metastático: terapia-alvo conforme mutação ou imunoterapia.", "Pequenas células: quimioterapia e radioterapia."]],
    ["Síndrome de Pancoast: dor no ombro, Horner e atrofia da mão."]);

  C("on-colo", "Câncer de colo do útero", "Associado ao HPV; prevenível com vacina e rastreio.",
    ["Sangramento depois da relação, corrimento, dor pélvica", "Biópsia; estadiamento FIGO com exame e ressonância"],
    [["Tratamento", "Inicial: conização ou histerectomia radical.", "Localmente avançado: quimiorradioterapia com cisplatina.", "Metastático: quimioterapia e imunoterapia."]],
    ["Vacinar contra HPV meninas e meninos e grupos ampliados."]);

  C("on-gastrico", "Câncer gástrico e de esôfago", "Dispepsia com sinais de alarme, disfagia progressiva, perda de peso.",
    ["Endoscopia com biópsia", "Tomografia para estadiamento; H. pylori"],
    [["Tratamento", "Inicial: ressecção endoscópica ou gastrectomia com linfadenectomia.", "Avançado ressecável: quimioterapia antes e depois da cirurgia.", "Esôfago: quimiorradioterapia seguida de cirurgia."]],
    ["Linfonodo supraclavicular esquerdo (Virchow) e periumbilical (irmã Maria José): metástase."]);

  C("on-dor", "Dor oncológica", "Avaliar intensidade, tipo e impacto. Tratar de forma regular.",
    ["Escala numérica; nociceptiva ou neuropática", "Metástases ósseas e compressões"],
    [["Tratamento", "Leve: dipirona ou paracetamol, com ou sem anti-inflamatório.", "Moderada: opioide fraco (tramadol, codeína) ou forte em dose baixa.", "Intensa: morfina oral 5 a 10 mg a cada 4 h com resgates; converter para liberação prolongada.", "Neuropática: gabapentina, pregabalina, amitriptilina ou duloxetina.", "Metástase óssea: radioterapia e bisfosfonato."]],
    ["Laxante junto com todo opioide.", "Insuficiência renal: preferir metadona, fentanil ou buprenorfina."], ["dipirona", "tramadol", "morfina", "gabapentina", "amitriptilina"]);

  C("on-efeitos", "Efeitos da quimioterapia", "Náuseas, mucosite, diarreia e mielossupressão.",
    ["Data do último ciclo (nadir em 7 a 14 dias)", "Hemograma"],
    [["Condutas", "Náuseas: ondansetrona, dexametasona e aprepitanto conforme o esquema; olanzapina 5 mg.", "Mucosite: higiene oral, bochechos, analgesia; laser.", "Diarreia: loperamida; internar se grave ou com febre.", "Febre: tratar como neutropenia febril até prova em contrário."]],
    ["Diarreia grave com irinotecano: loperamida intensiva e hidratação."], ["ondansetrona", "dexametasona", "loperamida"]);
})();

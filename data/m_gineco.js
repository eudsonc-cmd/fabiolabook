// Módulo: Ginecologia.
(function () {
  const a = "Ginecologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("gi-sua", "Sangramento uterino anormal", "Classificação PALM-COEIN: causas estruturais (pólipo, adenomiose, leiomioma, malignidade) e não estruturais (coagulopatia, ovulatória, endometrial, iatrogênica, não classificada).",
    ["Beta-hCG em toda mulher em idade fértil", "Hemograma, ferritina, TSH; coagulograma se sangramento intenso desde a menarca", "Ultrassom transvaginal", "Biópsia de endométrio: 45 anos ou mais, ou antes se houver obesidade, anovulação crônica ou falha do tratamento"],
    [["Sangramento agudo intenso", "Estabilizar; considerar transfusão.", "Ácido tranexâmico 1 g EV ou VO a cada 8 h.", "Estrogênio conjugado 25 mg EV a cada 4 a 6 h, ou anticoncepcional combinado 3 vezes ao dia por 7 dias.", "Sem resposta: curetagem ou histeroscopia."],
     ["Crônico", "Anticoncepcional combinado ou progestagênio contínuo.", "DIU com levonorgestrel: o mais eficaz para reduzir fluxo.", "Ácido tranexâmico ou anti-inflamatório durante a menstruação.", "Repor ferro.", "Leiomioma submucoso ou pólipo: histeroscopia."]],
    ["Sangramento na pós-menopausa: câncer de endométrio até prova em contrário. Ultrassom (endométrio acima de 4 mm) e biópsia.", "Estrogênio é contraindicado se houver trombose prévia."], ["tranexamico", "ibuprofeno", "sulfatoferroso"]);

  C("gi-amenorreia", "Amenorreia", "Primária: sem menstruar aos 15 anos com caracteres sexuais, ou aos 13 sem eles. Secundária: 3 meses sem menstruar em quem tinha ciclos regulares (ou 6 meses se irregulares).",
    ["Beta-hCG primeiro", "TSH, prolactina, FSH e LH; testosterona se houver hiperandrogenismo", "Teste da progesterona e do estrogênio com progesterona quando indicado", "Primária: exame das mamas e do útero; cariótipo se FSH alto"],
    [["Principais causas", "Gravidez.", "Síndrome dos ovários policísticos.", "Hiperprolactinemia: medicamentos, adenoma, hipotireoidismo.", "Hipotalâmica: estresse, perda de peso, exercício intenso.", "Insuficiência ovariana prematura: FSH alto antes dos 40 anos.", "Síndrome de Asherman: depois de curetagem.", "Primária: Turner, agenesia mülleriana, insensibilidade androgênica, hímen imperfurado."]],
    ["Hímen imperfurado: dor cíclica com abaulamento azulado no introito.", "Insuficiência ovariana prematura: repor hormônio até a idade da menopausa natural."]);

  C("gi-sop", "Síndrome dos ovários policísticos", "Critérios de Rotterdam: 2 de 3 (oligo ou anovulação, hiperandrogenismo clínico ou laboratorial, ovários policísticos no ultrassom), excluídas outras causas.",
    ["Excluir gravidez, hipotireoidismo, hiperprolactinemia e hiperplasia adrenal (17-OH-progesterona)", "Rastrear diabetes, dislipidemia, esteatose e apneia do sono", "Não usar critério de ultrassom em adolescentes com menos de 8 anos de menarca"],
    [["Tratamento", "Perda de 5 a 10% do peso melhora tudo.", "Sem desejo de gestar: anticoncepcional combinado (regula ciclo, protege o endométrio e trata hirsutismo e acne).", "Hirsutismo sem resposta em 6 meses: associar espironolactona 100 mg ao dia, com contracepção.", "Resistência à insulina ou intolerância à glicose: metformina 500 a 2.000 mg ao dia.", "Desejo de gestar: letrozol 2,5 a 7,5 mg do 3º ao 7º dia do ciclo."]],
    ["Anovulação crônica sem proteção do endométrio aumenta o risco de câncer de endométrio.", "Espironolactona é teratogênica."], ["metformina", "espironolactona"]);

  C("gi-endometriose", "Endometriose", "Dor pélvica cíclica, dismenorreia progressiva, dor na relação e às vezes infertilidade.",
    ["Exame com dor em fundo de saco, nódulos e útero fixo", "Ultrassom transvaginal com preparo intestinal ou ressonância", "Laparoscopia não é obrigatória para começar o tratamento"],
    [["Tratamento", "Anti-inflamatório na dor.", "Anticoncepcional combinado contínuo ou progestagênio: dienogeste 2 mg ao dia, desogestrel 75 mcg ou DIU com levonorgestrel.", "Sem resposta: análogo do GnRH com terapia de adição de volta.", "Cirurgia: falha clínica, endometrioma grande, lesão de intestino ou ureter, infertilidade."]],
    ["Atraso médio de 7 anos no diagnóstico: valorizar a dismenorreia que atrapalha a vida."], ["ibuprofeno", "naproxeno"]);

  C("gi-mioma", "Leiomioma uterino", "Tumor benigno mais comum do útero. Pode causar sangramento, dor, compressão e infertilidade.",
    ["Ultrassom: número, tamanho e localização (submucoso, intramural, subseroso)", "Hemograma"],
    [["Conduta", "Sem sintomas: acompanhar.", "Sangramento: DIU com levonorgestrel (se a cavidade permitir), progestagênio, ácido tranexâmico.", "Antes de cirurgia: análogo do GnRH por 3 a 6 meses reduz o volume e corrige anemia.", "Submucoso: miomectomia histeroscópica.", "Desejo de gestar: miomectomia. Prole completa: histerectomia ou embolização."]],
    ["Crescimento rápido na pós-menopausa: pensar em sarcoma."], ["tranexamico"]);

  C("gi-climaterio", "Climatério e terapia hormonal", "Fogachos, insônia, alteração de humor e secura vaginal em torno da menopausa.",
    ["Menopausa: 12 meses sem menstruar depois dos 40 anos", "Contraindicações à terapia hormonal: câncer de mama ou endométrio, trombose ou AVC prévios, doença coronariana, doença hepática ativa, sangramento sem explicação", "Mamografia atualizada antes de começar"],
    [["Terapia hormonal", "Melhor janela: menos de 60 anos ou menos de 10 anos de menopausa.", "Com útero: estrogênio com progestagênio (proteção do endométrio).", "Sem útero: estrogênio isolado.", "Via transdérmica tem menos risco de trombose.", "Reavaliar todo ano; usar a menor dose eficaz."],
     ["Sem hormônio", "Fogachos: venlafaxina, paroxetina, escitalopram, gabapentina ou fezolinetante.", "Secura vaginal: hidratante e lubrificante; estrogênio vaginal em dose baixa é seguro na maioria."]],
    ["Sangramento durante a terapia: investigar o endométrio.", "Terapia hormonal não é indicada só para prevenir doença cardiovascular."], ["venlafaxina", "gabapentina", "escitalopram"]);

  C("gi-mama", "Nódulo de mama e descarga papilar", "A maioria é benigna, mas todo nódulo precisa de conclusão.",
    ["Idade, história familiar, exame das mamas e axilas", "Até 30 a 35 anos: ultrassom; depois: mamografia com ultrassom", "Classificação BI-RADS: 0 (inconclusivo), 1 e 2 (benigno), 3 (provavelmente benigno), 4 e 5 (suspeito), 6 (câncer comprovado)"],
    [["Conduta", "BI-RADS 3: controle em 6 meses.", "BI-RADS 4 e 5: biópsia por agulha grossa.", "Cisto simples: nada; puncionar se doer.", "Fibroadenoma típico em jovem: acompanhar ou retirar se crescer.", "Descarga sanguinolenta ou de um ducto só: investigar (papiloma, carcinoma).", "Galactorreia nas duas mamas: dosar prolactina e TSH."]],
    ["Nódulo palpável com exame de imagem normal: a clínica manda, biópsia.", "Mama vermelha e endurecida, como casca de laranja, sem febre: carcinoma inflamatório."]);

  C("gi-colo", "Rastreio e conduta na citologia alterada", "Diretrizes brasileiras para o câncer do colo do útero.",
    ["Idade, imunossupressão, gestação", "Resultado da citologia e da colposcopia"],
    [["Condutas", "ASC-US: repetir em 6 meses (ou 12 meses se menos de 30 anos); dois resultados alterados, colposcopia.", "LSIL (lesão de baixo grau): repetir em 6 meses (ou 12 meses se menos de 25 anos).", "ASC-H, HSIL, AGC ou suspeita de câncer: colposcopia.", "Colposcopia com lesão de alto grau: biópsia ou exérese da zona de transformação (ver e tratar).", "Teste de DNA-HPV: onde estiver disponível, conforme o protocolo local."]],
    ["Gestante: colposcopia pode ser feita; biópsia só se houver suspeita de câncer.", "Imunossuprimidas: citologia anual depois de 2 normais."]);

  C("gi-dor", "Dor pélvica aguda na mulher", "Prioridades: gravidez ectópica, torção de ovário, doença inflamatória pélvica e apendicite.",
    ["Beta-hCG sempre", "Estabilidade hemodinâmica, defesa abdominal", "Ultrassom transvaginal com Doppler"],
    [["Diagnósticos", "Ectópica: atraso menstrual, sangramento, beta-hCG positivo sem gestação no útero.", "Torção de ovário: dor súbita e intensa com náuseas, massa ovariana; laparoscopia urgente para destorcer.", "Cisto hemorrágico roto: líquido livre; conduta conservadora se estável.", "Doença inflamatória pélvica: dor à mobilização do colo e anexos, corrimento.", "Apendicite, cólica renal e infecção urinária."]],
    ["Instabilidade com beta-hCG positivo: ectópica rota, cirurgia imediata.", "Doppler normal não exclui torção."]);

  C("gi-infertil", "Infertilidade do casal", "Sem gestar depois de 12 meses de relações regulares sem proteção (6 meses se a mulher tiver 35 anos ou mais).",
    ["Mulher: ciclos, ovulação, trompas (histerossalpingografia), reserva ovariana (hormônio antimülleriano), TSH e prolactina", "Homem: espermograma"],
    [["Conduta", "Ácido fólico, peso adequado, parar de fumar e álcool.", "Anovulação: letrozol ou citrato de clomifeno.", "Obstrução das trompas ou fator masculino grave: fertilização in vitro.", "Encaminhar cedo se a mulher tiver mais de 35 anos."]],
    ["Investigar o casal junto, desde o início."], ["acidofolico"]);

  C("gi-ist", "Úlceras genitais e verrugas", "Sífilis, herpes, cancro mole, linfogranuloma venéreo, donovanose e HPV.",
    ["Testes rápidos de sífilis, HIV e hepatites em todos", "Úlcera indolor e endurecida: sífilis. Vesículas dolorosas: herpes. Úlceras dolorosas, sujas, com íngua que fistuliza: cancro mole"],
    [["Tratamento", "Sífilis primária, secundária ou latente recente: penicilina benzatina 2,4 milhões UI IM dose única.", "Sífilis latente tardia ou de duração ignorada: 2,4 milhões UI por semana por 3 semanas.", "Herpes primeiro episódio: aciclovir 400 mg a cada 8 h por 7 a 10 dias. Recorrência: 400 mg a cada 8 h por 5 dias.", "Cancro mole: azitromicina 1 g dose única ou ceftriaxona 500 mg IM.", "Linfogranuloma: doxiciclina 100 mg a cada 12 h por 21 dias.", "Verrugas: podofilotoxina, imiquimode, ácido tricloroacético ou crioterapia."]],
    ["Tratar as parcerias sexuais.", "Gestante com sífilis: só penicilina conta como tratamento adequado.", "Notificar sífilis."], ["benzatina", "aciclovir", "azitromicina", "doxiciclina", "ceftriaxona"]);

  C("gi-vulva", "Lesões de vulva e prurido vulvar", "Candidíase, dermatite de contato, líquen escleroso e neoplasia intraepitelial.",
    ["Placas brancas e atróficas com coceira na menopausa: líquen escleroso", "Lesão que não cura ou nódulo: biópsia"],
    [["Conduta", "Líquen escleroso: clobetasol 0,05% pomada à noite por 4 semanas, depois dias alternados e manutenção 2 vezes por semana.", "Dermatite de contato: suspender sabonetes, absorventes perfumados e duchas.", "Candidíase de repetição: ver a conduta de corrimento vaginal."]],
    ["Líquen escleroso aumenta o risco de câncer de vulva: acompanhar todo ano."]);
})();

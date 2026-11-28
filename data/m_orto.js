// Módulo: Ortopedia.
(function () {
  const a = "Ortopedia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("or-entorse", "Entorse de tornozelo", "Trauma em inversão com dor e edema lateral. A maioria é lesão ligamentar sem fratura.",
    ["Regras de Ottawa: radiografar se dor na borda posterior ou ponta de um dos maléolos, na base do 5º metatarso ou no navicular, ou se não consegue dar 4 passos", "Palpar a fíbula proximal (fratura de Maisonneuve) e testar a sindesmose", "Gaveta anterior e estabilidade em varo, se a dor permitir"],
    [["Prescrição", "Repouso relativo, gelo 20 min a cada 2 a 3 h nas primeiras 48 h, elevação e compressão.", "Ibuprofeno 600 mg VO a cada 8 h por 3 a 5 dias, ou dipirona 1 g a cada 6 h.", "Graus I e II: tornozeleira ou imobilizador funcional e carga conforme a dor.", "Grau III: bota imobilizadora por 2 a 3 semanas e encaminhar ao ortopedista.", "Fisioterapia com propriocepção assim que a dor permitir."]],
    ["Imobilização rígida prolongada atrasa a recuperação nas entorses leves.", "Dor que persiste além de 6 semanas: investigar lesão osteocondral do tálus ou instabilidade crônica."], ["ibuprofeno", "dipirona"]);

  C("or-fratura", "Fratura fechada: atendimento inicial", "Dor, deformidade, crepitação e impotência funcional após trauma.",
    ["Pulso, perfusão, sensibilidade e motricidade distais antes e depois de imobilizar", "Pele: ferida sobre o foco torna a fratura exposta", "Radiografia em duas incidências, incluindo a articulação acima e a de baixo"],
    [["Prescrição", "Analgesia: dipirona 1 g EV; se dor intensa, tramadol 50 a 100 mg EV ou morfina 2 a 4 mg EV.", "Alinhar com tração suave se houver deformidade grosseira ou ausência de pulso.", "Imobilizar com tala gessada incluindo a articulação proximal e a distal.", "Elevar o membro e aplicar gelo.", "Reavaliar o estado neurovascular depois da tala.", "Encaminhar ao ortopedista: desvio, fratura articular, instabilidade ou qualquer dúvida."]],
    ["Dor desproporcional, que piora ao estiramento passivo dos dedos: síndrome compartimental. Abrir a imobilização e chamar o ortopedista com urgência.", "No trauma agudo prefira tala a gesso circular, por causa do edema.", "Fratura do colo do fêmur no idoso: operar de preferência em até 48 h."], ["dipirona", "tramadol", "morfina"]);

  C("or-exposta", "Fratura exposta", "Comunicação do foco de fratura com o meio externo. É urgência cirúrgica.",
    ["Seguir o ATLS: a fratura exposta costuma vir de trauma de alta energia", "Estado neurovascular e tamanho da lesão de partes moles (classificação de Gustilo)", "Fotografar a ferida para evitar manipulações repetidas"],
    [["Prescrição", "Cobrir a ferida com curativo estéril úmido em soro. Não explorar nem suturar no pronto-socorro.", "Antibiótico na primeira hora: cefazolina 2 g EV a cada 8 h (Gustilo I e II).", "Gustilo III: associar gentamicina 5 mg/kg/dia EV.", "Contaminação com terra ou ambiente rural: associar penicilina cristalina ou metronidazol.", "Profilaxia do tétano conforme a situação vacinal.", "Imobilizar, analgesia e jejum.", "Limpeza cirúrgica e estabilização no centro cirúrgico."]],
    ["O que mais reduz infecção é o antibiótico precoce, de preferência na primeira hora.", "Sangramento ativo: compressão direta. Torniquete só em hemorragia que ameaça a vida."], ["gentamicina", "penicilinacristalina", "metronidazol"]);

  C("or-compart", "Síndrome compartimental aguda", "Aumento da pressão em um compartimento fechado, com isquemia de músculo e nervo. Mais comum na perna e no antebraço.",
    ["Dor desproporcional à lesão e que piora ao estiramento passivo: é o sinal mais precoce", "Compartimento tenso à palpação; parestesia", "Ausência de pulso e paralisia são sinais tardios", "O diagnóstico é clínico; pressão do compartimento só em caso de dúvida (diferença para a diastólica menor que 30 mmHg)"],
    [["Conduta", "Retirar gesso, talas e curativos circulares até a pele.", "Manter o membro na altura do coração: não elevar.", "Analgesia, hidratação e correção da hipotensão.", "Chamar o ortopedista imediatamente para fasciotomia."]],
    ["Pulso presente não afasta o diagnóstico.", "Depois de 6 a 8 horas de isquemia a lesão muscular é irreversível.", "Acompanhar CPK, potássio e função renal pela rabdomiólise."]);

  C("or-ombro", "Luxação anterior do ombro", "Ombro em abdução e rotação externa, com perda do contorno arredondado (sinal da dragona).",
    ["Sensibilidade na face lateral do deltoide (nervo axilar) e pulso radial, antes e depois da redução", "Radiografia AP verdadeiro, perfil escapular e axilar: confirmar a direção e procurar fratura associada"],
    [["Redução", "Analgesia e, se necessário, sedação leve com monitorização, ou anestesia intra-articular com lidocaína.", "Tração e contratração, rotação externa lenta com o braço aduzido, ou manobra escapular.", "Radiografia de controle depois da redução.", "Tipoia por 1 a 3 semanas e encaminhar ao ortopedista."]],
    ["Fratura do colo do úmero associada: não reduzir no pronto-socorro.", "Luxação posterior passa despercebida: suspeitar depois de convulsão ou choque elétrico, com braço travado em rotação interna.", "No jovem a recidiva é frequente: orientar seguimento."]);

  C("or-pronacao", "Pronação dolorosa", "Subluxação da cabeça do rádio em criança de 1 a 4 anos, depois de ser puxada pela mão.",
    ["Criança que não usa o braço, mantido junto ao corpo em pronação, sem edema nem deformidade", "História típica dispensa radiografia. Radiografar se houve queda, edema ou dor localizada"],
    [["Redução", "Hiperpronação: com o cotovelo apoiado, pronar o antebraço ao máximo até sentir o estalido.", "Alternativa: supinação seguida de flexão completa do cotovelo.", "Observar por 15 a 30 minutos: a criança volta a usar o braço.", "Não precisa imobilizar. Orientar a não puxar a criança pelas mãos."]],
    ["Sem melhora depois de duas tentativas: radiografar e pensar em fratura supracondiliana ou do côndilo lateral."]);

  C("or-escafoide", "Fratura do escafoide", "Queda sobre a mão espalmada, com dor na tabaqueira anatômica.",
    ["Dor à palpação da tabaqueira anatômica, do tubérculo do escafoide ou à compressão axial do polegar", "Radiografias do punho com incidência para escafoide; a inicial pode ser normal"],
    [["Conduta", "Suspeita clínica com radiografia normal: tala incluindo o polegar e nova radiografia em 10 a 14 dias, ou ressonância.", "Fratura sem desvio: gesso incluindo o polegar por 8 a 12 semanas.", "Fratura desviada ou do polo proximal: tratamento cirúrgico."]],
    ["A irrigação entra pelo polo distal: fraturas proximais têm risco alto de necrose e de não consolidar."]);

  C("or-colles", "Fratura distal do rádio", "Queda sobre a mão espalmada. A mais comum é a de Colles, com desvio dorsal (dorso de garfo).",
    ["Nervo mediano: sensibilidade do polegar ao dedo médio", "Radiografia AP e perfil do punho: desvio, encurtamento e traço articular"],
    [["Conduta", "Sem desvio: tala ou gesso antebraquiopalmar por 4 a 6 semanas.", "Com desvio: redução fechada com bloqueio do foco ou sedação e gesso; radiografia semanal nas 3 primeiras semanas.", "Instável, articular ou com perda da redução: fixação cirúrgica.", "Mobilizar dedos, cotovelo e ombro desde o início."]],
    ["Parestesia progressiva no território do mediano: síndrome do túnel do carpo aguda, tratar com urgência.", "Fratura por queda da própria altura depois dos 50 anos: investigar e tratar osteoporose."]);

  C("or-femur", "Fratura do fêmur proximal no idoso", "Queda da própria altura, dor na virilha e membro encurtado e rodado para fora.",
    ["Causa da queda: síncope, arritmia, infecção, medicamentos", "Radiografia da bacia AP e do quadril em perfil. Radiografia normal com dor à carga: ressonância ou tomografia", "Exames pré-operatórios, ECG e avaliação clínica rápida"],
    [["Prescrição", "Analgesia com dipirona e opioide em dose baixa; considerar bloqueio da fáscia ilíaca.", "Hidratação e correção de distúrbios clínicos.", "Profilaxia de trombose com enoxaparina 40 mg SC ao dia, suspensa 12 h antes da cirurgia.", "Cirurgia de preferência em 24 a 48 h.", "Prevenir delirium e lesão por pressão; mobilizar no primeiro dia depois da cirurgia."]],
    ["Tração cutânea antes da cirurgia não traz benefício.", "Tratar osteoporose na alta: cálcio, vitamina D e antirreabsortivo.", "A mortalidade em 1 ano fica em torno de 20 a 30%."], ["dipirona", "enoxaparina", "alendronato"]);

  C("or-artrite", "Artrite séptica", "Monoartrite aguda com dor intensa, calor e bloqueio do movimento. É urgência.",
    ["Punção articular antes do antibiótico: celularidade, Gram, cultura e pesquisa de cristais", "Líquido com mais de 50.000 leucócitos/mm³ e predomínio de neutrófilos sugere infecção", "Hemoculturas, hemograma, PCR", "Na criança com dor no quadril, critérios de Kocher: febre, não apoiar o membro, VHS acima de 40 e leucócitos acima de 12.000"],
    [["Prescrição", "Internar e drenar a articulação: artrotomia, artroscopia ou punções repetidas.", "Oxacilina 2 g EV a cada 4 h.", "Risco de Gram-negativo ou gonococo (jovem sexualmente ativo): ceftriaxona 1 a 2 g EV ao dia.", "Risco de estafilococo resistente: vancomicina 15 a 20 mg/kg EV a cada 12 h.", "Ajustar pela cultura; total de 2 a 4 semanas."]],
    ["Cristais no líquido não excluem infecção.", "No quadril da criança, o atraso causa necrose da cabeça femoral.", "Prótese articular com dor e febre: não puncionar sem falar com o ortopedista."], ["oxacilina", "ceftriaxona", "vancomicina"]);

  C("or-osteomielite", "Osteomielite", "Infecção óssea. Na criança, por via sanguínea na metáfise de ossos longos; no adulto, por contiguidade, trauma ou pé diabético.",
    ["Dor óssea localizada, febre e limitação funcional", "Hemograma, PCR, VHS e hemoculturas", "Radiografia muda só depois de 10 a 14 dias; a ressonância é o melhor exame", "Cultura de osso ou de coleção antes do antibiótico, sempre que possível"],
    [["Prescrição", "Aguda por via sanguínea: oxacilina 2 g EV a cada 4 h (criança: 150 a 200 mg/kg/dia).", "Anemia falciforme: cobrir Salmonella com ceftriaxona.", "Pé diabético ou pós-operatório: esquema amplo guiado por cultura.", "Tempo total de 4 a 6 semanas, com troca para via oral depois da melhora.", "Abscesso, sequestro ou falha clínica: limpeza cirúrgica."]],
    ["Úlcera de pé diabético em que a sonda toca o osso: osteomielite até prova em contrário.", "Cultura de swab da ferida não orienta o tratamento."], ["oxacilina", "ceftriaxona"]);

  C("or-cervicalgia", "Cervicalgia e cervicobraquialgia", "Dor cervical mecânica, com ou sem irradiação para o braço.",
    ["Sinais de alarme: trauma, febre, perda de peso, câncer, déficit motor, alteração da marcha ou dos esfíncteres", "Força, reflexos e sensibilidade por raiz (C5 a C8); teste de Spurling", "Sem sinais de alarme não precisa de imagem nas primeiras 6 semanas"],
    [["Prescrição", "Manter as atividades; calor local e alongamento.", "Ibuprofeno 600 mg a cada 8 h ou naproxeno 500 mg a cada 12 h por 5 a 7 dias.", "Ciclobenzaprina 5 a 10 mg à noite por poucos dias, se houver contratura.", "Dor radicular persistente: gabapentina ou amitriptilina em dose baixa.", "Fisioterapia. Evitar colar cervical por mais de poucos dias."]],
    ["Hiper-reflexia, sinal de Hoffmann, marcha espástica ou mãos desajeitadas: mielopatia cervical, pedir ressonância e encaminhar.", "Dor cervical com cefaleia súbita em jovem: pensar em dissecção arterial."], ["ibuprofeno", "naproxeno", "ciclobenzaprina", "gabapentina"]);

  C("or-ombrodor", "Ombro doloroso", "Dor ao elevar o braço e à noite, em geral por tendinopatia do manguito rotador ou bursite.",
    ["Arco doloroso entre 60 e 120 graus; testes de Neer, Hawkins e Jobe", "Perda de rotação externa passiva sugere capsulite adesiva", "Fraqueza para elevar o braço depois de trauma: ruptura do manguito", "Radiografia; ultrassom ou ressonância se não melhorar ou houver fraqueza"],
    [["Prescrição", "Evitar movimentos repetidos acima da cabeça, sem imobilizar.", "Anti-inflamatório por 7 a 10 dias e gelo.", "Fisioterapia com fortalecimento do manguito e dos estabilizadores da escápula por 6 a 12 semanas.", "Dor que limita a reabilitação: infiltração subacromial com corticoide.", "Ruptura completa traumática em paciente ativo: encaminhar cedo para cirurgia."]],
    ["Dor no ombro esquerdo sem relação com o movimento: afastar causa cardíaca.", "Capsulite adesiva é mais comum em diabéticos e pode durar de 1 a 2 anos."], ["ibuprofeno", "naproxeno"]);

  C("or-tunel", "Síndrome do túnel do carpo", "Compressão do nervo mediano no punho, com dormência do polegar ao anelar, pior à noite.",
    ["Testes de Phalen e Tinel; atrofia da eminência tenar nos casos avançados", "Causas associadas: gestação, hipotireoidismo, diabetes, artrite reumatoide", "Eletroneuromiografia na dúvida ou antes da cirurgia"],
    [["Conduta", "Órtese noturna com o punho em posição neutra por 6 a 8 semanas.", "Ajustar atividades repetitivas.", "Sintomas persistentes: infiltração com corticoide.", "Atrofia tenar, fraqueza ou falha do tratamento clínico: liberação cirúrgica."]],
    ["Anti-inflamatório por via oral ajuda pouco.", "Na gestação costuma melhorar depois do parto."]);

  C("or-joelho", "Trauma do joelho", "Entorse com dor e derrame articular. Lesões de menisco e ligamentos são as mais frequentes.",
    ["Regras de Ottawa do joelho: radiografar se 55 anos ou mais, dor na cabeça da fíbula ou na patela isolada, não flete 90 graus ou não dá 4 passos", "Derrame nas primeiras horas sugere lesão do cruzado anterior ou fratura", "Lachman e gaveta (cruzados), estresse em valgo e varo (colaterais), dor na interlinha (meniscos)", "Pulsos distais sempre: luxação do joelho pode se reduzir sozinha e lesar a artéria poplítea"],
    [["Prescrição", "Gelo, elevação, compressão e carga conforme a dor, com muletas se preciso.", "Anti-inflamatório por 5 a 7 dias.", "Imobilizador de joelho por poucos dias, só para conforto.", "Ressonância e ortopedista: instabilidade, bloqueio articular ou derrame volumoso."]],
    ["Joelho travado, sem extensão completa: lesão de menisco em alça de balde, encaminhar com prioridade.", "Instabilidade em vários planos: tratar como luxação e investigar lesão vascular."], ["ibuprofeno"]);

  C("or-fascite", "Fascite plantar", "Dor na face plantar do calcanhar, pior nos primeiros passos da manhã.",
    ["Dor à palpação da tuberosidade medial do calcâneo", "Encurtamento do tríceps sural; obesidade e longos períodos em pé", "O diagnóstico é clínico; radiografia só para afastar outras causas"],
    [["Conduta", "Alongamento da fáscia plantar e da panturrilha, 3 vezes ao dia.", "Calçado com amortecimento e palmilha de calcanhar.", "Gelo e anti-inflamatório por período curto nas crises.", "Sem melhora em 3 meses: fisioterapia, órtese noturna e considerar infiltração ou ondas de choque."]],
    ["A maioria melhora em 6 a 12 meses com medidas simples.", "Infiltrações repetidas com corticoide podem romper a fáscia."]);

  C("or-ddq", "Displasia do desenvolvimento do quadril", "Instabilidade ou luxação do quadril do lactente. Mais comum em meninas, na apresentação pélvica e com história familiar.",
    ["Manobras de Ortolani e Barlow em todas as consultas até os 3 meses", "Depois dos 3 meses: limitação da abdução, assimetria de pregas e sinal de Galeazzi", "Ultrassom do quadril até os 4 a 6 meses; radiografia depois disso"],
    [["Conduta", "Ortolani positivo: encaminhar ao ortopedista sem esperar o exame de imagem.", "Até 6 meses: suspensório de Pavlik em uso contínuo.", "De 6 a 18 meses: redução fechada sob anestesia e gesso.", "Depois de andar: cirurgia."]],
    ["Fralda dupla não trata.", "Fatores de risco com exame normal: ultrassom entre 4 e 6 semanas de vida."]);

  C("or-quadrilped", "Claudicação e dor no quadril da criança", "As causas mudam com a idade: sinovite transitória, artrite séptica, Legg-Calvé-Perthes e epifisiólise.",
    ["Febre, estado geral e recusa em apoiar o membro", "Dor no joelho pode vir do quadril: examinar sempre o quadril", "Radiografia da bacia AP e na posição de rã; hemograma, PCR e VHS se houver febre", "Ultrassom mostra derrame articular"],
    [["Por diagnóstico", "Sinovite transitória (3 a 8 anos, depois de virose, sem febre alta): repouso e ibuprofeno por 5 a 7 dias; reavaliar em 24 a 48 h.", "Artrite séptica: punção e drenagem cirúrgica urgente, com antibiótico EV.", "Legg-Calvé-Perthes (4 a 8 anos): retirar a carga e encaminhar.", "Epifisiólise (adolescente com sobrepeso): proibir a carga e internar para fixação."]],
    ["Febre com recusa total em apoiar o membro: artrite séptica até prova em contrário.", "Na epifisiólise, não tentar reduzir e não deixar o paciente andar."], ["ibuprofeno"]);
})();

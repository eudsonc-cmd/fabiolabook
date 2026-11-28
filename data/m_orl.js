// Módulo: Otorrinolaringologia.
(function () {
  const a = "Otorrinolaringologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("ot-sinusite", "Rinossinusite aguda", "Obstrução, secreção nasal, dor ou pressão na face e redução do olfato por menos de 12 semanas. A maioria é viral.",
    ["Sugere bactéria: sintomas por mais de 10 dias sem melhora, piora depois de melhora inicial, ou febre de 39 °C com secreção purulenta e dor por 3 a 4 dias", "Imagem não é necessária no quadro sem complicação"],
    [["Viral", "Lavagem nasal com soro fisiológico várias vezes ao dia.", "Analgésico e antitérmico.", "Corticoide nasal: budesonida 64 mcg, 2 jatos em cada narina a cada 12 h."],
     ["Bacteriana", "Amoxicilina 500 mg a cada 8 h por 7 a 10 dias (criança: 50 mg/kg/dia).", "Uso recente de antibiótico, falha em 72 h ou doença grave: amoxicilina com clavulanato 875/125 mg a cada 12 h.", "Alergia a penicilina: doxiciclina 100 mg a cada 12 h ou levofloxacino 500 mg ao dia."]],
    ["Edema ou vermelhidão ao redor do olho, visão dupla, cefaleia intensa ou rigidez de nuca: complicação orbitária ou intracraniana; tomografia e internação.", "Descongestionante nasal tópico por no máximo 5 dias.", "Anti-histamínico só se houver rinite alérgica."], ["amoxicilina", "amoxclav", "budesonidanasal", "doxiciclina", "levofloxacino"]);

  C("ot-rinite", "Rinite alérgica", "Espirros, coriza clara, prurido e obstrução nasal desencadeados por alérgenos.",
    ["Frequência (intermitente ou persistente) e intensidade (interfere no sono e nas atividades?)", "Asma, conjuntivite e dermatite associadas", "Mucosa pálida e cornetos aumentados"],
    [["Prescrição", "Controle do ambiente: capa em colchão e travesseiro, sem tapetes, cortinas e bichos de pelúcia no quarto.", "Lavagem nasal com soro.", "Leve: loratadina 10 mg ao dia (ou desloratadina, cetirizina, fexofenadina).", "Moderada a grave ou persistente: corticoide nasal diário, como budesonida 64 mcg ou mometasona 50 mcg, 1 a 2 jatos em cada narina.", "Reavaliar em 4 semanas; sem controle, associar anti-histamínico nasal ou montelucaste."]],
    ["Ensinar a técnica do spray: apontar para a parede lateral, longe do septo.", "Evitar anti-histamínicos sedativos e corticoide injetável de depósito.", "Rinite sem controle piora a asma."], ["loratadina", "budesonidanasal", "montelucaste"]);

  C("ot-epistaxe", "Epistaxe", "Sangramento nasal. Em 90% dos casos é anterior, da área de Kiesselbach.",
    ["Sinais vitais e volume perdido", "Anticoagulante, antiagregante, hipertensão, trauma, distúrbio de coagulação", "Hemograma e coagulação se o sangramento for volumoso ou recorrente"],
    [["Passos", "Paciente sentado, inclinado para a frente; assoar para tirar os coágulos.", "Comprimir as asas do nariz por 10 a 15 minutos sem soltar.", "Algodão com vasoconstritor (oximetazolina) e anestésico por 10 minutos.", "Ponto sangrante visível: cauterização com nitrato de prata, de um lado só do septo.", "Persistindo: tampão nasal anterior; ácido tranexâmico tópico no algodão ajuda.", "Sangramento posterior (escorre pela faringe apesar do tampão anterior): tampão posterior ou sonda com balão, internação e otorrino."]],
    ["Com tampão por mais de 48 h, considerar antibiótico.", "Não deitar o paciente nem inclinar a cabeça para trás.", "Adolescente do sexo masculino com epistaxe unilateral repetida e obstrução: pensar em nasoangiofibroma."], ["tranexamico"]);

  C("ot-externa", "Otite externa aguda", "Dor intensa no ouvido, pior ao mexer na orelha ou apertar o trago, com edema e secreção no conduto.",
    ["Otoscopia: conduto vermelho e inchado; a membrana timpânica pode não ser vista", "Banho de piscina ou mar, uso de cotonete", "Diabetes e imunossupressão"],
    [["Prescrição", "Limpar o conduto com delicadeza.", "Gotas de ciprofloxacino com hidrocortisona: 3 gotas a cada 12 h por 7 dias.", "Conduto muito inchado: colocar uma mecha para a gota chegar ao fundo.", "Analgesia com dipirona ou ibuprofeno.", "Manter o ouvido seco por 7 a 10 dias."]],
    ["Membrana perfurada ou não visível: não usar gotas com aminoglicosídeo.", "Diabético ou idoso com dor intensa e tecido de granulação no conduto: otite externa necrosante; internar, antibiótico EV contra Pseudomonas e tomografia.", "Prurido com secreção esbranquiçada ou pontos pretos: fungo; limpar e usar antifúngico tópico."], ["ciprofloxacino", "ibuprofeno", "dipirona"]);

  C("ot-oma", "Otite média aguda no adulto e complicações", "Dor, febre e redução da audição, com membrana abaulada e opaca.",
    ["Otoscopia: abaulamento e vermelhidão da membrana", "Região atrás da orelha: dor, vermelhidão e orelha empurrada para a frente sugerem mastoidite", "Paralisia facial, vertigem ou rigidez de nuca"],
    [["Prescrição", "Analgesia com ibuprofeno ou dipirona.", "Amoxicilina 500 mg a cada 8 h, ou 875 mg a cada 12 h, por 5 a 7 dias.", "Falha em 72 h ou antibiótico nos últimos 30 dias: amoxicilina com clavulanato.", "Alergia: azitromicina ou claritromicina."]],
    ["Mastoidite, paralisia facial ou sinais neurológicos: internar, antibiótico EV, tomografia e otorrino.", "Secreção crônica com perfuração: encaminhar para afastar colesteatoma.", "Otite com efusão de um lado só em adulto, sem resfriado: examinar a rinofaringe."], ["amoxicilina", "amoxclav", "azitromicina", "ibuprofeno"]);

  C("ot-cerume", "Rolha de cerume", "Sensação de ouvido tapado, redução da audição e às vezes zumbido.",
    ["Otoscopia confirma a rolha", "Perguntar sobre perfuração timpânica, cirurgia de ouvido e otites de repetição"],
    [["Conduta", "Amolecer com gotas emolientes por 3 a 5 dias.", "Lavagem com água morna, a 37 °C, com o jato dirigido para a parede superior e posterior do conduto.", "Rever a otoscopia depois da lavagem."]],
    ["Não lavar se houver perfuração, cirurgia prévia, ouvido único ou otite externa: encaminhar para remoção com instrumento.", "Água fria ou quente demais causa vertigem.", "Orientar a não usar cotonete."]);

  C("ot-surdez", "Surdez súbita", "Perda auditiva neurossensorial de um lado, instalada em até 72 horas. É urgência.",
    ["Otoscopia normal é o esperado (afasta cerume e otite)", "Diapasão: Weber lateraliza para o lado bom e Rinne é positivo", "Audiometria o quanto antes; ressonância para afastar tumor do nervo"],
    [["Prescrição", "Prednisona 1 mg/kg/dia (máximo de 60 mg) por 7 a 14 dias, com retirada gradual.", "Começar o mais cedo possível, de preferência nas 2 primeiras semanas.", "Otorrino com urgência; corticoide dentro do tímpano se não houver resposta ou se o corticoide oral for contraindicado."]],
    ["Não tratar como ouvido tapado sem olhar o conduto e sem testar com diapasão.", "Com sinais neurológicos: afastar AVC de circulação posterior."], ["prednisona"]);

  C("ot-corpo", "Corpo estranho em ouvido, nariz e garganta", "Mais comum em crianças. A primeira tentativa é a que tem mais chance de dar certo.",
    ["Tipo de objeto: bateria, ímã, material orgânico (incha com água), inseto vivo", "Secreção nasal fétida de um lado só em criança: corpo estranho até prova em contrário"],
    [["Ouvido", "Inseto vivo: matar com óleo mineral ou lidocaína antes de remover.", "Objetos pequenos e não orgânicos: lavagem.", "Material orgânico ou bateria: não lavar; remover com instrumento."],
     ["Nariz", "Pressão positiva: fechar a narina livre e soprar pela boca (o responsável faz o \"beijo\" na criança).", "Vasoconstritor tópico e remoção com gancho por trás do objeto."],
     ["Garganta e via aérea", "Espinha visível na amígdala ou base da língua: remover com pinça.", "Tosse súbita, chiado de um lado ou engasgo testemunhado: broncoscopia, mesmo com radiografia normal."]],
    ["Bateria no nariz, ouvido ou esôfago: remoção imediata, pelo risco de necrose em poucas horas.", "Criança que não colabora ou objeto encravado: encaminhar sem insistir, para não empurrar o objeto."]);

  C("ot-abscesso", "Abscesso periamigdaliano", "Dor de garganta de um lado, febre, voz abafada, dificuldade de abrir a boca e desvio da úvula.",
    ["Abaulamento do palato mole com a úvula desviada para o lado oposto", "Dificuldade respiratória, salivação e rigidez do pescoço sugerem extensão para os espaços profundos", "Tomografia com contraste se houver dúvida ou suspeita de abscesso cervical profundo"],
    [["Prescrição", "Drenagem por punção com agulha ou incisão.", "Amoxicilina com clavulanato 875/125 mg a cada 12 h por 10 a 14 dias, ou clindamicina 300 a 450 mg a cada 6 a 8 h.", "Não consegue engolir: internar e usar ampicilina com sulbactam 3 g EV a cada 6 h ou clindamicina 600 mg EV a cada 8 h.", "Hidratação, analgesia e dexametasona 10 mg em dose única."]],
    ["Estridor, pescoço inchado ou incapacidade de engolir a saliva: garantir a via aérea e chamar otorrino e anestesia.", "Recorrência: indicar amigdalectomia."], ["amoxclav", "clindamicina", "ampisulbactam", "dexametasona"]);

  C("ot-disfonia", "Disfonia", "Rouquidão. Aguda por laringite viral ou abuso vocal; persistente pede exame da laringe.",
    ["Duração, tabagismo, álcool, uso profissional da voz, refluxo", "Sinais de alarme: disfagia, dor ao engolir, dor referida no ouvido, perda de peso, massa no pescoço, estridor"],
    [["Conduta", "Laringite aguda: repouso relativo da voz, hidratação e inalação de vapor; não precisa de antibiótico.", "Evitar sussurrar e pigarrear.", "Sintomas de refluxo: medidas posturais e inibidor de bomba por 8 semanas.", "Rouquidão por mais de 3 a 4 semanas: laringoscopia."]],
    ["Tabagista com rouquidão por mais de 2 a 3 semanas: encaminhar para afastar câncer de laringe.", "Rouquidão depois de cirurgia de tireoide ou de tórax: lesão do nervo laríngeo recorrente."], ["omeprazol"]);

  C("ot-vppb", "Vertigem posicional paroxística benigna", "Vertigem rotatória de segundos, desencadeada por virar na cama, deitar ou olhar para cima.",
    ["Manobra de Dix-Hallpike: vertigem com nistagmo torcional depois de alguns segundos, que se esgota", "Sem perda auditiva e sem déficit neurológico"],
    [["Conduta", "Manobra de Epley para o canal posterior, repetida até 3 vezes na mesma consulta.", "Orientar que pode ficar uma leve instabilidade por alguns dias.", "Remédios para vertigem ajudam pouco; se houver muita náusea, dimenidrinato por 2 a 3 dias."]],
    ["Nistagmo vertical puro, que muda de direção ou não se esgota; ataxia; cefaleia ou sinais focais: causa central, investigar.", "Supressores vestibulares por tempo prolongado atrasam a recuperação."]);

  C("ot-paralisia", "Paralisia facial periférica (Bell)", "Fraqueza de toda a metade do rosto, incluindo a testa, instalada em horas a 2 dias.",
    ["Testa comprometida indica lesão periférica; testa poupada sugere lesão central (AVC)", "Otoscopia: vesículas no conduto ou no pavilhão indicam síndrome de Ramsay Hunt", "Parótida e exame neurológico completo"],
    [["Prescrição", "Prednisona 60 mg ao dia por 5 dias e redução de 10 mg ao dia até suspender; começar em até 72 h.", "Casos graves ou Ramsay Hunt: associar aciclovir 800 mg 5 vezes ao dia, ou valaciclovir 1 g a cada 8 h, por 7 dias.", "Proteção do olho: lágrima artificial de hora em hora durante o dia, pomada lubrificante e oclusão à noite.", "Fisioterapia facial se a recuperação for lenta."]],
    ["Olho vermelho ou dor ocular: avaliar a córnea.", "Evolução lenta por semanas, recidiva ou ausência de melhora em 3 meses: imagem para afastar tumor.", "Paralisia dos dois lados: pensar em Guillain-Barré, doença de Lyme e sarcoidose."], ["prednisona", "aciclovir"]);

  C("ot-saos", "Apneia obstrutiva do sono", "Ronco alto, pausas respiratórias vistas por outra pessoa e sonolência diurna.",
    ["Questionário STOP-Bang; escala de sonolência de Epworth", "Índice de massa corporal, circunferência do pescoço, amígdalas, retrognatia", "Polissonografia: índice de apneia e hipopneia de 5 a 15 é leve, 15 a 30 moderado e acima de 30 grave"],
    [["Conduta", "Perda de peso, evitar álcool e sedativos à noite e dormir de lado.", "Moderada a grave ou com sintomas: CPAP.", "Leve a moderada: aparelho intraoral de avanço mandibular.", "Criança com amígdalas e adenoide aumentadas: adenoamigdalectomia."]],
    ["Hipertensão resistente e fibrilação atrial: rastrear apneia.", "Sonolência ao volante: orientar o risco."]);
})();

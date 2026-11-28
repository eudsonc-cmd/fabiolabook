// Módulo: Oftalmologia.
(function () {
  const a = "Oftalmologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("of-vermelho", "Olho vermelho: triagem", "A pergunta principal é se há sinal de gravidade que exija o oftalmologista no mesmo dia.",
    ["Acuidade visual de cada olho, com correção", "Dor verdadeira (não só ardor), fotofobia e baixa de visão", "Padrão da vermelhidão: difusa (conjuntivite) ou em volta da córnea (ceratite, uveíte, glaucoma agudo)", "Pupila: tamanho, forma e reação; córnea com fluoresceína", "Uso de lente de contato, trauma, produto químico"],
    [["Sinais de gravidade", "Baixa de visão.", "Dor ocular moderada a intensa ou fotofobia.", "Vermelhidão concentrada em volta da córnea.", "Córnea opaca ou que cora com fluoresceína.", "Pupila irregular, em média midríase ou pouco reagente.", "Uso de lente de contato, trauma ou cirurgia ocular recente."],
     ["Conduta", "Qualquer sinal de gravidade: oftalmologista no mesmo dia.", "Sem sinais de gravidade: tratar como conjuntivite, blefarite ou olho seco, conforme o quadro."]],
    ["Não prescrever colírio de corticoide sem exame na lâmpada de fenda.", "Não dar colírio anestésico para o paciente levar para casa."]);

  C("of-conjuntivite", "Conjuntivite", "Olho vermelho difuso com secreção, sem dor verdadeira e sem baixa de visão.",
    ["Viral: secreção aquosa, começa em um olho e passa para o outro, gânglio pré-auricular, resfriado associado", "Bacteriana: secreção purulenta, pálpebras grudadas ao acordar", "Alérgica: prurido intenso nos dois olhos, com rinite", "Recém-nascido ou secreção purulenta muito abundante: pensar em gonococo e clamídia"],
    [["Viral", "Compressas frias e lágrima artificial.", "Dura de 1 a 3 semanas e é contagiosa: lavar as mãos, separar toalhas e afastar do trabalho ou da escola enquanto houver secreção."],
     ["Bacteriana", "Colírio de tobramicina 0,3% ou ciprofloxacino 0,3%, 1 gota a cada 4 a 6 h por 5 a 7 dias.", "Limpar a secreção com soro."],
     ["Alérgica", "Afastar o alérgeno e usar compressas frias.", "Colírio de olopatadina 0,1%, 1 gota a cada 12 h, ou cetotifeno.", "Lágrima artificial sem conservante."]],
    ["Usuário de lente de contato com olho vermelho: retirar a lente e encaminhar, pelo risco de ceratite.", "Conjuntivite gonocócica: ceftriaxona sistêmica e oftalmologista com urgência.", "Dor, fotofobia ou baixa de visão não fazem parte da conjuntivite simples."], ["ciprofloxacino", "ceftriaxona"]);

  C("of-hordeolo", "Hordéolo, calázio e blefarite", "Hordéolo: nódulo doloroso e agudo na pálpebra. Calázio: nódulo firme e indolor. Blefarite: inflamação crônica da borda das pálpebras.",
    ["Vermelhidão e inchaço de toda a pálpebra com febre: celulite", "Lesão que volta sempre no mesmo lugar ou com perda de cílios: afastar tumor"],
    [["Conduta", "Compressa morna por 10 minutos, 4 vezes ao dia, com massagem leve.", "Higiene da borda das pálpebras com xampu neutro diluído ou produto próprio, todos os dias.", "Hordéolo com secreção: pomada de antibiótico na borda da pálpebra por 7 dias.", "Calázio que não some em 4 a 6 semanas: encaminhar para drenagem ou infiltração.", "Blefarite com rosácea: doxiciclina 100 mg ao dia por 4 a 8 semanas."]],
    ["Não espremer.", "Celulite pré-septal: antibiótico oral e reavaliação em 24 a 48 h."], ["doxiciclina"]);

  C("of-celulite", "Celulite pré-septal e orbitária", "Inchaço e vermelhidão das pálpebras. A orbitária compromete o conteúdo da órbita e é grave.",
    ["Sinais de celulite orbitária: olho saltado, dor ao mexer os olhos, limitação dos movimentos, visão dupla, baixa de visão, defeito pupilar aferente", "Sinusite, trauma, picada ou infecção dentária como origem", "Tomografia de órbitas e seios da face com contraste se houver qualquer sinal orbitário"],
    [["Pré-septal", "Amoxicilina com clavulanato 875/125 mg a cada 12 h, ou cefalexina 500 mg a cada 6 h, por 7 a 10 dias.", "Reavaliar em 24 a 48 h."],
     ["Orbitária", "Internar. Ceftriaxona 2 g EV ao dia com oxacilina ou vancomicina; associar metronidazol se a origem for dentária ou sinusal crônica.", "Oftalmologista e otorrino; drenar abscesso subperiosteal quando indicado.", "Acompanhar acuidade, pupilas e movimentos oculares várias vezes ao dia."]],
    ["Criança pequena, febril, que não deixa examinar o olho: tratar como orbitária até a imagem.", "Diabético ou imunossuprimido com necrose no nariz ou no palato: mucormicose."], ["amoxclav", "cefalexina", "ceftriaxona", "oxacilina", "vancomicina", "metronidazol"]);

  C("of-abrasao", "Abrasão de córnea e corpo estranho", "Dor, lacrimejamento, fotofobia e sensação de areia depois de trauma leve.",
    ["Acuidade visual antes de qualquer procedimento", "Fluoresceína com luz azul: a área sem epitélio cora", "Everter a pálpebra superior: riscos verticais na córnea indicam corpo estranho no tarso", "Mecanismo de alta velocidade (esmeril, martelo em metal): afastar corpo estranho dentro do olho com tomografia"],
    [["Conduta", "Uma gota de anestésico para examinar.", "Corpo estranho superficial: remover com irrigação ou cotonete úmido; se estiver aderido, com agulha na lâmpada de fenda.", "Pomada ou colírio de antibiótico (tobramicina ou ciprofloxacino) 4 vezes ao dia até cicatrizar.", "Analgesia por via oral.", "Reavaliar em 24 h; a maioria fecha em 1 a 3 dias."]],
    ["Usuário de lente de contato: não ocluir e usar quinolona, por causa da Pseudomonas.", "Mancha branca na córnea: úlcera infecciosa, encaminhar no mesmo dia.", "Anel de ferrugem e lesão no eixo visual: oftalmologista."], ["ciprofloxacino"]);

  C("of-quimica", "Queimadura química ocular", "É a única situação em que o tratamento vem antes da medida da visão. Álcalis (cal, cimento, soda) são piores do que ácidos.",
    ["Qual produto e há quanto tempo", "pH do fundo de saco depois da irrigação", "Córnea opaca e limbo branco, sem vasos, indicam gravidade"],
    [["Passos", "Irrigar de imediato com soro fisiológico ou Ringer, 1 a 2 litros, por pelo menos 30 minutos.", "Anestésico tópico e afastador de pálpebras para facilitar.", "Everter as pálpebras e retirar partículas dos fundos de saco, principalmente cal.", "Medir o pH 5 minutos depois de parar; continuar até ficar entre 7,0 e 7,4.", "Só então medir a acuidade e corar com fluoresceína.", "Oftalmologista com urgência."]],
    ["Não tentar neutralizar o produto com outra substância.", "Qualquer água limpa serve se não houver soro: não atrasar a irrigação."]);

  C("of-glaucoma", "Glaucoma agudo de ângulo fechado", "Dor ocular intensa, visão embaçada com halos coloridos, cefaleia, náuseas e vômitos.",
    ["Olho vermelho, córnea turva, pupila em média midríase e fixa, olho duro à palpação", "Pressão intraocular, em geral acima de 40 mmHg", "Desencadeantes: ambiente escuro, colírios midriáticos, anticolinérgicos, topiramato"],
    [["Prescrição", "Decúbito dorsal e oftalmologista imediatamente.", "Acetazolamida 500 mg VO ou EV.", "Colírios: timolol 0,5%, brimonidina 0,2% e dorzolamida 2%, 1 gota de cada.", "Manitol 20%, 1 a 2 g/kg EV em 30 a 45 min, se a pressão não cair.", "Pilocarpina 2%, 1 gota depois que a pressão começar a cair.", "Analgésico e antiemético.", "Tratamento definitivo: iridotomia a laser nos dois olhos."]],
    ["Confunde com enxaqueca e abdome agudo por causa da cefaleia e dos vômitos: olhar o olho.", "Acetazolamida: evitar na alergia a sulfa e na anemia falciforme. Manitol: cautela em insuficiência cardíaca e renal."], ["metoclopramida", "ondansetrona"]);

  C("of-ceratite", "Ceratite infecciosa", "Dor, fotofobia, baixa de visão e mancha branca na córnea. O principal fator de risco é a lente de contato.",
    ["Fluoresceína: defeito do epitélio sobre o infiltrado", "Lesão em ramos (dendrítica): herpes simples", "Nível de pus na câmara anterior (hipópio)"],
    [["Conduta", "Suspender a lente de contato e guardar lente e estojo para cultura.", "Oftalmologista no mesmo dia para raspado e cultura.", "Bacteriana: colírio de quinolona de quarta geração (moxifloxacino) de hora em hora no início.", "Herpética epitelial: aciclovir pomada oftálmica 5 vezes ao dia, ou aciclovir oral 400 mg 5 vezes ao dia, por 7 a 10 dias."]],
    ["Corticoide tópico piora a ceratite herpética epitelial e a fúngica.", "Não ocluir.", "Trauma com vegetal: pensar em fungo."], ["aciclovir"]);

  C("of-uveite", "Uveíte anterior aguda", "Dor, fotofobia, vermelhidão em volta da córnea e visão embaçada, com pupila pequena ou irregular.",
    ["Diferenciar de conjuntivite: tem dor e fotofobia, sem secreção", "Lâmpada de fenda: células e flare na câmara anterior, precipitados na córnea", "Causas: espondiloartrites (HLA-B27), artrite idiopática juvenil, sarcoidose, sífilis, tuberculose, toxoplasmose, herpes"],
    [["Conduta", "Oftalmologista em até 24 h.", "Colírio de corticoide (prednisolona 1%) com frequência definida pelo exame.", "Colírio cicloplégico (ciclopentolato ou atropina) para a dor e para evitar aderências.", "Investigar doença sistêmica nos casos bilaterais, recorrentes ou granulomatosos."]],
    ["Olho vermelho e doloroso com hipópio depois de cirurgia ocular: endoftalmite, urgência.", "Em toda uveíte, pedir sorologia para sífilis."]);

  C("of-perda", "Perda visual súbita", "Indolor na maioria das causas vasculares e retinianas. O tempo define o prognóstico.",
    ["Um olho ou os dois; total ou em parte do campo; transitória ou mantida", "Acuidade, campo por confrontação, defeito pupilar aferente e fundo de olho", "Acima de 50 anos: perguntar por cefaleia, dor ao mastigar e dor no couro cabeludo; pedir VHS e PCR"],
    [["Principais causas", "Oclusão da artéria central da retina: perda súbita e total, retina pálida com mancha vermelho-cereja. Tratar como AVC: encaminhar de imediato e investigar a fonte de êmbolos.", "Oclusão de veia da retina: hemorragias difusas em chama de vela.", "Descolamento de retina: flashes, moscas volantes novas e cortina no campo visual. Cirurgia urgente.", "Hemorragia vítrea: diabético, com perda do reflexo vermelho.", "Neurite óptica: jovem, dor ao mexer o olho, perda da visão de cores.", "Arterite de células gigantes: prednisona 1 mg/kg (ou pulso de metilprednisolona se já houve perda visual) antes da biópsia.", "Amaurose fugaz: é um AIT; investigar carótidas e coração."]],
    ["Perda visual com cefaleia em idoso: corticoide imediato, sem esperar a biópsia.", "Flashes e moscas volantes de início recente: mapear a retina em 24 a 48 h."], ["prednisona", "aas"]);

  C("of-trauma", "Trauma ocular", "Contuso ou penetrante. A prioridade é reconhecer o globo aberto.",
    ["Sinais de globo aberto: pupila em gota, câmara anterior rasa, tecido escuro saindo pela ferida, hemorragia subconjuntival em 360 graus, olho mole", "Hifema: nível de sangue na câmara anterior", "Fratura de órbita: visão dupla ao olhar para cima, dormência na bochecha, enfisema", "Tomografia de órbitas sem contraste"],
    [["Globo aberto", "Não comprimir o olho, não medir a pressão e não pingar colírio.", "Protetor rígido sem encostar no olho (um copo plástico serve).", "Jejum, antiemético, analgesia e cabeceira elevada.", "Antibiótico EV e profilaxia do tétano.", "Oftalmologista para cirurgia."],
     ["Hifema", "Repouso com cabeceira a 30 a 45 graus e protetor ocular.", "Evitar AAS e anti-inflamatórios.", "Oftalmologista para medir a pressão e seguir todos os dias."]],
    ["Ressonância é contraindicada se houver suspeita de corpo estranho metálico.", "Olho saltado, tenso, com perda visual depois de trauma: hematoma retrobulbar; cantotomia lateral de urgência.", "Anemia falciforme com hifema: risco alto de aumento da pressão."], ["ondansetrona"]);

  C("of-seco", "Olho seco", "Ardor, sensação de areia, vermelhidão leve e visão que oscila e melhora ao piscar.",
    ["Uso de telas, ar-condicionado, lentes de contato", "Fármacos: anti-histamínicos, antidepressivos, isotretinoína, diuréticos", "Boca seca e dor articular: pensar em Sjögren", "Blefarite associada"],
    [["Conduta", "Lágrima artificial 4 a 6 vezes ao dia; sem conservante se usar mais de 4 vezes.", "Gel ou pomada lubrificante à noite.", "Pausas nas telas e piscar por completo; umidificar o ambiente.", "Tratar a blefarite com compressa morna e higiene das pálpebras.", "Sem melhora: oftalmologista para ciclosporina tópica ou oclusão dos pontos lacrimais."]],
    ["Colírios vasoconstritores não tratam e causam efeito rebote."]);

  C("of-diabetica", "Retinopatia diabética e hipertensiva: rastreio", "As duas são silenciosas até fases avançadas.",
    ["Diabetes tipo 2: fundo de olho no diagnóstico e depois todo ano", "Diabetes tipo 1: primeiro exame 5 anos depois do diagnóstico e depois todo ano", "Gestante com diabetes prévio: exame antes de engravidar ou no primeiro trimestre, com seguimento a cada trimestre", "Hipertensão: fundo de olho na avaliação de lesão de órgão-alvo"],
    [["Conduta", "Controle de glicemia, pressão e lipídios: é o que mais retarda a progressão.", "Não proliferativa leve: seguimento anual.", "Edema macular: injeção intravítrea de anti-VEGF.", "Proliferativa: fotocoagulação a laser de toda a retina, com ou sem anti-VEGF.", "Hemorragia vítrea ou descolamento por tração: vitrectomia."]],
    ["Queda rápida da glicemia pode piorar a retinopatia no início: avisar o oftalmologista ao intensificar o tratamento.", "Papiledema com pressão muito alta: emergência hipertensiva."]);

  C("of-estrabismo", "Ambliopia, estrabismo e teste do olhinho", "A visão se desenvolve até cerca de 7 anos. O que não for tratado nessa fase pode não se recuperar.",
    ["Teste do reflexo vermelho na maternidade e nas consultas dos 3 primeiros anos", "Reflexo ausente, branco ou diferente entre os olhos: oftalmologista com urgência", "Teste de Hirschberg e de cobertura para desvio", "Acuidade visual a partir de 3 a 4 anos"],
    [["Conduta", "Reflexo branco: afastar retinoblastoma, catarata congênita e retinopatia da prematuridade.", "Desvio constante em qualquer idade, ou intermitente depois dos 4 a 6 meses: encaminhar.", "Ambliopia: corrigir o grau com óculos e ocluir o olho bom, conforme o oftalmologista.", "Prematuro com menos de 32 semanas ou 1.500 g: mapear a retina entre 4 e 6 semanas de vida."]],
    ["Estrabismo de início súbito em criança maior ou adulto, com visão dupla: investigar causa neurológica.", "Não esperar a criança crescer para encaminhar."]);

  C("of-catarata", "Catarata e baixa visual progressiva", "Perda lenta e indolor da visão. As causas mais comuns são erro de refração, catarata, glaucoma, degeneração macular e retinopatia diabética.",
    ["Acuidade com o furo estenopeico: se melhora, é erro de refração", "Reflexo vermelho opaco: catarata", "Perda do campo periférico com visão central boa: glaucoma", "Distorção das linhas retas (tela de Amsler): doença da mácula"],
    [["Conduta", "Catarata que atrapalha as atividades: cirurgia com implante de lente.", "Glaucoma de ângulo aberto: colírios para baixar a pressão, em uso contínuo; acompanhar campo visual e nervo óptico.", "Degeneração macular úmida: anti-VEGF intravítreo, com urgência.", "Acima de 40 anos, ou antes se houver glaucoma na família: consulta com medida da pressão e exame do nervo óptico."]],
    ["Distorção ou mancha central de início recente: encaminhar em dias, não em meses.", "Corticoide por tempo prolongado, por qualquer via, causa catarata e glaucoma.", "Betabloqueador em colírio pode piorar asma e bradicardia."]);
})();

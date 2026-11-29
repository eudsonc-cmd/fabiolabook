// Módulo: Obstetrícia.
(function () {
  const a = "Obstetrícia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("ob-ectopica", "Gravidez ectópica", "Atraso menstrual, dor abdominal e sangramento, com beta-hCG positivo e útero vazio.",
    ["Instabilidade hemodinâmica e líquido livre: rota", "Ultrassom transvaginal; beta-hCG acima da zona discriminatória (cerca de 1.500 a 3.500 mUI/mL) sem saco no útero sugere ectópica", "Beta-hCG em 48 h: na gestação normal sobe pelo menos 50 a 66%"],
    [["Conduta", "Instável ou rota: cirurgia imediata (salpingectomia).", "Expectante: estável, beta-hCG baixo e caindo (abaixo de 1.000 a 2.000), sem embrião vivo.", "Metotrexato 50 mg/m² IM dose única: estável, beta-hCG até 5.000, massa abaixo de 3,5 cm, sem batimento cardíaco, com seguimento garantido. Dosar beta-hCG nos dias 4 e 7: deve cair 15%.", "Cirurgia: batimento presente, beta-hCG alto, massa grande, contraindicação ao metotrexato.", "Imunoglobulina anti-D se Rh negativo."]],
    ["Durante o metotrexato: sem álcool, ácido fólico, anti-inflamatórios e relações; evitar gestar por 3 meses.", "Dor que piora depois do metotrexato: pensar em rotura."], ["imunoantid"]);

  C("ob-abortamento", "Abortamento", "Perda da gestação antes de 20 a 22 semanas ou com feto abaixo de 500 g.",
    ["Ameaça: sangramento com colo fechado e embrião vivo", "Inevitável: colo aberto", "Incompleto: restos no útero; completo: útero vazio e colo fechado", "Retido: embrião sem batimento", "Infectado: febre, dor e secreção fétida"],
    [["Conduta", "Ameaça: repouso relativo, analgesia e seguimento.", "Incompleto ou retido até 12 semanas: aspiração manual intrauterina, ou misoprostol 800 mcg vaginal (retido) ou 400 a 600 mcg sublingual (incompleto).", "Acima de 12 semanas: misoprostol para expulsão e depois esvaziamento se necessário.", "Infectado: clindamicina com gentamicina EV e esvaziamento uterino depois de iniciar o antibiótico.", "Imunoglobulina anti-D se Rh negativo.", "Oferecer contracepção."]],
    ["Aborto previsto em lei: risco de vida da gestante, estupro e anencefalia. Não exige boletim de ocorrência.", "Atender sem julgamento e com sigilo."], ["misoprostol", "clindamicina", "gentamicina", "imunoantid"]);

  C("ob-mola", "Doença trofoblástica gestacional", "Mola hidatiforme: sangramento, útero maior que a idade gestacional, hiperêmese e beta-hCG muito alto.",
    ["Ultrassom com aspecto em flocos de neve", "Beta-hCG quantitativo, TSH, radiografia de tórax"],
    [["Conduta", "Esvaziamento por vácuo-aspiração e anatomopatológico.", "Beta-hCG semanal até 3 resultados negativos, depois mensal por 3 a 6 meses.", "Contracepção hormonal durante o seguimento.", "Platô ou aumento do beta-hCG: neoplasia trofoblástica, quimioterapia."]],
    ["Pré-eclâmpsia antes de 20 semanas: pensar em mola."]);

  C("ob-hiperemese", "Náuseas, vômitos e hiperêmese gravídica", "Hiperêmese: vômitos persistentes com perda de mais de 5% do peso, cetonúria e distúrbios hidroeletrolíticos.",
    ["Peso, desidratação, cetonúria, sódio, potássio e função hepática", "TSH", "Ultrassom: gestação múltipla ou mola"],
    [["Leve", "Refeições pequenas e frequentes, evitar gatilhos.", "Doxilamina com piridoxina; gengibre.", "Ondansetrona, metoclopramida ou dimenidrinato."],
     ["Hiperêmese", "Internar, hidratar com soro e repor potássio.", "Tiamina 100 mg antes da glicose.", "Antiemético EV.", "Casos refratários: metilprednisolona."]],
    ["Vômitos começando depois de 10 semanas, com dor ou febre: procurar outra causa.", "Sem tiamina, risco de encefalopatia de Wernicke."], ["ondansetrona", "metoclopramida", "tiamina"]);

  C("ob-dmg", "Diabetes mellitus gestacional", "Rastreio universal no Brasil: glicemia de jejum na primeira consulta e TOTG 75 g entre 24 e 28 semanas.",
    ["Jejum na primeira consulta: 92 a 125 mg/dL é diabetes gestacional; 126 ou mais é diabetes prévio", "TOTG: jejum 92 ou mais, 1 h 180 ou mais, 2 h 153 ou mais (basta um valor)"],
    [["Conduta", "Dieta e atividade física; glicemia capilar 4 vezes ao dia.", "Metas: jejum abaixo de 95, 1 h depois da refeição abaixo de 140, 2 h abaixo de 120.", "Fora da meta em 1 a 2 semanas: insulina NPH, com ou sem regular.", "Metformina é alternativa quando a insulina não é viável.", "Parto até 39 a 40 semanas nas bem controladas; antes se descontrole.", "TOTG 75 g de 6 a 12 semanas depois do parto."]],
    ["Feto grande, polidrâmnio e hipoglicemia neonatal são as complicações frequentes.", "Risco futuro de diabetes tipo 2: rastrear a cada 1 a 3 anos."], ["insulinanph", "insulinaregular", "metformina"]);

  C("ob-hipertensao", "Síndromes hipertensivas na gestação", "Hipertensão crônica, gestacional, pré-eclâmpsia e pré-eclâmpsia sobreposta.",
    ["Pressão de 140/90 ou mais em duas medidas", "Proteinúria (relação proteína/creatinina de 0,3 ou mais) ou lesão de órgão: plaquetas, creatinina, transaminases, sintomas", "Antes de 20 semanas é crônica; depois, gestacional ou pré-eclâmpsia"],
    [["Prevenção", "Alto risco: AAS 100 a 150 mg à noite de 12 a 36 semanas; cálcio elementar 1.000 mg/dia para todas as gestantes, da 12ª semana até o parto (Ministério da Saúde, 2024)."],
     ["Tratamento ambulatorial", "Meta abaixo de 140/90 (hipertensão crônica e gestacional).", "Metildopa 250 a 750 mg a cada 8 h; nifedipino de liberação lenta 20 a 60 mg a cada 12 h; ou anlodipino.", "Pré-eclâmpsia sem gravidade: parto com 37 semanas."],
     ["Crise hipertensiva (160/110)", "Hidralazina 5 mg EV a cada 20 min ou nifedipino 10 mg VO a cada 20 a 30 min.", "Sulfato de magnésio para prevenir eclâmpsia.", "Ver a conduta de pré-eclâmpsia grave."]],
    ["Inibidores da ECA, BRA e atenolol são contraindicados na gestação.", "Pré-eclâmpsia pode aparecer até 6 semanas depois do parto."], ["aas", "metildopa", "nifedipino", "hidralazina", "sulfatomagnesio"]);

  C("ob-terceiro", "Sangramento na segunda metade da gestação", "Placenta prévia, descolamento prematuro de placenta, rotura uterina e vasa prévia.",
    ["Dor, tônus uterino, batimentos fetais, estabilidade da mãe", "Não fazer toque vaginal antes do ultrassom se houver suspeita de placenta prévia"],
    [["Diagnósticos", "Placenta prévia: sangramento indolor, vermelho vivo, recorrente; útero mole. Cesárea programada com 36 a 37 semanas.", "Descolamento: dor súbita, útero duro (hipertonia), sangue escuro, sofrimento fetal, associado a hipertensão e cocaína. Parto pela via mais rápida; amniotomia se parto vaginal iminente.", "Rotura uterina: dor súbita com parada das contrações, partes fetais palpáveis, cesárea prévia. Laparotomia imediata.", "Vasa prévia: sangramento na rotura da bolsa com sofrimento fetal agudo."]],
    ["Descolamento grave: risco de coagulação intravascular disseminada; colher fibrinogênio.", "Rh negativo: imunoglobulina anti-D."], ["imunoantid"]);

  C("ob-rpmo", "Rotura prematura das membranas ovulares", "Perda de líquido antes do trabalho de parto.",
    ["Especular: líquido saindo pelo colo; testes de pH ou de proteínas", "Idade gestacional, sinais de infecção (febre, taquicardia materna e fetal, útero doloroso, secreção fétida)", "Evitar toque vaginal"],
    [["Conduta", "37 semanas ou mais: indução do parto ou conduta expectante por até 24 h.", "34 a 37 semanas: parto (pode-se considerar expectante até 37 semanas).", "24 a 34 semanas: internar, corticoide (betametasona 12 mg IM, 2 doses com 24 h), antibiótico (ampicilina com azitromicina) e parto com 34 semanas.", "Abaixo de 32 semanas com parto iminente: sulfato de magnésio para neuroproteção.", "Infecção (corioamnionite): antibiótico e parto, qualquer que seja a idade gestacional."]],
    ["Profilaxia para estreptococo do grupo B conforme cultura ou fatores de risco."], ["betametasona", "azitromicina", "sulfatomagnesio"]);

  C("ob-parto", "Assistência ao parto e partograma", "Fases do trabalho de parto e o que observar em cada uma.",
    ["Fase ativa: a partir de 6 cm (OMS)", "Partograma: linha de alerta e linha de ação", "Ausculta fetal intermitente: a cada 30 min na fase ativa e a cada 5 min no período expulsivo"],
    [["Condutas", "Liberdade de posição, dieta leve, acompanhante e métodos não farmacológicos para dor.", "Analgesia de parto quando a mulher pedir.", "Amniotomia e ocitocina só quando houver parada ou demora da dilatação.", "Período expulsivo prolongado: até 3 h em primíparas e 2 h em multíparas (mais 1 h com analgesia).", "Episiotomia só seletiva.", "Ocitocina 10 UI IM depois do nascimento para prevenir hemorragia."]],
    ["Parada secundária da dilatação ou da descida: avaliar desproporção.", "Bradicardia fetal mantida: medidas de reanimação intrauterina e parto rápido."], ["ocitocina"]);

  C("ob-cardiotoco", "Vitalidade fetal e cardiotocografia", "Avaliação do bem-estar fetal antes e durante o parto.",
    ["Linha de base normal: 110 a 160 bpm; variabilidade de 6 a 25 bpm", "Acelerações e desacelerações: precoce (espelho da contração), tardia (depois do pico), variável (forma de V)"],
    [["Categorias", "Categoria I: normal; manter conduta.", "Categoria II: indeterminado; reanimação intrauterina e reavaliação.", "Categoria III: variabilidade ausente com desacelerações tardias ou variáveis recorrentes, ou bradicardia, ou padrão sinusoidal; parto imediato se não reverter."],
     ["Reanimação intrauterina", "Decúbito lateral esquerdo.", "Suspender a ocitocina.", "Hidratação EV e corrigir hipotensão.", "Tocolítico se houver taquissistolia."]],
    ["Padrão sinusoidal: anemia fetal grave (isoimunização, hemorragia feto-materna).", "Perfil biofísico e Doppler na gestação de risco."]);

  C("ob-isoimun", "Isoimunização Rh", "Mãe Rh negativo com feto Rh positivo pode formar anticorpos que causam anemia fetal na próxima gestação.",
    ["Tipagem e Coombs indireto na primeira consulta", "Coombs indireto negativo: repetir com 28 semanas", "Coombs indireto positivo: título; a partir de 1:16, Doppler da artéria cerebral média"],
    [["Prevenção", "Imunoglobulina anti-D 300 mcg IM com 28 semanas.", "Até 72 h depois do parto se o bebê for Rh positivo.", "Depois de abortamento, ectópica, mola, amniocentese, trauma e sangramento."],
     ["Já sensibilizada", "Doppler da artéria cerebral média seriado.", "Velocidade alta (acima de 1,5 múltiplo da mediana): cordocentese e transfusão intrauterina."]],
    ["Coombs indireto positivo: não adianta mais dar imunoglobulina."], ["imunoantid"]);

  C("ob-infecpre", "Infecções no pré-natal", "Sífilis, HIV, hepatite B, toxoplasmose, infecção urinária e estreptococo do grupo B.",
    ["Testes rápidos de sífilis, HIV e hepatites no 1º e no 3º trimestre e no parto", "Toxoplasmose: IgG e IgM no início; repetir se suscetível", "Urocultura na primeira consulta"],
    [["Condutas", "Sífilis: penicilina benzatina conforme o estágio; tratar parceria; VDRL mensal.", "HIV: terapia antirretroviral desde o diagnóstico; carga viral; via de parto conforme a carga viral perto de 34 semanas; zidovudina no parto se a carga for detectável ou desconhecida.", "Toxoplasmose aguda: espiramicina 1 g a cada 8 h; infecção fetal confirmada, sulfadiazina, pirimetamina e ácido folínico depois de 18 semanas.", "Bacteriúria assintomática: tratar e repetir a urocultura (ver infecção urinária).", "Hepatite B com carga viral alta: tenofovir no 3º trimestre; bebê recebe vacina e imunoglobulina nas primeiras 12 h."]],
    ["Gestante suscetível à toxoplasmose: não comer carne crua e lavar bem as verduras."], ["benzatina", "cefalexina", "nitrofurantoina", "fosfomicina"]);

  C("ob-puerperio", "Puerpério e complicações", "Período até 6 semanas depois do parto.",
    ["Sangramento, útero, febre, mamas, ferida, humor, pressão", "Rastrear depressão pós-parto (escala de Edimburgo)"],
    [["Condutas", "Infecção puerperal (endometrite): febre, útero doloroso e lóquios fétidos; clindamicina com gentamicina EV até 48 h sem febre.", "Ingurgitamento: esvaziar a mama com frequência e compressa fria.", "Depressão pós-parto: psicoterapia; sertralina é compatível com a amamentação.", "Psicose puerperal: emergência, risco de suicídio e infanticídio.", "Contracepção: DIU ou implante logo depois do parto; progestagênio isolado na amamentação."]],
    ["Pré-eclâmpsia e trombose podem aparecer no puerpério.", "Estrogênio só depois de 6 semanas se amamenta."], ["clindamicina", "gentamicina", "sertralina"]);

  C("ob-induzir", "Indução do parto", "Indicada quando os riscos de continuar a gestação superam os do parto.",
    ["Índice de Bishop: 6 ou menos indica colo desfavorável", "Contraindicações: placenta prévia, apresentação anômala, cicatriz uterina corporal, herpes ativo"],
    [["Métodos", "Colo desfavorável: misoprostol 25 mcg vaginal a cada 6 h, ou sonda de Foley.", "Colo favorável: ocitocina em bomba, iniciando com dose baixa e aumentando a cada 30 min.", "Pós-datismo: oferecer indução a partir de 41 semanas."]],
    ["Cesárea prévia: misoprostol contraindicado (risco de rotura); usar sonda ou ocitocina com cautela.", "Taquissistolia: suspender a ocitocina."], ["misoprostol", "ocitocina"]);
})();

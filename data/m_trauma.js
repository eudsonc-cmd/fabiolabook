// Módulo: Trauma.
(function () {
  const a = "Trauma";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("tr-atls", "Atendimento inicial ao politraumatizado (ATLS)", "Sequência XABCDE: tratar o que mata primeiro.",
    ["Avaliação primária com tratamento simultâneo", "FAST e radiografias de tórax e bacia na sala de trauma", "Avaliação secundária da cabeça aos pés depois de estabilizar"],
    [["XABCDE", "X: controlar hemorragia externa grave (compressão, torniquete).", "A: via aérea com proteção da coluna cervical; intubar se Glasgow 8 ou menos.", "B: ventilação; tratar pneumotórax hipertensivo, aberto e hemotórax maciço.", "C: dois acessos calibrosos, cristaloide até 1 L, sangue precoce na proporção 1:1:1, ácido tranexâmico 1 g EV em até 3 h e depois 1 g em 8 h.", "D: Glasgow, pupilas e déficits.", "E: expor e prevenir hipotermia."]],
    ["Hipotensão no trauma é hemorragia até prova em contrário.", "Hipotensão permissiva (PAS 80 a 90) até controlar o sangramento, exceto no trauma craniano."], ["tranexamico"]);

  C("tr-torax", "Trauma torácico", "Lesões que ameaçam a vida e precisam de ação imediata.",
    ["Pneumotórax hipertensivo, aberto, hemotórax maciço, tórax instável e tamponamento cardíaco", "FAST estendido (E-FAST)"],
    [["Condutas", "Pneumotórax hipertensivo: descompressão com agulha e dreno.", "Pneumotórax aberto: curativo de três pontas e dreno.", "Hemotórax maciço (acima de 1.500 mL na drenagem ou 200 mL/h por 2 a 4 h): toracotomia.", "Tamponamento (tríade de Beck: hipotensão, turgência jugular e abafamento de bulhas): pericardiocentese como ponte e cirurgia.", "Tórax instável: analgesia, oxigênio e ventilação se necessário."]],
    ["Fratura das costelas superiores ou do esterno: alta energia, pensar em lesão de grandes vasos.", "Alargamento do mediastino: angiotomografia para lesão de aorta."]);

  C("tr-abdome", "Trauma abdominal", "Contuso ou penetrante. A decisão principal é laparotomia ou não.",
    ["FAST para líquido livre no instável", "Tomografia com contraste no estável", "Lesões mais frequentes: baço (contuso), fígado, intestino delgado (penetrante)"],
    [["Conduta", "Instável com FAST positivo: laparotomia.", "Arma de fogo no abdome: laparotomia na maioria.", "Arma branca estável: exploração local, exames seriados ou tomografia.", "Lesão de baço ou fígado estável: tratamento não operatório com vigilância e embolização se necessário."]],
    ["Marca do cinto de segurança: pensar em lesão de intestino e fratura de Chance."]);

  C("tr-raqui", "Trauma raquimedular", "Proteger a coluna até afastar a lesão.",
    ["Critérios NEXUS ou regra canadense para decidir imagem cervical", "Choque neurogênico: hipotensão com bradicardia", "Nível sensitivo e motor"],
    [["Conduta", "Restrição de movimento da coluna.", "Manter PAM de 85 a 90 mmHg por 7 dias.", "Choque neurogênico: volume, vasopressor e atropina se bradicardia.", "Sonda vesical.", "Corticoide em dose alta não é recomendado de rotina."]],
    ["Hipotensão em trauma raquimedular só é atribuída à medula depois de afastar hemorragia."], ["atropina"]);

  C("tr-pelve", "Fratura de pelve", "Pode causar sangramento maciço.",
    ["Instabilidade na compressão (fazer uma vez só)", "Radiografia de bacia na sala de trauma", "Sangue no meato uretral: não sondar sem uretrografia"],
    [["Conduta", "Cinta pélvica ou lençol na altura dos trocânteres.", "Instável: transfusão, ácido tranexâmico, angioembolização ou tamponamento pré-peritoneal.", "Fixação externa."]],
    ["Fratura em livro aberto: sangramento venoso do plexo pré-sacral."], ["tranexamico"]);

  C("tr-idoso", "Trauma no idoso e na gestante", "Fisiologia diferente muda a avaliação.",
    ["Idoso: betabloqueador mascara taquicardia; anticoagulantes aumentam sangramento", "Gestante: volume maior esconde hemorragia; compressão da veia cava em decúbito dorsal a partir de 20 semanas"],
    [["Idoso", "Limiar baixo para tomografia de crânio.", "Reverter anticoagulação se houver sangramento.", "Queda da própria altura: procurar a causa."],
     ["Gestante", "Deslocar o útero para a esquerda.", "Avaliar mãe primeiro: o melhor para o feto é reanimar a mãe.", "Cardiotocografia por pelo menos 4 a 6 h depois de 20 semanas.", "Imunoglobulina anti-D se Rh negativo.", "Parada cardíaca: cesárea perimortem em 4 a 5 minutos se útero acima da cicatriz umbilical."]],
    ["Descolamento de placenta pode aparecer até 24 h depois de trauma leve."], ["imunoantid"]);

  C("tr-afogamento", "Afogamento", "Hipóxia é o problema central.",
    ["Classificação de Szpilman (graus 1 a 6)", "Trauma cervical só se mergulho ou mecanismo sugestivo"],
    [["Conduta", "Começar com 5 ventilações; em parada, sequência A-B-C.", "Oxigênio e CPAP se necessário; intubar se grave.", "Observar por 6 a 8 h os casos leves (risco de piora respiratória tardia).", "Não fazer manobra de Heimlich para tirar água."]],
    ["Hipotermia: não considerar morto até reaquecer."]);

  C("tr-choque", "Choque elétrico e por raio", "Lesão interna maior do que a da pele.",
    ["ECG; CPK e mioglobina; urina", "Lesões de entrada e saída", "Alta tensão (mais de 1.000 V): internar"],
    [["Conduta", "Monitorizar com ECG por 24 h se alta tensão, perda de consciência, ECG alterado ou arritmia.", "Hidratação para débito urinário de 1 a 1,5 mL/kg/h se houver mioglobinúria.", "Avaliar síndrome compartimental."]],
    ["Baixa tensão, sem sintomas e ECG normal: pode ter alta."]);

  C("tr-mordida", "Acidentes por animais peçonhentos", "Serpentes, escorpiões e aranhas. Soro conforme gravidade.",
    ["Identificar o animal se possível", "Coagulação (tempo de coagulação), CPK, função renal"],
    [["Serpentes", "Bothrops (jararaca): dor e edema local, sangramento; soro antibotrópico.", "Crotalus (cascavel): pouco local, fácies miastênica, urina escura; soro anticrotálico e hidratação.", "Lachesis (surucucu): como botrópico com sintomas vagais.", "Micrurus (coral): paralisia; soro antielapídico."],
     ["Escorpião", "Dor local intensa: analgesia e lidocaína local.", "Criança com vômitos, sudorese ou taquicardia: soro antiescorpiônico e UTI."],
     ["Aranhas", "Loxosceles (marrom): lesão necrótica e hemólise; soro e corticoide.", "Phoneutria (armadeira): dor intensa; analgesia, soro em casos graves."]],
    ["Não fazer torniquete, sucção ou incisão.", "Notificar todos os acidentes."], ["dipirona"]);
})();

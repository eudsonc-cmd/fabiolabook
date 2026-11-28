// Módulo: Cirurgia geral.
(function () {
  const a = "Cirurgia geral";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("cg-obstrucao", "Obstrução intestinal", "Dor em cólica, distensão, vômitos e parada de eliminação de gases e fezes.",
    ["Causas: bridas (cirurgia prévia), hérnias encarceradas, tumores, volvo, fecaloma", "Radiografia: alças distendidas com níveis hidroaéreos; tomografia define causa e sofrimento", "Sinais de estrangulamento: febre, taquicardia, dor contínua, peritonite, leucocitose, lactato alto"],
    [["Conduta", "Jejum, sonda nasogástrica aberta, hidratação EV e correção de eletrólitos.", "Sonda vesical e controle de diurese.", "Bridas sem sofrimento: tratamento conservador por até 48 a 72 h; contraste hidrossolúvel ajuda a prever resolução.", "Sinais de sofrimento, hérnia encarcerada ou falha do conservador: cirurgia.", "Volvo de sigmoide sem sofrimento: descompressão por colonoscopia."]],
    ["Abdome sem cirurgia prévia com obstrução: pensar em hérnia e tumor, em geral cirúrgico.", "Idoso com obstrução do cólon: câncer colorretal."]);

  C("cg-hernia", "Hérnias da parede abdominal", "Inguinal, femoral, umbilical e incisional.",
    ["Redutível, encarcerada (não volta) ou estrangulada (dor, hiperemia, sinais sistêmicos)", "Femoral: abaixo do ligamento inguinal, mais comum em mulheres idosas, alto risco de estrangular"],
    [["Conduta", "Inguinal com sintomas: cirurgia eletiva (Lichtenstein ou videolaparoscopia).", "Inguinal sem sintomas no homem: pode ser observada.", "Femoral: sempre operar.", "Encarcerada recente sem sinais de sofrimento: tentar redução manual com analgesia.", "Estrangulada: cirurgia de urgência.", "Umbilical na criança: fecha sozinha até 4 a 5 anos na maioria."]],
    ["Não forçar redução de hérnia com sinais de sofrimento.", "Hérnia inguinal no prematuro: operar cedo pelo risco de encarcerar."]);

  C("cg-diverticulite", "Diverticulite aguda", "Dor na fossa ilíaca esquerda, febre e leucocitose em adulto acima de 40 anos.",
    ["Tomografia com contraste: confirma e classifica (Hinchey)", "Hinchey I: abscesso pericólico; II: abscesso pélvico; III: peritonite purulenta; IV: peritonite fecal"],
    [["Conduta", "Não complicada e bom estado: tratamento ambulatorial com dieta líquida; antibiótico só se comorbidade ou sinais sistêmicos (amoxicilina com clavulanato, ou ciprofloxacino com metronidazol).", "Abscesso maior que 4 cm: drenagem percutânea e antibiótico EV.", "Peritonite: cirurgia (Hartmann ou ressecção com anastomose).", "Colonoscopia 6 a 8 semanas depois para afastar câncer."]],
    ["Imunossuprimido: evolução grave com poucos sinais.", "Pneumatúria ou fezes na urina: fístula colovesical."], ["amoxclav", "ciprofloxacino", "metronidazol"]);

  C("cg-isquemia", "Isquemia mesentérica aguda", "Dor abdominal intensa desproporcional ao exame, em idoso com fibrilação atrial ou aterosclerose.",
    ["Lactato alto, acidose, leucocitose", "Angiotomografia: exame de escolha", "Causas: embolia (fibrilação atrial), trombose (aterosclerose), venosa, não oclusiva (choque, vasopressores)"],
    [["Conduta", "Hidratação, heparina plena e antibiótico de amplo espectro.", "Laparotomia: revascularização e ressecção de alça necrótica.", "Revisão programada em 24 a 48 h (second look).", "Não oclusiva: tratar a causa e vasodilatador intra-arterial."]],
    ["O exame do abdome pode ser pobre no início: a dor desproporcional é a pista.", "Mortalidade alta: o tempo até a cirurgia muda o prognóstico."], ["heparina"]);

  C("cg-perfura", "Úlcera péptica perfurada", "Dor súbita e intensa em epigástrio, abdome em tábua.",
    ["Radiografia de tórax em pé: ar sob o diafragma", "Tomografia se houver dúvida", "Uso de anti-inflamatórios, tabagismo, H. pylori"],
    [["Conduta", "Jejum, sonda nasogástrica, hidratação e antibiótico.", "Inibidor de bomba EV.", "Cirurgia: rafia com epiploplastia (patch de Graham).", "Depois: tratar H. pylori e suspender anti-inflamatórios."]],
    ["Úlcera gástrica: biópsia das bordas para afastar câncer."], ["pantoprazol", "omeprazol"]);

  C("cg-hdb", "Hemorragia digestiva baixa", "Sangramento abaixo do ângulo de Treitz. Causas mais comuns: doença diverticular, angiodisplasia, câncer, colite e doença hemorroidária.",
    ["Estabilidade, hemoglobina, coagulação, uso de anticoagulantes", "Sangramento volumoso com instabilidade: afastar hemorragia alta (sonda ou endoscopia)"],
    [["Conduta", "Dois acessos calibrosos, cristaloide e transfusão se hemoglobina abaixo de 7 (abaixo de 8 se coronariopata).", "Colonoscopia depois de preparo, em até 24 h.", "Instável ou sem achado: angiotomografia e embolização.", "Sangramento persistente sem localização: cirurgia."]],
    ["Sangramento maciço com instabilidade: até 15% é de origem alta."], ["tranexamico"]);

  C("cg-icterobs", "Icterícia obstrutiva", "Icterícia com colúria, acolia e prurido. Causas: coledocolitíase, tumor de cabeça de pâncreas, colangiocarcinoma.",
    ["Bilirrubina direta, fosfatase alcalina e gama-GT altas", "Ultrassom: dilatação das vias biliares", "Icterícia indolor com vesícula palpável (Courvoisier): tumor periampular", "Colangiorressonância ou tomografia para definir"],
    [["Conduta", "Coledocolitíase: CPRE com papilotomia e depois colecistectomia.", "Colangite: antibiótico e drenagem da via biliar em até 24 a 48 h.", "Tumor ressecável de cabeça de pâncreas: duodenopancreatectomia.", "Irressecável: prótese biliar por CPRE."]],
    ["Tríade de Charcot (febre, icterícia, dor) e pêntade de Reynolds (mais confusão e choque): colangite grave."], ["piptazo", "ceftriaxona", "metronidazol"]);

  C("cg-preop", "Avaliação pré-operatória", "Estimar o risco e preparar o paciente para cirurgia não cardíaca.",
    ["Capacidade funcional: sobe 2 andares sem parar (4 METs)?", "Índice de risco cardíaco revisado (Lee) e classificação ASA", "Exames só conforme idade, doenças e porte da cirurgia"],
    [["Remédios", "Manter: betabloqueador, estatina, anti-hipertensivos (avaliar suspender IECA/BRA no dia).", "AAS: manter na maioria, suspender em neurocirurgia e cirurgia de próstata.", "Clopidogrel: suspender 5 dias antes; prasugrel 7 dias.", "Varfarina: suspender 5 dias antes; ponte com heparina só se risco trombótico alto.", "Anticoagulantes diretos: 24 a 48 h antes conforme a função renal e o risco de sangramento.", "Metformina: suspender no dia; inibidores de SGLT2: 3 dias antes.", "Insulina: reduzir a basal para 70 a 80% na noite anterior."]],
    ["Stent recente: não suspender a dupla antiagregação sem falar com o cardiologista.", "Jejum: 2 h para líquidos claros e 6 a 8 h para sólidos."], ["aas", "clopidogrel", "varfarina", "metformina", "dapagliflozina"]);

  C("cg-posop", "Complicações pós-operatórias", "Febre, infecção de ferida, deiscência, íleo e fístula.",
    ["Febre pelo tempo: 1 a 2 dias (atelectasia, reação inflamatória), 3 a 5 (infecção urinária, pneumonia, flebite), 5 a 7 (infecção de ferida, abscesso, fístula), depois de 7 (trombose)", "Exame da ferida, do abdome, das panturrilhas e dos acessos"],
    [["Condutas", "Infecção superficial: abrir pontos, drenar e curativo; antibiótico se celulite ou sinais sistêmicos.", "Deiscência de aponeurose (saída de líquido serossanguinolento): cobrir com compressa úmida e levar ao centro cirúrgico.", "Íleo: corrigir potássio e magnésio, mobilizar e reduzir opioides.", "Fístula: controlar o débito, proteger a pele e nutrir; a maioria fecha sem cirurgia."]],
    ["Taquicardia sem causa no pós-operatório: pensar em embolia, fístula e sangramento."], ["enoxaparina"]);

  C("cg-nutricao", "Nutrição no paciente cirúrgico", "Desnutrição aumenta complicações. Rastrear em todos.",
    ["NRS 2002 ou avaliação subjetiva global", "Perda de peso, ingestão, albumina"],
    [["Conduta", "Desnutrição grave antes de cirurgia eletiva: nutrição por 7 a 14 dias.", "Abreviação do jejum e realimentação precoce (protocolo ACERTO ou ERAS).", "Preferir via enteral sempre que o intestino funcionar.", "Parenteral se a enteral não for possível ou suficiente por 5 a 7 dias."]],
    ["Síndrome de realimentação: fósforo, potássio e magnésio caem nos primeiros dias; começar devagar e dar tiamina."], ["tiamina"]);
})();

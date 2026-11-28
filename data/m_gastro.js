// Módulo: Gastroenterologia e hepatologia.
(function () {
  const a = "Gastroenterologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("ga-cirrose", "Cirrose hepática e descompensações", "Ascite, hemorragia varicosa, encefalopatia e peritonite bacteriana espontânea.",
    ["Child-Pugh e MELD", "Causa: álcool, hepatites B e C, esteatose metabólica, autoimune", "Endoscopia para varizes; ultrassom e alfafetoproteína a cada 6 meses (carcinoma hepatocelular)"],
    [["Ascite", "Dieta com 2 g de sódio.", "Espironolactona 100 mg com furosemida 40 mg, mantendo a proporção.", "Paracentese de alívio; acima de 5 L, albumina 6 a 8 g por litro retirado."],
     ["Peritonite bacteriana espontânea", "Polimorfonucleares no líquido de 250/mm³ ou mais.", "Ceftriaxona 2 g ao dia por 5 a 7 dias.", "Albumina 1,5 g/kg no dia 1 e 1 g/kg no dia 3.", "Profilaxia secundária com norfloxacino ou ciprofloxacino."],
     ["Encefalopatia", "Procurar o fator desencadeante: infecção, sangramento, constipação, distúrbio eletrolítico, sedativos.", "Lactulose 20 a 30 mL a cada 6 a 8 h até 2 a 3 evacuações pastosas ao dia.", "Rifaximina na recorrência."],
     ["Varizes", "Profilaxia primária: propranolol ou carvedilol, ou ligadura elástica.", "Sangramento: ver hemorragia digestiva alta (terlipressina, ceftriaxona e ligadura)."]],
    ["Evitar anti-inflamatórios, aminoglicosídeos e benzodiazepínicos.", "Síndrome hepatorrenal: suspender diuréticos, albumina e terlipressina."], ["espironolactona", "furosemida", "ceftriaxona", "lactulose", "propranolol"]);

  C("ga-hepatites", "Hepatites virais", "A, B, C, D e E. Testes rápidos para B e C na atenção primária.",
    ["Hepatite B: HBsAg (infecção), anti-HBc (contato), anti-HBs (imunidade), HBeAg e carga viral", "Hepatite C: anti-HCV e carga viral para confirmar", "Função hepática, plaquetas e elastografia para fibrose"],
    [["Condutas", "Hepatite A: suporte; vacina para contactantes suscetíveis.", "Hepatite B aguda: suporte; antiviral se grave.", "Hepatite B crônica: tenofovir ou entecavir conforme carga viral, ALT e fibrose.", "Hepatite C: antivirais de ação direta (sofosbuvir com velpatasvir ou daclatasvir) por 12 semanas; cura acima de 95%.", "Notificar todas."]],
    ["Antes de imunossupressão ou quimioterapia: rastrear hepatite B (risco de reativação).", "Vacinar contra hepatite A e B os pacientes com hepatopatia crônica."]);

  C("ga-dii", "Doença inflamatória intestinal", "Doença de Crohn e retocolite ulcerativa.",
    ["Retocolite: diarreia com sangue, contínua a partir do reto", "Crohn: dor, diarreia, perda de peso, fístulas, qualquer parte do tubo digestivo, lesões salteadas", "Colonoscopia com biópsias, calprotectina fecal", "Manifestações extraintestinais: articulações, olhos, pele, colangite esclerosante"],
    [["Retocolite", "Leve a moderada: mesalazina oral e retal.", "Moderada a grave: prednisona 40 mg ao dia com redução.", "Manutenção: mesalazina, azatioprina ou biológico.", "Grave (critérios de Truelove-Witts): internar, hidrocortisona EV; sem resposta em 3 a 5 dias, infliximabe ou ciclosporina, ou colectomia."],
     ["Crohn", "Budesonida na doença ileal leve.", "Moderada a grave: corticoide para indução e azatioprina ou biológico (anti-TNF) na manutenção.", "Parar de fumar."]],
    ["Antes de biológico: rastrear tuberculose latente e hepatite B.", "Megacólon tóxico: cirurgia se não melhorar em 24 a 72 h."], ["prednisona", "hidrocortisona"]);

  C("ga-diarreiacr", "Diarreia crônica", "Mais de 4 semanas.",
    ["Inflamatória (sangue, febre), osmótica (melhora com jejum), secretora (persiste em jejum), disabsortiva (esteatorreia)", "Hemograma, PCR, TSH, sorologia para doença celíaca (antitransglutaminase IgA com IgA total), parasitológico, calprotectina", "Colonoscopia com biópsias se alarme ou alterações"],
    [["Diagnósticos frequentes", "Síndrome do intestino irritável: critérios de Roma IV, sem sinais de alarme.", "Doença celíaca: dieta sem glúten por toda a vida.", "Intolerância à lactose.", "Colite microscópica: idosa, colonoscopia normal com biópsia alterada; budesonida.", "Doença inflamatória intestinal."]],
    ["Sinais de alarme: mais de 45 a 50 anos, sangue, perda de peso, anemia, sintomas noturnos, história familiar de câncer."]);

  C("ga-sii", "Síndrome do intestino irritável", "Dor abdominal recorrente associada à evacuação e à mudança do hábito intestinal.",
    ["Roma IV: dor pelo menos 1 dia por semana nos últimos 3 meses, com 2 de: relação com evacuação, mudança da frequência, mudança da forma das fezes", "Exames mínimos e afastar sinais de alarme"],
    [["Tratamento", "Explicar a doença e a relação entre intestino e cérebro.", "Dieta pobre em FODMAPs por 4 a 6 semanas com reintrodução.", "Constipação: fibra solúvel (psyllium), polietilenoglicol.", "Diarreia: loperamida.", "Dor: antiespasmódico (escopolamina, pinavério) ou amitriptilina 10 a 25 mg à noite.", "Terapia cognitivo-comportamental."]],
    ["Não repetir exames sem novos sinais."], ["loperamida", "escopolamina", "amitriptilina"]);

  C("ga-constipacao", "Constipação intestinal", "Fezes duras, esforço, evacuação incompleta, menos de 3 vezes por semana.",
    ["Fármacos: opioides, ferro, cálcio, anticolinérgicos", "Hipotireoidismo, hipercalcemia, diabetes", "Sinais de alarme: colonoscopia"],
    [["Tratamento", "Água, fibras (25 a 30 g ao dia) e atividade física.", "Laxante osmótico: polietilenoglicol 17 g ao dia ou lactulose 15 a 30 mL.", "Estimulante de resgate: bisacodil ou sene.", "Fecaloma: lavagem retal e desimpactação.", "Induzida por opioide: laxante desde o início do opioide."]],
    ["Constipação nova em idoso: afastar câncer colorretal."], ["lactulose"]);

  C("ga-esteatose", "Doença hepática esteatótica metabólica", "Gordura no fígado associada a obesidade, diabetes ou dislipidemia.",
    ["Ultrassom com esteatose; transaminases podem ser normais", "Fibrose: FIB-4 (abaixo de 1,3 baixo risco; acima de 2,67 alto); elastografia se intermediário", "Afastar álcool, hepatites e fármacos"],
    [["Tratamento", "Perder 7 a 10% do peso.", "Atividade física.", "Controlar diabetes e lipídios; estatina é segura.", "Diabetes: preferir análogo de GLP-1 ou pioglitazona.", "Fibrose avançada: hepatologista."]],
    ["A principal causa de morte é cardiovascular."], ["liraglutida"]);

  C("ga-dispepsiaal", "Disfagia", "Dificuldade para engolir. Orofaríngea (para iniciar a deglutição) ou esofágica (alimento para no peito).",
    ["Só sólidos e progressiva: obstrução mecânica (câncer, estenose)", "Sólidos e líquidos desde o início: motora (acalasia)", "Perda de peso e idade acima de 50 anos"],
    [["Investigação", "Endoscopia com biópsias.", "Esofagografia baritada.", "Manometria esofágica.", "Acalasia: dilatação por balão, miotomia (Heller ou POEM).", "Esofagite eosinofílica: inibidor de bomba ou corticoide tópico deglutido; dieta."]],
    ["Impactação alimentar: endoscopia em até 24 h (urgente se não consegue engolir saliva)."]);
})();

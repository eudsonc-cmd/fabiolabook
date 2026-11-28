// Módulo: Geriatria e cuidados paliativos.
(function () {
  const a = "Geriatria e cuidados paliativos";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("gr-delirium", "Delirium", "Alteração aguda e flutuante da atenção e da consciência. Emergência médica no idoso.",
    ["CAM: início agudo e curso flutuante + desatenção + pensamento desorganizado ou alteração do nível de consciência", "Causas: infecção, fármacos, retenção urinária, constipação, dor, hipóxia, distúrbios metabólicos, abstinência", "Forma hipoativa é a mais comum e a mais esquecida"],
    [["Conduta", "Tratar a causa.", "Medidas não farmacológicas: orientação, óculos e aparelho auditivo, família presente, sono à noite, mobilização, evitar contenção e sonda.", "Agitação com risco: haloperidol 0,25 a 0,5 mg, repetir se necessário; ou quetiapina 12,5 a 25 mg.", "Revisar e suspender fármacos anticolinérgicos e sedativos."]],
    ["Benzodiazepínico piora o delirium (exceto abstinência de álcool ou benzodiazepínico)."], ["haloperidol", "quetiapina"]);

  C("gr-quedas", "Quedas no idoso", "Marcador de fragilidade. Uma queda aumenta o risco da próxima.",
    ["Circunstâncias, síncope, lesões, tempo no chão", "Teste levantar e andar; hipotensão postural", "Fármacos: benzodiazepínicos, antidepressivos, anti-hipertensivos, hipoglicemiantes", "Visão, pés, calçados, casa"],
    [["Prevenção", "Exercício de força e equilíbrio (a medida mais eficaz).", "Reduzir fármacos de risco.", "Corrigir visão (catarata) e calçados.", "Adaptar a casa: iluminação, barras no banheiro, retirar tapetes.", "Vitamina D se deficiente; tratar osteoporose."]],
    ["Queda com trauma craniano em anticoagulado: tomografia."]);

  C("gr-polifarmacia", "Polifarmácia e desprescrição", "Uso de 5 ou mais fármacos aumenta interações, quedas e internações.",
    ["Lista completa, incluindo fitoterápicos", "Critérios de Beers e STOPP/START", "Objetivos de cuidado e expectativa de vida"],
    [["Desprescrever", "Benzodiazepínicos: reduzir 25% a cada 2 semanas.", "Inibidores de bomba sem indicação: reduzir dose ou usar sob demanda.", "Anticolinérgicos (amitriptilina, prometazina, oxibutinina): trocar.", "Sulfonilureia em idoso com hipoglicemia: trocar.", "Estatina e outros preventivos em fim de vida: considerar suspender."]],
    ["Cascata de prescrição: efeito colateral tratado como doença nova."]);

  C("gr-paliativos", "Cuidados paliativos: controle de sintomas", "Foco em conforto e qualidade de vida em doença ameaçadora da vida.",
    ["Escala de desempenho (PPS) e ESAS para sintomas", "Diretivas antecipadas de vontade", "Comunicação de más notícias (protocolo SPIKES)"],
    [["Dor", "Escada analgésica; opioide em horário fixo com resgate de 10 a 15% da dose diária.", "Morfina oral 5 mg a cada 4 h para iniciar (idoso ou insuficiência renal: menos ou trocar).", "Laxante sempre com opioide."],
     ["Dispneia", "Morfina em dose baixa (2,5 a 5 mg VO a cada 4 h).", "Ventilador no rosto e posicionamento."],
     ["Náuseas", "Haloperidol 0,5 a 1 mg, metoclopramida ou ondansetrona conforme a causa."],
     ["Últimos dias", "Secreções (ronco da morte): escopolamina.", "Agitação terminal: midazolam.", "Hipodermóclise para medicações e hidratação, se desejado."]],
    ["Opioide bem titulado não acelera a morte.", "Sedação paliativa para sintomas refratários, com consentimento e registro."], ["morfina", "haloperidol", "escopolamina", "midazolam", "ondansetrona"]);

  C("gr-incontinencia", "Incontinência urinária", "Esforço (tosse, espirro), urgência (bexiga hiperativa), mista ou por transbordamento.",
    ["Diário miccional; urina tipo 1", "Resíduo pós-miccional se suspeita de retenção", "Fármacos: diuréticos, sedativos, anticolinérgicos"],
    [["Tratamento", "Esforço: exercícios de assoalho pélvico (Kegel) por 3 meses; cirurgia (sling) se falhar.", "Urgência: treinamento vesical, reduzir cafeína; mirabegrona 25 a 50 mg (preferir no idoso) ou antimuscarínico.", "Atrofia vaginal: estrogênio vaginal.", "Transbordamento: tratar a obstrução; cateterismo intermitente."]],
    ["Antimuscarínicos pioram a cognição no idoso."]);

  C("gr-fragilidade", "Síndrome da fragilidade e sarcopenia", "Perda de reserva: perda de peso, fraqueza, exaustão, lentidão e baixa atividade (critérios de Fried).",
    ["Força de preensão, velocidade de marcha, SARC-F", "Nutrição e ingestão de proteína"],
    [["Conduta", "Exercício resistido 2 a 3 vezes por semana.", "Proteína 1,0 a 1,2 g/kg/dia.", "Vitamina D se deficiente.", "Revisar remédios e tratar doenças associadas."]],
    ["Fragilidade muda a decisão sobre cirurgias e tratamentos agressivos."]);
})();

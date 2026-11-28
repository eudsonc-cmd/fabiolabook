// Módulo: Clínica geral (queixas e achados comuns).
(function () {
  const a = "Clínica geral";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("cl-dortorax", "Dor torácica: abordagem", "Primeiro afastar as causas que matam: síndrome coronariana, dissecção de aorta, embolia, pneumotórax, tamponamento e ruptura de esôfago.",
    ["ECG em até 10 minutos", "Troponina seriada (0 e 1 a 3 h, conforme o ensaio)", "Escore HEART para estratificar", "Dissecção: dor rasgando que irradia para as costas, diferença de pulso e pressão entre os braços"],
    [["Conduta", "Supradesnível de ST: ver síndrome coronariana aguda.", "HEART de 0 a 3 com troponinas normais: alta com seguimento.", "HEART de 4 a 6: observação e teste funcional.", "HEART de 7 ou mais: estratégia invasiva.", "Suspeita de dissecção: angiotomografia e controle de frequência e pressão (esmolol ou metoprolol)."]],
    ["Não dar anticoagulante ou trombolítico se suspeita de dissecção."], ["aas", "metoprolol"]);

  C("cl-dispneia", "Dispneia aguda: abordagem", "Insuficiência cardíaca, DPOC e asma, pneumonia, embolia e pneumotórax.",
    ["Saturação, gasometria, ECG, radiografia", "Ultrassom pulmonar: linhas B (congestão), ausência de deslizamento (pneumotórax), consolidação", "BNP para separar causa cardíaca"],
    [["Conduta", "Oxigênio para saturação de 92 a 96% (88 a 92% na DPOC).", "Ventilação não invasiva no edema pulmonar e na DPOC com acidose respiratória.", "Tratar a causa conforme o diagnóstico."]],
    ["Fadiga respiratória, rebaixamento ou instabilidade: intubar."]);

  C("cl-febre", "Febre de origem indeterminada", "Febre acima de 38,3 °C por mais de 3 semanas sem diagnóstico depois de investigação inicial.",
    ["Infecções (tuberculose, endocardite, abscesso), neoplasias (linfoma), doenças inflamatórias (Still, arterite), fármacos", "Hemoculturas, sorologias, urina, VHS, PCR, ferritina, FAN, tomografia de tórax e abdome", "PET-CT quando os exames iniciais não esclarecem"],
    [["Conduta", "Investigar antes de tratar.", "Suspender fármacos não essenciais.", "Biópsia dirigida (linfonodo, fígado, medula, artéria temporal).", "Evitar antibiótico empírico se estável."]],
    ["Ferritina muito alta: doença de Still ou síndrome hemofagocítica."]);

  C("cl-peso", "Perda de peso involuntária", "Mais de 5% do peso em 6 a 12 meses.",
    ["Câncer, depressão, doenças gastrointestinais, hipertireoidismo, diabetes, HIV, tuberculose, problemas dentários e sociais", "Hemograma, glicemia, TSH, função renal e hepática, PCR, urina, sorologias, radiografia de tórax, sangue oculto e exames de rastreio"],
    [["Conduta", "Exames iniciais normais: acompanhar em 3 a 6 meses.", "Sinais apontando um sistema: investigar dirigido.", "Idoso: avaliar alimentação, dentição, cognição e humor."]],
    ["Exames iniciais normais tornam câncer pouco provável."]);

  C("cl-linfonodo", "Linfonodomegalia", "Linfonodo acima de 1 cm (inguinal acima de 1,5 cm).",
    ["Localizada ou generalizada, tempo, consistência, aderência", "Supraclavicular e idade acima de 40 anos: suspeita", "Infecções (mononucleose, HIV, toxoplasmose, tuberculose, sífilis), câncer"],
    [["Conduta", "Localizada, móvel, com causa provável: observar por 4 semanas.", "Supraclavicular, endurecido, fixo ou acima de 2 cm por mais de 4 a 6 semanas: biópsia excisional.", "Generalizada: hemograma, sorologias, radiografia de tórax."]],
    ["Evitar corticoide antes de afastar linfoma (mascara o diagnóstico)."]);

  C("cl-edema", "Edema de membros inferiores", "Bilateral (cardíaco, renal, hepático, venoso, fármacos) ou unilateral (trombose, celulite).",
    ["Unilateral súbito: Wells e Doppler", "Bilateral: albumina, função renal e hepática, urina (proteína), BNP, TSH", "Fármacos: anlodipino, pioglitazona, anti-inflamatórios, corticoide"],
    [["Conduta", "Tratar a causa.", "Edema por anlodipino: reduzir dose ou trocar.", "Venoso: elevação e meia elástica.", "Diurético só se houver sobrecarga de volume."]],
    ["Edema com dispneia: pensar em insuficiência cardíaca."]);

  C("cl-transaminase", "Exames alterados: transaminases, CPK e enzimas", "Interpretar o padrão antes de pedir mais exames.",
    ["Hepatocelular (ALT e AST altas) ou colestático (fosfatase alcalina e gama-GT)", "AST/ALT acima de 2: álcool", "CPK alta: exercício, estatina, miosite, hipotireoidismo"],
    [["Conduta", "Elevação leve: repetir em 4 a 6 semanas, suspender álcool e fármacos suspeitos.", "Persistente: hepatites B e C, ferro e ferritina, esteatose (ultrassom), autoimunidade, ceruloplasmina (jovem), alfa-1-antitripsina.", "Acima de 1.000: hepatite viral aguda, isquemia ou paracetamol.", "Colestase: ultrassom de vias biliares."]],
    ["Intoxicação por paracetamol: N-acetilcisteína pelo nomograma."], ["nacetilcisteina"]);
})();

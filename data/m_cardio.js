// Módulo: Cardiologia.
(function () {
  const a = "Cardiologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("ca-icc", "Insuficiência cardíaca crônica com fração de ejeção reduzida", "Fração de ejeção de 40% ou menos. Quatro classes de remédios reduzem mortalidade.",
    ["Ecocardiograma, BNP ou NT-proBNP, ECG, função renal e potássio", "Classe funcional NYHA", "Causa: isquêmica, hipertensiva, valvar, chagásica, alcoólica"],
    [["Os quatro pilares", "Sacubitril-valsartana 24/26 a 97/103 mg a cada 12 h, ou IECA/BRA se não disponível.", "Betabloqueador: carvedilol 3,125 até 25 mg a cada 12 h, metoprolol succinato ou bisoprolol.", "Espironolactona 25 a 50 mg ao dia.", "Dapagliflozina ou empagliflozina 10 mg ao dia.", "Iniciar os quatro cedo e subir até a dose alvo ou máxima tolerada."],
     ["Outros", "Furosemida para congestão, na menor dose.", "Hidralazina com nitrato em negros ou se não tolera IECA/BRA.", "Ferro EV se ferritina abaixo de 100 ou de 100 a 299 com saturação abaixo de 20%.", "Cardiodesfibrilador e ressincronização conforme indicação."]],
    ["Não associar IECA com sacubitril-valsartana: intervalo de 36 h.", "Potássio acima de 5,5 ou creatinina subindo mais de 50%: rever doses.", "Evitar anti-inflamatórios, diltiazem, verapamil e glitazonas."], ["carvedilol", "metoprolol", "espironolactona", "dapagliflozina", "furosemida", "enalapril", "losartana"]);

  C("ca-dac", "Doença arterial coronariana crônica", "Angina estável: dor no esforço que melhora com repouso ou nitrato.",
    ["Probabilidade pré-teste por idade, sexo e tipo de dor", "Teste ergométrico, cintilografia, eco de estresse ou angiotomografia de coronárias", "Cateterismo se alto risco ou sintomas refratários"],
    [["Tratamento", "AAS 100 mg ao dia (clopidogrel se alergia).", "Estatina de alta intensidade: LDL abaixo de 55 mg/dL.", "Betabloqueador ou bloqueador de cálcio para angina.", "Nitrato sublingual na crise.", "IECA se hipertensão, diabetes, disfunção ventricular ou doença renal.", "Revascularização: tronco de coronária esquerda, três vasos com disfunção ou angina refratária."]],
    ["Nitrato é contraindicado com sildenafila ou tadalafila nas últimas 24 a 48 h."], ["aas", "atorvastatina", "rosuvastatina", "atenolol", "anlodipino", "isossorbida"]);

  C("ca-dislipidemia", "Dislipidemia", "Meta de LDL definida pelo risco cardiovascular.",
    ["Perfil lipídico, TSH, glicemia, função hepática e renal", "Risco: baixo, intermediário, alto e muito alto (Diretriz Brasileira)", "LDL de 190 ou mais: alto risco e investigar hipercolesterolemia familiar"],
    [["Metas de LDL", "Baixo risco: abaixo de 130.", "Intermediário: abaixo de 100.", "Alto: abaixo de 70.", "Muito alto (doença aterosclerótica): abaixo de 50."],
     ["Tratamento", "Mudança de estilo de vida.", "Estatina: rosuvastatina 10 a 40 mg ou atorvastatina 20 a 80 mg.", "Fora da meta: associar ezetimiba 10 mg.", "Ainda fora: inibidor de PCSK9.", "Triglicerídeos acima de 500: fibrato para prevenir pancreatite."]],
    ["Dor muscular com CPK acima de 10 vezes o normal: suspender a estatina.", "Estatina é contraindicada na gestação."], ["atorvastatina", "rosuvastatina", "sinvastatina"]);

  C("ca-valvas", "Valvopatias", "Estenose aórtica, insuficiência mitral, estenose mitral e insuficiência aórtica.",
    ["Ecocardiograma", "Estenose aórtica: angina, síncope e dispneia; sopro sistólico ejetivo em foco aórtico, irradia para carótidas", "Estenose mitral: febre reumática; dispneia, fibrilação atrial; ruflar diastólico", "Insuficiência mitral: sopro holossistólico irradiando para axila"],
    [["Conduta", "Estenose aórtica grave com sintomas: troca valvar (cirúrgica ou TAVI).", "Estenose mitral grave com sintomas: valvoplastia por balão se anatomia favorável.", "Estenose mitral com fibrilação atrial: varfarina (não usar anticoagulante direto).", "Insuficiências graves: cirurgia antes de disfunção do ventrículo.", "Febre reumática: profilaxia com penicilina benzatina a cada 21 dias."]],
    ["Estenose aórtica grave: evitar vasodilatadores potentes."], ["varfarina", "benzatina"]);

  C("ca-endocardite", "Endocardite infecciosa", "Febre com sopro novo, embolias e hemoculturas positivas.",
    ["Critérios de Duke: hemoculturas e ecocardiograma são os maiores", "Três pares de hemoculturas antes do antibiótico", "Ecocardiograma transesofágico se o transtorácico for negativo e a suspeita alta", "Usuários de drogas injetáveis: valva tricúspide e estafilococo"],
    [["Empírico", "Valva nativa: ampicilina com oxacilina e gentamicina, ou vancomicina se risco de MRSA.", "Prótese: vancomicina com gentamicina e rifampicina.", "Ajustar pela cultura; 4 a 6 semanas EV."],
     ["Cirurgia", "Insuficiência cardíaca, abscesso, infecção não controlada, vegetação grande com embolia, fungos."]],
    ["Profilaxia antes de procedimento dentário só em alto risco: prótese valvar, endocardite prévia e algumas cardiopatias congênitas."], ["oxacilina", "vancomicina", "gentamicina", "amoxicilina"]);

  C("ca-pericardite", "Pericardite aguda", "Dor torácica que melhora ao sentar e inclinar para a frente, atrito pericárdico.",
    ["ECG: supradesnível difuso côncavo com infradesnível de PR", "Ecocardiograma: derrame", "Troponina: alta sugere miopericardite"],
    [["Prescrição", "Ibuprofeno 600 a 800 mg a cada 8 h ou AAS 750 a 1.000 mg a cada 8 h por 1 a 2 semanas, com redução gradual.", "Colchicina 0,5 mg a cada 12 h (0,5 mg ao dia se menos de 70 kg) por 3 meses.", "Protetor gástrico.", "Restringir exercício até melhora."]],
    ["Internar se febre alta, derrame grande, tamponamento, imunossupressão ou anticoagulação.", "Corticoide aumenta recidiva: só se contraindicação aos anti-inflamatórios."], ["ibuprofeno", "aas", "colchicina", "omeprazol"]);

  C("ca-sincope", "Síncope", "Perda transitória da consciência com recuperação completa e espontânea.",
    ["História com testemunha, ECG em todos, pressão deitado e em pé", "Vasovagal: pródromo, gatilho; ortostática; cardíaca: durante esforço, deitado, sem pródromo, palpitação"],
    [["Conduta", "Baixo risco (vasovagal típica, ECG normal): orientar hidratação, sal e manobras de contrapressão.", "Alto risco: internar e monitorizar.", "Holter, ecocardiograma e teste ergométrico conforme suspeita."]],
    ["Sinais de alto risco: síncope no esforço, cardiopatia estrutural, ECG alterado, morte súbita na família.", "ECG: Brugada, QT longo, pré-excitação, bloqueios."]);

  C("ca-chagas", "Doença de Chagas", "Infecção por Trypanosoma cruzi. Fase crônica com cardiopatia, megaesôfago ou megacólon.",
    ["Sorologia com dois métodos diferentes", "ECG: bloqueio de ramo direito com bloqueio divisional anterossuperior esquerdo é típico", "Ecocardiograma e Holter"],
    [["Conduta", "Benznidazol 5 mg/kg/dia por 60 dias: fase aguda, crianças, mulheres em idade fértil e adultos até 50 anos na fase crônica sem cardiopatia avançada.", "Cardiopatia: tratar insuficiência cardíaca e arritmias.", "Prevenção de morte súbita: amiodarona, cardiodesfibrilador.", "Notificar os casos agudos."]],
    ["Benznidazol é contraindicado na gestação.", "Transmissão vertical: rastrear filhos de mães positivas."], ["amiodarona"]);
})();

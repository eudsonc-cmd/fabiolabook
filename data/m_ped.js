// Módulos: Pediatria e Neonatologia.
(function () {
  let a = "Pediatria";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("pe-febre", "Febre sem sinais localizatórios", "Febre sem foco aparente na anamnese e no exame. A conduta depende da idade.",
    ["Estado geral: toxemia, letargia, má perfusão", "Vacinação (pneumocócica e Haemophilus)", "Menores de 3 meses: risco maior de infecção bacteriana grave"],
    [["Até 28 dias", "Internar sempre.", "Hemograma, PCR, hemocultura, urina tipo 1 e urocultura por sondagem, líquor.", "Ampicilina com gentamicina, ou ampicilina com cefotaxima; associar aciclovir se houver suspeita de herpes."],
     ["29 a 90 dias", "Hemograma, PCR, procalcitonina, urina e culturas.", "Baixo risco pelos critérios de Rochester ou pelo PECARN e bom estado: observação, com reavaliação em 24 h.", "Alto risco: internar, colher líquor e ceftriaxona."],
     ["3 a 36 meses", "Bom estado e vacinação completa: urina tipo 1 e urocultura (meninas até 2 anos, meninos não circuncidados até 1 ano).", "Febre de 39 °C ou mais sem vacinação completa: hemograma e hemocultura.", "Retorno em 24 a 48 h ou antes se piorar."]],
    ["Criança toxemiada em qualquer idade: culturas, antibiótico EV e internação.", "Febre por mais de 5 dias: pensar em doença de Kawasaki.", "Petéquias com febre: meningococcemia até prova em contrário."], ["ceftriaxona", "gentamicina", "aciclovir"]);

  C("pe-kawasaki", "Doença de Kawasaki", "Vasculite de criança pequena. Sem tratamento, causa aneurisma de coronária.",
    ["Febre por 5 dias ou mais e 4 de 5 critérios: conjuntivite sem secreção, alteração dos lábios e da boca (língua em framboesa), exantema, alteração de mãos e pés (edema, descamação), linfonodo cervical acima de 1,5 cm", "Forma incompleta: menos critérios com PCR e VHS elevados, plaquetose, albumina baixa", "Ecocardiograma no diagnóstico"],
    [["Prescrição", "Imunoglobulina humana 2 g/kg EV em 10 a 12 h, de preferência até o 10º dia de febre.", "AAS 30 a 50 mg/kg/dia até 48 a 72 h sem febre; depois 3 a 5 mg/kg/dia por 6 a 8 semanas.", "Ecocardiograma de novo em 2 e 6 semanas.", "Febre depois de 36 h da imunoglobulina: segunda dose ou corticoide."]],
    ["AAS com varicela ou gripe: risco de síndrome de Reye; vacinar contra influenza.", "Adiar vacinas de vírus vivo por 11 meses depois da imunoglobulina."], ["aas"]);

  C("pe-asmaped", "Crise de asma na criança", "Tosse, chiado e esforço respiratório. Gravidade pela fala, saturação e uso de musculatura acessória.",
    ["Saturação, frequência respiratória, uso de musculatura, capacidade de falar ou mamar", "Saturação abaixo de 92% ou tórax silencioso: crise grave"],
    [["Prescrição", "Salbutamol spray com espaçador: 2 a 10 jatos (100 mcg) a cada 20 min na primeira hora. Nebulização se não houver espaçador.", "Ipratrópio 2 a 4 jatos (ou 250 mcg na nebulização) junto, nas crises moderadas e graves.", "Prednisolona 1 a 2 mg/kg/dia VO (máximo de 40 mg) por 3 a 5 dias.", "Oxigênio para saturação de 94 a 98%.", "Sem resposta: sulfato de magnésio 25 a 50 mg/kg EV em 20 min (máximo de 2 g)."]],
    ["Alta só depois de 1 a 4 h estável, com plano de crise e retorno.", "Mais de 2 crises por ano ou sintomas frequentes: corticoide inalatório de manutenção."], ["salbutamol", "ipratropio", "prednisolona", "sulfatomagnesio"]);

  C("pe-exantema", "Doenças exantemáticas", "Pelo tipo de exantema, pródromos e sinais típicos dá para chegar ao diagnóstico na maioria.",
    ["Cartão de vacina, contato com doentes, febre e duração", "Sorologia em suspeita de sarampo ou rubéola: doenças de notificação imediata"],
    [["Diagnósticos", "Sarampo: febre alta, tosse, coriza, conjuntivite e manchas de Koplik; exantema que começa atrás da orelha e desce. Vitamina A e notificação imediata.", "Rubéola: exantema leve, gânglios atrás da orelha e na nuca.", "Exantema súbito (HHV-6): febre alta por 3 dias; o exantema surge quando a febre some.", "Eritema infeccioso (parvovírus B19): face esbofeteada e exantema rendilhado.", "Escarlatina: exantema áspero (lixa), língua em framboesa, sinal de Pastia; tratar com amoxicilina.", "Varicela: vesículas em diferentes fases; aciclovir em maiores de 12 anos, doença grave ou imunossupressão.", "Doença mão-pé-boca: vesículas na boca, mãos e pés."]],
    ["Petéquias e púrpura com febre: meningococcemia.", "Varicela: não usar AAS.", "Gestante exposta a rubéola, varicela ou parvovírus: avaliação específica."], ["amoxicilina", "aciclovir"]);

  C("pe-anemia", "Anemia ferropriva na criança", "A causa mais comum de anemia na infância, com pico entre 6 meses e 2 anos.",
    ["Hemograma: microcitose, hipocromia, RDW aumentado", "Ferritina baixa", "Alimentação: leite de vaca em excesso, pouca carne e feijão"],
    [["Prescrição", "Sulfato ferroso 3 a 5 mg/kg/dia de ferro elementar, longe das refeições com leite.", "Reticulócitos sobem em 7 a 10 dias; hemoglobina normaliza em 1 a 2 meses.", "Manter por 2 a 3 meses depois de normalizar, para repor estoque.", "Limitar o leite de vaca a 500 mL ao dia."]],
    ["Sem resposta: rever adesão e pensar em talassemia, perda de sangue ou doença celíaca.", "Fezes escuras durante o tratamento são esperadas."], ["sulfatoferroso"]);

  C("pe-dermatite", "Dermatite atópica", "Pele seca e coceira, com lesões em face e superfícies extensoras no lactente e nas dobras na criança maior.",
    ["Infecção secundária por estafilococo ou herpes (eczema herpético)", "Asma e rinite associadas"],
    [["Prescrição", "Banho morno e curto, sabonete neutro, hidratante logo depois, várias vezes ao dia.", "Crise leve a moderada: hidrocortisona 1% na face; mometasona 0,1% no corpo, 1 vez ao dia por até 7 a 14 dias.", "Manutenção: corticoide 2 vezes por semana nas áreas que sempre voltam, ou tacrolimo tópico.", "Coceira à noite: anti-histamínico sedativo por poucos dias.", "Lesões com crostas melicéricas: antibiótico tópico ou cefalexina."]],
    ["Vesículas agrupadas e erosões com febre: eczema herpético, aciclovir com urgência.", "Dieta de exclusão sem confirmação de alergia não é recomendada."], ["cefalexina", "aciclovir", "dexclorfeniramina"]);

  C("pe-apvl", "Alergia à proteína do leite de vaca", "Reação imunológica às proteínas do leite. Pode ser imediata (IgE) ou tardia.",
    ["Imediata: urticária, vômitos e anafilaxia minutos depois", "Tardia: sangue nas fezes no lactente (proctocolite), diarreia, refluxo grave, baixo ganho de peso", "Diagnóstico: melhora com a exclusão e volta com o teste de provocação"],
    [["Conduta", "Aleitamento materno: manter e retirar leite e derivados da dieta da mãe, com reposição de cálcio.", "Fórmula: extensamente hidrolisada; aminoácidos nas formas graves ou sem resposta.", "Teste de provocação depois de 6 a 12 meses de exclusão.", "Reações IgE graves: adrenalina para levar."]],
    ["Fórmula de soja não é indicada antes dos 6 meses.", "Leite sem lactose não serve para alergia."], ["adrenalina"]);

  C("pe-maus", "Maus-tratos infantis", "Suspeitar quando a lesão não combina com a história ou com o desenvolvimento da criança.",
    ["Lesões em várias fases, em regiões protegidas, marcas de objetos ou queimaduras de imersão", "Fratura em criança que ainda não anda, fraturas de costelas posteriores e lesões metafisárias", "Lactente com rebaixamento: pensar em trauma craniano abusivo e fazer fundo de olho"],
    [["Conduta", "Internar se houver risco de voltar para o agressor.", "Radiografia de esqueleto em menores de 2 anos e tomografia de crânio se houver sinais.", "Registrar com detalhes e fotos.", "Notificar no SINAN e ao Conselho Tutelar.", "Violência sexual: profilaxias e contracepção de emergência quando indicadas."]],
    ["A notificação não depende de certeza e é obrigatória pelo ECA."]);

  C("pe-icterpe", "Doença do refluxo e cólica do lactente", "Regurgitar é normal no lactente; refluxo vira doença quando há complicações.",
    ["Ganho de peso, choro intenso às mamadas, recusa alimentar, sangue nas fezes", "Vômitos em jato e com bile: causa cirúrgica (estenose de piloro, má rotação)"],
    [["Conduta", "Regurgitação sem sinais de alerta: tranquilizar, mamadas menores e mais frequentes, posição vertical depois.", "Fórmula espessada se não mama no peito.", "Cólica: pico com 6 semanas e melhora até 3 a 4 meses; acolher a família, contato pele a pele.", "Suspeita de alergia ao leite: exclusão por 2 a 4 semanas.", "Inibidor de bomba só com esofagite comprovada."]],
    ["Vômito com bile em recém-nascido: emergência cirúrgica até prova em contrário (volvo).", "Vômitos em jato entre 2 e 8 semanas, com fome logo depois: estenose de piloro."]);

  C("pe-desidratacao", "Planos de hidratação (A, B e C)", "Classificação do Ministério da Saúde e da OMS para a criança com diarreia.",
    ["Estado geral, olhos, sede, lágrimas, boca, prega cutânea, pulso e enchimento capilar", "Peso para cálculo"],
    [["Plano A (sem desidratação)", "Mais líquidos e soro oral depois de cada evacuação: 50 a 100 mL até 1 ano, 100 a 200 mL de 1 a 10 anos.", "Zinco 10 mg (até 6 meses) ou 20 mg ao dia por 10 a 14 dias.", "Manter a alimentação habitual."],
     ["Plano B (desidratação)", "Soro oral 50 a 100 mL/kg em 4 a 6 h na unidade, em pequenas quantidades.", "Reavaliar a cada hora; hidratado, passa ao plano A."],
     ["Plano C (desidratação grave)", "Menores de 5 anos: soro fisiológico 20 mL/kg em 30 min, repetir até melhorar.", "Depois, manutenção e reposição EV conforme a resposta.", "Pode iniciar soro oral assim que conseguir beber."]],
    ["Antibiótico só em disenteria com febre ou toxemia, cólera grave ou imunossupressão.", "Não usar antidiarreicos em criança."], ["sro"]);

  C("pe-convfebril", "Convulsão febril", "Convulsão com febre entre 6 meses e 5 anos, sem infecção do sistema nervoso.",
    ["Simples: generalizada, menos de 15 minutos, uma vez em 24 h", "Complexa: focal, mais de 15 minutos ou repetida", "Sinais meníngeos, abaulamento de fontanela, rebaixamento persistente: punção lombar"],
    [["Conduta", "Crise em curso por mais de 5 minutos: midazolam 0,2 mg/kg intranasal ou bucal, ou diazepam 0,5 mg/kg retal.", "Procurar o foco da febre.", "Orientar a família: é benigna, pode voltar em cerca de 30% e não causa epilepsia na maioria.", "Antitérmico dá conforto mas não previne nova crise."]],
    ["Punção lombar em menores de 12 meses sem vacinação completa ou com uso prévio de antibiótico.", "Não indicar anticonvulsivante contínuo nas crises simples."], ["midazolam", "diazepam"]);

  C("pe-glomerulo", "Glomerulonefrite pós-estreptocócica e síndrome nefrótica", "Duas apresentações renais típicas da infância.",
    ["Nefrítica: hematúria, edema, hipertensão e oligúria 1 a 3 semanas depois de faringite ou 3 a 6 semanas depois de impetigo; C3 baixo", "Nefrótica: edema generalizado, proteinúria acima de 50 mg/kg/dia, albumina abaixo de 2,5 g/dL e colesterol alto"],
    [["Pós-estreptocócica", "Restringir sal e água.", "Furosemida para edema e hipertensão.", "Penicilina benzatina para erradicar o estreptococo.", "C3 volta ao normal em 8 semanas; se não voltar, biópsia."],
     ["Nefrótica", "Prednisolona 60 mg/m²/dia (máximo de 60 mg) por 4 a 6 semanas, depois 40 mg/m² em dias alternados por 4 a 6 semanas.", "A maioria tem lesão mínima e responde.", "Dieta sem sal; diurético com cautela.", "Biópsia: menos de 1 ano, mais de 12 anos, hematúria, hipertensão, C3 baixo ou sem resposta ao corticoide."]],
    ["Nefrótica com febre e dor abdominal: peritonite bacteriana espontânea.", "Risco de trombose na síndrome nefrótica."], ["furosemida", "benzatina", "prednisolona"]);

  a = "Neonatologia";

  C("ne-reanima", "Reanimação neonatal", "Fluxograma da Sociedade Brasileira de Pediatria. O primeiro minuto é o minuto de ouro.",
    ["Três perguntas ao nascer: gestação a termo? respira ou chora? tônus bom?", "Sim para as três: contato pele a pele com a mãe e clampeamento do cordão em 1 a 3 minutos"],
    [["Passos", "Não: calor, posicionar a cabeça, aspirar só se necessário e secar (passos iniciais em até 30 s).", "Apneia, respiração irregular ou FC abaixo de 100: ventilação com pressão positiva em até 60 s, ar ambiente no termo.", "Monitorar com oxímetro na mão direita e ECG.", "FC abaixo de 60 depois de 30 s de ventilação adequada: intubar e iniciar massagem, 3 compressões para 1 ventilação, oxigênio a 100%.", "FC abaixo de 60 depois de 60 s de massagem: adrenalina 0,01 a 0,03 mg/kg EV pela veia umbilical.", "Hipovolemia: soro fisiológico 10 mL/kg EV."]],
    ["A ventilação é o procedimento mais importante.", "Líquido meconial com bebê deprimido: não aspirar a traqueia de rotina; ventilar.", "Prematuro abaixo de 34 semanas: saco plástico e touca."], ["adrenalina"]);

  C("ne-ictericia", "Icterícia neonatal", "A maioria é fisiológica. Preocupa a que aparece nas primeiras 24 h ou sobe rápido.",
    ["Início antes de 24 h: patológica (hemólise)", "Tipo sanguíneo e Rh da mãe e do bebê, Coombs direto", "Bilirrubina total e direta; colocar no nomograma por horas de vida (Bhutani)", "Fatores de risco: prematuridade, hemólise, céfalo-hematoma, aleitamento com perda de peso grande"],
    [["Conduta", "Fototerapia conforme as curvas por idade gestacional e horas de vida.", "Exsanguinotransfusão nos níveis muito altos ou com sinais de encefalopatia.", "Estimular aleitamento frequente (8 a 12 vezes ao dia).", "Icterícia por amamentação: manter a amamentação."]],
    ["Bilirrubina direta acima de 1 mg/dL (ou 20% da total), acolia ou colúria: atresia de vias biliares; investigar antes de 30 a 45 dias de vida.", "Icterícia depois de 2 semanas: investigar hipotireoidismo, infecção urinária e colestase."]);

  C("ne-sepse", "Sepse neonatal", "Precoce (até 48 a 72 h, da mãe) ou tardia (depois, hospitalar ou comunitária).",
    ["Fatores de risco: bolsa rota há mais de 18 h, febre materna, corioamnionite, estreptococo do grupo B sem profilaxia, prematuridade", "Sinais inespecíficos: instabilidade térmica, apneia, má aceitação, hipotonia, desconforto respiratório", "Hemocultura, hemograma, PCR seriada; líquor se estável"],
    [["Precoce", "Ampicilina 50 mg/kg/dose EV com gentamicina 4 a 5 mg/kg/dose EV.", "Hemocultura negativa e PCR normal em 36 a 48 h: suspender."],
     ["Tardia", "Oxacilina com amicacina, ou conforme a flora da UTI.", "Suspeita de meningite: cefotaxima com ampicilina."]],
    ["Ceftriaxona: evitar no recém-nascido com icterícia e junto com cálcio EV.", "Uso desnecessário de antibiótico aumenta enterocolite necrosante e resistência."], ["gentamicina", "oxacilina"]);

  C("ne-desconforto", "Desconforto respiratório do recém-nascido", "Taquipneia transitória, doença da membrana hialina, aspiração de mecônio e pneumonia.",
    ["Idade gestacional, tipo de parto, líquido meconial", "Boletim de Silverman-Andersen", "Radiografia de tórax e gasometria"],
    [["Diagnósticos", "Taquipneia transitória: termo por cesárea, melhora em 24 a 72 h; oxigênio ou CPAP.", "Membrana hialina: prematuro, radiografia com vidro moído e broncograma; CPAP precoce e surfactante se precisar de oxigênio acima de 30%.", "Aspiração de mecônio: termo ou pós-termo, hiperinsuflação; suporte e risco de hipertensão pulmonar.", "Pneumonia: tratar como sepse precoce."]],
    ["Corticoide antenatal entre 24 e 34 semanas reduz a membrana hialina.", "Cianose que não melhora com oxigênio: pensar em cardiopatia congênita."], ["betametasona"]);

  C("ne-hipoglicemia", "Hipoglicemia neonatal", "Mais comum em filhos de mãe diabética, pequenos ou grandes para a idade e prematuros.",
    ["Glicemia capilar nos bebês de risco antes das mamadas nas primeiras 24 a 48 h", "Sintomas: tremor, sucção fraca, hipotonia, apneia, convulsão"],
    [["Conduta", "Sem sintomas e glicemia entre 25 e 45 mg/dL nas primeiras horas: amamentar e repetir.", "Gel de glicose 40% na mucosa oral (200 mg/kg) é uma alternativa.", "Com sintomas ou glicemia abaixo de 25 mg/dL: glicose 10% 2 mL/kg EV em bolus e soro com taxa de infusão de 6 a 8 mg/kg/min.", "Meta acima de 45 a 50 mg/dL nas primeiras 48 h."]],
    ["Hipoglicemia que persiste ou exige taxa de glicose alta: investigar hiperinsulinismo."]);

  C("ne-sifilis", "Sífilis congênita", "Todo bebê de mãe com sífilis na gestação precisa de avaliação. Notificação compulsória.",
    ["Tratamento da mãe: adequado se feito com penicilina benzatina, completo, iniciado até 30 dias antes do parto", "VDRL do bebê e da mãe no parto, comparando os títulos", "Exame físico, hemograma, radiografia de ossos longos, líquor e avaliação de olhos e ouvidos conforme o caso"],
    [["Conduta", "Mãe tratada de forma adequada e bebê com exame normal e VDRL igual ou menor que o materno: seguimento com VDRL.", "Mãe não tratada ou tratada de forma inadequada, ou bebê alterado: penicilina cristalina 50.000 UI/kg/dose EV por 10 dias (a cada 12 h na primeira semana, a cada 8 h depois).", "Neurossífilis: penicilina cristalina obrigatoriamente.", "Seguimento com VDRL em 1, 3, 6, 12 e 18 meses."]],
    ["Penicilina benzatina dose única só para o bebê exposto, sem alterações e com VDRL não reagente, quando a mãe foi tratada de forma inadequada.", "Tratar também a parceria sexual da mãe."], ["penicilinacristalina", "benzatina"]);

  C("ne-triagem", "Triagem neonatal (testes do bebê)", "Exames feitos na maternidade e nos primeiros dias de vida.",
    ["Datas: pezinho entre o 3º e o 5º dia de vida", "Resultado de cada teste na caderneta"],
    [["Testes", "Pezinho: fenilcetonúria, hipotireoidismo congênito, doença falciforme, fibrose cística, hiperplasia adrenal congênita, deficiência de biotinidase (com ampliação gradual no SUS).", "Orelhinha: emissões otoacústicas até 30 dias; potencial evocado se houver risco.", "Olhinho: reflexo vermelho na maternidade.", "Coraçãozinho: saturação na mão direita e em um pé entre 24 e 48 h; alterado se abaixo de 95% ou diferença de 3% ou mais.", "Linguinha: avaliação do frênulo na maternidade."]],
    ["TSH alterado no pezinho: confirmar e começar levotiroxina até 2 semanas de vida.", "Coraçãozinho alterado: ecocardiograma antes da alta."], ["levotiroxina"]);
})();

// Módulo: Infectologia.
(function () {
  const a = "Infectologia";
  const C = (i, n, s, av, rx, al, dr) => DB.conds.push({ i, n, a, s, av, rx: rx.map(r => ({ t: r[0], l: r.slice(1) })), al, dr });

  C("in-hiv", "HIV: diagnóstico e início do tratamento", "Tratar todas as pessoas com HIV, de preferência no mesmo dia ou em até 7 dias.",
    ["Dois testes rápidos de fabricantes diferentes", "CD4, carga viral, genotipagem quando indicada, sorologias (sífilis, hepatites, toxoplasmose), PPD ou IGRA, radiografia de tórax", "CD4 abaixo de 200: profilaxias"],
    [["Esquema inicial (adulto)", "Tenofovir 300 mg com lamivudina 300 mg (comprimido único) e dolutegravir 50 mg, uma vez ao dia.", "Tuberculose ativa: começar o tratamento da TB e iniciar antirretroviral em 2 semanas (8 semanas se meningite); dolutegravir a cada 12 h com rifampicina.", "Carga viral em 4 a 8 semanas; meta indetectável em 6 meses."],
     ["Profilaxias", "CD4 abaixo de 200: sulfametoxazol-trimetoprima 800/160 mg ao dia (pneumocistose).", "CD4 abaixo de 100 com IgG para toxoplasma: SMX-TMP também previne.", "Tuberculose latente: isoniazida por 6 a 9 meses ou rifapentina com isoniazida."]],
    ["Indetectável = intransmissível.", "Não iniciar antirretroviral logo em meningite criptocócica: aguardar 4 a 6 semanas."], ["smxtmp", "rhze"]);

  C("in-prep", "Profilaxia pré e pós-exposição ao HIV (PrEP e PEP)", "Prevenção combinada.",
    ["PEP: exposição de risco em até 72 h; teste rápido da pessoa exposta e, se possível, da fonte", "PrEP: populações com risco aumentado; HIV negativo, função renal, hepatite B"],
    [["PEP", "Tenofovir com lamivudina e dolutegravir por 28 dias.", "Iniciar o quanto antes, idealmente em 2 h.", "Testar HIV em 30 e 90 dias.", "Avaliar também sífilis, hepatites, outras ISTs e contracepção de emergência."],
     ["PrEP", "Tenofovir com entricitabina 1 comprimido ao dia (contínua).", "Ou sob demanda (2-1-1) para homens cis e pessoas não binárias designadas homens ao nascer.", "Retorno a cada 3 a 4 meses com teste de HIV e ISTs."]],
    ["Acidente com material biológico: lavar com água e sabão, não espremer; notificar."]);

  C("in-sifilis", "Sífilis adquirida", "Primária (cancro), secundária (lesões em pele, palmas e plantas), latente e terciária.",
    ["Teste treponêmico (teste rápido) e não treponêmico (VDRL) com título", "Neurossífilis: alterações neurológicas, oculares ou auditivas, líquor"],
    [["Tratamento", "Recente (até 1 ano): penicilina benzatina 2,4 milhões UI IM dose única.", "Tardia ou duração ignorada: 2,4 milhões UI semanal por 3 semanas.", "Neurossífilis: penicilina cristalina 18 a 24 milhões UI ao dia EV por 14 dias.", "Alergia (não gestante): doxiciclina 100 mg a cada 12 h por 15 dias (recente) ou 30 dias (tardia).", "VDRL a cada 3 meses no primeiro ano: resposta é queda de 2 títulos (4 vezes) em 6 a 12 meses."]],
    ["Gestante alérgica: dessensibilizar e usar penicilina.", "Reação de Jarisch-Herxheimer: febre nas primeiras 24 h, tratar com sintomáticos."], ["benzatina", "penicilinacristalina", "doxiciclina"]);

  C("in-leish", "Leishmanioses", "Tegumentar (úlcera de bordas elevadas, indolor) e visceral (febre, esplenomegalia, pancitopenia).",
    ["Tegumentar: pesquisa direta, biópsia, PCR; intradermorreação de Montenegro", "Visceral: teste rápido rK39, sorologia, mielograma"],
    [["Tratamento", "Visceral: anfotericina B lipossomal (primeira escolha no Brasil para a maioria dos grupos) ou antimonial pentavalente.", "Tegumentar: antimoniato de meglumina 15 a 20 mg/kg/dia por 20 dias; anfotericina ou miltefosina conforme o caso.", "Notificar."]],
    ["Antimonial: cardiotóxico (ECG); contraindicado na gestação."]);

  C("in-malaria", "Malária", "Febre em quem esteve na Amazônia ou em área endêmica nos últimos meses.",
    ["Gota espessa ou teste rápido em todo febril com história de exposição", "P. vivax (mais comum no Brasil) ou P. falciparum (mais grave)", "Sinais de gravidade: rebaixamento, convulsão, hipoglicemia, anemia grave, insuficiência renal, icterícia, parasitemia alta"],
    [["Tratamento", "P. vivax: cloroquina por 3 dias e primaquina por 7 dias (0,5 mg/kg/dia); tafenoquina dose única conforme G6PD.", "P. falciparum não complicada: artemeter com lumefantrina por 3 dias e primaquina dose única.", "Grave: artesunato EV e UTI.", "Notificar."]],
    ["Primaquina é contraindicada na gestação e em menores de 6 meses; dosar G6PD se possível."]);

  C("in-leptospirose", "Leptospirose", "Febre, mialgia intensa (panturrilhas) e sufusão conjuntival depois de contato com enchente ou rato.",
    ["Forma grave (Weil): icterícia rubínica, insuficiência renal com potássio normal ou baixo, hemorragia pulmonar", "Sorologia (ELISA IgM) depois do 7º dia; PCR no início"],
    [["Tratamento", "Leve: doxiciclina 100 mg a cada 12 h por 7 dias, ou amoxicilina.", "Grave: penicilina cristalina, ampicilina ou ceftriaxona EV.", "Hidratação e diálise precoce se necessário.", "Notificar."]],
    ["Hemorragia pulmonar: principal causa de morte; UTI."], ["doxiciclina", "amoxicilina", "ceftriaxona"]);

  C("in-chik", "Chikungunya e Zika", "Arboviroses transmitidas pelo Aedes.",
    ["Chikungunya: febre alta e dor articular intensa e simétrica", "Zika: exantema pruriginoso, conjuntivite, febre baixa; risco de microcefalia na gestação", "Afastar dengue sempre (é mais grave)"],
    [["Tratamento", "Hidratação e paracetamol ou dipirona.", "Evitar anti-inflamatórios e AAS até afastar dengue.", "Chikungunya com dor crônica: anti-inflamatório (depois de afastar dengue), corticoide na fase subaguda, metotrexato na crônica.", "Gestante com Zika: ultrassom seriado.", "Notificar."]],
    ["Síndrome de Guillain-Barré pode ocorrer depois de Zika."], ["paracetamol", "dipirona"]);

  C("in-atb", "Uso racional de antibióticos", "Escolher, dosar e suspender bem.",
    ["Foco provável, gravidade, cultura antes de começar", "Função renal e alergias", "Uso recente de antibiótico e internação (risco de resistência)"],
    [["Princípios", "Começar cedo na sepse (até 1 h).", "Reavaliar em 48 a 72 h com culturas: descalonar.", "Trocar para via oral quando estável e com boa absorção.", "Tempos curtos funcionam: pneumonia 5 dias, cistite 3 a 5, pielonefrite 7, celulite 5 a 6.", "Não tratar bacteriúria assintomática (exceto gestante e antes de procedimento urológico)."]],
    ["Clostridioides difficile: diarreia depois de antibiótico; vancomicina oral ou fidaxomicina."], ["vancomicina", "metronidazol"]);

  C("in-febreviajante", "Febre e infecções oportunistas no imunossuprimido", "Neutropenia febril e infecções no transplantado ou em quimioterapia.",
    ["Neutropenia febril: neutrófilos abaixo de 500 e febre de 38,3 °C (ou 38 °C por 1 h)", "Culturas e radiografia; não fazer toque retal"],
    [["Neutropenia febril", "Antibiótico em até 1 h: cefepime 2 g EV a cada 8 h ou piperacilina-tazobactam.", "Associar vancomicina se cateter infectado, pele, pneumonia ou instabilidade.", "Febre persistente por 4 a 7 dias: pensar em fungo (galactomanana, tomografia)."]],
    ["MASCC 21 ou mais: baixo risco, pode ser tratado com via oral em casos selecionados."], ["cefepime", "piptazo", "vancomicina"]);
})();

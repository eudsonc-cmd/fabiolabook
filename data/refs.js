// Emergência (infusões e intubação), valores de referência e fontes de atualização.
window.DB = window.DB || {};

// Infusões contínuas. u unidade da dose · conc concentração final (cu) · rg faixa usual
DB.inf = [
 {n:"Noradrenalina",dil:"4 amp (16 mg) + 234 mL de SG 5%",conc:64,cu:"mcg/mL",u:"mcg/kg/min",rg:[.05,2],o:"Preferir acesso central."},
 {n:"Adrenalina",dil:"6 amp (6 mg) + 94 mL de SG 5%",conc:60,cu:"mcg/mL",u:"mcg/kg/min",rg:[.01,.5]},
 {n:"Dobutamina",dil:"1 amp (250 mg/20 mL) + 230 mL de SG 5%",conc:1000,cu:"mcg/mL",u:"mcg/kg/min",rg:[2.5,20]},
 {n:"Dopamina",dil:"5 amp (250 mg) + 200 mL de SG 5%",conc:1000,cu:"mcg/mL",u:"mcg/kg/min",rg:[5,20]},
 {n:"Vasopressina",dil:"1 amp (20 UI) + 100 mL de SF 0,9%",conc:.2,cu:"UI/mL",u:"UI/min",rg:[.01,.04]},
 {n:"Nitroprussiato de sódio",dil:"1 amp (50 mg) + 248 mL de SG 5%",conc:200,cu:"mcg/mL",u:"mcg/kg/min",rg:[.25,5],o:"Proteger da luz."},
 {n:"Nitroglicerina",dil:"1 amp (50 mg/10 mL) + 240 mL de SG 5%",conc:200,cu:"mcg/mL",u:"mcg/min",rg:[5,200],o:"Usar frasco de vidro ou equipo próprio."},
 {n:"Midazolam",dil:"3 amp de 10 mL (150 mg) + 120 mL de SF 0,9%",conc:1,cu:"mg/mL",u:"mg/kg/h",rg:[.02,.2]},
 {n:"Fentanil",dil:"4 amp de 10 mL (2.000 mcg) + 160 mL de SF 0,9%",conc:10,cu:"mcg/mL",u:"mcg/kg/h",rg:[.5,5]},
 {n:"Propofol 1%",dil:"Puro (10 mg/mL)",conc:10,cu:"mg/mL",u:"mg/kg/h",rg:[.3,3]}
];

// Sequência rápida de intubação. d dose por kg [mín, máx] · un unidade · conc por mL
DB.iot = [
 {g:"Pré-medicação",n:"Fentanil",d:[1,3],un:"mcg",conc:50,o:"Opcional; 3 min antes."},
 {g:"Indução",n:"Etomidato",d:[.3,.3],un:"mg",conc:2,o:"Estável do ponto de vista hemodinâmico."},
 {g:"Indução",n:"Cetamina",d:[1,2],un:"mg",conc:50,o:"Boa no broncoespasmo e no choque."},
 {g:"Indução",n:"Propofol",d:[1.5,2],un:"mg",conc:10,o:"Causa hipotensão."},
 {g:"Indução",n:"Midazolam",d:[.1,.3],un:"mg",conc:5,o:"Início mais lento; hipotensão."},
 {g:"Bloqueio neuromuscular",n:"Succinilcolina",d:[1,1.5],un:"mg",conc:10,o:"Frasco de 100 mg em 10 mL. Evitar em hipercalemia, grande queimado e doença neuromuscular."},
 {g:"Bloqueio neuromuscular",n:"Rocurônio",d:[1,1.2],un:"mg",conc:10,o:"Reversão com sugamadex."}
];

DB.lab = [
 ["Hemograma",[["Hemoglobina (homem)","13,5 a 17,5 g/dL"],["Hemoglobina (mulher)","12 a 16 g/dL"],["Leucócitos","4.000 a 11.000/mm³"],["Plaquetas","150 a 450 mil/mm³"],["VCM","80 a 100 fL"]]],
 ["Eletrólitos",[["Sódio","135 a 145 mEq/L"],["Potássio","3,5 a 5,0 mEq/L"],["Cloro","98 a 107 mEq/L"],["Cálcio total","8,5 a 10,2 mg/dL"],["Cálcio iônico","1,12 a 1,32 mmol/L"],["Magnésio","1,7 a 2,4 mg/dL"],["Fósforo","2,5 a 4,5 mg/dL"]]],
 ["Rim",[["Creatinina","0,6 a 1,2 mg/dL"],["Ureia","15 a 45 mg/dL"],["Ácido úrico (homem)","3,5 a 7,2 mg/dL"],["Ácido úrico (mulher)","2,6 a 6,0 mg/dL"]]],
 ["Glicemia e lipídios",[["Glicemia de jejum","70 a 99 mg/dL"],["HbA1c normal","menor que 5,7%"],["HbA1c diabetes","6,5% ou mais"],["Colesterol total","menor que 190 mg/dL"],["HDL","maior que 40 mg/dL"],["Triglicerídeos","menor que 150 mg/dL"]]],
 ["Fígado e pâncreas",[["TGO (AST)","até 40 U/L"],["TGP (ALT)","até 41 U/L"],["Fosfatase alcalina","40 a 130 U/L"],["Bilirrubina total","até 1,2 mg/dL"],["Bilirrubina direta","até 0,3 mg/dL"],["Albumina","3,5 a 5,2 g/dL"],["Amilase","28 a 100 U/L"],["Lipase","até 60 U/L"]]],
 ["Coagulação",[["INR","0,8 a 1,2"],["TTPa (relação)","até 1,25"],["D-dímero","menor que 500 ng/mL FEU"],["Fibrinogênio","200 a 400 mg/dL"]]],
 ["Gasometria arterial",[["pH","7,35 a 7,45"],["pCO2","35 a 45 mmHg"],["Bicarbonato","22 a 26 mEq/L"],["PaO2","80 a 100 mmHg"],["Lactato","menor que 2 mmol/L"]]],
 ["Hormônios e outros",[["TSH","0,4 a 4,5 mUI/L"],["T4 livre","0,7 a 1,8 ng/dL"],["Proteína C reativa","menor que 5 mg/L"],["BNP","menor que 100 pg/mL"],["Ferritina (homem)","30 a 400 ng/mL"],["Ferritina (mulher)","15 a 150 ng/mL"],["Vitamina B12","200 a 900 pg/mL"]]]
];

DB.links = [
 ["Provas anteriores (Enare e PSU)",[["Enare: site oficial","https://enare.ebserh.gov.br","Cadernos de questões e gabaritos de cada edição"],["Enare: edições anteriores (gov.br)","https://www.gov.br/hubrasil/pt-br/ensino-e-pesquisa/exame-nacional-de-residencia-enare/edicoes-anteriores","Provas antigas em PDF"],["AREMG (PSU-MG)","https://www.aremg.org.br","Editais, provas e gabaritos do PSU de Minas"],["Banco de questões do PSU-MG por ano (Sanar)","https://sanarmed.com/questoes-de-concursos/prova/psu-mg/","Questões antigas com comentário; pode pedir cadastro"]]],
 ["Bulas e medicamentos",[["Bulário eletrônico da ANVISA","https://consultas.anvisa.gov.br/#/bulario/","Bula oficial e vigente de qualquer medicamento registrado"],["RENAME e protocolos do SUS (Conitec)","https://www.gov.br/conitec/pt-br","Protocolos clínicos e diretrizes terapêuticas"]]],
 ["Diretrizes",[["Ministério da Saúde","https://www.gov.br/saude/pt-br","Dengue, ISTs, pré-natal, imunização"],["Sociedade Brasileira de Cardiologia","https://www.portal.cardiol.br","Hipertensão, síndromes coronarianas, arritmias"],["Sociedade Brasileira de Diabetes","https://diretriz.diabetes.org.br","Diretriz atualizada continuamente"],["Sociedade Brasileira de Pediatria","https://www.sbp.com.br","Documentos científicos e calendário vacinal"],["FEBRASGO","https://www.febrasgo.org.br","Ginecologia e obstetrícia"],["GINA (asma)","https://ginasthma.org","Relatório anual"],["GOLD (DPOC)","https://goldcopd.org","Relatório anual"],["Instituto Latino Americano de Sepse","https://ilas.org.br","Protocolos de sepse"]]],
 ["Imagens e pesquisa",[["Radiopaedia","https://radiopaedia.org","Casos de radiologia"],["DermNet","https://dermnetnz.org","Atlas de dermatologia"],["LITFL ECG Library","https://litfl.com/ecg-library/","Biblioteca de ECG com traçados reais"],["PubMed","https://pubmed.ncbi.nlm.nih.gov","Busca de artigos"]]]
];

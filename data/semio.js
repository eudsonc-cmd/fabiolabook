// Exame físico baseado em evidências. Texto autoral. Razões de verossimilhança (RV) aproximadas de revisões
// sistemáticas e metanálises; variam entre estudos e populações. Use como ordem de grandeza.
// i: id · n: nome · d: introdução · it: itens [n: achado ou manobra, como: como fazer, v: o que significa, rv: RV+ e RV− quando houver]
DB.semio = [
{i:"principios",n:"Como usar o exame físico",d:"O achado do exame muda a probabilidade da doença. Quanto isso muda é medido pela razão de verossimilhança (RV).",it:[
 {n:"Sensibilidade e especificidade",como:"Sensibilidade: entre os doentes, quantos têm o achado. Especificidade: entre os sadios, quantos não têm.",v:"Achado muito sensível, quando ausente, ajuda a afastar (SnOut). Achado muito específico, quando presente, ajuda a confirmar (SpIn)."},
 {n:"Razão de verossimilhança",como:"RV+ = sensibilidade ÷ (1 − especificidade). RV− = (1 − sensibilidade) ÷ especificidade.",v:"RV+ acima de 10 ou RV− abaixo de 0,1 mudam muito a probabilidade. Entre 0,5 e 2 quase não mudam."},
 {n:"Regra prática de bolso",como:"Para probabilidades pré-teste entre 10% e 90%, some ou subtraia:",v:"RV de 2: +15 pontos percentuais. RV de 5: +30. RV de 10: +45. RV de 0,5: −15. RV de 0,2: −30. RV de 0,1: −45."},
 {n:"Probabilidade pré-teste",como:"Estime antes de examinar, pela história, idade, fatores de risco e prevalência local.",v:"O mesmo achado vale pouco quando a doença é muito improvável e muito quando ela já é provável."},
 {n:"Achado isolado x conjunto",como:"Escores clínicos (Wells, Centor, CURB-65, Alvarado) combinam achados.",v:"Em geral, um conjunto de achados tem desempenho melhor do que qualquer sinal isolado."}]},
{i:"vitais",n:"Sinais vitais",d:"Simples, objetivos e frequentemente os achados com mais valor.",it:[
 {n:"Hipotensão postural",como:"Medir PA e FC deitado e depois de 1 minuto em pé.",v:"Aumento da FC de 30 bpm ou mais, ou tontura intensa que impede ficar em pé, sugere perda volêmica grande (cerca de 1 litro). Pequenas quedas da PA são comuns em idosos e pouco específicas.",rv:"Perda volêmica grande: RV+ alta (acima de 10) para o aumento de FC ≥ 30 bpm; baixa sensibilidade para perdas moderadas"},
 {n:"Sinais vitais normais na suspeita de pneumonia",como:"Avaliar FC, FR e temperatura.",v:"Todos normais tornam pneumonia bem menos provável.",rv:"RV− em torno de 0,2 a 0,3"},
 {n:"Frequência respiratória",como:"Contar por 30 a 60 segundos sem o paciente perceber.",v:"Taquipneia é um dos achados mais precoces de deterioração clínica e está nos escores de sepse e pneumonia."},
 {n:"Pulso paradoxal",como:"Queda da PAS acima de 10 mmHg na inspiração, medida com esfigmomanômetro.",v:"No paciente com derrame pericárdico, pulso paradoxal acima de 10 a 12 mmHg sugere tamponamento.",rv:"Tamponamento: RV+ em torno de 3 a 5; ausência (abaixo de 10 mmHg) RV− em torno de 0,03"}]},
{i:"pescoco",n:"Pescoço e pressão venosa",d:"A veia jugular interna é um manômetro do coração direito.",it:[
 {n:"Turgência jugular",como:"Paciente a 45 graus, cabeça girada para a esquerda; medir a altura do topo da pulsação acima do ângulo esternal e somar 5 cm.",v:"PVC acima de 8 cmH2O sugere sobrecarga de volume ou disfunção do coração direito.",rv:"PVC elevada no exame para PVC elevada medida: RV+ em torno de 9"},
 {n:"Refluxo abdominojugular",como:"Pressionar o abdome por 10 a 15 segundos e observar a jugular.",v:"Elevação sustentada de 3 cm ou mais sugere pressões de enchimento elevadas no coração esquerdo.",rv:"RV+ em torno de 8 para pressão capilar elevada"},
 {n:"Sinal de Kussmaul",como:"A jugular sobe na inspiração em vez de cair.",v:"Pericardite constritiva, infarto de VD, cardiomiopatia restritiva."},
 {n:"Tireoide",como:"Palpar por trás com o paciente deglutindo.",v:"Bócio palpável tem boa correlação com aumento real; nódulo palpável pede ultrassom e TSH."}]},
{i:"pulmao",n:"Tórax e pulmão",d:"Inspeção, palpação, percussão e ausculta. A percussão continua valiosa para derrame.",it:[
 {n:"Macicez à percussão",como:"Percussão comparativa dos dois hemitórax, de cima para baixo.",v:"Macicez na base sugere derrame pleural.",rv:"Derrame: RV+ em torno de 8; percussão normal RV− em torno de 0,1 a 0,3"},
 {n:"Frêmito toracovocal diminuído",como:"Mão espalmada enquanto o paciente fala trinta e três.",v:"Reduzido em derrame e pneumotórax; aumentado na consolidação.",rv:"Derrame: RV+ em torno de 5"},
 {n:"Egofonia",como:"Ouvir o i falado pelo paciente: soa como é (anasalado).",v:"Consolidação ou topo de derrame.",rv:"Pneumonia: RV+ em torno de 4 a 8, sensibilidade baixa"},
 {n:"Estertores focais",como:"Ausculta em pontos simétricos.",v:"Sugerem pneumonia ou congestão; bilaterais nas bases, congestão ou fibrose.",rv:"Pneumonia: RV+ em torno de 2"},
 {n:"Tempo expiratório forçado",como:"Pedir para expirar com força após inspiração máxima, com o estetoscópio na traqueia.",v:"Acima de 6 segundos sugere obstrução ao fluxo aéreo (DPOC).",rv:"Obstrução: RV+ em torno de 4 a 6"},
 {n:"Desvio da traqueia",como:"Palpar a posição da traqueia na fúrcula.",v:"Afasta-se do lado do pneumotórax hipertensivo e de grandes derrames; desvia para o lado de atelectasia."}]},
{i:"coracao",n:"Coração",d:"Bulhas extras e sopros, interpretados junto com sintomas e pulsos. Veja também o atlas de ausculta.",it:[
 {n:"Terceira bulha (B3)",como:"Campânula no ápice, decúbito lateral esquerdo.",v:"Em adulto, sugere disfunção ventricular e pressões de enchimento elevadas.",rv:"Fração de ejeção baixa: RV+ em torno de 3 a 4; sensibilidade baixa (ausência não afasta)"},
 {n:"Ictus desviado",como:"Palpar o ictus em decúbito dorsal.",v:"Lateral à linha hemiclavicular sugere cardiomegalia e fração de ejeção reduzida.",rv:"Cardiomegalia: RV+ em torno de 5 a 10"},
 {n:"Sopro sistólico no foco aórtico",como:"Ouvir o foco aórtico e as carótidas.",v:"A ausência de sopro sistólico no foco aórtico praticamente afasta estenose aórtica moderada a grave.",rv:"Ausência de sopro: RV− em torno de 0,1"},
 {n:"Sinais de estenose aórtica grave",como:"Pulso carotídeo lento e de baixa amplitude, B2 reduzida, pico tardio do sopro.",v:"Esses achados aumentam a chance de estenose grave.",rv:"Pulso tardio: RV+ em torno de 3 a 4"},
 {n:"Sopro diastólico",como:"Sentado, inclinado para a frente, em expiração, borda esternal esquerda.",v:"Sopro diastólico é sempre patológico: insuficiência aórtica ou estenose mitral."},
 {n:"Manobras dinâmicas",como:"Valsalva, agachamento, levantar.",v:"Valsalva e ficar em pé aumentam o sopro da cardiomiopatia hipertrófica e diminuem a maioria dos outros; agachamento faz o oposto."}]},
{i:"abdome",n:"Abdome",d:"Inspeção, ausculta, percussão e palpação, nessa ordem.",it:[
 {n:"Macicez móvel",como:"Percutir do umbigo para o flanco; mudar o decúbito e percutir de novo.",v:"Sugere ascite.",rv:"Ascite: RV+ em torno de 2,5; ausência RV− em torno de 0,3"},
 {n:"Piparote (onda líquida)",como:"Mão do auxiliar na linha média; dar um piparote num flanco e sentir no outro.",v:"Específico para ascite volumosa.",rv:"Ascite: RV+ em torno de 5 a 10"},
 {n:"Ausência de abaulamento dos flancos",como:"Inspeção do abdome em decúbito.",v:"Flancos sem abaulamento tornam ascite improvável.",rv:"RV− em torno de 0,1 a 0,3"},
 {n:"Sinal de Murphy",como:"Palpar o hipocôndrio direito durante inspiração profunda; parada da inspiração por dor.",v:"Sugere colecistite aguda; desempenho modesto isoladamente.",rv:"Colecistite: RV+ em torno de 2 a 3"},
 {n:"Rigidez abdominal",como:"Palpação superficial: contração involuntária da parede.",v:"Sinal de peritonite.",rv:"Peritonite: RV+ em torno de 3 a 4"},
 {n:"Dor na fossa ilíaca direita e sinais de apendicite",como:"Ponto de McBurney, Rovsing, psoas e obturador.",v:"Dor que migra para a FID e dor no McBurney estão entre os achados mais úteis; os sinais clássicos isolados têm desempenho modesto.",rv:"Migração da dor: RV+ em torno de 2 a 3; ausência de dor na FID RV− em torno de 0,2"},
 {n:"Esplenomegalia",como:"Percussão do espaço de Traube e palpação com a mão direita a partir da fossa ilíaca direita.",v:"Baço palpável é quase sempre patológico no adulto.",rv:"Palpação: RV+ em torno de 8 a 9 quando a suspeita clínica é alta"}]},
{i:"neuro",n:"Neurológico",d:"Achados focais e sinais meníngeos.",it:[
 {n:"Rigidez de nuca, Kernig e Brudzinski",como:"Flexão passiva do pescoço; extensão do joelho com quadril fletido.",v:"Específicos, mas pouco sensíveis: a ausência não afasta meningite.",rv:"Ausência: RV− próxima de 1 (quase não ajuda a afastar)"},
 {n:"Desvio pronador",como:"Braços estendidos com palmas para cima e olhos fechados por 20 a 30 segundos.",v:"Pronação e queda de um braço sugerem lesão do neurônio motor superior.",rv:"Lesão hemisférica: RV+ em torno de 10"},
 {n:"Escalas pré-hospitalares de AVC",como:"Face, braço e fala (FAST / Cincinnati).",v:"Qualquer um alterado aumenta a probabilidade de AVC; os três normais reduzem.",rv:"Um alterado: RV+ em torno de 5; todos normais RV− em torno de 0,4"},
 {n:"Sinal de Babinski",como:"Estimular a borda lateral da planta do pé.",v:"Extensão do hálux sugere lesão piramidal; concordância entre examinadores é moderada."},
 {n:"Teste de Romberg",como:"Pés juntos, olhos abertos e depois fechados.",v:"Piora com olhos fechados sugere ataxia sensitiva (propriocepção), não cerebelar."}]},
{i:"musculo",n:"Musculoesquelético",d:"Manobras ortopédicas com melhor evidência.",it:[
 {n:"Teste de Lachman",como:"Joelho a 20 a 30 graus; estabilizar o fêmur e tracionar a tíbia para a frente.",v:"A melhor manobra clínica para ruptura do ligamento cruzado anterior.",rv:"RV+ em torno de 10 a 20; RV− em torno de 0,1 a 0,2"},
 {n:"Gaveta anterior",como:"Joelho a 90 graus; tracionar a tíbia para a frente.",v:"Útil, mas menos sensível que o Lachman na lesão aguda."},
 {n:"Dor à palpação da interlinha articular",como:"Palpar a interlinha medial e lateral.",v:"Sugere lesão meniscal; McMurray tem especificidade razoável e baixa sensibilidade.",rv:"McMurray: RV+ em torno de 2 a 3"},
 {n:"Elevação da perna estendida (Lasègue)",como:"Elevar a perna estendida; dor irradiada abaixo do joelho entre 30 e 70 graus.",v:"Sensível para radiculopatia por hérnia de disco lombar; o Lasègue cruzado (dor ao elevar a outra perna) é específico.",rv:"Lasègue: RV− em torno de 0,2 a 0,4; cruzado RV+ em torno de 3 a 4"},
 {n:"Ombro: arco doloroso e queda do braço",como:"Abdução ativa; abaixar lentamente o braço a partir de 90 graus.",v:"Arco doloroso sugere síndrome do impacto; queda do braço sugere ruptura do manguito.",rv:"Queda do braço: RV+ em torno de 3; combinação de achados melhora o desempenho"},
 {n:"Regras de Ottawa",como:"Tornozelo, pé e joelho: critérios clínicos para pedir radiografia.",v:"Muito sensíveis: quando negativas, dispensam a radiografia.",rv:"Tornozelo: RV− em torno de 0,05 a 0,1"}]},
{i:"vascular",n:"Vascular e extremidades",d:"Pulsos, edema e sinais de trombose.",it:[
 {n:"Pulsos pediosos e tibiais posteriores",como:"Palpar os dois e comparar os lados.",v:"Ausência dos dois pulsos aumenta a probabilidade de doença arterial periférica; confirmar com índice tornozelo-braquial.",rv:"Ausência: RV+ em torno de 9 a 10"},
 {n:"Sopro femoral",como:"Ausculta da região inguinal.",v:"Sugere doença arterial periférica.",rv:"RV+ em torno de 5"},
 {n:"Sinais isolados de TVP",como:"Edema, dor à palpação, sinal de Homans.",v:"Isolados têm baixo valor; use o escore de Wells com D-dímero e Doppler.",rv:"Homans: RV próxima de 1"},
 {n:"Massa pulsátil abdominal",como:"Palpar com as duas mãos a aorta acima do umbigo.",v:"Sugere aneurisma de aorta; sensibilidade aumenta com o tamanho e cai na obesidade.",rv:"Aneurisma de 5 cm ou mais: RV+ em torno de 15"},
 {n:"Tempo de enchimento capilar",como:"Pressionar a polpa digital por 5 segundos; normal até 2 a 3 segundos.",v:"Prolongado sugere má perfusão; usado em sepse e desidratação infantil."}]},
{i:"pediatria",n:"Pediatria e desidratação",d:"Achados com melhor evidência para estimar desidratação na criança.",it:[
 {n:"Enchimento capilar prolongado",como:"Mais de 2 segundos em ambiente aquecido.",v:"Um dos melhores sinais isolados de desidratação de 5% ou mais.",rv:"RV+ em torno de 4,5"},
 {n:"Turgor cutâneo reduzido",como:"Prega na parede abdominal que volta devagar.",v:"Sugere desidratação.",rv:"RV+ em torno de 2,5"},
 {n:"Padrão respiratório anormal",como:"Respiração profunda e rápida (acidose).",v:"Sugere desidratação com acidose.",rv:"RV+ em torno de 2"},
 {n:"Combinação de sinais",como:"Mucosas secas, ausência de lágrimas, olhos fundos, estado geral.",v:"Três ou mais sinais de desidratação têm melhor desempenho do que qualquer sinal isolado; o peso é o padrão-ouro."}]}
];

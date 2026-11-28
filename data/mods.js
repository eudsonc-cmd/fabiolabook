// Módulos de condutas, agrupados. Carregado depois de todos os arquivos de condutas.
(function () {
  // Condutas antigas que mudam de módulo.
  const move = {
    pac: "Pneumologia", itu: "Infectologia", has: "Cardiologia", dm2: "Endocrinologia", icc: "Cardiologia", fa: "Cardiologia",
    enxaqueca: "Neurologia", dengue: "Infectologia", lra: "Nefrologia", celulite: "Infectologia", tb: "Infectologia",
    drge: "Gastroenterologia", depressao: "Psiquiatria", gota: "Reumatologia", lombalgia: "Ortopedia",
    vertigem: "Otorrinolaringologia", zoster: "Dermatologia", escabiose: "Dermatologia",
    apendicite: "Cirurgia geral", pancreatite: "Cirurgia geral", colecistite: "Cirurgia geral",
    tce: "Trauma", queimaduras: "Trauma",
    prenatal: "Obstetrícia", preeclampsia: "Obstetrícia", hpp: "Obstetrícia", tpp: "Obstetrícia", mastite: "Obstetrícia",
    vulvovaginites: "Ginecologia", dip: "Ginecologia", contracepcao: "Ginecologia"
  };
  DB.conds.forEach(c => { if (move[c.i]) c.a = move[c.i]; });

  DB.mods = [
    { g: "Urgência", m: ["Emergência", "Trauma"] },
    { g: "Clínica médica", m: ["Clínica geral", "Cardiologia", "Pneumologia", "Gastroenterologia", "Nefrologia", "Endocrinologia", "Infectologia", "Neurologia", "Reumatologia", "Hematologia", "Dermatologia", "Geriatria e cuidados paliativos", "Oncologia"] },
    { g: "Cirurgia e especialidades cirúrgicas", m: ["Cirurgia geral", "Urologia", "Cirurgia vascular", "Coloproctologia", "Cirurgia torácica", "Cabeça e pescoço", "Cirurgia plástica", "Ortopedia", "Otorrinolaringologia", "Oftalmologia"] },
    { g: "Mulher e criança", m: ["Ginecologia", "Obstetrícia", "Pediatria", "Neonatologia"] },
    { g: "Saúde mental e comunidade", m: ["Psiquiatria", "Medicina de família e comunidade"] }
  ];
  // Qualquer área fora da lista aparece no fim, para nenhuma conduta ficar escondida.
  const known = new Set(DB.mods.flatMap(g => g.m)), extra = [...new Set(DB.conds.map(c => c.a))].filter(a => !known.has(a));
  if (extra.length) DB.mods.push({ g: "Outros", m: extra });
})();

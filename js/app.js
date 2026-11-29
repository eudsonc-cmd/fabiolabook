(() => {
  const DB = window.DB, CALCS = window.CALCS, ECG = window.ECG;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LS = {
    g(k, d) { try { const v = JSON.parse(localStorage.getItem("fb:" + k)); return v ?? d; } catch (e) { return d; } },
    s(k, v) { try { localStorage.setItem("fb:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const fmt = (n, d = 1) => Number(n).toLocaleString("pt-BR", { maximumFractionDigits: d });
  const byId = (arr, id, k = "i") => arr.find(x => x[k] === id);

  // ───────── Ícones
  const I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    pill: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10h7M8.5 14h7M8.5 18h4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>',
    back: '<path class="chevron" d="M15 5l-7 7 7 7"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>',
    ecg: '<path d="M2 12h4l2-6 4 12 3-9 1.5 3H22"/>',
    note: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8.5 12h7M8.5 16h7"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    steth: '<path d="M6 3v5a5 5 0 0 0 10 0V3M11 13v2a5 5 0 0 0 10 0v-1"/><circle cx="21" cy="12" r="2"/>',
    wave: '<path d="M2 12h3l2-6 3 12 3-9 2 6 2-3h5"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'
  };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  // ───────── Estado salvo
  const favs = () => LS.g("fav", []);
  const notes = () => LS.g("notes", {});
  const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 1800); };
  const setTheme = t => { document.documentElement.dataset.theme = t; $('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#ffffff"; };

  // Índice único para busca, favoritos e notas. Chave: tipo:id
  const INDEX = [
    ...DB.drugs.map(d => ({ key: "d:" + d.i, href: "#/bula/" + d.i, n: d.n, sub: d.c.split(" · ")[1], tag: "Fármaco", hay: norm(d.n + " " + d.c) })),
    ...DB.conds.map(c => ({ key: "c:" + c.i, href: "#/conduta/" + c.i, n: c.n, sub: c.a, tag: "Conduta", hay: norm(c.n + " " + c.a + " " + c.s) })),
    ...CALCS.map(c => ({ key: "k:" + c.id, href: "#/c/" + c.id, n: c.n, sub: c.cat, tag: "Cálculo", hay: norm(c.n + " " + c.cat + " " + c.d) })),
    ...DB.resumos.map(r => ({ key: "m:" + r.i, href: "#/resumo/" + r.i, n: r.t, sub: "Resumo · " + DB.areas[r.a], tag: "Resumo", hay: norm(r.t + " resumo apostila " + DB.areas[r.a]) })),
    ...DB.aulas.map(x => ({ key: "v:" + x.i, href: "#/aula/" + x.i, n: x.n, sub: x.tipo, tag: "Aula", hay: norm(x.n + " " + x.d + " aula video") })),
    ...DB.semio.flatMap(s => s.it.map(x => ({ key: "x:" + s.i, href: "#/semio/" + s.i, n: x.n, sub: "Exame físico · " + s.n, tag: "Semio", hay: norm(x.n + " " + s.n + " exame fisico semiologia " + x.v) }))),
    ...AUSC.list.map(x => ({ key: "s:" + x.i, href: "#/som/" + x.i, n: x.n, sub: "Ausculta · " + x.g, tag: "Som", hay: norm(x.n + " " + x.g + " ausculta som sopro") })),
    ...DB.atlas.map(x => ({ key: "r:" + x.i, href: "#/rx/" + x.i, n: x.n, sub: x.m + " · " + x.s, tag: "Imagem", hay: norm(x.n + " " + x.m + " " + x.s + " raio x radiografia tomografia ressonancia imagem") })),
    ...ECG.list.map(e => ({ key: "e:" + e.i, href: "#/ecg/" + e.i, n: e.n, sub: "Atlas de ECG", tag: "ECG", hay: norm(e.n + " ecg eletrocardiograma") }))
  ];
  const row = x => `<a class="row" href="${x.href}"><span class="t"><b>${x.n}</b>${x.sub ? `<small>${x.sub}</small>` : ""}</span>${x.tag ? `<span class="k">${x.tag}</span>` : ic("back")}</a>`;
  const list = (items, empty = "Nada encontrado.") => items.length ? `<div class="list">${items.map(row).join("")}</div>` : `<p class="empty">${empty}</p>`;
  const sec = (t, r = "") => `<div class="sec"><h2>${t}</h2>${r}</div>`;
  const card = (t, body, cls = "") => body ? `<section class="card ${cls}"><h3>${t}</h3>${body}</section>` : "";
  const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const noteBox = key => `<section class="card"><h3>Minhas anotações</h3><textarea class="in" data-note="${key}" placeholder="Escreva aqui o que quiser lembrar sobre este item.">${esc(notes()[key] || "")}</textarea></section>`;
  const chips = (arr, on) => `<div class="chips" role="tablist">${arr.map(c => `<button class="chip${c === on ? " on" : ""}" data-chip="${esc(c)}">${c}</button>`).join("")}</div>`;
  const searchBox = (id, ph) => `<label class="search">${ic("search")}<input id="${id}" type="search" placeholder="${ph}" autocomplete="off" aria-label="${ph}"></label>`;

  // ───────── Início
  function home() {
    const h = new Date().getHours(), hi = h < 5 ? "Boa madrugada" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
    const fv = favs().map(k => INDEX.find(x => x.key === k)).filter(Boolean);
    const st = LS.g("quiz", {}), done = Object.keys(st).length;
    const tile = (href, icon, t, hot) => `<a class="tile${hot ? " hot" : ""}" href="${href}">${ic(icon)}<span>${t}</span></a>`;
    return { title: '<img class="brand-logo" src="img/logo.svg" width="454" height="100" alt="FabíolaBook">', theme: true, html: `
      <section class="hero"><p class="eyebrow">${hi}, Fabíola</p><h1>O que você precisa agora?</h1>
      ${searchBox("q", "Fármaco, conduta, escore ou ECG")}</section>
      <div id="res"></div>
      <div id="homeBody">
        <div class="grid">
          ${tile("#/emerg", "bolt", "Emergência", 1)}${tile("#/bulario", "pill", "Bulário")}${tile("#/condutas", "clip", "Condutas")}
          ${tile("#/calc", "calc", "Calculadoras")}${tile("#/atlas", "ecg", "Atlas de imagens")}${tile("#/lab", "flask", "Valores de referência")}
          ${tile("#/estudo", "cap", "Questões")}${tile("#/notas", "note", "Anotações")}${tile("#/fontes", "link", "Atualização")}
          ${tile("#/semio", "steth", "Exame físico")}${tile("#/ausculta", "wave", "Ausculta")}${tile("#/aulas", "play", "Aulas")}${tile("#/resumos", "note", "Resumos")}${tile("#/flash", "cap", "Flashcards")}
        </div>
        ${sec("Favoritos", fv.length ? `<span>${fv.length}</span>` : "")}
        ${list(fv, "Toque na estrela de um fármaco, conduta ou cálculo para deixá-lo aqui.")}
        ${sec("Estudo")}
        <a class="card" href="#/semestre"><h3>${esc(DB.semestre.nome)}</h3><p>${DB.semestre.temas.length ? DB.semestre.temas.length + (DB.semestre.temas.length === 1 ? " tema" : " temas") + " do semestre, com aulas, resumos e questões." : "Envie ao Claude o material do semestre e ele monta aulas, resumos e questões por tema."}</p></a>
        <a class="card" href="#/estudo"><h3>Banco de questões</h3><p>${done ? `${done} de ${DB.questions.length} questões respondidas.` : `${DB.questions.length} questões comentadas nas cinco grandes áreas.`}</p>
        <div class="prog"><i style="width:${done / DB.questions.length * 100}%"></i></div></a>
        <p class="note">Material de apoio ao estudo e à consulta rápida. Não substitui o julgamento clínico, a bula oficial nem os protocolos da instituição. Confira sempre a dose antes de prescrever.</p>
      </div>`,
      after() {
        $("#q").addEventListener("input", e => {
          const q = norm(e.target.value.trim()), on = q.length >= 2;
          $("#homeBody").hidden = on;
          $("#res").innerHTML = on ? list(INDEX.filter(x => x.hay.includes(q)).slice(0, 40), "Nada encontrado para essa busca.") : "";
        });
      } };
  }

  // ───────── Bulário
  function bulario() {
    const groups = ["Todos", ...new Set(DB.drugs.map(d => d.c.split(" · ")[0]))];
    let g = "Todos", q = "";
    const draw = () => {
      const it = DB.drugs.filter(d => (g === "Todos" || d.c.startsWith(g)) && norm(d.n + " " + d.c).includes(q)).sort((a, b) => a.n.localeCompare(b.n, "pt"))
        .map(d => ({ href: "#/bula/" + d.i, n: d.n, sub: d.c.split(" · ")[1] }));
      $("#lst").innerHTML = list(it);
    };
    return { title: "Bulário", html: `${searchBox("q", "Buscar fármaco ou classe")}${chips(groups, g)}<div id="lst"></div>
      <p class="note">${DB.drugs.length} fármacos de uso frequente, em resumo. Cada página abre a bula oficial e vigente no bulário da ANVISA.</p>`,
      after() {
        draw();
        $("#q").addEventListener("input", e => { q = norm(e.target.value.trim()); draw(); });
        $(".chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; g = b.dataset.chip; $$(".chip").forEach(c => c.classList.toggle("on", c === b)); draw(); });
      } };
  }
  function bula(id) {
    const d = byId(DB.drugs, id); if (!d) return bulario();
    const [grupo, classe] = d.c.split(" · "), k = d.k;
    const ped = k ? `<section class="card dose"><h3>Dose pediátrica pelo peso</h3><label class="field"><span>Peso da criança (kg)</span><input id="pw" type="number" inputmode="decimal" min="0" step="0.1" placeholder="Ex.: 14"></label>
      <div id="pr" class="result nil">Informe o peso para calcular.</div><p class="note">Apresentação usada no cálculo: ${k.ap}.</p></section>` : "";
    return { title: d.n, back: 1, fav: "d:" + d.i, html: `
      <header class="dh"><span class="tag">${grupo}</span><h1>${d.n}</h1><p>${classe}</p></header>
      ${card("Apresentações", `<p>${d.ap}</p>`)}${card("Adulto", `<p>${d.ad}</p>`, "dose")}${card("Pediatria", d.pd && `<p>${d.pd}</p>`, "dose")}${ped}
      ${card("Função renal", d.r && `<p>${d.r}</p>`)}${card("Gestação e lactação", d.g && `<p>${d.g}</p>`)}
      ${card("Contraindicações", d.ci && `<p>${d.ci}</p>`, "alert")}${card("Efeitos adversos", d.ea && `<p>${d.ea}</p>`)}${card("Observações", d.o && `<p>${d.o}</p>`)}
      <a class="btn ghost" target="_blank" rel="noopener" href="https://consultas.anvisa.gov.br/#/bulario/q/?nomeProduto=${encodeURIComponent(d.n.split(" (")[0].split(" + ")[0])}">${ic("link")} Abrir bula oficial na ANVISA</a>
      ${noteBox("d:" + d.i)}`,
      after() {
        if (!k) return;
        $("#pw").addEventListener("input", e => {
          const p = parseFloat(e.target.value), out = $("#pr");
          if (!(p > 0)) { out.className = "result nil"; out.textContent = "Informe o peso para calcular."; return; }
          const n = k.n || 1, per = k.dose ? k.dose : k.dia.map(x => x / n), capDose = k.dose ? k.max : k.max / n;
          const mg = per.map(x => Math.min(x * p, capDose)), same = mg[0] === mg[1];
          const dec = mg[1] < 10 ? 2 : 0, r = a => same ? fmt(a[0], dec) : fmt(a[0], dec) + " a " + fmt(a[1], dec);
          out.className = "result";
          out.innerHTML = `<div class="v">${r(mg)} mg por dose</div><div class="x">${same ? fmt(mg[0] / k.conc, 1) : fmt(mg[0] / k.conc, 1) + " a " + fmt(mg[1] / k.conc, 1)} mL por dose, ${k.int}.${mg[1] >= capDose ? " Dose limitada ao máximo por tomada." : ""}</div>`;
        });
      } };
  }

  // ───────── Condutas
  function condutas(arg) {
    const mods = DB.mods.flatMap(g => g.m), mod = arg !== undefined && mods[+arg];
    const rows = (f, sub) => list(DB.conds.filter(f).sort((x, y) => x.n.localeCompare(y.n, "pt")).map(c => ({ href: "#/conduta/" + c.i, n: c.n, sub: sub ? c.a : c.s })));
    const hit = (c, q) => norm(c.n + " " + c.s + " " + c.a).includes(q);
    if (mod) return { title: mod, back: 1, html: `<header class="dh"><span class="tag">Módulo</span><h1>${mod}</h1><p>${DB.conds.filter(c => c.a === mod).length} condutas</p></header>${searchBox("q", "Buscar em " + mod)}<div id="lst"></div>`,
      after() { const draw = q => $("#lst").innerHTML = rows(c => c.a === mod && hit(c, q)); draw(""); $("#q").addEventListener("input", e => draw(norm(e.target.value.trim()))); } };
    let n = 0;
    const menu = DB.mods.map(g => sec(g.g) + list(g.m.map(m => { const k = DB.conds.filter(c => c.a === m).length; return { href: "#/condutas/" + n++, n: m, sub: k + (k === 1 ? " conduta" : " condutas") }; }))).join("");
    return { title: "Condutas", html: `${searchBox("q", "Buscar em " + DB.conds.length + " condutas")}<div id="lst"></div>`,
      after() { const draw = q => $("#lst").innerHTML = q ? rows(c => hit(c, q), 1) : menu; draw(""); $("#q").addEventListener("input", e => draw(norm(e.target.value.trim()))); } };
  }
  function conduta(id) {
    const c = byId(DB.conds, id); if (!c) return condutas();
    const rel = [...(c.ca || []).map(k => INDEX.find(x => x.key === "k:" + k)), ...(c.dr || []).map(k => INDEX.find(x => x.key === "d:" + k))].filter(Boolean);
    return { title: c.n, back: 1, fav: "c:" + c.i, html: `
      <header class="dh"><span class="tag">${c.a}</span><h1>${c.n}</h1><p>${c.s}</p></header>
      ${card("Avaliar", c.av && ul(c.av))}
      ${c.rx.map((r, i) => `<section class="card rx"><div class="rxh"><h3>${r.t}</h3><button class="mini" data-copy="${i}">${ic("copy")} Copiar</button></div><ol>${r.l.map(x => `<li>${x}</li>`).join("")}</ol></section>`).join("")}
      ${card("Atenção", c.al && ul(c.al), "alert")}
      ${rel.length ? sec("Relacionados") + list(rel) : ""}
      ${noteBox("c:" + c.i)}`,
      after() {
        $$("[data-copy]").forEach(b => b.addEventListener("click", () => {
          const r = c.rx[+b.dataset.copy], txt = c.n + " · " + r.t + "\n" + r.l.map((x, i) => (i + 1) + ". " + x).join("\n");
          (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("Prescrição copiada"), () => toast("Não foi possível copiar"));
        }));
      } };
  }

  // ───────── Calculadoras
  function calcs() {
    const cats = [...new Set(CALCS.map(c => c.cat))];
    return { title: "Calculadoras", html: `${searchBox("q", "Buscar cálculo ou escore")}<div id="lst"></div>`,
      after() {
        const draw = q => $("#lst").innerHTML = cats.map(cat => { const it = CALCS.filter(c => c.cat === cat && norm(c.n + " " + c.d).includes(q)).map(c => ({ href: "#/c/" + c.id, n: c.n, sub: c.d })); return it.length ? sec(cat) + list(it) : ""; }).join("") || `<p class="empty">Nada encontrado.</p>`;
        draw(""); $("#q").addEventListener("input", e => draw(norm(e.target.value.trim())));
      } };
  }
  function calcOne(id) {
    const c = byId(CALCS, id, "id"); if (!c) return calcs();
    const field = f => f.t === "c" ? `<label class="chk"><input type="checkbox" data-k="${f.k}"><span>${f.l}</span>${f.p !== undefined ? `<em>${f.p > 0 ? "+" : ""}${fmt(f.p)}</em>` : ""}</label>`
      : f.t === "s" ? `<label class="field"><span>${f.l}</span><select data-k="${f.k}"><option value="">Selecione</option>${f.o.map(o => `<option value="${o[1]}">${o[0]}</option>`).join("")}</select></label>`
      : f.t === "d" ? `<label class="field"><span>${f.l}</span><input type="date" data-k="${f.k}"></label>`
      : `<label class="field"><span>${f.l}${f.u ? " (" + f.u + ")" : ""}</span><input type="number" inputmode="decimal" step="any" data-k="${f.k}"></label>`;
    return { title: c.n, back: 1, fav: "k:" + c.id, html: `
      <header class="dh"><span class="tag">${c.cat}</span><h1>${c.n}</h1>${c.d ? `<p>${c.d}</p>` : ""}</header>
      <section class="card" id="form">${c.f.map(field).join("")}</section>
      <div id="out" class="result nil" aria-live="polite">Preencha os campos para ver o resultado.</div>`,
      after() {
        const run = () => {
          const v = {};
          $$("[data-k]").forEach(el => { v[el.dataset.k] = el.type === "checkbox" ? el.checked : el.type === "date" ? el.value : el.value === "" ? NaN : parseFloat(el.value.replace(",", ".")); });
          const r = c.r(v), out = $("#out");
          if (!r) { out.className = "result nil"; out.textContent = "Preencha os campos para ver o resultado."; return; }
          out.className = "result " + (r.lv || ""); out.innerHTML = `<div class="v">${r.v}</div>${r.t ? `<div class="x">${r.t}</div>` : ""}`;
        };
        $("#form").addEventListener("input", run); run();
      } };
  }

  // ───────── Estudo e questões
  let Q = null;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Questões importadas pela usuária ficam só neste aparelho (localStorage "uq"), com chave "u" + id no desempenho.
  const UQ = () => LS.g("uq", []);
  // Questões do semestre: chave "s" + posição, para não se misturarem com as importadas.
  // Chave estável: "s" + semestre + hash do enunciado, assim reordenar temas não troca o histórico.
  const hq = s => { let h = 5381; for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const SQ = new Map((DB.semestre.temas || []).flatMap(t => (t.q || []).map(q => ["s" + (DB.semestre.inicio || "x") + ":" + hq(q.q), { ...q, a: t.a ?? 0, b: "Semestre", tema: t.t }])));
  const getQ = k => typeof k === "string" ? (k[0] === "u" ? UQ().find(x => "u" + x.id === k) : SQ.get(k)) : DB.questions[k];
  const allKeys = () => [...DB.questions.map((q, n) => n), ...SQ.keys(), ...UQ().map(x => "u" + x.id)];
  const keyOf = k => /^[us]/.test(k) ? k : Number(k);
  const fonte = q => q.b ? q.b + (q.y ? " " + q.y : "") : "";
  function estudo() {
    const uq = UQ(), keys = allKeys(), valid = new Set(keys.map(String));
    const st = LS.g("quiz", {}), ids = Object.keys(st).filter(k => valid.has(k)), okN = ids.filter(i => st[i]).length, wrong = ids.filter(i => !st[i]);
    const provas = [...new Set(uq.map(fonte))].filter(Boolean).sort();
    const bars = DB.areas.map((a, i) => { const qs = keys.map(n => ({ q: getQ(n), n })).filter(x => x.q.a === i), done = qs.filter(x => x.n in st), ok = done.filter(x => st[x.n]).length;
      return `<div class="bar"><span>${a}</span><div class="prog"><i style="width:${done.length ? ok / done.length * 100 : 0}%"></i></div><span>${done.length ? Math.round(ok / done.length * 100) + "%" : "–"}</span></div>`; }).join("");
    return { title: "Estudo", html: `
      <p class="note">${DB.questions.length} questões autorais no estilo PSU e Enare${uq.length ? " e " + uq.length + " importadas de provas" : ""}.</p><div class="stat"><div><b>${ids.length}</b><small>respondidas</small></div><div><b>${ids.length ? Math.round(okN / ids.length * 100) + "%" : "–"}</b><small>de acerto</small></div><div><b>${wrong.length}</b><small>para rever</small></div></div>
      <button class="btn" data-go="all" data-n="10">Simulado rápido · 10 questões</button><div class="row2"><button class="btn ghost" data-go="all" data-n="30">30 questões</button><button class="btn ghost" data-go="all" data-n="50">50 questões</button></div>
      <button class="btn ghost" data-go="casos" data-n="20">Casos clínicos · ${DB.questions.filter(q => q.cc).length} questões</button>
      <a class="btn ghost" href="#/fontes">Provas oficiais anteriores do Enare e do PSU</a>
      <a class="btn ghost" href="#/semestre">${esc(DB.semestre.nome)}</a>
      <a class="btn ghost" href="#/resumos">Resumos de uma página · ${DB.resumos.length}</a>
      <a class="btn ghost" href="#/aulas">Aulas em vídeo · ${DB.aulas.length}</a>
      <a class="btn ghost" href="#/flash">Flashcards · ${DB.flash.length} cartões</a>
      ${wrong.length ? `<button class="btn ghost" data-go="wrong">Rever as ${wrong.length} que errei</button>` : ""}
      ${sec("Por área")}
      <div class="list">${DB.areas.map((a, i) => `<a class="row" href="#" data-go="${i}"><span class="t"><b>${a}</b><small>${keys.filter(k => getQ(k).a === i).length} questões</small></span>${ic("back")}</a>`).join("")}</div>
      ${sec("Questões de provas")}
      ${provas.length ? `<div class="list">${provas.map(p => `<a class="row" href="#" data-go="p:${esc(p)}"><span class="t"><b>${p}</b><small>${((n) => n + (n === 1 ? " questão importada" : " questões importadas"))(uq.filter(x => fonte(x) === p).length)}</small></span>${ic("back")}</a>`).join("")}</div>
        <button class="btn ghost" data-go="prov" data-n="30">Simulado só com questões de provas · 30</button>` : `<p class="note">Cole aqui questões das provas do Enare, do PSU ou de outras bancas. Elas entram nos simulados mostrando a banca e o ano.</p>`}
      <a class="btn ghost" href="#/importar">${uq.length ? "Importar mais ou gerenciar" : "Importar questões de provas"}</a>
      ${sec("Desempenho")}<section class="card">${bars}</section>
      ${sec("Semiologia")}${list([{ href: "#/semio", n: "Exame físico baseado em evidências", sub: DB.semio.length + " temas, com razões de verossimilhança" }])}
      ${sec("Imagens e sons")}${list([{ href: "#/atlas", n: "Atlas de imagens", sub: DB.atlas.length + " casos de radiologia e " + ECG.list.length + " traçados de ECG" }, { href: "#/ausculta", n: "Atlas de ausculta", sub: AUSC.list.length + " sons de coração, pulmão, vasos e abdome" }])}
      ${ids.length ? `<button class="btn ghost" id="rst">Zerar meu desempenho</button>` : ""}`,
      after() {
        $$("[data-go]").forEach(b => b.addEventListener("click", e => {
          e.preventDefault(); const g = b.dataset.go, all = allKeys(), n = +(b.dataset.n || 10);
          let pool, name;
          if (g === "all") { pool = shuffle(all).slice(0, n); name = "Simulado"; }
          else if (g === "casos") { pool = shuffle(all.filter(k => getQ(k).cc)).slice(0, n); name = "Casos clínicos"; }
          else if (g === "wrong") { pool = shuffle(wrong.map(keyOf)); name = "Revisão"; }
          else if (g === "prov") { pool = shuffle(all.filter(k => typeof k === "string" && k[0] === "u")).slice(0, n); name = "Provas"; }
          else if (g.startsWith("p:")) { const p = g.slice(2); pool = shuffle(all.filter(k => typeof k === "string" && k[0] === "u" && fonte(getQ(k)) === p)); name = p; }
          else { pool = shuffle(all.filter(k => getQ(k).a === +g)); name = DB.areas[+g]; }
          Q = { pool, i: 0, ok: 0, name }; location.hash = "#/quiz";
        }));
        const r = $("#rst"); if (r) r.addEventListener("click", () => { if (confirm("Apagar todo o histórico de respostas?")) { LS.s("quiz", {}); go(); } });
      } };
  }
  // ───────── Importar questões de provas (texto colado; fica só no aparelho)
  const AREA_ALIAS = { "clinica medica": 0, "clinica": 0, "cm": 0, "cirurgia": 1, "cirurgia geral": 1, "pediatria": 2, "ped": 2,
    "ginecologia e obstetricia": 3, "ginecologia": 3, "obstetricia": 3, "go": 3, "preventiva": 4, "medicina preventiva": 4, "medicina preventiva e social": 4, "saude coletiva": 4, "mfc": 4, "medicina de familia e comunidade": 4 };
  function parseProvas(txt, def) {
    const out = [], erros = []; let ctx = { ...def }, cur = null, campo = null, gabs = {};
    const fecha = () => { if (cur) { out.push(cur); cur = null; } campo = null; };
    const linhas = txt.replace(/\r/g, "").split("\n");
    for (let raw of linhas) {
      const l = raw.trim(); if (!l) { if (campo === "e") campo = null; continue; }
      let m;
      if ((m = l.match(/^banca\s*:\s*(.+)$/i))) { fecha(); ctx.b = m[1].trim(); continue; }
      if ((m = l.match(/^ano\s*:\s*(\d{4})/i))) { fecha(); ctx.y = m[1]; continue; }
      if ((m = l.match(/^(?:á|a)rea\s*:\s*(.+)$/i))) { fecha(); const k = AREA_ALIAS[norm(m[1]).trim()]; if (k === undefined) erros.push("Área não reconhecida: " + m[1]); else ctx.a = k; continue; }
      if ((m = l.match(/^gabaritos?\s*:?\s*(.*)$/i)) && (!m[1] || /\d+\s*[-–:.)]?\s*[A-Ea-e]\b.*\d+\s*[-–:.)]?\s*[A-Ea-e]\b/.test(m[1]))) {
        fecha(); campo = "gab"; if (m[1]) for (const g of m[1].matchAll(/(\d+)\s*[-–:.)]?\s*([A-Ea-e])\b/g)) gabs[g[1]] = g[2].toUpperCase(); continue; }
      if (campo === "gab" && /^\d+\s*[-–:.)]?\s*[A-Ea-e]\b/.test(l)) { for (const g of l.matchAll(/(\d+)\s*[-–:.)]?\s*([A-Ea-e])\b/g)) gabs[g[1]] = g[2].toUpperCase(); continue; }
      if ((m = l.match(/^(?:quest(?:ã|a)o\s*)?(\d{1,3})\s*[).:–-]\s*(.*)$/i)) && campo !== "e") { fecha(); cur = { n: m[1], q: m[2], o: [], b: ctx.b, y: ctx.y, a: ctx.a }; campo = "q"; continue; }
      if (cur && (m = l.match(/^\(?([A-Ea-e])\s*[).:–-]\s*(.+)$/))) { const k = "ABCDE".indexOf(m[1].toUpperCase()); if (k === cur.o.length) { cur.o.push(m[2]); campo = "o"; continue; } }
      if (cur && (m = l.match(/^(?:gabarito|resposta|correta)\s*:\s*\(?([A-Ea-e])\b/i))) { cur.g = m[1].toUpperCase(); campo = null; continue; }
      if (cur && (m = l.match(/^(?:coment(?:á|a)rio|explica(?:ç|c)(?:ã|a)o)\s*:\s*(.*)$/i))) { cur.e = m[1]; campo = "e"; continue; }
      if (cur && (m = l.match(/^tema\s*:\s*(.+)$/i))) { cur.t = m[1]; continue; }
      if (cur && campo === "q") { cur.q += "\n" + l; continue; }
      if (cur && campo === "o") { cur.o[cur.o.length - 1] += " " + l; continue; }
      if (cur && campo === "e") { cur.e += " " + l; continue; }
    }
    fecha();
    const ok = [];
    out.forEach(x => {
      const g = x.g || gabs[x.n], nome = (x.b || "Sem banca") + (x.y ? " " + x.y : "") + ", questão " + x.n;
      if (x.o.length < 2) return erros.push(nome + ": não encontrei as alternativas (use A) B) C) D) no começo da linha).");
      if (!g) return erros.push(nome + ": sem gabarito (anulada?). Não importei.");
      const c = "ABCDE".indexOf(g); if (c >= x.o.length) return erros.push(nome + ": gabarito " + g + " não existe entre as alternativas.");
      if (!x.b || !x.y) return erros.push(nome + ": falta a banca ou o ano.");
      if (x.a === undefined) return erros.push(nome + ": falta a área.");
      ok.push({ q: x.q.trim(), o: x.o, c, a: x.a, b: x.b, y: x.y, e: (x.e || "").trim(), t: x.t || "", n: x.n });
    });
    return { ok, erros };
  }
  const EXEMPLO = "Banca: Enare\nAno: 2024\nÁrea: Clínica médica\n\n1. Enunciado da questão, pode ocupar\nvárias linhas.\nA) primeira alternativa\nB) segunda alternativa\nC) terceira alternativa\nD) quarta alternativa\nGabarito: C\nComentário: opcional.\n\n2. Próxima questão...\nA) ...\nB) ...\nC) ...\nD) ...\nGabarito: A";
  function importar() {
    const uq = UQ(), grupos = [...new Set(uq.map(fonte))].sort();
    return { title: "Importar questões", back: 1, html: `
      <p class="note">Cole o texto das questões de uma prova (copiado do PDF oficial, por exemplo). Elas ficam guardadas só neste aparelho e entram nos simulados com a banca e o ano.</p>
      <section class="card">
        <div class="row2"><label class="field"><span>Banca</span><input id="ib" placeholder="Enare, PSU-MG…"></label><label class="field"><span>Ano</span><input id="iy" inputmode="numeric" maxlength="4" placeholder="2024"></label></div>
        <label class="field"><span>Área (se o texto não disser)</span><select id="ia"><option value="">Escolha</option>${DB.areas.map((x, i) => `<option value="${i}">${x}</option>`).join("")}</select></label>
        <label class="field"><span>Questões</span><textarea id="it" rows="12" placeholder="${esc(EXEMPLO)}"></textarea></label>
        <button class="btn" id="iprev">Conferir</button>
        <div id="ires"></div>
      </section>
      <details class="card"><summary><b>Como escrever</b></summary>
        <p class="note">Cada questão começa com o número (1. ou 1) ou Questão 1). As alternativas começam com A) B) C) D) e, se houver, E). O gabarito pode vir depois de cada questão (Gabarito: C) ou todo no fim, numa linha como Gabarito: 1-C 2-A 3-D. Dá para colar várias áreas de uma vez escrevendo Área: Pediatria antes das questões de pediatria. Questões com imagem perdem a figura; anuladas sem gabarito ficam de fora.</p>
        <pre>${esc(EXEMPLO)}</pre>
      </details>
      ${sec("Importadas", `<span>${uq.length}</span>`)}
      ${grupos.length ? `<div class="list">${grupos.map(g => `<div class="row"><span class="t"><b>${esc(g)}</b><small>${((n) => n + (n === 1 ? " questão" : " questões"))(uq.filter(x => fonte(x) === g).length)}</small></span><button class="mini" data-delg="${esc(g)}">Apagar</button></div>`).join("")}</div>` : `<p class="empty">Nenhuma questão importada ainda.</p>`}
      ${sec("Cópia de segurança")}
      <p class="note">Limpar os dados do navegador ou trocar de celular apaga as questões importadas. Salve uma cópia de vez em quando.</p>
      <div class="row2"><button class="btn ghost" id="iexp" ${uq.length ? "" : "disabled"}>Salvar cópia</button><label class="btn ghost">Restaurar cópia<input id="iimp" type="file" accept="application/json,.json" hidden></label></div>`,
      after() {
        let lido = null;
        const prev = () => {
          const def = { b: $("#ib").value.trim() || undefined, y: $("#iy").value.trim() || undefined, a: $("#ia").value === "" ? undefined : +$("#ia").value };
          lido = parseProvas($("#it").value, def);
          const { ok, erros } = lido, porArea = DB.areas.map((x, i) => [x, ok.filter(q => q.a === i).length]).filter(x => x[1]);
          $("#ires").innerHTML = `<div class="result ${ok.length ? (erros.length ? "warn" : "ok") : "bad"}"><div class="v">${ok.length} ${ok.length === 1 ? "questão pronta" : "questões prontas"}</div><div class="x">${porArea.map(x => x[0] + ": " + x[1]).join(" · ") || "Nada reconhecido ainda."}</div></div>
            ${erros.length ? `<section class="card alert"><h3>${erros.length} ${erros.length === 1 ? "ponto" : "pontos"} para ver</h3>${ul(erros.slice(0, 20).map(esc))}${erros.length > 20 ? `<p class="note">E mais ${erros.length - 20}.</p>` : ""}</section>` : ""}
            ${ok.length ? `<p class="note">Primeira: ${esc(ok[0].q.slice(0, 140))}${ok[0].q.length > 140 ? "…" : ""} (resposta ${"ABCDE"[ok[0].c]})</p><button class="btn" id="isave">Guardar ${ok.length} ${ok.length === 1 ? "questão" : "questões"}</button>` : ""}`;
          const s = $("#isave"); if (s) s.addEventListener("click", () => {
            const cur = UQ(), sig = q => fonte(q) + "|" + q.q.slice(0, 80), have = new Set(cur.map(sig)); let id = cur.reduce((m, x) => Math.max(m, x.id), 0), novas = 0;
            lido.ok.forEach(q => { if (have.has(sig(q))) return; cur.push({ ...q, id: ++id }); novas++; });
            try { LS.s("uq", cur); toast(novas + (novas === 1 ? " questão guardada" : " questões guardadas") + (novas < lido.ok.length ? " (repetidas ignoradas)" : "")); go(); }
            catch (err) { toast("Sem espaço no aparelho para guardar"); }
          });
        };
        $("#iprev").addEventListener("click", prev);
        $$("[data-delg]").forEach(b => b.addEventListener("click", () => {
          const g = b.dataset.delg; if (!confirm("Apagar todas as questões de " + g + "? O desempenho delas também some.")) return;
          const cur = UQ(), fora = cur.filter(x => fonte(x) === g).map(x => "u" + x.id), st = LS.g("quiz", {});
          fora.forEach(k => delete st[k]); LS.s("quiz", st); LS.s("uq", cur.filter(x => fonte(x) !== g)); go();
        }));
        $("#iexp").addEventListener("click", () => {
          const blob = new Blob([JSON.stringify({ app: "FabíolaBook", tipo: "questoes", data: new Date().toISOString(), questoes: UQ() })], { type: "application/json" });
          const u = URL.createObjectURL(blob), l = document.createElement("a"); l.href = u; l.download = "fabiolabook-questoes-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
        });
        $("#iimp").addEventListener("change", async e => {
          const f = e.target.files[0]; if (!f) return;
          try {
            const d = JSON.parse(await f.text()), qs = (d.questoes || []).filter(q => q && typeof q.q === "string" && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.c) && q.c < q.o.length && Number.isInteger(q.a) && q.a >= 0 && q.a < DB.areas.length && q.b);
            const cur = UQ(), sig = q => fonte(q) + "|" + q.q.slice(0, 80), have = new Set(cur.map(sig)); let id = cur.reduce((m, x) => Math.max(m, x.id), 0), n = 0;
            qs.forEach(q => { if (have.has(sig(q))) return; cur.push({ q: q.q, o: q.o.map(String), c: q.c, a: q.a, b: String(q.b), y: String(q.y || ""), e: String(q.e || ""), t: String(q.t || ""), n: String(q.n || ""), id: ++id }); n++; });
            LS.s("uq", cur); toast(n + " questões restauradas"); go();
          } catch (err) { toast("Arquivo inválido"); }
          e.target.value = "";
        });
      } };
  }
  // ───────── Esse semestre (material do curso atual, organizado por tema)
  function semestre() {
    const S = DB.semestre, temas = S.temas || [], nome = esc(S.nome);
    if (!temas.length) return { title: nome, back: 1, html: `
      <header class="dh"><span class="tag">Semestre</span><h1>${nome}</h1><p>O material do seu semestre, organizado por tema, com aulas, resumos e questões no estilo do FabíolaBook.</p></header>
      ${card("Como funciona", `<ol class="ach">
        <li>No começo do semestre, envie ao Claude os arquivos do curso: apostilas, slides, PDFs, roteiros de aula e provas antigas.</li>
        <li>Ele separa o conteúdo por tema, na ordem do semestre.</li>
        <li>Para cada tema, faz aulas narradas (slides ou motion), resumos de uma página e questões comentadas.</li>
        <li>Tudo aparece aqui, já ordenado, e entra também nas abas de aulas, resumos e simulados.</li></ol>`)}
      <p class="note">Enquanto o material não chega, use as aulas e os resumos gerais, organizados pelos temas que mais caem nas provas.</p>
      <div class="row2"><a class="btn ghost" href="#/aulas">Aulas</a><a class="btn ghost" href="#/resumos">Resumos</a></div>` };
    const aula = i => byId(DB.aulas, i), res = i => DB.resumos.find(r => r.i === i);
    const totalQ = temas.reduce((n, t) => n + (t.q || []).length, 0);
    return { title: nome, back: 1, html: `
      <header class="dh"><span class="tag">Semestre${S.inicio ? " · " + esc(S.inicio) : ""}</span><h1>${nome}</h1><p>${temas.length} ${temas.length === 1 ? "tema" : "temas"} na ordem de estudo.</p></header>
      ${totalQ ? `<button class="btn" id="sim-sem">Simulado do semestre · ${totalQ} ${totalQ === 1 ? "questão" : "questões"}</button>` : ""}
      ${temas.map((t, k) => `${sec((k + 1) + ". " + esc(t.t), t.a !== undefined ? `<span>${DB.areas[t.a]}</span>` : "")}
        ${t.d ? `<p class="note">${esc(t.d)}</p>` : ""}
        ${list([...(t.aulas || []).map(aula).filter(Boolean).map(x => ({ href: "#/aula/" + x.i, n: x.n, sub: x.tipo + " · " + mmss(x.dur), tag: "Aula" })),
                ...(t.resumos || []).map(res).filter(Boolean).map(r => ({ href: "#/resumo/" + r.i, n: r.t, sub: "Resumo de uma página", tag: "Resumo" }))], "Material deste tema em preparação.")}`).join("")}`,
      after() {
        const b = $("#sim-sem"); if (!b) return;
        b.addEventListener("click", () => { Q = { pool: shuffle([...SQ.keys()]), i: 0, ok: 0, name: nome }; location.hash = "#/quiz"; });
      } };
  }
  // ───────── Resumos de uma página (apostilas no estilo caderno)
  const PDFS = ["clinica-medica", "cirurgia", "pediatria", "ginecologia-obstetricia", "preventiva"];
  function resumos() {
    return { title: "Resumos", back: 1, html: `
      <p class="note">Um assunto por página, nos temas que mais caem no Enare e no PSU, com questões para se testar. Abra no app ou baixe a apostila em PDF para imprimir.</p>
      ${DB.areas.map((ar, k) => { const it = DB.resumos.filter(r => r.a === k); return it.length ? `${sec(ar, `<span>${it.length}</span>`)}
        <a class="btn ghost" href="resumos/pdf/FabiolaBook-resumos-${PDFS[k]}.pdf" download>${ic("link")} Apostila de ${ar} em PDF</a>
        ${list(it.map(r => ({ href: "#/resumo/" + r.i, n: r.t, sub: r.q.length + (r.q.length === 1 ? " questão" : " questões") })))}` : ""; }).join("")}` };
  }
  function resumo(id) {
    const r = DB.resumos.find(x => x.i === id); if (!r) return resumos();
    // Vizinhos na mesma área, na ordem da lista: arrastar para o lado ou tocar em Anterior/Próximo.
    const irmaos = DB.resumos.filter(x => x.a === r.a), k = irmaos.indexOf(r), ant = irmaos[k - 1], prox = irmaos[k + 1];
    const navR = `<div class="row2 resumo-nav">${ant ? `<a class="btn ghost" href="#/resumo/${ant.i}" data-troca="ant" aria-label="Resumo anterior: ${esc(ant.t)}">‹ Anterior</a>` : "<span></span>"}${prox ? `<a class="btn ghost" href="#/resumo/${prox.i}" data-troca="prox" aria-label="Próximo resumo: ${esc(prox.t)}">Próximo ›</a>` : "<span></span>"}</div>`;
    return { title: r.t, back: 1, fav: "m:" + r.i, html: `
      <div class="resumo-wrap"><p class="note">${k + 1} de ${irmaos.length} em ${DB.areas[r.a]} · arraste para o lado para trocar de resumo.</p>
      <iframe class="resumo-frame" src="resumos/index.html?id=${encodeURIComponent(r.i)}" title="Resumo: ${esc(r.t)}"></iframe>
      ${navR}</div>
      <a class="btn ghost" href="resumos/index.html?id=${encodeURIComponent(r.i)}" target="_blank" rel="noopener">Abrir em tela cheia</a>
      ${noteBox("m:" + r.i)}`,
      after() {
        const f = $(".resumo-frame"); if (!f) return;
        // Troca sem empilhar histórico: o botão de voltar leva direto à lista de resumos.
        const vai = x => { if (x) location.replace("#/resumo/" + x.i); };
        $$("[data-troca]").forEach(b => b.addEventListener("click", e => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); vai(b.dataset.troca === "prox" ? prox : ant); }));
        // pan-y: o navegador cuida só da rolagem vertical e o arraste lateral fica com o app.
        const gesto = alvo => { let x0 = null, y0 = 0; const raiz = alvo.documentElement || alvo; raiz.style.touchAction = "pan-y pinch-zoom";
          alvo.addEventListener("touchcancel", () => { x0 = null; }, { passive: true });
          alvo.addEventListener("touchstart", e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
          alvo.addEventListener("touchend", e => { if (x0 === null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) vai(dx < 0 ? prox : ant); }, { passive: true }); };
        gesto($(".resumo-wrap"));
        f.addEventListener("load", () => { try { gesto(f.contentDocument); } catch (e) {} });
        const ajusta = () => { try { const d = f.contentDocument; if (d && d.body) f.style.height = Math.max(500, d.documentElement.scrollHeight) + "px"; } catch (e) {} };
        f.addEventListener("load", () => { ajusta(); setTimeout(ajusta, 400); setTimeout(ajusta, 1200); });
      } };
  }
  // ───────── Aulas em vídeo
  const mmss = s => Math.floor(s / 60) + " min" + (s % 60 ? " " + (s % 60) + " s" : "");
  function aulas() {
    return { title: "Aulas", back: 1, html: `
      <p class="note">Aulas curtas, narradas, nos temas que mais caem no Enare e no PSU. Novas aulas entram aos poucos.</p>
      <div class="chips">${DB.areas.map((ar, k) => { const n = DB.aulas.filter(x => x.a === k).length; return n ? `<button class="chip" data-ar="${k}">${ar} · ${n}</button>` : ""; }).join("")}</div>
      ${DB.areas.map((ar, k) => { const it = DB.aulas.filter(x => x.a === k); return it.length ? `<div id="ar${k}">${sec(ar, `<span>${it.length}</span>`)}${list(it.map(x => ({ href: "#/aula/" + x.i, n: x.n, sub: x.tipo + " · " + mmss(x.dur) })))}</div>` : ""; }).join("")}`,
      after() { $$("[data-ar]").forEach(b => b.addEventListener("click", () => { const el = document.getElementById("ar" + b.dataset.ar); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); })); } };
  }
  function aula(id) {
    const x = byId(DB.aulas, id); if (!x) return aulas();
    return { title: x.n, back: 1, fav: "v:" + x.i, html: `
      <header class="dh"><span class="tag">${x.tipo} · ${DB.areas[x.a]}</span><h1>${x.n}</h1><p>${x.d}</p></header>
      <video class="aulav" src="${x.v}" controls playsinline preload="metadata"></video>
      <p class="note">Precisa de internet para assistir. Duração: ${mmss(x.dur)}.</p>
      ${x.p ? `<a class="btn ghost" href="${x.p}" target="_blank" rel="noopener">Abrir a versão animada em tela cheia</a>` : ""}
      ${noteBox("v:" + x.i)}` };
  }
  // ───────── Flashcards com repetição espaçada simples (caixas de Leitner)
  let FC = null;
  const DAY = 864e5, GAP = [0, 1, 3, 7, 21, 60];
  function flash() {
    const st = LS.g("fc", {}), now = Date.now(), due = c => !st[c.i] || st[c.i].d <= now;
    const learned = DB.flash.filter(c => st[c.i] && st[c.i].b >= 3).length, dueAll = DB.flash.filter(due);
    const start = (cards, name) => { FC = { cards: shuffle(cards).slice(0, 30), i: 0, name }; location.hash = "#/fc"; };
    return { title: "Flashcards", back: 1, html: `
      <div class="stat"><div><b>${DB.flash.length}</b><small>cartões</small></div><div><b>${dueAll.length}</b><small>para hoje</small></div><div><b>${learned}</b><small>memorizados</small></div></div>
      <button class="btn" id="go-due" ${dueAll.length ? "" : "disabled"}>${dueAll.length ? "Revisar os de hoje" : "Nada para revisar hoje"}</button>
      ${sec("Por área")}
      <div class="list">${DB.areas.map((ar, k) => { const c = DB.flash.filter(x => x.a === k); return `<a class="row" href="#" data-a="${k}"><span class="t"><b>${ar}</b><small>${c.length} cartões · ${c.filter(due).length} para hoje</small></span>${ic("back")}</a>`; }).join("")}</div>
      ${sec("Por tema")}
      <div class="chips">${[...new Set(DB.flash.map(x => x.t))].map(t => `<button class="chip" data-t="${esc(t)}">${t}</button>`).join("")}</div>
      <p class="note">Toque no cartão para ver a resposta e diga como foi. O que você erra volta logo; o que você sabe volta em 1, 3, 7, 21 e 60 dias.</p>
      ${Object.keys(st).length ? `<button class="btn ghost" id="fc-zero">Zerar o progresso dos flashcards</button>` : ""}`,
      after() {
        $("#go-due").addEventListener("click", () => dueAll.length && start(dueAll, "Revisão de hoje"));
        $$("[data-a]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); const k = +b.dataset.a, c = DB.flash.filter(x => x.a === k), d = c.filter(due); start(d.length ? d : c, DB.areas[k]); }));
        $$("[data-t]").forEach(b => b.addEventListener("click", () => start(DB.flash.filter(x => x.t === b.dataset.t), b.dataset.t)));
        const z = $("#fc-zero"); if (z) z.addEventListener("click", () => { if (confirm("Apagar o progresso dos flashcards?")) { LS.s("fc", {}); go(); } });
      } };
  }
  function fc() {
    if (!FC || !FC.cards.length) { location.hash = "#/flash"; return flash(); }
    if (FC.i >= FC.cards.length) return { title: FC.name, back: 1, html: `<div class="result ok"><div class="v">Revisão concluída</div><div class="x">Os cartões que você errou voltam ainda hoje.</div></div><a class="btn" href="#/flash">Voltar aos flashcards</a>` };
    const c = FC.cards[FC.i];
    return { title: FC.name, back: 1, html: `
      <div class="prog"><i style="width:${FC.i / FC.cards.length * 100}%"></i></div>
      <p class="eyebrow">${FC.i + 1} de ${FC.cards.length} · ${DB.areas[c.a]} · ${c.t}</p>
      <button class="fcard" id="card" aria-live="polite">${((s) => (DB.flashImg || []).includes(s) ? `<img class="fimg" src="img/flash/${s}.webp" alt="">` : "")(norm(c.t).replace(/[^a-z0-9]+/g, "-"))}<span class="fq">${c.f}</span><span class="fa" hidden>${c.b}</span><small>Toque para ver a resposta</small></button>
      <div class="fbtn" id="rate" hidden><button class="btn ghost" data-r="0">Errei</button><button class="btn ghost" data-r="1">Difícil</button><button class="btn" data-r="2">Sabia</button></div>`,
      after() {
        $("#card").addEventListener("click", () => { $(".fa").hidden = false; $("#card small").hidden = true; $("#rate").hidden = false; });
        $$("[data-r]").forEach(b => b.addEventListener("click", () => {
          const st = LS.g("fc", {}), o = st[c.i] || { b: 0 }, r = +b.dataset.r, now = Date.now();
          if (r === 0) st[c.i] = { b: 0, d: now + 6e5 };
          else if (r === 1) st[c.i] = { b: Math.max(1, o.b), d: now + DAY };
          else { const nb = Math.min(o.b + 1, GAP.length - 1); st[c.i] = { b: nb, d: now + GAP[nb] * DAY }; }
          LS.s("fc", st);
          if (r === 0) FC.cards.push(c);
          FC.i++; go();
        }));
      } };
  }
  function quiz() {
    if (!Q || !Q.pool.length) { location.hash = "#/estudo"; return estudo(); }
    if (Q.i >= Q.pool.length) {
      const p = Math.round(Q.ok / Q.pool.length * 100);
      return { title: Q.name, back: 1, html: `<div class="result ${p >= 70 ? "ok" : p >= 50 ? "warn" : "bad"}"><div class="v">${Q.ok} de ${Q.pool.length}</div><div class="x">${p}% de acerto${p >= 70 ? ". Muito bem." : ". As que você errou ficam guardadas para revisão."}</div></div>
        <a class="btn" href="#/estudo">Voltar ao estudo</a>` };
    }
    const n = Q.pool[Q.i], q = getQ(n); if (!q) { Q.i++; return quiz(); } const ord = shuffle(q.o.map((x, k) => k)), cc = ord.indexOf(q.c);
    return { title: Q.name, back: 1, html: `
      <div class="prog"><i style="width:${Q.i / Q.pool.length * 100}%"></i></div>
      <p class="eyebrow">Questão ${Q.i + 1} de ${Q.pool.length} · ${q.b ? esc(fonte(q)) + " · " : ""}${DB.areas[q.a]}${q.t ? " · " + q.t : ""}</p>
      <p class="q">${q.b ? esc(q.q).replace(/\n/g, "<br>") : q.q}</p>
      <div id="opts">${ord.map((k, i) => `<button class="opt" data-i="${i}"><i>${"ABCDE"[i]}</i><span>${q.b ? esc(q.o[k]) : q.o[k]}</span></button>`).join("")}</div>
      <div id="exp"></div>`,
      after() {
        $("#opts").addEventListener("click", e => {
          const b = e.target.closest(".opt"); if (!b || b.disabled) return;
          const i = +b.dataset.i, right = i === cc;
          $$(".opt").forEach((o, k) => { o.disabled = true; if (k === cc) o.classList.add("good"); else if (k === i) o.classList.add("wrong"); });
          if (right) Q.ok++;
          const st = LS.g("quiz", {}); st[n] = right; LS.s("quiz", st);
          $("#exp").innerHTML = `<section class="card ${right ? "" : "alert"}"><h3>${right ? "Correto" : "Resposta: " + "ABCDE"[cc]}</h3>${q.e ? `<p>${q.b ? esc(q.e) : q.e}</p>` : q.b ? `<p class="note">Gabarito ${esc(fonte(q))}. Sem comentário importado.</p>` : ""}</section><button class="btn" id="nx">${Q.i + 1 < Q.pool.length ? "Próxima" : "Ver resultado"}</button>`;
          $("#nx").addEventListener("click", () => { Q.i++; go(); }); $("#nx").scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
      } };
  }

  // ───────── Atlas (ECG + imagens pessoais em IndexedDB)
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open("fabiolabook", 1); r.onupgradeneeded = () => r.result.createObjectStore("img", { keyPath: "id", autoIncrement: true }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async (mode, fn) => { const d = await idb(); return new Promise((res, rej) => { const q = fn(d.transaction("img", mode).objectStore("img")); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
  function atlas() {
    return { title: "Atlas de imagens", back: 1, html: `
      ${sec("Radiologia", `<span>${DB.atlas.length} casos</span>`)}
      ${["Tórax", "Abdome", "Crânio", "Ortopedia"].map(s => { const it = DB.atlas.filter(x => x.s === s); return it.length ? `<p class="eyebrow">${s}</p><div class="rxg">${it.map(x => `<a class="rxc" href="#/rx/${x.i}"><img src="img/atlas/${x.img}" alt="" loading="lazy"><b>${x.n}</b><small>${x.m}</small></a>`).join("")}</div>` : ""; }).join("")}
      <p class="note">Imagens reais com licença aberta do Wikimedia Commons, com autoria e licença em cada caso.</p>
      ${sec("Minhas imagens")}
      <div id="pics" class="pics"></div>
      <label class="btn ghost">Adicionar foto ou imagem<input id="add" type="file" accept="image/*" hidden></label>
      <p class="note">Guarde aqui radiografias, lesões, traçados e esquemas que quiser rever. As imagens ficam só neste aparelho. Não fotografe nome, rosto ou qualquer dado que identifique o paciente.</p>
      ${sec("Eletrocardiograma", `<span>${ECG.list.length} padrões</span>`)}
      <div class="ecards">${ECG.list.map(e => `<a class="ecard" href="#/ecg/${e.i}">${ECG.svg(e.i)}<b>${e.n}</b></a>`).join("")}</div>
      <p class="note">Os traçados são esquemas desenhados para o estudo dos padrões. Para mais casos de radiologia e dermatologia, veja os atlas abertos em Atualização.</p>
      <a class="btn ghost" href="#/fontes">${ic("link")} Atlas abertos na internet</a>`,
      after() {
        const draw = async () => {
          let a = []; try { a = await tx("readonly", s => s.getAll()); } catch (e) {}
          const box = $("#pics"); if (!box) return;
          box.innerHTML = a.length ? a.reverse().map(p => `<figure class="pic"><img src="${URL.createObjectURL(p.blob)}" alt="${esc(p.t)}"><button data-del="${p.id}" aria-label="Apagar imagem">×</button><p>${esc(p.t)}</p></figure>`).join("") : `<p class="empty">Nenhuma imagem guardada ainda.</p>`;
          $$("[data-del]").forEach(b => b.addEventListener("click", async () => { if (confirm("Apagar esta imagem?")) { await tx("readwrite", s => s.delete(+b.dataset.del)); draw(); } }));
        };
        draw();
        $("#add").addEventListener("change", async e => {
          const f = e.target.files[0]; if (!f) return;
          const t = prompt("Legenda da imagem (ex.: pneumotórax à direita)", "") || "Sem legenda";
          try { await tx("readwrite", s => s.add({ t, blob: f, d: Date.now() })); toast("Imagem guardada"); draw(); } catch (err) { toast("Não foi possível guardar"); }
          e.target.value = "";
        });
      } };
  }
  function rx(id) {
    const x = byId(DB.atlas, id); if (!x) return atlas();
    const pins = x.k.map((k, i) => `<span class="pin" style="left:${k.x * 100}%;top:${k.y * 100}%">${i + 1}</span>`).join("");
    return { title: x.n, back: 1, fav: "r:" + x.i, html: `
      <header class="dh"><span class="tag">${x.m} · ${x.s}</span><h1>${x.n}</h1></header>
      <figure class="rxf on" id="fig"><img src="img/atlas/${x.img}" alt="${esc(x.n)}">${pins}</figure>
      <button class="btn ghost" id="tg">Esconder marcações</button>
      ${card("Achados", `<ol class="ach">${x.k.map(k => `<li>${k.t}</li>`).join("")}</ol>`)}
      <p class="note">${x.d}</p>
      ${card("Para a prova", ul(x.p))}
      <p class="note">Imagem: ${x.c[0]}, licença ${x.c[1]}. <a href="${x.c[2]}" target="_blank" rel="noopener">Ver original</a>. Marcações numeradas do FabíolaBook.</p>
      ${noteBox("r:" + x.i)}`,
      after() { $("#tg").addEventListener("click", e => { const on = $("#fig").classList.toggle("on"); e.currentTarget.textContent = on ? "Esconder marcações" : "Mostrar marcações"; }); } };
  }
  // ───────── Exame físico baseado em evidências
  function semio(id) {
    if (id) {
      const s = DB.semio.find(x => x.i === id); if (!s) return semio();
      return { title: s.n, back: 1, fav: "x:" + s.i, html: `
        <header class="dh"><span class="tag">Exame físico baseado em evidências</span><h1>${s.n}</h1><p>${s.d}</p></header>
        ${s.it.map(x => `<section class="card"><h3>${x.n}</h3>
          <p class="note"><b>Como fazer.</b> ${x.como}</p>
          <p>${x.v}</p>
          ${x.rv ? `<p class="rv">${x.rv}</p>` : ""}</section>`).join("")}
        ${s.i === "coracao" ? `<a class="btn ghost" href="#/ausculta">${ic("wave")} Ouvir os sons no atlas de ausculta</a>` : ""}
        <p class="note">Razões de verossimilhança aproximadas, de revisões e metanálises; variam entre estudos e populações. Use como ordem de grandeza.</p>
        ${noteBox("x:" + s.i)}` };
    }
    return { title: "Exame físico", back: 1, html: `
      <p class="note">Semiologia baseada em evidências: como fazer cada manobra, o que ela sugere e o quanto muda a probabilidade da doença (razão de verossimilhança).</p>
      ${list(DB.semio.map(s => ({ href: "#/semio/" + s.i, n: s.n, sub: s.it.length + " achados e manobras" })))}
      ${sec("Ausculta")}${list([{ href: "#/ausculta", n: "Atlas de ausculta", sub: AUSC.list.length + " sons para treinar o ouvido" }])}` };
  }
  // ───────── Atlas de ausculta (sons sintetizados no aparelho)
  function ausculta() {
    const grupos = ["Coração", "Pulmão", "Circulação", "Abdome"];
    return { title: "Atlas de ausculta", back: 1, html: `
      <p class="note">Sons gerados por código para treinar o reconhecimento do padrão: momento no ciclo, timbre e forma. Não são gravações de pacientes. Use fone de ouvido.</p>
      ${grupos.map(g => sec(g, `<span>${AUSC.list.filter(x => x.g === g).length}</span>`) + list(AUSC.list.filter(x => x.g === g).map(x => ({ href: "#/som/" + x.i, n: x.n, sub: x.foco })))).join("")}` };
  }
  function som(id) {
    const x = AUSC.list.find(s => s.i === id); if (!x) return ausculta();
    return { title: x.n, back: 1, fav: "s:" + x.i, html: `
      <header class="dh"><span class="tag">Ausculta · ${x.g}</span><h1>${x.n}</h1><p>${x.foco}</p></header>
      <section class="card som"><div class="fonow">${AUSC.svg(x.i)}<i id="cur"></i></div>
        <button class="btn" id="play">${ic("play")} Ouvir</button>
        <label class="chk"><input type="checkbox" id="fone"${LS.g("fone", false) ? " checked" : ""}><span>Estou de fone de ouvido (som original, mais grave)</span></label>
        <p class="note">Sem fone, o app realça os sons para o alto-falante do celular, que não reproduz bem os graves das bulhas e sopros. O traçado mostra 4 segundos; o som toca em repetição.</p></section>
      ${card("Como soa", `<p>${x.o}</p>`)}
      ${card("Para a prova", ul(x.p))}
      ${noteBox("s:" + x.i)}`,
      after() {
        let raf = 0, t0 = 0, on = false;
        const b = $("#play"), cur = $("#cur");
        const anda = () => { const t = (AUSC.tempo() - t0) % 4; cur.style.left = (t / 4 * 100) + "%"; raf = requestAnimationFrame(anda); };
        const stop = () => { on = false; AUSC.parar(); cancelAnimationFrame(raf); cur.style.opacity = 0; b.innerHTML = ic("play") + " Ouvir"; };
        b.addEventListener("click", () => {
          if (on) return stop();
          try { t0 = AUSC.tocar(x.i, !$("#fone").checked); } catch (e) { toast("Este aparelho não conseguiu tocar o som"); return; }
          on = true; cur.style.opacity = 1; b.innerHTML = ic("stop") + " Parar";
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) anda(); else cur.style.opacity = 0;
        });
        $("#fone").addEventListener("change", e => { LS.s("fone", e.target.checked); if (on) { stop(); b.click(); } });
        window.addEventListener("hashchange", stop, { once: true });
      } };
  }
  function ecg(id) {
    const e = byId(ECG.list, id); if (!e) return atlas();
    return { title: e.n, back: 1, fav: "e:" + e.i, html: `
      <header class="dh"><span class="tag">Atlas de ECG</span><h1>${e.n}</h1></header>
      <div class="ecgw">${ECG.svg(e.i, 1)}</div><p class="note">D2 longo, 25 mm/s, 10 mm/mV. Arraste para os lados para ver o traçado inteiro.</p>
      ${card("Como reconhecer", ul(e.c))}${card("Conduta", `<p>${e.x}</p>`, "rx")}${noteBox("e:" + e.i)}` };
  }

  // ───────── Emergência
  function emerg() {
    const w = LS.g("peso", 70);
    const rate = (x, dose, peso, conc) => /kg\/min/.test(x.u) ? dose * peso * 60 / conc : /\/min/.test(x.u) ? dose * 60 / conc : dose * peso / conc;
    return { title: "Emergência", back: 1, html: `
      <section class="card"><label class="field"><span>Peso do paciente (kg)</span><input id="w" type="number" inputmode="decimal" value="${w}"></label></section>
      ${sec("Infusões contínuas")}
      ${DB.inf.map((x, i) => `<section class="card" data-inf="${i}"><h3>${x.n}</h3><p>${x.dil}</p>
        <div class="inf"><label class="field"><span>Dose (${x.u})</span><input type="number" inputmode="decimal" step="any" class="ds" value="${x.rg[0]}"></label>
        <label class="field"><span>Concentração (${x.cu})</span><input type="number" inputmode="decimal" step="any" class="cc" value="${x.conc}"></label></div>
        <div class="out"></div><p class="note">Faixa usual: ${fmt(x.rg[0], 2)} a ${fmt(x.rg[1], 2)} ${x.u}.${x.o ? " " + x.o : ""}</p></section>`).join("")}
      ${sec("Intubação em sequência rápida")}
      <section class="card"><table class="tb" id="iot"></table></section>
      ${sec("Parada cardiorrespiratória")}${list([{ href: "#/conduta/pcr", n: "Algoritmo e doses", sub: "Ritmos chocáveis e não chocáveis, 5 H e 5 T" }, { href: "#/conduta/anafilaxia", n: "Anafilaxia", sub: "Adrenalina IM" }, { href: "#/conduta/convulsao", n: "Estado de mal epiléptico", sub: "Sequência por tempo" }])}
      <p class="note">As diluições variam entre hospitais. Se a sua for diferente, altere a concentração e a vazão é recalculada. Confira sempre com o protocolo local e com a farmácia.</p>`,
      after() {
        const run = () => {
          const p = parseFloat($("#w").value) || 0; LS.s("peso", p);
          $$("[data-inf]").forEach(el => { const x = DB.inf[+el.dataset.inf], d = parseFloat($(".ds", el).value), c = parseFloat($(".cc", el).value), r = rate(x, d, p, c);
            $(".out", el).textContent = isFinite(r) && r > 0 ? fmt(r, 1) + " mL/h" : "–"; });
          let g = "";
          $("#iot").innerHTML = DB.iot.map(x => { const lo = x.d[0] * p, hi = x.d[1] * p, same = lo === hi, h = x.g !== g ? `<tr><td colspan="2"><b>${g = x.g}</b></td></tr>` : "";
            return `${h}<tr><td>${x.n}<br><small>${fmt(x.d[0])}${same ? "" : " a " + fmt(x.d[1])} ${x.un}/kg. ${x.o}</small></td><td>${same ? fmt(lo, 0) : fmt(lo, 0) + " a " + fmt(hi, 0)} ${x.un}<br>${same ? fmt(lo / x.conc) : fmt(lo / x.conc) + " a " + fmt(hi / x.conc)} mL</td></tr>`; }).join("");
        };
        $("#view").oninput = run; run();
      } };
  }

  // ───────── Valores de referência, anotações e fontes
  function lab() {
    return { title: "Valores de referência", back: 1, html: `${searchBox("q", "Buscar exame")}<div id="lst"></div><p class="note">Faixas para adultos. Os limites variam conforme o laboratório e o método: prevalece a referência do laudo.</p>`,
      after() {
        const draw = q => $("#lst").innerHTML = DB.lab.map(([t, rows]) => { const r = rows.filter(x => norm(x[0] + " " + t).includes(q)); return r.length ? sec(t) + `<section class="card"><table class="tb">${r.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table></section>` : ""; }).join("") || `<p class="empty">Nada encontrado.</p>`;
        draw(""); $("#q").addEventListener("input", e => draw(norm(e.target.value.trim())));
      } };
  }
  function notas() {
    const n = notes(), it = Object.keys(n).filter(k => k !== "livre" && n[k].trim()).map(k => { const x = INDEX.find(i => i.key === k); return x && { href: x.href, n: x.n, sub: n[k].slice(0, 70), tag: x.tag }; }).filter(Boolean);
    return { title: "Anotações", back: 1, html: `<section class="card"><h3>Caderno livre</h3><textarea class="in" data-note="livre" placeholder="Lembretes do plantão, pendências, ramais, o que quiser.">${esc(n.livre || "")}</textarea></section>
      ${sec("Anotações nos itens")}${list(it, "As anotações que você fizer em fármacos, condutas e traçados aparecem aqui.")}
      <p class="note">Tudo fica guardado só neste aparelho.</p>` };
  }
  function fontes() {
    return { title: "Atualização", back: 1, html: `<p class="note">Fontes oficiais e sociedades para conferir a recomendação vigente. Abrem no navegador.</p>
      ${DB.links.map(([t, l]) => sec(t) + `<div class="list">${l.map(x => `<a class="row" href="${x[1]}" target="_blank" rel="noopener"><span class="t"><b>${x[0]}</b><small>${x[2]}</small></span>${ic("link")}</a>`).join("")}</div>`).join("")}
      <p class="note">O conteúdo deste aplicativo foi escrito como resumo de estudo. Doses e condutas mudam: antes de prescrever, confira a bula e o protocolo da sua instituição.</p>` };
  }

  // ───────── Navegação
  const R = { "": home, bulario, bula, condutas, conduta, calc: calcs, c: calcOne, estudo, quiz, importar, semestre, resumos, resumo, semio, ausculta, som, flash, fc, aulas, aula, atlas, rx, ecg, emerg, lab, notas, fontes };
  const TAB = { "": "", bulario: "bulario", bula: "bulario", condutas: "condutas", conduta: "condutas", calc: "calc", c: "calc", estudo: "estudo", quiz: "estudo", importar: "estudo", semestre: "estudo", resumos: "estudo", resumo: "estudo", semio: "estudo", ausculta: "estudo", som: "estudo", flash: "estudo", fc: "estudo", aulas: "estudo", aula: "estudo" };
  const TABS = [["", "home", "Início"], ["bulario", "pill", "Bulário"], ["condutas", "clip", "Condutas"], ["calc", "calc", "Cálculos"], ["estudo", "cap", "Estudo"]];
  let lastHash = null;
  function go() {
    const [r, a] = location.hash.replace(/^#\/?/, "").split("/"), v = (R[r] || home)(a && decodeURIComponent(a));
    $("#ttl").innerHTML = v.title; $("#bk").hidden = !v.back; $("#th").hidden = !v.theme;
    const fv = $("#fv"); fv.hidden = !v.fav; fv.dataset.k = v.fav || ""; fv.classList.toggle("on", favs().includes(v.fav));
    $("#view").oninput = null; $("#view").innerHTML = v.html;
    $("#tabs").innerHTML = TABS.map(t => `<a href="#/${t[0]}" class="${TAB[r || ""] === t[0] ? "on" : ""}"${TAB[r || ""] === t[0] ? ' aria-current="page"' : ""}>${ic(t[1])}<span>${t[2]}</span></a>`).join("");
    if (v.after) v.after();
    if (lastHash !== location.hash) window.scrollTo(0, 0);
    lastHash = location.hash;
  }
  $("#bk").innerHTML = ic("back"); $("#fv").innerHTML = ic("star"); $("#th").innerHTML = ic("moon");
  $("#bk").addEventListener("click", () => history.length > 1 ? history.back() : (location.hash = "#/"));
  $("#fv").addEventListener("click", e => { const k = e.currentTarget.dataset.k; let f = favs(); const on = !f.includes(k); f = on ? [k, ...f] : f.filter(x => x !== k); LS.s("fav", f); e.currentTarget.classList.toggle("on", on); toast(on ? "Adicionado aos favoritos" : "Removido dos favoritos"); });
  $("#th").addEventListener("click", () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; LS.s("theme", t); setTheme(t); });
  document.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.note; if (!k) return; const n = notes(); n[k] = e.target.value; LS.s("notes", n); });
  setTheme(LS.g("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  addEventListener("hashchange", go); go();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

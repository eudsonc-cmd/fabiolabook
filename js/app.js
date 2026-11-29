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
    ...DB.aulas.map(x => ({ key: "v:" + x.i, href: "#/aula/" + x.i, n: x.n, sub: x.tipo, tag: "Aula", hay: norm(x.n + " " + x.d + " aula video") })),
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
    return { title: "<b>Fabíola</b>Book", theme: true, html: `
      <section class="hero"><p class="eyebrow">${hi}, Fabíola</p><h1>O que você precisa agora?</h1>
      ${searchBox("q", "Fármaco, conduta, escore ou ECG")}</section>
      <div id="res"></div>
      <div id="homeBody">
        <div class="grid">
          ${tile("#/emerg", "bolt", "Emergência", 1)}${tile("#/bulario", "pill", "Bulário")}${tile("#/condutas", "clip", "Condutas")}
          ${tile("#/calc", "calc", "Calculadoras")}${tile("#/atlas", "ecg", "Atlas de imagens")}${tile("#/lab", "flask", "Valores de referência")}
          ${tile("#/estudo", "cap", "Questões")}${tile("#/notas", "note", "Anotações")}${tile("#/fontes", "link", "Atualização")}
        </div>
        ${sec("Favoritos", fv.length ? `<span>${fv.length}</span>` : "")}
        ${list(fv, "Toque na estrela de um fármaco, conduta ou cálculo para deixá-lo aqui.")}
        ${sec("Estudo")}
        <a class="card" href="#/estudo" style="display:block"><h3>Banco de questões</h3><p>${done ? `${done} de ${DB.questions.length} questões respondidas.` : `${DB.questions.length} questões comentadas nas cinco grandes áreas.`}</p>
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
  function estudo() {
    const st = LS.g("quiz", {}), ids = Object.keys(st), okN = ids.filter(i => st[i]).length, wrong = ids.filter(i => !st[i]);
    const bars = DB.areas.map((a, i) => { const qs = DB.questions.map((q, n) => ({ q, n })).filter(x => x.q.a === i), done = qs.filter(x => x.n in st), ok = done.filter(x => st[x.n]).length;
      return `<div class="bar"><span>${a}</span><div class="prog"><i style="width:${done.length ? ok / done.length * 100 : 0}%"></i></div><span>${done.length ? Math.round(ok / done.length * 100) + "%" : "–"}</span></div>`; }).join("");
    return { title: "Estudo", html: `
      <p class="note">${DB.questions.length} questões autorais no estilo PSU e Enare.</p><div class="stat"><div><b>${ids.length}</b><small>respondidas</small></div><div><b>${ids.length ? Math.round(okN / ids.length * 100) + "%" : "–"}</b><small>de acerto</small></div><div><b>${wrong.length}</b><small>para rever</small></div></div>
      <button class="btn" data-go="all" data-n="10">Simulado rápido · 10 questões</button><div class="row2"><button class="btn ghost" data-go="all" data-n="30">30 questões</button><button class="btn ghost" data-go="all" data-n="50">50 questões</button></div>
      <a class="btn ghost" href="#/fontes">Provas oficiais anteriores do Enare e do PSU</a>
      <a class="btn ghost" href="#/aulas">Aulas em vídeo · ${DB.aulas.length}</a>
      <a class="btn ghost" href="#/flash">Flashcards · ${DB.flash.length} cartões</a>
      ${wrong.length ? `<button class="btn ghost" data-go="wrong">Rever as ${wrong.length} que errei</button>` : ""}
      ${sec("Por área")}
      <div class="list">${DB.areas.map((a, i) => `<a class="row" href="#" data-go="${i}"><span class="t"><b>${a}</b><small>${DB.questions.filter(q => q.a === i).length} questões</small></span>${ic("back")}</a>`).join("")}</div>
      ${sec("Desempenho")}<section class="card">${bars}</section>
      ${sec("Imagens")}${list([{ href: "#/atlas", n: "Atlas de imagens", sub: DB.atlas.length + " casos de radiologia e " + ECG.list.length + " traçados de ECG" }])}
      ${ids.length ? `<button class="btn ghost" id="rst">Zerar meu desempenho</button>` : ""}`,
      after() {
        $$("[data-go]").forEach(b => b.addEventListener("click", e => {
          e.preventDefault(); const g = b.dataset.go, all = DB.questions.map((q, n) => n);
          let pool = g === "all" ? shuffle(all).slice(0, +(b.dataset.n || 10)) : g === "wrong" ? shuffle(wrong.map(Number)) : shuffle(all.filter(n => DB.questions[n].a === +g));
          Q = { pool, i: 0, ok: 0, name: g === "all" ? "Simulado" : g === "wrong" ? "Revisão" : DB.areas[+g] }; location.hash = "#/quiz";
        }));
        const r = $("#rst"); if (r) r.addEventListener("click", () => { if (confirm("Apagar todo o histórico de respostas?")) { LS.s("quiz", {}); go(); } });
      } };
  }
  // ───────── Aulas em vídeo
  const mmss = s => Math.floor(s / 60) + " min" + (s % 60 ? " " + (s % 60) + " s" : "");
  function aulas() {
    return { title: "Aulas", back: 1, html: `
      <p class="note" style="margin-top:0">Aulas curtas, narradas, nos temas que mais caem no Enare e no PSU. Novas aulas entram aos poucos.</p>
      ${list(DB.aulas.map(x => ({ href: "#/aula/" + x.i, n: x.n, sub: x.tipo + " · " + mmss(x.dur) })))}` };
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
      <div class="chips" style="flex-wrap:wrap">${[...new Set(DB.flash.map(x => x.t))].map(t => `<button class="chip" data-t="${esc(t)}">${t}</button>`).join("")}</div>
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
      <p class="eyebrow" style="margin-top:14px">${FC.i + 1} de ${FC.cards.length} · ${DB.areas[c.a]} · ${c.t}</p>
      <button class="fcard" id="card" aria-live="polite"><span class="fq">${c.f}</span><span class="fa" hidden>${c.b}</span><small>Toque para ver a resposta</small></button>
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
    const n = Q.pool[Q.i], q = DB.questions[n], ord = shuffle([0, 1, 2, 3].slice(0, q.o.length)), cc = ord.indexOf(q.c);
    return { title: Q.name, back: 1, html: `
      <div class="prog"><i style="width:${Q.i / Q.pool.length * 100}%"></i></div>
      <p class="eyebrow" style="margin-top:14px">Questão ${Q.i + 1} de ${Q.pool.length} · ${DB.areas[q.a]}${q.t ? " · " + q.t : ""}</p>
      <p class="q">${q.q}</p>
      <div id="opts">${ord.map((k, i) => `<button class="opt" data-i="${i}"><i>${"ABCDE"[i]}</i><span>${q.o[k]}</span></button>`).join("")}</div>
      <div id="exp"></div>`,
      after() {
        $("#opts").addEventListener("click", e => {
          const b = e.target.closest(".opt"); if (!b || b.disabled) return;
          const i = +b.dataset.i, right = i === cc;
          $$(".opt").forEach((o, k) => { o.disabled = true; if (k === cc) o.classList.add("good"); else if (k === i) o.classList.add("wrong"); });
          if (right) Q.ok++;
          const st = LS.g("quiz", {}); st[n] = right; LS.s("quiz", st);
          $("#exp").innerHTML = `<section class="card ${right ? "" : "alert"}"><h3>${right ? "Correto" : "Resposta: " + "ABCDE"[cc]}</h3><p>${q.e}</p></section><button class="btn" id="nx">${Q.i + 1 < Q.pool.length ? "Próxima" : "Ver resultado"}</button>`;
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
      ${["Tórax", "Abdome", "Crânio", "Ortopedia"].map(s => { const it = DB.atlas.filter(x => x.s === s); return it.length ? `<p class="eyebrow" style="margin:18px 0 8px">${s}</p><div class="rxg">${it.map(x => `<a class="rxc" href="#/rx/${x.i}"><img src="img/atlas/${x.img}" alt="" loading="lazy"><b>${x.n}</b><small>${x.m}</small></a>`).join("")}</div>` : ""; }).join("")}
      <p class="note">Imagens reais com licença aberta do Wikimedia Commons, com autoria e licença em cada caso.</p>
      ${sec("Minhas imagens")}
      <div id="pics" class="pics"></div>
      <label class="btn ghost">Adicionar foto ou imagem<input id="add" type="file" accept="image/*" hidden></label>
      <p class="note">Guarde aqui radiografias, lesões, traçados e esquemas que quiser rever. As imagens ficam só neste aparelho. Não fotografe nome, rosto ou qualquer dado que identifique o paciente.</p>
      ${sec("Eletrocardiograma", `<span>${ECG.list.length} padrões</span>`)}
      ${ECG.list.map(e => `<a class="ecard" href="#/ecg/${e.i}">${ECG.svg(e.i)}<b>${e.n}</b></a>`).join("")}
      <p class="note">Os traçados são esquemas desenhados para o estudo dos padrões. Para mais casos de radiologia e dermatologia, veja os atlas abertos em Atualização.</p>
      <a class="btn ghost" href="#/fontes">${ic("link")} Atlas abertos na internet</a>`,
      after() {
        const draw = async () => {
          let a = []; try { a = await tx("readonly", s => s.getAll()); } catch (e) {}
          const box = $("#pics"); if (!box) return;
          box.innerHTML = a.length ? a.reverse().map(p => `<figure class="pic" style="margin:0"><img src="${URL.createObjectURL(p.blob)}" alt="${esc(p.t)}"><button data-del="${p.id}" aria-label="Apagar imagem">×</button><p>${esc(p.t)}</p></figure>`).join("") : `<p class="empty" style="grid-column:1/-1">Nenhuma imagem guardada ainda.</p>`;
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
      <section class="card"><label class="field" style="margin:0"><span>Peso do paciente (kg)</span><input id="w" type="number" inputmode="decimal" value="${w}"></label></section>
      ${sec("Infusões contínuas")}
      ${DB.inf.map((x, i) => `<section class="card" data-inf="${i}"><h3>${x.n}</h3><p>${x.dil}</p>
        <div class="inf"><label class="field"><span>Dose (${x.u})</span><input type="number" inputmode="decimal" step="any" class="ds" value="${x.rg[0]}"></label>
        <label class="field"><span>Concentração (${x.cu})</span><input type="number" inputmode="decimal" step="any" class="cc" value="${x.conc}"></label></div>
        <div class="out"></div><p class="note" style="margin:6px 0 0">Faixa usual: ${fmt(x.rg[0], 2)} a ${fmt(x.rg[1], 2)} ${x.u}.${x.o ? " " + x.o : ""}</p></section>`).join("")}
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
            return `${h}<tr><td>${x.n}<br><small style="color:var(--muted)">${fmt(x.d[0])}${same ? "" : " a " + fmt(x.d[1])} ${x.un}/kg. ${x.o}</small></td><td>${same ? fmt(lo, 0) : fmt(lo, 0) + " a " + fmt(hi, 0)} ${x.un}<br>${same ? fmt(lo / x.conc) : fmt(lo / x.conc) + " a " + fmt(hi / x.conc)} mL</td></tr>`; }).join("");
        };
        $("#view").oninput = run; run();
      } };
  }

  // ───────── Valores de referência, anotações e fontes
  function lab() {
    return { title: "Valores de referência", back: 1, html: `${searchBox("q", "Buscar exame")}<div id="lst"></div><p class="note">Faixas para adultos. Os limites variam conforme o laboratório e o método: prevalece a referência do laudo.</p>`,
      after() {
        const draw = q => $("#lst").innerHTML = DB.lab.map(([t, rows]) => { const r = rows.filter(x => norm(x[0] + " " + t).includes(q)); return r.length ? sec(t) + `<section class="card" style="padding:4px 4px"><table class="tb">${r.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table></section>` : ""; }).join("") || `<p class="empty">Nada encontrado.</p>`;
        draw(""); $("#q").addEventListener("input", e => draw(norm(e.target.value.trim())));
      } };
  }
  function notas() {
    const n = notes(), it = Object.keys(n).filter(k => k !== "livre" && n[k].trim()).map(k => { const x = INDEX.find(i => i.key === k); return x && { href: x.href, n: x.n, sub: n[k].slice(0, 70), tag: x.tag }; }).filter(Boolean);
    return { title: "Anotações", back: 1, html: `<section class="card"><h3>Caderno livre</h3><textarea class="in" style="min-height:180px" data-note="livre" placeholder="Lembretes do plantão, pendências, ramais, o que quiser.">${esc(n.livre || "")}</textarea></section>
      ${sec("Anotações nos itens")}${list(it, "As anotações que você fizer em fármacos, condutas e traçados aparecem aqui.")}
      <p class="note">Tudo fica guardado só neste aparelho.</p>` };
  }
  function fontes() {
    return { title: "Atualização", back: 1, html: `<p class="note" style="margin-top:6px">Fontes oficiais e sociedades para conferir a recomendação vigente. Abrem no navegador.</p>
      ${DB.links.map(([t, l]) => sec(t) + `<div class="list">${l.map(x => `<a class="row" href="${x[1]}" target="_blank" rel="noopener"><span class="t"><b>${x[0]}</b><small>${x[2]}</small></span>${ic("link")}</a>`).join("")}</div>`).join("")}
      <p class="note">O conteúdo deste aplicativo foi escrito como resumo de estudo. Doses e condutas mudam: antes de prescrever, confira a bula e o protocolo da sua instituição.</p>` };
  }

  // ───────── Navegação
  const R = { "": home, bulario, bula, condutas, conduta, calc: calcs, c: calcOne, estudo, quiz, flash, fc, aulas, aula, atlas, rx, ecg, emerg, lab, notas, fontes };
  const TAB = { "": "", bulario: "bulario", bula: "bulario", condutas: "condutas", conduta: "condutas", calc: "calc", c: "calc", estudo: "estudo", quiz: "estudo", flash: "estudo", fc: "estudo", aulas: "estudo", aula: "estudo" };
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

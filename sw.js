const V = "fabiolabook-v32";
const FILES = ["./", "index.html", "css/app.css", "js/app.js", "js/calc.js", "js/calc2.js", "js/calc3.js", "js/ecg.js", "js/ausculta.js",
  "data/drugs.js", "data/conditions.js", "data/questions.js", "data/refs.js", "data/drugs2.js", "data/drugs3.js", "data/drugs4.js", "data/conditions2.js", "data/questions2.js", "data/m_orto.js", "data/m_psiq.js", "data/m_orl.js", "data/m_oftalmo.js", "data/m_mfc.js", "data/m_ped.js", "data/m_gineco.js", "data/m_obst.js", "data/m_cirgeral.js", "data/m_cirespec.js", "data/m_trauma.js", "data/m_clinica.js", "data/m_cardio.js", "data/m_pneumo.js", "data/m_gastro.js", "data/m_nefro.js", "data/m_endocrino.js", "data/m_infecto.js", "data/m_neuro.js", "data/m_reumato.js", "data/m_hemato.js", "data/m_dermato.js", "data/m_geriatria.js", "data/m_onco.js", "data/m_extra.js", "data/m_extra2.js", "data/mods.js", "data/atlas.js", "img/atlas/kerley.webp", "img/atlas/tbmiliar.webp", "img/atlas/pancreatite.webp", "img/atlas/colelitiase.webp", "img/atlas/hidrocefalia.webp", "img/atlas/hic.webp", "data/flash.js", "data/aulas.js", "data/semio.js", "data/resumos.js", "data/semestre.js", "resumos/index.html", "resumos/resumos.css", "resumos/resumos.js", "fonts/manuscrita/Pacifico.ttf", "fonts/manuscrita/Caveat.ttf", "fonts/manuscrita/PatrickHand.ttf", "img/flash/abdome-agudo.webp", "img/flash/arritmias.webp", "img/flash/cirurgia-vascular-e-urologia.webp", "img/flash/crescimento-e-desenvolvimento.webp", "img/flash/diabetes.webp", "img/flash/endocrinologia.webp", "img/flash/epidemiologia.webp", "img/flash/gastro-e-nefro.webp", "img/flash/ginecologia.webp", "img/flash/hematologia-e-reumatologia.webp", "img/flash/hernias-e-proctologia.webp", "img/flash/hipertensao.webp", "img/flash/hipertensao-na-gestacao.webp", "img/flash/imunizacao.webp", "img/flash/infeccoes.webp", "img/flash/infectologia.webp", "img/flash/insuficiencia-cardiaca.webp", "img/flash/nefrologia-e-eletrolitos.webp", "img/flash/neonatologia.webp", "img/flash/neurologia.webp", "img/flash/parto.webp", "img/flash/pneumologia.webp", "img/flash/pre-e-pos-operatorio.webp", "img/flash/pre-natal.webp", "img/flash/sangramentos.webp", "img/flash/sindrome-coronariana.webp", "img/flash/sus.webp", "img/flash/trauma.webp", "img/atlas/calculo.webp", "img/atlas/cavitacao.webp", "img/atlas/colles.webp", "img/atlas/disseccao.webp", "img/atlas/em.webp", "img/atlas/epidural.webp", "img/atlas/hsa.webp", "img/atlas/obstrucao.webp", "img/atlas/ombro.webp", "img/atlas/pneumonia.webp", "img/atlas/pneumoperitonio.webp", "img/atlas/pneumotorax.webp", "img/atlas/sdra.webp", "img/atlas/subdural.webp", "data/q_cm.js", "data/q_cir.js", "data/q_ped.js", "data/q_go.js", "data/q_prev.js", "data/q_cm2.js", "data/q_cir2.js", "data/q_ped2.js", "data/q_go2.js", "data/q_prev2.js", "data/q_mix3.js", "data/q_mix4.js", "data/q_mix5.js", "data/q_mix6.js", "data/q_mix7.js", "data/q_mix8.js", "data/q_casos.js",
  "manifest.webmanifest", "icon.svg", "img/logo.svg", "img/logo-simbolo.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "reload" }).then(r => r.ok && c.put(f, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Com internet, busca a versão mais nova e guarda uma cópia; sem internet, usa a cópia guardada.
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // Vídeo e áudio das aulas vão direto à rede (pedidos parciais não cabem no cache).
  if (e.request.headers.has("range") || /\.(mp4|mp3|webm)$/i.test(u.pathname) || u.pathname.includes("/aulas/")) return;
  e.respondWith(caches.open(V).then(c =>
    fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })
      .catch(() => c.match(e.request, { ignoreSearch: true }).then(hit => hit || c.match("index.html")))
  ));
});

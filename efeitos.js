const $ = (s) => document.querySelector(s);
const SVG = "http://www.w3.org/2000/svg";
const poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const CORES = ["#f6b92b", "#ff8fa3", "#58cf98", "#fffdf8", "#ff6b57"];

function criar(tag, attrs = {}, pai) {
  const el = document.createElementNS(SVG, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  pai?.append(el);
  return el;
}

/* ================= textos ================= */
document.querySelectorAll("[data-nome]").forEach((e) => (e.textContent = TEXTOS.nome));
$("#final-texto").textContent = TEXTOS.final;

$("#capa-nome").textContent = TEXTOS.letreiro;
[...TEXTOS.letreiro].forEach((letra, i) => {
  const s = document.createElement("span");
  s.textContent = letra;
  s.style.setProperty("--i", i);
  $("#letreiro").append(s);
});

TEXTOS.fotos.forEach((f) => {
  const fig = document.createElement("figure");
  fig.className = "foto";
  const img = new Image();
  img.onload = () => fig.classList.add(img.naturalWidth > img.naturalHeight ? "deitada" : "em-pe");
  img.loading = "lazy";
  if (f.foco) img.style.objectPosition = f.foco;
  img.src = f.arquivo;
  img.alt = f.descricao;
  const leg = document.createElement("figcaption");
  leg.textContent = f.legenda;
  fig.append(img, leg);
  $("#fotos").append(fig);
});

let palavra = 0;
TEXTOS.carta.forEach((texto) => {
  const p = document.createElement("p");
  texto.split(" ").forEach((t) => {
    const s = document.createElement("span");
    s.textContent = t;
    s.style.setProperty("--i", palavra++);
    p.append(s, " ");
  });
  $("#carta-texto").append(p);
});
const assina = document.createElement("p");
assina.className = "assina";
const assinaNome = document.createElement("span");
assinaNome.textContent = TEXTOS.assinatura;
assinaNome.style.setProperty("--i", palavra + 6);
assina.append(assinaNome);
$("#carta-texto").append(assina);

/* ================= pinheiros da capa ================= */
function pinheiro(x, y, h) {
  const w = h * 0.3;
  return `M${x} ${y - h}l${w * 0.6} ${h * 0.4}h${-w * 0.25}l${w * 0.65} ${h * 0.55}h${-w * 2}l${w * 0.65} ${-h * 0.55}h${-w * 0.25}Z`;
}
let fundo = "", frente = "";
for (let i = 0; i < 26; i++) fundo += pinheiro(i * 48 + (i * 37) % 23, 222 + (i * 17) % 14, 60 + (i * 29) % 42);
[30, 95, 170, 250, 345, 440, 505, 700, 760, 850, 935, 1010, 1090, 1165].forEach((x, i) => (frente += pinheiro(x, 282, 85 + (i * 31) % 55)));
criar("path", { d: fundo }, $("#pinheiros-fundo"));
criar("path", { d: frente }, $("#pinheiros-frente"));

/* ================= neve e fogos ================= */
const tela = $("#neve");
const ctx = tela.getContext("2d");
let L = 0, A = 0, flocos = [], faiscas = [];
const mouse = { x: -999, y: -999 };

function novoFloco(y = Math.random() * A) {
  const z = Math.random();
  return { x: Math.random() * L, y, r: 0.8 + z * 2.4, v: 0.35 + z * 0.9, fase: Math.random() * 6.3, vx: 0, a: 0.3 + z * 0.5 };
}
function medir() {
  // No celular a barra de endereço muda a altura; só refaz a neve se a largura mudar.
  const mudouLargura = innerWidth !== L;
  L = innerWidth; A = innerHeight;
  const d = Math.min(devicePixelRatio || 1, 2);
  tela.width = L * d; tela.height = A * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  if (mudouLargura) flocos = Array.from({ length: poucoMovimento ? 25 : Math.min(150, 50 + L / 11) }, () => novoFloco());
}
addEventListener("resize", medir);
medir();
addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

function faisca(x, y, vx, vy, cor, vida = 1) {
  if (faiscas.length < 900) faiscas.push({ x, y, vx, vy, cor, vida, perda: 0.009 + Math.random() * 0.009 });
}
function explodir(x, y, n = 70, forca = 6) {
  if (poucoMovimento) n = Math.round(n / 4);
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2, f = Math.random() ** 0.5 * forca;
    faisca(x, y, Math.cos(ang) * f, Math.sin(ang) * f, CORES[i % CORES.length]);
  }
}
function coracao(x, y, escala = 0.32) {
  const n = poucoMovimento ? 40 : 90, cor = ["#f6b92b", "#fbc6cd", "#fffdf8"][Math.floor(Math.random() * 3)];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const hx = 16 * Math.sin(t) ** 3;
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    faisca(x, y, hx * escala, hy * escala, cor, 1.25);
  }
}

let antes = performance.now();
function quadro(agora) {
  const dt = Math.min((agora - antes) / 16.7, 3);
  antes = agora;
  ctx.clearRect(0, 0, L, A);

  ctx.fillStyle = "#fff";
  for (const f of flocos) {
    const dx = f.x - mouse.x, dy = f.y - mouse.y, dist = Math.hypot(dx, dy);
    if (dist < 90 && dist > 0) f.vx += (dx / dist) * 0.25 * dt;
    f.vx *= 0.96 ** dt;
    f.x += (Math.sin(agora / 1600 + f.fase) * 0.35 + f.vx) * dt;
    f.y += f.v * dt;
    if (f.y > A + 5) Object.assign(f, novoFloco(-5));
    if (f.x < -5) f.x = L + 5; else if (f.x > L + 5) f.x = -5;
    ctx.globalAlpha = f.a;
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.3); ctx.fill();
  }

  const atrito = 0.965 ** dt;
  for (const p of faiscas) {
    p.vx *= atrito; p.vy = p.vy * atrito + 0.035 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vida -= p.perda * dt;
    if (p.vida <= 0) continue;
    ctx.globalAlpha = Math.min(1, p.vida);
    ctx.fillStyle = p.cor;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 + p.vida * 1.6, 0, 6.3); ctx.fill();
  }
  faiscas = faiscas.filter((p) => p.vida > 0);
  ctx.globalAlpha = 1;
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);

/* ================= caixinha de música: "Noite Feliz" (domínio público) ================= */
const NOTAS = { C4: 60, D4: 62, E4: 64, F4: 65, G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77 };
const MELODIA = ("G4 1.5,A4 .5,G4 1,E4 3,G4 1.5,A4 .5,G4 1,E4 3,D5 2,D5 1,B4 3,C5 2,C5 1,G4 3," +
  "A4 2,A4 1,C5 1.5,B4 .5,A4 1,G4 1.5,A4 .5,G4 1,E4 3,A4 2,A4 1,C5 1.5,B4 .5,A4 1,G4 1.5,A4 .5,G4 1,E4 3," +
  "D5 2,D5 1,F5 1.5,D5 .5,B4 1,C5 3,E5 3,C5 1,G4 1,E4 1,G4 1.5,F4 .5,D4 1,C4 6").split(",").map((n) => n.split(" "));
const ACORDES = { C: [48, 55, 64], F: [53, 60, 69], G: [43, 55, 62] };
const COMPASSOS = "CCCCGGCCFFCCFFCCGGCCCGCC";
const TEMPO = 0.62;

const eventos = [];
let pos = 0;
for (const [n, dur] of MELODIA) { eventos.push([pos, NOTAS[n] + 12, 0.2]); pos += +dur; }
[...COMPASSOS].forEach((c, i) => ACORDES[c].forEach((m, j) => eventos.push([i * 3 + j, m, 0.07])));
eventos.sort((a, b) => a[0] - b[0]);
const DURACAO = COMPASSOS.length * 3 * TEMPO;

let audio, saida, inicioVolta, indice = 0, ligado = true;
function tocarNota(midi, quando, vol) {
  const freq = 440 * 2 ** ((midi - 69) / 12);
  [[1, 1, 2.4], [3, 0.22, 0.7]].forEach(([mult, v, dur]) => {
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq * mult;
    g.gain.setValueAtTime(0, quando);
    g.gain.linearRampToValueAtTime(vol * v, quando + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, quando + dur);
    o.connect(g).connect(saida);
    o.start(quando); o.stop(quando + dur);
  });
}
function agendar() {
  if (audio.state !== "running") return;
  while (true) {
    const [batida, midi, vol] = eventos[indice];
    const quando = inicioVolta + batida * TEMPO;
    if (quando > audio.currentTime + 1.5) return;
    tocarNota(midi, Math.max(quando, audio.currentTime), vol);
    if (++indice === eventos.length) { indice = 0; inicioVolta += DURACAO; }
  }
}
function iniciarMusica() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audio = new AC();
  audio.resume();
  saida = audio.createGain();
  saida.gain.value = 0.55;
  const eco = audio.createDelay(1), volta = audio.createGain();
  eco.delayTime.value = 0.31; volta.gain.value = 0.28;
  saida.connect(audio.destination);
  saida.connect(eco); eco.connect(volta); volta.connect(eco); volta.connect(audio.destination);
  inicioVolta = audio.currentTime + 1.2;
  setInterval(agendar, 250);
}
function sino(i) {
  if (audio && ligado) tocarNota([72, 76, 79, 84, 88, 91][i % 6], audio.currentTime + 0.01, 0.2);
}
$("#som").onclick = () => {
  ligado = !ligado;
  $("#som").setAttribute("aria-pressed", ligado);
  ligado ? audio?.resume() : audio?.suspend();
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) audio?.suspend(); else if (ligado) audio?.resume();
});

/* ================= abrir o presente ================= */
history.scrollRestoration = "manual";
scrollTo(0, 0);
$("#presente").onclick = () => {
  if (document.body.classList.contains("abrindo")) return;
  const r = $("#presente").getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height * 0.42;
  document.body.classList.add("abrindo");
  try { iniciarMusica(); } catch { /* sem áudio, o site segue normalmente */ }
  explodir(x, y, 160, 11);
  setTimeout(() => coracao(x, y - 40, 0.45), 350);
  setTimeout(() => {
    document.title = `Feliz Natal, ${TEXTOS.nome}`;
    document.body.classList.remove("fechado");
    document.body.classList.add("aberto");
    $("#conteudo").inert = false;
  }, 900);
};

/* ================= contador ================= */
const [ano, mes, dia] = (TEXTOS.inicioNamoro || "").split("-").map(Number);
if (ano && mes && dia) {
  const hoje = new Date();
  const dias = Math.round((Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - Date.UTC(ano, mes - 1, dia)) / 864e5);
  if (dias > 0) {
    const caixa = $("#contador"), num = caixa.querySelector("strong");
    caixa.hidden = false;
    num.textContent = dias.toLocaleString("pt-BR");
    caixa.querySelector("span").textContent = dias === 1 ? "dia com você" : "dias com você";
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      if (poucoMovimento) return;
      const t0 = performance.now();
      (function conta(t) {
        const k = Math.min(1, Math.max(0, (t - t0) / 1800));
        num.textContent = Math.round(dias * (1 - (1 - k) ** 3)).toLocaleString("pt-BR");
        if (k < 1) requestAnimationFrame(conta);
      })(t0);
    }, { threshold: 0.6 }).observe(caixa);
  }
}

/* ================= árvore ================= */
[[170, 130], [226, 150], [150, 190], [205, 196], [250, 200], [165, 255], [240, 262], [110, 306], [180, 316], [285, 310], [130, 372], [205, 366], [270, 380], [80, 425], [150, 438], [245, 442], [325, 428]]
  .forEach(([cx, cy]) => criar("circle", { cx, cy, r: 3.5 }, $("#pisca")));

const LUGARES = [[196, 160, "#ff6a5e"], [148, 280, "#ffc857"], [248, 296, "#8fd3ff"], [96, 402, "#ff9d5c"], [200, 408, "#ff6a5e"], [304, 400, "#ffc857"]];
const abertos = new Set();
TEXTOS.vales.slice(0, LUGARES.length).forEach((vale, i, todos) => {
  const [x, y, cor] = LUGARES[i];
  const g = criar("g", { class: "bolinha", tabindex: 0, role: "button", "aria-label": `Bolinha ${i + 1}`, style: `--cor:${cor}` }, $("#bolinhas"));
  criar("circle", { cx: x, cy: y, r: 32, fill: "transparent" }, g);
  criar("rect", { x: x - 5, y: y - 25, width: 10, height: 8, rx: 2, fill: "#e8cf95" }, g);
  criar("circle", { class: "bola", cx: x, cy: y, r: 19 }, g);
  criar("circle", { cx: x - 6, cy: y - 7, r: 4.5, fill: "#fff", opacity: 0.7 }, g);
  criar("circle", { class: "anel", cx: x, cy: y, r: 25 }, g);

  const abrir = () => {
    document.querySelector(".bolinha.atual")?.classList.remove("atual");
    g.classList.add("acesa", "atual");
    const r = g.getBoundingClientRect();
    explodir(r.left + r.width / 2, r.top + r.height / 2, 35, 4);
    sino(i);
    const cartao = $("#vale");
    cartao.querySelector(".vale-titulo").textContent = vale.titulo;
    cartao.querySelector(".vale-detalhe").textContent = vale.detalhe;
    cartao.classList.remove("vira"); void cartao.offsetWidth; cartao.classList.add("vira");

    const jaCompleta = abertos.size === todos.length;
    abertos.add(i);
    const faltam = todos.length - abertos.size;
    $("#arvore-dica").textContent = faltam ? `${faltam === 1 ? "Falta" : "Faltam"} ${faltam}.` : "Acendeu tudo! Os vales não vencem.";
    if (!faltam && !jaCompleta) {
      $(".arvore").classList.add("completa");
      const e = $("#estrela").getBoundingClientRect();
      [0, 350, 700].forEach((t, k) => setTimeout(() => (k % 2 ? coracao : explodir)(e.left + e.width / 2, e.top + e.height / 2), t));
    }
  };
  g.addEventListener("click", abrir);
  g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } });
});

/* ================= carta e final ================= */
$("#lacre").onclick = () => {
  const r = $("#lacre").getBoundingClientRect();
  coracao(r.left + r.width / 2, r.top + 50, 0.3);
  $("#lacre").setAttribute("aria-expanded", "true");
  $("#papel").classList.add("lida");
};

$("#final").addEventListener("click", (e) => {
  coracao(e.clientX, e.clientY);
  explodir(e.clientX, e.clientY, 25, 3);
  sino(Math.floor(Math.random() * 6));
});
let show;
new IntersectionObserver(([e]) => {
  clearInterval(show);
  if (!e.isIntersecting) return;
  const solta = () => { if (!document.hidden) coracao(L * (0.15 + Math.random() * 0.7), A * (0.12 + Math.random() * 0.35), 0.2 + Math.random() * 0.18); };
  solta();
  show = setInterval(solta, poucoMovimento ? 4000 : 1300);
}, { threshold: 0.5 }).observe($("#final"));

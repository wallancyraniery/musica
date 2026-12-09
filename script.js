// Wallancy Raniery — a página é um palco.
// Sem dependências. Sem JavaScript, a página continua funcionando: links,
// vídeo com capa, fotos e o formulário (que abre o WhatsApp sem mensagem).

document.documentElement.classList.add("js");

const parado = matchMedia("(prefers-reduced-motion: reduce)");
const raiz = document.documentElement;

/* ---------- Luz: muda de cor conforme a seção e a foto ---------- */

const secoesComLuz = [...document.querySelectorAll("[data-luz]:not(.slide), #galeria")];
const visibilidade = new Map();
let luzDaGaleria = "#DDD4C2";
let secaoAtual = null;

function acenderLuz() {
  let melhor = null;
  let maior = 0;
  visibilidade.forEach((razao, secao) => {
    if (razao > maior) { maior = razao; melhor = secao; }
  });
  if (!melhor) return;
  secaoAtual = melhor;
  const cor = melhor.id === "galeria" ? luzDaGaleria : melhor.dataset.luz;
  raiz.style.setProperty("--luz", cor);
  marcarMenu(melhor.id);
}

const olhoDaLuz = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => visibilidade.set(e.target, e.intersectionRatio));
  acenderLuz();
}, { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] });

secoesComLuz.forEach((s) => olhoDaLuz.observe(s));

/* Menu: marca onde a pessoa está */
const linksDoMenu = [...document.querySelectorAll(".menu ul a")];
function marcarMenu(id) {
  linksDoMenu.forEach((a) => {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

/* ---------- Ouvir: player próprio ---------- */

const player = document.querySelector(".player");
const video = player.querySelector(".player-video");
const botaoGrande = player.querySelector(".player-grande");
const botaoTocar = player.querySelector(".player-tocar");
const botaoSom = player.querySelector(".player-som");
const progresso = player.querySelector(".player-progresso");
let playerVisivel = false;

function mudarEstado(estado) {
  player.dataset.estado = estado;
  const comSom = estado === "som";
  video.loop = !comSom;
  video.muted = !comSom;
  atualizarBotoes();
}

function atualizarBotoes() {
  botaoTocar.textContent = video.paused ? "Tocar" : "Pausar";
  botaoSom.textContent = video.muted ? "Ligar som" : "Tirar som";
  botaoSom.setAttribute("aria-pressed", String(!video.muted));
}

// Prévia: muda e em loop só enquanto aparece na tela
function tocarPrevia() {
  if (player.dataset.estado !== "previa" || parado.matches || !playerVisivel) return;
  video.muted = true;
  video.play().catch(() => {});
}

new IntersectionObserver(([e]) => {
  playerVisivel = e.isIntersecting && e.intersectionRatio >= 0.5;
  if (playerVisivel) tocarPrevia();
  else if (player.dataset.estado === "previa") video.pause();
}, { threshold: [0, 0.5] }).observe(player);

// "Ouvir" recomeça do início, com som
function ouvirComSom() {
  mudarEstado("som");
  video.currentTime = 0;
  video.play().catch(() => {});
}

botaoGrande.addEventListener("click", ouvirComSom);

// O "Ouvir" da abertura desce até o player e já começa com som
document.querySelectorAll("[data-ouvir]").forEach((a) =>
  a.addEventListener("click", () => ouvirComSom())
);

botaoTocar.addEventListener("click", () => {
  if (video.paused) video.play().catch(() => {});
  else video.pause();
});

botaoSom.addEventListener("click", () => {
  video.muted = !video.muted;
  atualizarBotoes();
});

video.addEventListener("play", atualizarBotoes);
video.addEventListener("pause", atualizarBotoes);
video.addEventListener("volumechange", atualizarBotoes);

// Ao terminar com som, volta para a prévia muda
video.addEventListener("ended", () => {
  mudarEstado("previa");
  video.currentTime = 0;
  tocarPrevia();
});

// Barra de progresso acompanha o vídeo e permite pular
function desenharProgresso() {
  if (video.duration) {
    const p = video.currentTime / video.duration;
    progresso.value = Math.round(p * 1000);
    progresso.style.setProperty("--p", (p * 100).toFixed(2) + "%");
  }
  requestAnimationFrame(desenharProgresso);
}
requestAnimationFrame(desenharProgresso);

progresso.addEventListener("input", () => {
  if (video.duration) video.currentTime = (progresso.value / 1000) * video.duration;
});

/* ---------- Frase: as palavras acendem conforme a pessoa desce ---------- */

const frase = document.querySelector(".frase");
const palavras = [...frase.querySelectorAll("span")];

function acenderPalavras() {
  const caixa = frase.getBoundingClientRect();
  const inicio = innerHeight * 0.8;               // a frase começa a entrar
  const fim = (innerHeight - caixa.height) / 2;   // a frase chega ao meio da tela
  const p = parado.matches ? 1 : Math.min(Math.max((inicio - caixa.top) / (inicio - fim), 0), 1);
  frase.style.setProperty("--p", p.toFixed(3));
  const acesas = Math.ceil(((p - 0.3) / 0.6) * palavras.length);
  palavras.forEach((palavra, i) => palavra.classList.toggle("acesa", i < acesas));
}

/* ---------- Galeria: a foto do centro cresce e dá a luz da seção ---------- */

const galeria = document.querySelector(".galeria");
const trilho = galeria.querySelector(".trilho");

// Foto que não existe (ainda) em midia/ sai da galeria sem deixar buraco
function tirarSeFaltar(img) {
  const sair = () => img.closest(".slide")?.remove();
  if (img.complete && img.naturalWidth === 0) sair();
  else img.addEventListener("error", sair, { once: true });
}
trilho.querySelectorAll("img").forEach(tirarSeFaltar);

// Foto sem cor anotada: tenta medir a luz dela (funciona quando o site está publicado)
function medirLuz(slide) {
  const img = slide.querySelector("img");
  const medir = () => {
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 24;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, 24, 24);
      const d = ctx.getImageData(0, 0, 24, 24).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) {
        const max = Math.max(d[i], d[i + 1], d[i + 2]);
        const min = Math.min(d[i], d[i + 1], d[i + 2]);
        if (max > 120 && max - min > 50) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      }
      if (n) slide.dataset.luz = `rgb(${r / n | 0}, ${g / n | 0}, ${b / n | 0})`;
    } catch { /* aberto como arquivo local: o navegador não deixa medir */ }
    if (slide.classList.contains("ativa")) escolherCentro(true);
  };
  if (img.complete && img.naturalWidth) medir();
  else img.addEventListener("load", medir, { once: true });
}
trilho.querySelectorAll(".slide:not([data-luz])").forEach(medirLuz);

function escolherCentro(forcar) {
  const meio = trilho.getBoundingClientRect().left + trilho.clientWidth / 2;
  let maisPerto = null;
  let menor = Infinity;
  trilho.querySelectorAll(".slide").forEach((s) => {
    const r = s.getBoundingClientRect();
    const dist = Math.abs(r.left + r.width / 2 - meio);
    if (dist < menor) { menor = dist; maisPerto = s; }
  });
  if (!maisPerto || (maisPerto.classList.contains("ativa") && !forcar)) return;
  trilho.querySelectorAll(".slide").forEach((s) => s.classList.toggle("ativa", s === maisPerto));
  luzDaGaleria = maisPerto.dataset.luz || "#DDD4C2";
  galeria.style.setProperty("--luz-galeria", luzDaGaleria);
  if (secaoAtual === galeria) raiz.style.setProperty("--luz", luzDaGaleria);
}

let esperaCentro = 0;
trilho.addEventListener("scroll", () => {
  cancelAnimationFrame(esperaCentro);
  esperaCentro = requestAnimationFrame(() => escolherCentro(false));
}, { passive: true });

// Começa com a primeira foto (a roxa) no centro
function centralizarPrimeira() {
  const primeira = trilho.querySelector(".slide");
  if (!primeira) return;
  const r = primeira.getBoundingClientRect();
  const t = trilho.getBoundingClientRect();
  trilho.scrollLeft += (r.left + r.width / 2) - (t.left + t.width / 2);
  escolherCentro(true);
}
addEventListener("load", centralizarPrimeira);
centralizarPrimeira();

// Clique numa foto lateral: ela vem para o centro
trilho.addEventListener("click", (e) => {
  const slide = e.target.closest(".slide");
  if (!slide || slide.classList.contains("ativa") || arrastou) return;
  slide.scrollIntoView({ behavior: parado.matches ? "auto" : "smooth", block: "nearest", inline: "center" });
});

// Arrastar com o mouse no computador (no celular o dedo já arrasta sozinho)
let arrastando = false, arrastou = false, inicioX = 0, inicioScroll = 0;

trilho.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  arrastando = true;
  arrastou = false;
  inicioX = e.clientX;
  inicioScroll = trilho.scrollLeft;
  trilho.setPointerCapture(e.pointerId);
});

trilho.addEventListener("pointermove", (e) => {
  if (!arrastando) return;
  const dx = e.clientX - inicioX;
  if (Math.abs(dx) > 4) { arrastou = true; trilho.classList.add("arrastando"); }
  trilho.scrollLeft = inicioScroll - dx;
});

function soltar() {
  if (!arrastando) return;
  arrastando = false;
  trilho.classList.remove("arrastando");
  const ativa = trilho.querySelector(".slide.ativa");
  ativa?.scrollIntoView({ behavior: parado.matches ? "auto" : "smooth", block: "nearest", inline: "center" });
  setTimeout(() => { arrastou = false; }, 0);
}
trilho.addEventListener("pointerup", soltar);
trilho.addEventListener("pointercancel", soltar);

/* ---------- Shows: pedido pronto no WhatsApp ---------- */

const pedido = document.getElementById("pedido");

pedido.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = new FormData(pedido);
  const [ano, mes, dia] = String(dados.get("data")).split("-");
  const mensagem = [
    "Oi, Raniery! Quero te chamar para tocar.",
    `Data: ${dia}/${mes}/${ano}`,
    `Cidade: ${String(dados.get("cidade")).trim()}`,
    `Tipo de evento: ${String(dados.get("evento")).trim()}`,
  ].join("\n");
  const url = "https://wa.me/5535984053745?text=" + encodeURIComponent(mensagem);
  window.open(url, "_blank", "noopener");
});

/* ---------- Shows: a foto se aproxima enquanto o painel sobe ---------- */

const shows = document.getElementById("shows");

function aproximarPlateia() {
  if (parado.matches) { shows.style.setProperty("--zoom", "1"); return; }
  const caixa = shows.getBoundingClientRect();
  const percurso = caixa.height - innerHeight;          // quanto a foto fica presa
  const andado = Math.min(Math.max(-caixa.top, 0), Math.max(percurso, 0));
  const fracao = percurso > 0 ? andado / percurso : 0;
  shows.style.setProperty("--zoom", (1 + 0.3 * fracao).toFixed(4));
}

/* ---------- Rolagem: uma leitura por quadro ---------- */

let esperaRolagem = 0;
function aoRolar() {
  cancelAnimationFrame(esperaRolagem);
  esperaRolagem = requestAnimationFrame(() => { acenderPalavras(); aproximarPlateia(); });
}
addEventListener("scroll", aoRolar, { passive: true });
addEventListener("resize", aoRolar);
parado.addEventListener("change", () => { acenderPalavras(); aproximarPlateia(); tocarPrevia(); });
acenderPalavras();
aproximarPlateia();

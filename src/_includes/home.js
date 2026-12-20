function ajustarHeroDinamicamente() {
  const hero = document.querySelector(".hero");
  const nav = document.querySelector(".nav");
  const ul = hero ? hero.querySelector("ul") : null;

  // Removido o footer daqui, eliminando pontos de falha
  if (!hero || !nav || !ul) return;

  const items = Array.from(ul.querySelectorAll("li"));
  if (items.length === 0) return;

  // PAINEL DE CONTROLE
  const config = {
    mobileBreakpoint: 1024,
    maxMobileItens: 5,
    margemMinima: 120,
  };

  const isMobile = window.innerWidth <= config.mobileBreakpoint;

  // 1. ÁREA LIVRE
  const viewportHeight = window.innerHeight;
  const navHeight = nav.offsetHeight;
  const alturaMaximaHero = viewportHeight - navHeight - config.margemMinima * 2;

  // Os títulos e as funções podem ocupar números diferentes de linhas.
  items.forEach((item) => item.classList.remove("vh-hidden"));
  const gap = parseFloat(window.getComputedStyle(ul).rowGap) || 0;
  let altura = -gap;
  const limite = items.findIndex((item, index) => {
    altura += gap + item.offsetHeight;
    return index >= 2 && (altura > alturaMaximaHero || (isMobile && index >= config.maxMobileItens));
  });
  if (limite !== -1) items.slice(limite).forEach((item) => item.classList.add("vh-hidden"));
  if (!isMobile) {
    ul.querySelectorAll("li:not(.vh-hidden) template").forEach((preview) => {
      preview.replaceWith(preview.content);
    });
  }
}

// Sorteio ponderado sem reposição, mantendo a lista original sem JavaScript.
const lista = document.getElementById("hero-list");
const projetos = [...lista.children];
// Repete o sorteio na mesma sessão, inclusive ao trocar de idioma.
let sorteios = projetos.map(() => Math.random());
try {
  const saved = JSON.parse(sessionStorage.getItem("homeDraw"));
  if (Array.isArray(saved) && saved.length === projetos.length && saved.every(n => Number.isFinite(n) && n >= 0 && n < 1)) {
    sorteios = saved;
  } else {
    sessionStorage.setItem("homeDraw", JSON.stringify(sorteios));
  }
} catch {}
while (projetos.length) {
  let sorteio = sorteios.pop() * projetos.reduce((total, item) => total + Number(item.dataset.weight), 0);
  const index = projetos.findIndex((item) => (sorteio -= Number(item.dataset.weight)) <= 0);
  lista.append(projetos.splice(index, 1)[0]);
}
const artigo = lista.querySelector('a[href*="/#"]');
if (artigo) lista.prepend(artigo.closest("li"));
window.preparePage = ajustarHeroDinamicamente;

let resizeFrame = 0;

window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(ajustarHeroDinamicamente);
});

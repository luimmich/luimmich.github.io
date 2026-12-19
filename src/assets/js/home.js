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
    margemMinimaDesktop: 120,
    margemMinimaMobile: 120,
  };

  const isMobile = window.innerWidth <= config.mobileBreakpoint;
  const margemExigida = isMobile ? config.margemMinimaMobile : config.margemMinimaDesktop;

  // 1. ÁREA LIVRE
  const viewportHeight = window.innerHeight;
  const navHeight = nav.offsetHeight;
  const alturaMaximaHero = viewportHeight - navHeight - margemExigida * 2;

  // 2. MATEMÁTICA DA GRID (Usamos apenas o item 0, que sempre está visível, evitando o Layout Thrashing)
  const itemHeight = items[0].offsetHeight;
  const gap = parseFloat(window.getComputedStyle(ul).rowGap) || 0;

  // 3. O VEREDITO
  let quantidadePermitida = Math.floor((alturaMaximaHero + gap) / (itemHeight + gap));

  // Regras de Segurança
  if (quantidadePermitida < 1) quantidadePermitida = 2;
  if (isMobile && quantidadePermitida > config.maxMobileItens) {
    quantidadePermitida = config.maxMobileItens;
  }

  items.forEach((item, index) => item.classList.toggle("vh-hidden", index >= quantidadePermitida));
}

// Sorteio ponderado sem reposição, mantendo a lista original sem JavaScript.
const lista = document.getElementById("hero-list");
const projetos = [...lista.children];
while (projetos.length) {
  let sorteio = Math.random() * projetos.reduce((total, item) => total + Number(item.dataset.weight), 0);
  const index = projetos.findIndex((item) => (sorteio -= Number(item.dataset.weight)) <= 0);
  lista.append(projetos.splice(index, 1)[0]);
}
ajustarHeroDinamicamente();
window.addEventListener("load", ajustarHeroDinamicamente);

let resizeFrame = 0;

window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(ajustarHeroDinamicamente);
});

// ==========================================================================
// RESTAURAÇÃO DE SCROLL DO IDIOMA (DEVE RODAR ANTES DE TUDO)
// ==========================================================================
(function restoreLanguageScroll() {
  let savedScroll;
  try {
    savedScroll = sessionStorage.getItem("langSwitchScroll");
    sessionStorage.removeItem("langSwitchScroll");
  } catch {
    return;
  }

  if (savedScroll !== null && !location.hash) {
    // 1. Avisa o sistema e salva a coordenada alvo globalmente
    window.isLanguageSwitchJump = true;
    window.targetLangScroll = parseInt(savedScroll, 10);

    setTimeout(() => {
      window.scrollTo({ top: window.targetLangScroll, behavior: "auto" });

      // 2. Garante que a barra apareça
      const nav = document.querySelector(".nav");
      if (nav) {
        nav.classList.remove("nav--hidden");
        if (window.targetLangScroll > 10) nav.classList.add("nav--scrolled");
      }

      // 3. Aumenta a trava para 800ms (Ignora eventos de scroll fantasmas do carregamento)
      setTimeout(() => {
        window.isLanguageSwitchJump = false;
      }, 800);
    }, 0);
  }
})();

// ==========================================================================
// MOTOR GLOBAL (ANIMAÇÕES, PARALLAX, NAVEGAÇÃO E UTILIDADES)
// ==========================================================================
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollBehavior = () => (prefersReducedMotion() ? "auto" : "smooth");

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = prefersReducedMotion();

  // --- 1. REVEAL SLIDE-UP ---
  const revealElements = document.querySelectorAll(".reveal-element");

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -50px 0px" },
    );
    revealElements.forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight) {
        el.classList.add("reveal-pending");
        observer.observe(el);
      }
    });
  }

  // --- 3. CÓPIA DE E-MAIL GLOBAL (DELEGAÇÃO DE EVENTOS) ---
  document.body.addEventListener("click", (e) => {
    const emailLink = e.target.closest('a[href^="mailto:"]');
    if (emailLink) {
      const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (isDesktop && navigator.clipboard?.writeText) {
        e.preventDefault();
        if (emailLink.classList.contains("is-copied")) return;
        const originalText = emailLink.textContent;
        const email = emailLink
          .getAttribute("href")
          .replace(/^mailto:/i, "")
          .split("?")[0];
        navigator.clipboard
          .writeText(email)
          .then(() => {
            const status = document.getElementById("copy-status");
            emailLink.classList.add("is-copied");
            emailLink.textContent = document.documentElement.lang.startsWith("pt")
              ? "E-mail copiado :)"
              : "Email copied :)";
            if (status) status.textContent = emailLink.textContent;
            setTimeout(() => {
              emailLink.classList.remove("is-copied");
              emailLink.textContent = originalText;
              if (status) status.textContent = "";
            }, 2000);
          })
          .catch((err) => {
            console.error("Erro ao copiar e-mail: ", err);
            window.location.href = `mailto:${email}`;
          });
      }
    }
  });

  // --- 4. MENU SANFONA GLOBAL ---
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  document.querySelectorAll(".accordion-list").forEach((list) => list.classList.add("interactive"));
  accordionHeaders.forEach((header) => {
    header.nextElementSibling.inert = true;
    header.addEventListener("click", function () {
      const item = this.parentElement;
      const isActive = item.classList.contains("is-active");

      accordionHeaders.forEach((button) => {
        const open = button === this && !isActive;
        button.parentElement.classList.toggle("is-active", open);
        button.setAttribute("aria-expanded", open);
        button.nextElementSibling.inert = !open;
      });

      if (!isActive && window.innerWidth <= 1024) {
        setTimeout(() => {
          item.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
        }, 300);
      }
    });
  });

  // ==========================================================================
  // 5. MOTOR UNIFICADO (PARALLAX E SMART NAV)
  // ==========================================================================

  // Otimização Sênior: Mapeia as imagens UMA vez antes do scroll iniciar
  const parallaxItems = Array.from(
    document.querySelectorAll(".funnel-img-wrapper, .img-philosophy-hero"),
  ).map((wrapper) => ({
    wrapper,
    img: wrapper.querySelector("img"),
  }));

  const nav = document.querySelector(".nav");

  let isScrolling = false;
  let lastScrollY =
    window.targetLangScroll !== undefined ? window.targetLangScroll : window.scrollY;
  let cachedViewportHeight = window.innerHeight;

  window.addEventListener("resize", () => {
    cachedViewportHeight = window.innerHeight;
  });

  window.addEventListener(
    "scroll",
    () => {
      if (!isScrolling) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const viewportHeight = cachedViewportHeight;

          // SMART NAV
          if (nav) {
            if (currentScrollY > 10) nav.classList.add("nav--scrolled");
            else nav.classList.remove("nav--scrolled");

            // SE FOI UM PULO DE IDIOMA: Mantém a barra e recalibra a referência
            if (window.isLanguageSwitchJump) {
              nav.classList.remove("nav--hidden");
              lastScrollY = currentScrollY; // Zera a régua a partir daqui
            } else {
              // LÓGICA NORMAL DE SCROLL
              const scrollDifference = Math.abs(currentScrollY - lastScrollY);
              const scrollThreshold = 80;

              if (scrollDifference > scrollThreshold || currentScrollY <= 0) {
                if (currentScrollY > lastScrollY && currentScrollY > 80) {
                  // Rolando para baixo
                  nav.classList.add("nav--hidden");
                } else if (currentScrollY < lastScrollY || currentScrollY <= 0) {
                  // Rolando para cima
                  nav.classList.remove("nav--hidden");
                }
                lastScrollY = currentScrollY;
              }
            }
          }

          // PARALLAX (Prevenção de Layout Thrashing: Ler -> Escrever)
          if (!reduceMotion) {
            const parallaxUpdates = [];

            // PASSO 1: Apenas leitura (Rápido)
            parallaxItems.forEach(({ wrapper, img }) => {
              const rect = wrapper.getBoundingClientRect();
              if (rect.top < viewportHeight && rect.bottom > 0) {
                const scrollProgress = rect.top / viewportHeight - 0.5;
                const yOffset = scrollProgress * (rect.height * 0.15);
                parallaxUpdates.push({ img, yOffset });
              }
            });

            // PASSO 2: Apenas escrita em lote (Sem recalcular layout)
            parallaxUpdates.forEach(({ img, yOffset }) => {
              if (img) img.style.setProperty("--parallax-y", `${yOffset}px`);
            });
          }

          isScrolling = false;
        });
        isScrolling = true;
      }
    },
    { passive: true },
  );
});

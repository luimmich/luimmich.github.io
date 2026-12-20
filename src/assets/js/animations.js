// ==========================================================================
// RESTAURAÇÃO DE SCROLL DO IDIOMA
// ==========================================================================
function restoreLanguageScroll() {
  let savedScroll;
  try {
    savedScroll = sessionStorage.getItem("langSwitchScroll");
    sessionStorage.removeItem("langSwitchScroll");
  } catch {
    return;
  }

  if (savedScroll !== null && !location.hash) {
    window.isLanguageSwitchJump = true;
    window.scrollTo({ top: Number(savedScroll), behavior: "instant" });
    requestAnimationFrame(() => { window.isLanguageSwitchJump = false; });
  }
}

// ==========================================================================
// MOTOR GLOBAL (ANIMAÇÕES, PARALLAX, NAVEGAÇÃO E UTILIDADES)
// ==========================================================================
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollBehavior = () => (prefersReducedMotion() ? "auto" : "smooth");

async function revealPage(reduceMotion, syncContactNav) {
  const portrait = document.querySelector(".img-philosophy-hero img, .cv-img-header img");
  const book = document.getElementById(location.hash.slice(1));
  const bounds = portrait?.getBoundingClientRect();
  let photoReady;
  if (bounds && bounds.top < innerHeight && bounds.bottom > 0 && !book?.classList.contains("book-item")) {
    portrait.loading = "eager";
    portrait.fetchPriority = "high";
    photoReady = portrait.decode().catch(() => {});
  }

  await document.fonts.load('300 1em "Jost Variable"').catch(() => {});
  await document.fonts.ready;
  window.preparePage?.();
  delete window.preparePage;
  document.querySelector(".cv-contact:target")?.scrollIntoView({ behavior: "instant" });
  syncContactNav();
  if (document.documentElement.classList.contains("page-pending")) restoreLanguageScroll();

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          const show = () => el.classList.remove("reveal-pending");
          if (portrait && el.contains(portrait)) portrait.decode().then(show, show);
          else show();
        });
      },
      { rootMargin: "0px 0px -50px 0px" },
    );
    document.querySelectorAll(".reveal-element").forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight) {
        el.classList.add("reveal-pending");
        observer.observe(el);
      }
    });
  }

  await Promise.all([photoReady, window.introDelay]);
  document.documentElement.classList.remove("page-pending");
}

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = prefersReducedMotion();

  const contact = document.querySelector(".funnel-link, .cv-contact");
  if (contact && "IntersectionObserver" in window) {
    const mobile = matchMedia("(max-width: 1024px)");
    const footerLink = document.querySelector(".footer-contact");
    const observer = new IntersectionObserver(([entry]) => {
      footerLink.classList.toggle("is-duplicate", entry.isIntersecting);
    });
    const update = () => {
      if (mobile.matches || contact.matches(".funnel-link")) observer.observe(contact);
      else {
        observer.disconnect();
        footerLink.classList.remove("is-duplicate");
      }
    };
    mobile.addEventListener("change", update);
    update();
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
  let pendingScroll;
  document.querySelectorAll(".accordion-list").forEach((list) => list.classList.add("interactive"));
  accordionHeaders.forEach((header) => {
    header.nextElementSibling.inert = true;
    header.addEventListener("click", function () {
      clearTimeout(pendingScroll);
      const item = this.parentElement;
      const isActive = item.classList.contains("is-active");

      accordionHeaders.forEach((button) => {
        const open = button === this && !isActive;
        button.parentElement.classList.toggle("is-active", open);
        button.setAttribute("aria-expanded", open);
        button.nextElementSibling.inert = !open;
      });

      if (!isActive && window.innerWidth <= 1024) {
        pendingScroll = setTimeout(() => {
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
  let navAnchor = window.scrollY;
  let cachedViewportHeight = window.innerHeight;

  // O navegador pode alcançar a âncora antes do primeiro evento de scroll.
  function syncContactNav() {
    if (location.hash !== "#contact" || !matchMedia("(max-width: 1024px)").matches) return;
    navAnchor = window.scrollY;
    nav?.classList.toggle("nav--hidden", navAnchor > 80);
  }
  window.addEventListener("hashchange", syncContactNav);
  revealPage(reduceMotion, syncContactNav);

  window.addEventListener("resize", () => {
    cachedViewportHeight = window.innerHeight;
  });

  window.addEventListener(
    "scroll",
    () => {
      if (!isScrolling) {
        // O salto para uma publicação pode terminar antes do próximo frame.
        const jumping = window.isLanguageSwitchJump;
        window.requestAnimationFrame(() => {
          const viewportHeight = cachedViewportHeight;

          // SMART NAV
          if (nav) {
            // Ignora o rebote elástico nas extremidades da página.
            const maxY = document.documentElement.scrollHeight - viewportHeight;
            const y = Math.max(0, Math.min(window.scrollY, maxY));
            // Quando a página encolhe, o limite de rolagem sobe junto com a âncora.
            navAnchor = Math.min(navAnchor, maxY);
            const hidden = nav.classList.contains("nav--hidden");
            const hide = !jumping && y > 80 &&
              (hidden ? navAnchor - y < 12 : y - navAnchor >= 60);

            // Mede a subida desde o ponto mais baixo e a descida desde o mais alto.
            if (hide !== hidden || jumping) navAnchor = y;
            else navAnchor = hide ? Math.max(navAnchor, y) : Math.min(navAnchor, y);

            nav.classList.toggle("nav--scrolled", y > 10);
            nav.classList.toggle("nav--hidden", hide);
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

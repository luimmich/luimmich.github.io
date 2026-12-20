(() => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const closeBtn = document.querySelector(".mobile-close-btn");
  const overlay = document.querySelector(".mobile-overlay");
  const body = document.body;
  const navLinks = document.querySelectorAll(".mobile-nav-list a, .menu-footer a[href$='#contact']");
  const pageRegions = () => document.querySelectorAll(".nav, main, footer");

  const closeMenu = (returnFocus = true) => {
    if (!overlay) return;
    overlay.classList.remove("is-active");
    navLinks.forEach((link) => link.classList.remove("is-loading"));
    overlay.inert = true;
    pageRegions().forEach((region) => (region.inert = false));
    body.classList.remove("modal-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) menuBtn.focus();
    }
    body.style.paddingRight = "";
  };

  const toggleMenu = () => {
    if (!overlay) return;
    if (overlay.classList.contains("is-active")) {
      closeMenu();
      return;
    }
    body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`;
    overlay.inert = false;
    pageRegions().forEach((region) => (region.inert = true));
    overlay.classList.add("is-active");
    body.classList.add("modal-open");
    menuBtn.setAttribute("aria-expanded", "true");
    if (closeBtn) closeBtn.focus();
  };

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay && overlay.classList.contains("is-active")) {
      event.preventDefault();
      closeMenu();
    }
  });

  if (menuBtn && closeBtn && overlay) {
    menuBtn.addEventListener("click", toggleMenu);
    closeBtn.addEventListener("click", toggleMenu);
    menuBtn.hidden = false;
    document.querySelector(".fallback-nav").remove();
  }

  // Âncora na mesma página fecha o menu; troca de página deixa a cortina
  // cobrindo a tela velha até a nova renderizar.
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.hash && link.pathname === location.pathname) closeMenu(false);
      else link.classList.add("is-loading");
    });
  });

  // BFCACHE: limpa o estado ao voltar pelo botão "Voltar"
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    closeMenu(false);
  });
})();

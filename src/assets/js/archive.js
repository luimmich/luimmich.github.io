// Oculta as pastas antes que o navegador encontre as imagens.
document.currentScript.closest("main").classList.add("interactive");

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll("button.archive-tag-container[data-target]");
  const closeBtn = document.getElementById("close-folder-btn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motionDelay = (ms) => (reduceMotion ? 0 : ms);
  let activeTargetId = null;
  let pendingAction;

  // 1. O NOSSO CADEADO DE SEGURANÇA
  let isAutoScrolling = false;

  function openFolder(tab, restoring = false) {
    if (activeTargetId === tab.dataset.target) return;
    closeCurrentFolder();
    activeTargetId = tab.dataset.target;
    const sheet = document.getElementById(tab.getAttribute("aria-controls"));
    tab.classList.add("is-pulled");
    tab.setAttribute("aria-expanded", "true");

    function show() {
      sheet.classList.add("is-open");
      closeBtn.classList.add("is-visible");
      closeBtn.inert = false;
      if (restoring) return;
      sheet.focus({ preventScroll: true });
      sheet.scrollIntoView({ block: "start", behavior: reduceMotion ? "instant" : "smooth" });
      pendingAction = setTimeout(() => {
        isAutoScrolling = false;
        if (window.scrollY < 100) closeCurrentFolder();
      }, motionDelay(800));
    }

    if (restoring) return show();
    isAutoScrolling = true;
    pendingAction = setTimeout(show, motionDelay(300));
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => openFolder(tab));
  });

  const language = document.querySelector(".language-switcher");
  language.addEventListener("click", (event) => {
    if (!activeTargetId || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try { sessionStorage.setItem("langSwitchFolder", activeTargetId); } catch {}
  });
  try {
    const folder = sessionStorage.getItem("langSwitchFolder");
    sessionStorage.removeItem("langSwitchFolder");
    const tab = [...tabs].find((item) => item.dataset.target === folder);
    if (tab) openFolder(tab, true);
  } catch {}

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !closeBtn.inert && !event.defaultPrevented) closeBtn.click();
  });

  closeBtn.addEventListener("click", () => {
    clearTimeout(pendingAction);
    // Tranca o cadeado aqui também para não dar conflito na subida
    isAutoScrolling = true;

    document.querySelector("button.is-pulled").focus({ preventScroll: true });
    document.getElementById(`archive-sheet-${activeTargetId}`).inert = true;
    closeBtn.inert = true;
    closeBtn.classList.remove("is-visible");
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

    pendingAction = setTimeout(closeCurrentFolder, motionDelay(600));
  });

  // ==========================================================================
  // O FECHAMENTO AUTOMÁTICO POR SCROLL (AGORA PROTEGIDO)
  // ==========================================================================
  window.addEventListener(
    "scroll",
    () => {
      // 4. SÓ FECHA A PASTA SE O CADEADO ESTIVER DESTRANCADO (ou seja, se foi o dedo do usuário rolando)
      if (!isAutoScrolling && activeTargetId && window.scrollY < 100) {
        closeCurrentFolder();
      }
    },
    { passive: true },
  );

  function closeCurrentFolder() {
    if (!activeTargetId) return;
    clearTimeout(pendingAction);
    isAutoScrolling = false;

    const activeTab = document.querySelector(`button[data-target="${activeTargetId}"]`);
    const activeSheet = document.getElementById(`archive-sheet-${activeTargetId}`);

    if (activeTab) {
      if (activeSheet.contains(document.activeElement) || document.activeElement === closeBtn) {
        activeTab.focus({ preventScroll: true });
      }
      activeTab.classList.remove("is-pulled");
      activeTab.setAttribute("aria-expanded", "false");
    }

    if (activeSheet) {
      activeSheet.classList.remove("is-open");
      activeSheet.inert = false;
    }

    closeBtn.classList.remove("is-visible");
    closeBtn.inert = true;
    activeTargetId = null;
  }
});

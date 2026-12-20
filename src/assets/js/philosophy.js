document.addEventListener("DOMContentLoaded", () => {
  const books = document.querySelectorAll(".book-item");
  const shelf = document.querySelector(".bookshelf-wrapper");
  const language = document.querySelector(".language-switcher");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehavior = () => (reduceMotion ? "auto" : "smooth");

  function openBook(target, selected = true) {
    if (selected) language.hash = target.id;
    books.forEach((book) => {
      const open = book === target;
      book.classList.toggle("is-open", open);
      book.querySelector(".book-spine").setAttribute("aria-expanded", open);
      book.querySelector(".book-content").inert = !open;
    });
  }

  books.forEach((book) => {
    book.querySelector(".book-spine").addEventListener("click", () => {
      if (book.classList.contains("is-open")) return;
      openBook(book);

      // O JS espelha a regra exata do CSS para saber se o layout vertical está ativo
      const isVerticalLayout = window.matchMedia(
        "(max-width: 1024px), (max-width: 1368px) and (pointer: coarse), (max-aspect-ratio: 4/3)",
      ).matches;

      if (isVerticalLayout) {
        setTimeout(() => {
          book.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
        }, reduceMotion ? 0 : 400);
      }
    });
  });

  // ==========================================================================
  // 1.5 SISTEMA DE DEEP LINK (ABRE O LIVRO VINDO DA HOME)
  // ==========================================================================
  const openBookFromHash = async () => {
    const targetBook = document.getElementById(location.hash.slice(1));
    if (!targetBook?.classList.contains("book-item")) return;

    shelf.classList.remove("reveal-element", "reveal-pending");
    shelf.classList.add("positioning");
    window.isLanguageSwitchJump = true;
    openBook(targetBook);
    // A quebra de linhas da introdução define a posição final da estante.
    await document.fonts.ready;
    targetBook.scrollIntoView({ behavior: "instant", block: "center" });
    shelf.classList.remove("positioning");

    const nav = document.querySelector(".nav");
    if (nav) {
      nav.classList.remove("nav--hidden");
      nav.classList.add("nav--scrolled");
    }

    requestAnimationFrame(() => {
      window.isLanguageSwitchJump = false;
    });
  };

  // Sem seleção explícita, a troca de idioma preserva a leitura da introdução.
  openBook(books[0], false);
  shelf.classList.add("interactive");
  openBookFromHash();
  window.addEventListener("hashchange", openBookFromHash);

  // ==========================================================================
  // 2. MOTOR MATEMÁTICO DE CORTE DE TEXTO (MANTÉM A CLASSE PAI COMO ALVO)
  // ==========================================================================

  const clampObserver = new ResizeObserver((entries) => {
    const excerpts = entries.map(({ target }) => target.querySelector(".book-excerpt")).filter(Boolean);
    for (const excerpt of excerpts) {
      excerpt.style.webkitLineClamp = "unset";
      excerpt.style.flexGrow = "1";
    }
    // Mede todos os livros antes de alterar o layout novamente.
    const lines = excerpts.map((excerpt) => {
      const lineHeight = parseFloat(getComputedStyle(excerpt).lineHeight);
      return lineHeight > 0 ? Math.max(1, Math.floor(excerpt.clientHeight / lineHeight)) : "unset";
    });
    excerpts.forEach((excerpt, index) => {
      excerpt.style.flexGrow = "0";
      excerpt.style.webkitLineClamp = lines[index];
    });
  });

  // Alvo é o contêiner PAI (.book-content) para não entrar em loop com o clamp.
  document.querySelectorAll(".book-content").forEach((content) => clampObserver.observe(content));

  // ==========================================================================
  // 3. O EASTER EGG (Leitura limpa via JSON isolado)
  // ==========================================================================

  const rows = document.querySelectorAll(".bookshelf-row");
  const dataTag = document.getElementById("tilted-books-data");

  if (rows.length > 0 && dataTag) {
    const tiltedBooksPool = JSON.parse(dataTag.textContent);

    const lastRow = rows[rows.length - 1];
    const randomBook = tiltedBooksPool[Math.floor(Math.random() * tiltedBooksPool.length)];

    const tiltedLi = document.createElement("li");
    tiltedLi.inert = true;
    tiltedLi.className = "book-item tilted-book";
    tiltedLi.style.setProperty("--book-color", randomBook.color);
    tiltedLi.style.setProperty("--book-height", randomBook.height);

    tiltedLi.innerHTML = `
      <div class="book-spine">
        <span class="book-title-vertical">
          <span class="book-spine-main">${randomBook.title}</span>
          ${randomBook.subtitle ? `<span class="book-spine-sub">${randomBook.subtitle}</span>` : ""}
        </span>
      </div>
    `;

    lastRow.appendChild(tiltedLi);
  }
});

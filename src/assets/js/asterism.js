document.addEventListener("DOMContentLoaded", () => {
  // ============================================================================
  // 1. CONFIGURAÇÕES GERAIS
  // ============================================================================
  const CONFIG = {
    totalStars: 350,
    minDistance: 60,
    starRadius: 10,
    margin: 200,
    maxAttempts: 500,
  };

  // ============================================================================
  // 2. SETUP DO CANVAS E CONTEXTO
  // ============================================================================
  const canvas = document.getElementById("skyCanvas");
  if (!canvas) return; // Failsafe if script loads on wrong page

  const ctx = canvas.getContext("2d");
  const boardWidth = 3508;
  const boardHeight = 4960;
  let stars = [];

  function getDistance(p1, p2) {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function isValidPosition(newStar) {
    return !stars.some((star) => getDistance(newStar, star) < CONFIG.minDistance);
  }

  function generateSky() {
    stars = [];

    while (stars.length < CONFIG.totalStars) {
      let attempt = 0;
      let starPlaced = false;

      while (attempt < CONFIG.maxAttempts && !starPlaced) {
        const randomX = CONFIG.margin + Math.random() * (boardWidth - CONFIG.margin * 2);
        const randomY = CONFIG.margin + Math.random() * (boardHeight - CONFIG.margin * 2);
        const newStar = { x: randomX, y: randomY };

        if (isValidPosition(newStar)) {
          stars.push(newStar);
          starPlaced = true;
        }
        attempt++;
      }

      if (!starPlaced) break;
    }

    if (canvas.width && canvas.height) drawPreview();
  }

  function drawPreview() {
    ctx.clearRect(0, 0, boardWidth, boardHeight);
    stars.forEach((star) => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, CONFIG.starRadius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  new ResizeObserver(([entry]) => {
    const width = Math.min(boardWidth, Math.round(entry.contentRect.width * devicePixelRatio));
    const height = Math.round(width * boardHeight / boardWidth);
    if (!width || (width === canvas.width && height === canvas.height)) return;
    canvas.width = width;
    canvas.height = height;
    ctx.scale(width / boardWidth, height / boardHeight);
    drawPreview();
  }).observe(canvas);

  // ============================================================================
  // 3. EXPORTAÇÃO EDITORIAL (PDF Vetorizado)
  // ============================================================================
  // Carrega o DotoRounded do arquivo servido e registra no jsPDF.
  // ponytail: offline o fetch falha e o PDF sai em Helvetica em vez de quebrar.
  // Upgrade: precachear o ttf (service worker) ou voltar a embutir base64.
  async function loadDotoFont(doc) {
    try {
      const res = await fetch("/fonts/dotorounded/DotoRounded-Bold.ttf");
      if (!res.ok) return false;

      const bytes = new Uint8Array(await res.arrayBuffer());
      let binary = "";
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);

      doc.addFileToVFS("DotoRounded-Bold.ttf", btoa(binary));
      doc.addFont("DotoRounded-Bold.ttf", "DotoRounded", "bold");
      return true;
    } catch (err) {
      console.warn("DotoRounded indisponível, usando fonte padrão.", err);
      return false;
    }
  }

  async function downloadPDF(board) {
    if (!window.jspdf) await import("/js/jspdf.umd.min.js");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a3", compress: true });
    const hasDoto = await loadDotoFont(doc);

    const pdfWidth = 297;
    const pdfHeight = 420;
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pdfWidth, pdfHeight, "F");

    const scaleX = pdfWidth / boardWidth;
    const scaleY = pdfHeight / boardHeight;

    doc.setFillColor(0, 0, 0);
    board.forEach((star) => {
      doc.circle(star.x * scaleX, star.y * scaleY, 1.2, "F");
    });

    doc.setFont(hasDoto ? "DotoRounded" : "helvetica", "bold");
    doc.setFontSize(12);

    const textLeft = "DATA";
    const textRight = "ASTERISMO";
    const padding = 3;
    const margin = 3;
    const textHeight = 4.2;

    // --- BLOCO ESQUERDO ---
    const widthLeft = doc.getTextWidth(textLeft);
    const bgLeftX = margin;
    const bgLeftY = pdfHeight - margin - textHeight - padding * 2;
    doc.setFillColor(255, 255, 255);
    doc.rect(bgLeftX, bgLeftY, widthLeft + padding * 2, textHeight + padding * 2, "F");
    doc.setTextColor(0, 0, 0);
    doc.text(textLeft, bgLeftX + padding, bgLeftY + padding, { baseline: "top" });

    // --- BLOCO DIREITO ---
    const widthRight = doc.getTextWidth(textRight);
    const bgRightW = widthRight + padding * 2;
    const bgRightX = pdfWidth - margin - bgRightW;
    const bgRightY = pdfHeight - margin - textHeight - padding * 2;
    doc.setFillColor(255, 255, 255);
    doc.rect(bgRightX, bgRightY, bgRightW, textHeight + padding * 2, "F");
    doc.setTextColor(0, 0, 0);
    doc.text(textRight, bgRightX + padding, bgRightY + padding, { baseline: "top" });

    doc.save("asterismo-ceu-noturno.pdf");
    setTimeout(() => {
      if (stars === board) generateSky();
    }, 600);
  }

  // ============================================================================
  // 4. MOTOR DE FRICÇÃO (Cronômetro Sensorial)
  // ============================================================================
  const modal = document.getElementById("timer-modal");
  const btnOpen = document.getElementById("btn-open-timer");
  const btnClose = document.getElementById("btn-close-timer");
  const dotGrid = document.getElementById("dot-grid");
  const timeDisplay = document.getElementById("time-display");
  const btnMinus = document.getElementById("btn-time-minus");
  const btnPlus = document.getElementById("btn-time-plus");
  const btnStart = document.getElementById("btn-start-timer");
  const startLabel = btnStart.textContent;

  // FIX: Root relative path for audio
  const alarmSound = new Audio("/project-files/asterismo/alarm.mp3");

  const TOTAL_DOTS = 60;
  let defaultTimeSeconds = 120;
  let remainingMs = defaultTimeSeconds * 1000;
  let deadline;
  let timerTimeout;
  let isRunning = false;
  let wakeLock = null;

  for (let i = 0; i < TOTAL_DOTS; i++) {
    const dot = document.createElement("div");
    dot.className = "dot";
    dotGrid.appendChild(dot);
  }
  const dots = dotGrid.querySelectorAll(".dot");

  function updateDisplay() {
    const remainingSeconds = Math.ceil(remainingMs / 1000);
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timeDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    const dotsToHide = Math.floor((defaultTimeSeconds - remainingSeconds) * TOTAL_DOTS / defaultTimeSeconds);

    dots.forEach((dot, index) => {
      dot.classList.toggle("spent", index < dotsToHide);
    });
  }

  async function requestWakeLock() {
    try {
      if (!("wakeLock" in navigator)) return;
      const lock = await navigator.wakeLock.request("screen");
      if (isRunning && (!wakeLock || wakeLock.released)) wakeLock = lock;
      else await lock.release();
    } catch (err) {
      console.warn("Wake Lock indisponível.");
    }
  }

  function releaseWakeLock() {
    wakeLock?.release();
    wakeLock = null;
  }

  function setAdjustEnabled(enabled) {
    [btnMinus, btnPlus].forEach((btn) => {
      btn.disabled = !enabled;
    });
  }

  // EVENT LISTENERS
  document.addEventListener("visibilitychange", () => {
    if (isRunning && !document.hidden && (!wakeLock || wakeLock.released)) requestWakeLock();
  });

  document.getElementById("btn-generate").addEventListener("click", generateSky);
  const download = document.getElementById("btn-download");
  const downloadLabel = download.textContent;
  download.addEventListener("click", async () => {
    download.disabled = true;
    try {
      await downloadPDF(stars);
      download.textContent = downloadLabel;
    } catch (error) {
      console.error(error);
      download.textContent = document.documentElement.lang.startsWith("pt")
        ? "Falha no PDF. Tentar novamente"
        : "PDF failed. Try again";
    } finally {
      download.disabled = false;
    }
  });

  function resetTimer() {
    remainingMs = defaultTimeSeconds * 1000;
    btnStart.textContent = startLabel;
    updateDisplay();
  }

  function stopTimer(label) {
    clearTimeout(timerTimeout);
    isRunning = false;
    btnStart.textContent = label;
    releaseWakeLock();
    setAdjustEnabled(true);
  }

  function tick(pause = false) {
    remainingMs = Math.max(0, deadline - Date.now());
    updateDisplay();
    if (remainingMs === 0) {
      stopTimer(btnStart.dataset.reset);
      alarmSound.play().catch(() => {
        if (!remainingMs) timeDisplay.textContent = timeDisplay.dataset.finished;
      });
    } else if (pause) {
      stopTimer(btnStart.dataset.resume);
    } else {
      timerTimeout = setTimeout(tick, remainingMs % 1000 || 1000);
    }
  }

  btnOpen.addEventListener("click", () => {
    modal.showModal();
    document.body.classList.add("modal-open");
    resetTimer();
  });

  btnClose.addEventListener("click", () => modal.close());
  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    stopTimer(startLabel);
  });

  btnPlus.addEventListener("click", () => {
    if (isRunning) return;
    defaultTimeSeconds += 30;
    resetTimer();
  });

  btnMinus.addEventListener("click", () => {
    if (isRunning || defaultTimeSeconds <= 30) return;
    defaultTimeSeconds -= 30;
    resetTimer();
  });

  btnStart.addEventListener("click", () => {
    if (isRunning) {
      tick(true);
    } else {
      if (!remainingMs) return resetTimer();
      deadline = Date.now() + remainingMs;
      isRunning = true;
      requestWakeLock();
      btnStart.textContent = btnStart.dataset.pause;
      setAdjustEnabled(false);

      tick();
    }
  });

  // Start visual na inicialização do site
  generateSky();
});

/* =========================================================
   Matematyczny Kalendarz Adwentowy Maturzysty v2 — Produkcja
   Tryb testowy wyłączony: okienka otwierają się 1–24 grudnia
   ========================================================= */
(function () {
  "use strict";

  const STORAGE_KEY = "matura_advent_prod_v1"; // Zachowuje kompatybilność z v1!
  const DOOR_ICONS = [
    "🎄","🎅","⛄","🎁","⭐","🔔","🕯️","❄️",
    "🦌","🧦","🍪","🛷","🧣","🧤","🎿","🏔️",
    "🎀","✨","🥧","🎺","🌟","🌲","🎊","👑"
  ];
  const LETTERS = ["A", "B", "C", "D"];

  let currentLevel = 1;
  let activeDay = null;
  let snowEnabled = true;
  let progress = loadProgress();

  // Elementy DOM
  const navTabs = document.querySelectorAll(".nav-tab");
  const viewCalendar = document.getElementById("viewCalendar");
  const viewTree = document.getElementById("viewTree");

  const gridEl = document.getElementById("calendarGrid");
  const dateBannerEl = document.getElementById("dateBanner");
  const levelBtns = document.querySelectorAll(".level-btn");
  const solvedCountEl = document.getElementById("solvedCount");
  const levelPointsEl = document.getElementById("levelPoints");
  const totalPointsEl = document.getElementById("totalPoints");
  const progressFillEl = document.getElementById("progressFill");
  const snowBtn = document.getElementById("toggleSnowBtn");
  const resetBtn = document.getElementById("resetBtn");

  // Modal zadania
  const modalBackdrop = document.getElementById("taskModal");
  const modalDayTitle = document.getElementById("modalDayTitle");
  const modalTopic = document.getElementById("modalTopic");
  const modalLevelSwitch = document.getElementById("modalLevelSwitch");
  const modalQuestion = document.getElementById("modalQuestion");
  const modalOptions = document.getElementById("modalOptions");
  const modalFeedback = document.getElementById("modalFeedback");
  const hintBtn = document.getElementById("hintBtn");
  const solutionBtn = document.getElementById("solutionBtn");
  const hintPanel = document.getElementById("hintPanel");
  const solutionPanel = document.getElementById("solutionPanel");
  const closeModalBtn = document.getElementById("closeModalBtn");

  // Modal resetu
  const resetBackdrop = document.getElementById("resetModal");
  const resetCurrentBtn = document.getElementById("resetCurrentBtn");
  const resetAllBtn = document.getElementById("resetAllBtn");
  const cancelResetBtn = document.getElementById("cancelResetBtn");

  // Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  /* --- Logika daty (tryb produkcyjny) --- */
  function getCalendarStatus() {
    const now = new Date();
    const month = now.getMonth(); // 11 = grudzień
    const day = now.getDate();

    if (month === 11) {
      return {
        isDecember: true,
        today: day,
        unlockedMax: Math.min(day, 24),
        isAfterChristmas: day > 24
      };
    }

    const dec1 = new Date(now.getFullYear(), 11, 1, 0, 0, 0);
    const daysLeft = Math.max(1, Math.ceil((dec1 - now) / (1000 * 60 * 60 * 24)));
    return { isDecember: false, today: 0, unlockedMax: 0, daysLeft };
  }

  function isDayUnlocked(dayNum) {
    const status = getCalendarStatus();
    return status.isDecember && dayNum <= status.unlockedMax;
  }

  function renderDateBanner() {
    const status = getCalendarStatus();
    if (status.isDecember && !status.isAfterChristmas) {
      dateBannerEl.innerHTML =
        `<div>🎄 Dziś jest <strong>${status.today} grudnia</strong> — dostępne okienka: <strong>1–${status.unlockedMax}</strong>. Zdobywaj punkty i kupuj ozdoby na swoją choinkę!</div>` +
        `<span class="date-pill">Do Wigilii: ${Math.max(0, 24 - status.today)} dni</span>`;
    } else if (status.isDecember && status.isAfterChristmas) {
      dateBannerEl.innerHTML =
        `<div>🌟 <strong>Wszystkie 24 okienka są już otwarte!</strong> Rozwiązuj zadania, zbieraj punkty i dokończ ubieranie choinki.</div>` +
        `<span class="date-pill">Wesołych Świąt! 🎅</span>`;
    } else {
      dateBannerEl.innerHTML =
        `<div>❄️ Kalendarz adwentowy rusza <strong>1 grudnia</strong>! Wróć pierwszego dnia grudnia, aby otworzyć pierwsze okienko.</div>` +
        `<span class="date-pill">Start za: ${status.daysLeft} dni</span>`;
    }
  }

  /* --- Zapis postępu --- */
  function createEmptyProgress() {
    return { "1": [], "2": [], "3": [], "4": [] };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyProgress();
      const parsed = JSON.parse(raw);
      return {
        "1": Array.isArray(parsed["1"]) ? parsed["1"] : [],
        "2": Array.isArray(parsed["2"]) ? parsed["2"] : [],
        "3": Array.isArray(parsed["3"]) ? parsed["3"] : [],
        "4": Array.isArray(parsed["4"]) ? parsed["4"] : []
      };
    } catch (e) {
      return createEmptyProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
  }

  function isSolved(level, dayNum) {
    return progress[String(level)].includes(dayNum);
  }

  function markSolved(level, dayNum) {
    const key = String(level);
    if (!progress[key].includes(dayNum)) {
      progress[key].push(dayNum);
      saveProgress();
    }
  }

  function getTotalEarnedPoints() {
    let total = 0;
    for (let lvl = 1; lvl <= 4; lvl++) {
      total += progress[String(lvl)].length * window.LEVELS_META[String(lvl)].points;
    }
    return total;
  }

  /* --- Statystyki --- */
  function updateStats() {
    const meta = window.LEVELS_META[String(currentLevel)];
    const solvedCount = progress[String(currentLevel)].length;
    const lvlPoints = solvedCount * meta.points;
    const totalPts = getTotalEarnedPoints();

    for (let lvl = 1; lvl <= 4; lvl++) {
      const miniEl = document.getElementById(`lvlMini${lvl}`);
      if (miniEl) {
        miniEl.textContent = `Rozwiązano: ${progress[String(lvl)].length} / 24`;
      }
    }

    solvedCountEl.textContent = `${solvedCount} / 24`;
    levelPointsEl.textContent = `${lvlPoints} / ${meta.maxPoints} pkt`;
    totalPointsEl.textContent = `${totalPts} / 240 pkt`;
    progressFillEl.style.width = `${Math.round((solvedCount / 24) * 100)}%`;

    if (window.TREE_APP) window.TREE_APP.refresh();
  }

  /* --- Renderowanie siatki 24 okienek --- */
  function renderGrid() {
    const status = getCalendarStatus();
    gridEl.innerHTML = "";

    for (let day = 1; day <= 24; day++) {
      const unlocked = isDayUnlocked(day);
      const solved = isSolved(currentLevel, day);
      const isToday = status.isDecember && status.today === day;
      const task = window.TASKS_DB[String(day)][currentLevel - 1];

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "door " + (unlocked ? "unlocked" : "locked");
      if (isToday) btn.classList.add("today");
      if (solved) btn.classList.add("solved");

      let badgeText = unlocked ? "Otwórz" : "🔒 Zablokowane";
      if (isToday && !solved) badgeText = "✨ DZIŚ";
      if (solved) badgeText = "✓ Zrobione";

      btn.innerHTML = `
        <span class="door-badge">${badgeText}</span>
        <span class="door-number">${day}</span>
        <span class="door-icon">${unlocked ? DOOR_ICONS[day - 1] : "🔒"}</span>
        <span class="door-topic">${unlocked ? task.topic : `${day} grudnia`}</span>
      `;

      btn.addEventListener("click", () => {
        if (!unlocked) {
          btn.classList.remove("shake");
          void btn.offsetWidth;
          btn.classList.add("shake");
          showToast(`Cierpliwości! Okienko nr ${day} otworzy się ${day} grudnia 🎄`);
          return;
        }
        openTaskModal(day);
      });

      gridEl.appendChild(btn);
    }
  }

  function setLevel(level, animate = true) {
    currentLevel = Number(level);
    document.body.setAttribute("data-level", String(currentLevel));
    levelBtns.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.level) === currentLevel);
    });
    updateStats();

    if (animate) {
      gridEl.classList.add("refreshing");
      setTimeout(() => {
        renderGrid();
        gridEl.classList.remove("refreshing");
      }, 140);
    } else {
      renderGrid();
    }
  }

  /* --- Modal zadania --- */
  function openTaskModal(dayNum) {
    activeDay = dayNum;
    renderTaskModalContent();
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeTaskModal() {
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    activeDay = null;
  }

  function renderTaskModalContent() {
    if (!activeDay) return;
    const task = window.TASKS_DB[String(activeDay)][currentLevel - 1];
    const meta = window.LEVELS_META[String(currentLevel)];
    const alreadySolved = isSolved(currentLevel, activeDay);

    modalDayTitle.textContent = `Dzień ${activeDay} grudnia • ${DOOR_ICONS[activeDay - 1]}`;
    modalTopic.textContent = `${meta.badge} (+${meta.points} pkt) — ${task.topic}`;

    modalLevelSwitch.innerHTML = "";
    for (let lvl = 1; lvl <= 4; lvl++) {
      const mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.className = "mini-lvl" + (lvl === currentLevel ? " active" : "");
      mBtn.textContent = `P${lvl}`;
      mBtn.title = `${window.LEVELS_META[String(lvl)].exam}: ${window.LEVELS_META[String(lvl)].name}`;
      mBtn.addEventListener("click", () => {
        setLevel(lvl, false);
        renderTaskModalContent();
      });
      modalLevelSwitch.appendChild(mBtn);
    }

    modalQuestion.innerHTML = task.question;
    hintPanel.innerHTML = `<strong>💡 Podpowiedź (Tablice CKE):</strong> ${task.hint}`;
    solutionPanel.innerHTML = `<strong>📘 Rozwiązanie krok po kroku:</strong> ${task.solution}`;
    hintPanel.classList.remove("show");
    solutionPanel.classList.remove("show");

    modalFeedback.className = "feedback";
    modalFeedback.textContent = "";

    modalOptions.innerHTML = "";
    task.options.forEach((opt, idx) => {
      const oBtn = document.createElement("button");
      oBtn.type = "button";
      oBtn.className = "option-btn";
      oBtn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${opt}</span>`;

      if (alreadySolved && idx === task.correct) {
        oBtn.classList.add("correct");
      }

      oBtn.addEventListener("click", () => handleAnswer(idx, oBtn, task, meta));
      modalOptions.appendChild(oBtn);
    });

    if (alreadySolved) {
      modalFeedback.className = "feedback show ok";
      modalFeedback.textContent = `✅ To zadanie masz już zaliczone na tym poziomie (+${meta.points} pkt)!`;
      solutionPanel.classList.add("show");
    }
  }

  function handleAnswer(selectedIdx, btnEl, task, meta) {
    const allBtns = modalOptions.querySelectorAll(".option-btn");

    if (selectedIdx === task.correct) {
      allBtns.forEach((b) => (b.disabled = true));
      btnEl.classList.add("correct");
      const wasSolved = isSolved(currentLevel, activeDay);
      markSolved(currentLevel, activeDay);
      updateStats();
      renderGrid();

      modalFeedback.className = "feedback show ok";
      modalFeedback.textContent = wasSolved
        ? `🎉 Poprawna odpowiedź! (Punkty za ten dzień były już przyznane)`
        : `🎉 Brawo! Zdobywasz +${meta.points} pkt do wydania w Sklepie na ozdoby!`;
      solutionPanel.classList.add("show");
      launchConfetti();
    } else {
      btnEl.classList.add("wrong");
      btnEl.disabled = true;
      modalFeedback.className = "feedback show err";
      modalFeedback.textContent = "❌ Nie tym razem — spróbuj jeszcze raz lub sprawdź podpowiedź!";
    }
  }

  /* --- Przełączanie głównych widoków --- */
  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.view;
      navTabs.forEach((t) => t.classList.toggle("active", t === tab));
      viewCalendar.classList.toggle("active", target === "calendar");
      viewTree.classList.toggle("active", target === "tree");
      if (target === "tree" && window.TREE_APP) {
        window.TREE_APP.refresh();
      }
    });
  });

  /* --- Toast --- */
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2900);
  }

  /* --- Śnieg i Konfetti --- */
  const snowCanvas = document.getElementById("snowCanvas");
  const sCtx = snowCanvas.getContext("2d");
  const confettiCanvas = document.getElementById("confettiCanvas");
  const cCtx = confettiCanvas.getContext("2d");
  let flakes = [];
  let particles = [];
  let confettiRunning = false;

  function resizeCanvases() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function initSnow() {
    flakes = [];
    const count = Math.min(85, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: Math.random() * 2.5 + 1,
        vy: Math.random() * 1.1 + 0.4,
        vx: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.65 + 0.25
      });
    }
  }

  function drawSnow() {
    sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (snowEnabled) {
      sCtx.fillStyle = "#ffffff";
      for (const f of flakes) {
        sCtx.globalAlpha = f.alpha;
        sCtx.beginPath();
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        sCtx.fill();
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > snowCanvas.height + 5) {
          f.y = -5;
          f.x = Math.random() * snowCanvas.width;
        }
        if (f.x > snowCanvas.width + 5) f.x = -5;
        if (f.x < -5) f.x = snowCanvas.width + 5;
      }
      sCtx.globalAlpha = 1;
    }
    requestAnimationFrame(drawSnow);
  }

  function launchConfetti() {
    const colors = ["#ff595e", "#ffca3a", "#8ac926", "#4cc9f0", "#e056fd", "#ffffff"];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2 - 40,
        vx: (Math.random() - 0.5) * 14,
        vy: Math.random() * -11 - 3,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(drawConfetti);
    }
  }

  function drawConfetti() {
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.life -= 0.015;
      cCtx.globalAlpha = Math.max(0, p.life);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(p.x, p.y, p.size, p.size * 0.65);
    }
    cCtx.globalAlpha = 1;
    if (particles.length > 0) {
      requestAnimationFrame(drawConfetti);
    } else {
      confettiRunning = false;
    }
  }

  /* --- Zdarzenia --- */
  levelBtns.forEach((btn) => {
    btn.addEventListener("click", () => setLevel(btn.dataset.level, true));
  });

  hintBtn.addEventListener("click", () => hintPanel.classList.toggle("show"));
  solutionBtn.addEventListener("click", () => solutionPanel.classList.toggle("show"));
  closeModalBtn.addEventListener("click", closeTaskModal);

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeTaskModal();
  });

  snowBtn.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    snowBtn.textContent = snowEnabled ? "❄️ Śnieg: WŁ" : "❄️ Śnieg: WYŁ";
  });

  resetBtn.addEventListener("click", () => resetBackdrop.classList.add("open"));
  cancelResetBtn.addEventListener("click", () => resetBackdrop.classList.remove("open"));
  resetBackdrop.addEventListener("click", (e) => {
    if (e.target === resetBackdrop) resetBackdrop.classList.remove("open");
  });

  resetCurrentBtn.addEventListener("click", () => {
    progress[String(currentLevel)] = [];
    saveProgress();
    updateStats();
    renderGrid();
    resetBackdrop.classList.remove("open");
    showToast(`Zresetowano zadania dla Poziomu ${currentLevel}.`);
  });

  resetAllBtn.addEventListener("click", () => {
    progress = createEmptyProgress();
    saveProgress();
    if (window.TREE_APP) window.TREE_APP.resetAll();
    updateStats();
    renderGrid();
    resetBackdrop.classList.remove("open");
    showToast("Zresetowano cały postęp zadań, sklep oraz choinkę.");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeTaskModal();
      resetBackdrop.classList.remove("open");
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvases();
    initSnow();
  });

  /* --- Start --- */
  resizeCanvases();
  initSnow();
  drawSnow();
  renderDateBanner();

  if (window.TREE_APP) {
    window.TREE_APP.init({
      getEarnedPoints: getTotalEarnedPoints,
      showToast: showToast,
      launchConfetti: launchConfetti
    });
  }

  setLevel(1, false);
})();

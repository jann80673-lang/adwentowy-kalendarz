/* =========================================================
   Moduł: Sklep świąteczny i Interaktywna Choinka
   ========================================================= */
(function () {
  "use strict";

  const TREE_STORAGE_KEY = "matura_advent_tree_v2";
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Granice korony choinki w układzie współrzędnych SVG (viewBox 0 0 400 500)
  function isInsideTree(x, y) {
    if (y < 68 || y > 405) return false;
    // Szerokość choinki rośnie wraz z y
    const ratio = (y - 55) / (405 - 55);
    const halfWidth = 18 + ratio * 138;
    return Math.abs(x - 200) <= halfWidth;
  }

  function clampToTree(x, y) {
    const cy = Math.max(72, Math.min(400, y));
    const ratio = (cy - 55) / (405 - 55);
    const halfWidth = 14 + ratio * 130;
    const cx = Math.max(200 - halfWidth, Math.min(200 + halfWidth, x));
    return { x: Math.round(cx), y: Math.round(cy) };
  }

  function createEmptyTreeState() {
    return {
      spent: 0,
      owned: {},        // { itemId: count }
      placed: [],       // [{ uid, itemId, x, y }]
      activeTopper: null,
      activeEffects: {
        effect_garland: false,
        effect_lights: false,
        effect_presents: false,
        effect_aura: false
      }
    };
  }

  let state = loadTreeState();
  let currentShopTab = "ornament";
  let selectedOrnamentId = null;
  let removeMode = false;
  let draggingUid = null;
  let dragMoved = false;

  // Callbacki z app.js
  let getEarnedPointsFn = () => 0;
  let showToastFn = () => {};
  let launchConfettiFn = () => {};

  // Elementy DOM
  const walletBalanceEl = document.getElementById("walletBalance");
  const shopWalletEl = document.getElementById("shopWallet");
  const shopGridEl = document.getElementById("shopGrid");
  const shopTabBtns = document.querySelectorAll(".shop-tab");
  const inventoryGridEl = document.getElementById("inventoryGrid");
  const inventorySummaryEl = document.getElementById("inventorySummary");

  const treeSvg = document.getElementById("treeSvg");
  const layerAura = document.getElementById("layerAura");
  const layerGarland = document.getElementById("layerGarland");
  const layerLights = document.getElementById("layerLights");
  const layerPresents = document.getElementById("layerPresents");
  const layerTopper = document.getElementById("layerTopper");
  const layerOrnaments = document.getElementById("layerOrnaments");

  const removeModeBtn = document.getElementById("removeModeBtn");
  const autoDecorateBtn = document.getElementById("autoDecorateBtn");
  const clearTreeBtn = document.getElementById("clearTreeBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");

  function loadTreeState() {
    try {
      const raw = localStorage.getItem(TREE_STORAGE_KEY);
      if (!raw) return createEmptyTreeState();
      const parsed = JSON.parse(raw);
      return {
        spent: Number(parsed.spent) || 0,
        owned: parsed.owned && typeof parsed.owned === "object" ? parsed.owned : {},
        placed: Array.isArray(parsed.placed) ? parsed.placed : [],
        activeTopper: parsed.activeTopper || null,
        activeEffects: Object.assign(
          { effect_garland: false, effect_lights: false, effect_presents: false, effect_aura: false },
          parsed.activeEffects || {}
        )
      };
    } catch (e) {
      return createEmptyTreeState();
    }
  }

  function saveTreeState() {
    try {
      localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getBalance() {
    return Math.max(0, getEarnedPointsFn() - state.spent);
  }

  function getPlacedCount(itemId) {
    return state.placed.filter((p) => p.itemId === itemId).length;
  }

  function getAvailableCount(itemId) {
    const owned = state.owned[itemId] || 0;
    return Math.max(0, owned - getPlacedCount(itemId));
  }

  function updateWalletUI() {
    const bal = getBalance();
    if (walletBalanceEl) walletBalanceEl.textContent = `${bal} pkt`;
    if (shopWalletEl) shopWalletEl.textContent = `${bal} pkt`;
  }

  /* --- Sklep --- */
  function renderShop() {
    updateWalletUI();
    const balance = getBalance();
    let items = [];
    if (currentShopTab === "ornament") items = window.SHOP_DATA.ornaments;
    else if (currentShopTab === "topper") items = window.SHOP_DATA.toppers;
    else items = window.SHOP_DATA.effects;

    shopGridEl.innerHTML = "";

    items.forEach((item) => {
      const ownedCount = state.owned[item.id] || 0;
      const card = document.createElement("div");
      card.className = "shop-item";

      let previewHtml = "";
      if (item.svg) {
        const vb = item.category === "topper" ? "-28 -28 56 56" : "-20 -22 42 42";
        previewHtml = `<svg viewBox="${vb}">${item.svg}</svg>`;
      } else {
        const icons = {
          effect_garland: "🎗️",
          effect_lights: "💡",
          effect_presents: "🎁",
          effect_aura: "✨"
        };
        previewHtml = icons[item.id] || "🎄";
      }

      let actionHtml = "";
      let ownedText = "";

      if (item.category === "ornament") {
        const avail = getAvailableCount(item.id);
        ownedText = ownedCount > 0 ? `Masz: ${ownedCount} (wolne: ${avail})` : "Nie kupiono";
        const canAfford = balance >= item.price;
        actionHtml = `<button type="button" class="buy-btn" data-action="buy" data-id="${item.id}" ${canAfford ? "" : "disabled"}>
          Kup (${item.price} pkt)
        </button>`;
      } else if (item.category === "topper") {
        if (ownedCount > 0) {
          const isActive = state.activeTopper === item.id;
          ownedText = isActive ? "Założony na szczycie" : "W ekwipunku";
          actionHtml = `<button type="button" class="buy-btn ${isActive ? "toggle-on" : "toggle-off"}" data-action="toggle-topper" data-id="${item.id}">
            ${isActive ? "✓ Założony" : "Załóż"}
          </button>`;
        } else {
          ownedText = "Czubek (jednorazowy)";
          const canAfford = balance >= item.price;
          actionHtml = `<button type="button" class="buy-btn" data-action="buy" data-id="${item.id}" ${canAfford ? "" : "disabled"}>
            Kup (${item.price} pkt)
          </button>`;
        }
      } else {
        // effect
        if (ownedCount > 0) {
          const isOn = !!state.activeEffects[item.id];
          ownedText = isOn ? "Efekt włączony" : "Efekt wyłączony";
          actionHtml = `<button type="button" class="buy-btn ${isOn ? "toggle-on" : "toggle-off"}" data-action="toggle-effect" data-id="${item.id}">
            ${isOn ? "✓ Włączony" : "Włącz"}
          </button>`;
        } else {
          ownedText = "Efekt specjalny";
          const canAfford = balance >= item.price;
          actionHtml = `<button type="button" class="buy-btn" data-action="buy" data-id="${item.id}" ${canAfford ? "" : "disabled"}>
            Kup (${item.price} pkt)
          </button>`;
        }
      }

      card.innerHTML = `
        <div class="shop-item-top">
          <div class="shop-preview">${previewHtml}</div>
          <div class="shop-info">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
        </div>
        <div class="shop-item-footer">
          <span class="shop-owned">${ownedText}</span>
          ${actionHtml}
        </div>
      `;

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => handleShopAction(btn.dataset.action, item));
      shopGridEl.appendChild(card);
    });
  }

  function handleShopAction(action, item) {
    if (action === "buy") {
      if (getBalance() < item.price) {
        showToastFn("Za mało punktów! Rozwiąż więcej zadań w kalendarzu.");
        return;
      }
      state.spent += item.price;
      state.owned[item.id] = (state.owned[item.id] || 0) + 1;

      if (item.category === "topper") {
        state.activeTopper = item.id;
        showToastFn(`Kupiono i założono: ${item.name}! ⭐`);
      } else if (item.category === "effect") {
        state.activeEffects[item.id] = true;
        showToastFn(`Odblokowano efekt: ${item.name}! ✨`);
      } else {
        selectedOrnamentId = item.id;
        removeMode = false;
        updateRemoveModeUI();
        showToastFn(`Kupiono: ${item.name}! Kliknij na choinkę, aby powiesić 🎄`);
      }

      saveTreeState();
      launchConfettiFn();
      renderAll();
    } else if (action === "toggle-topper") {
      state.activeTopper = state.activeTopper === item.id ? null : item.id;
      saveTreeState();
      renderAll();
    } else if (action === "toggle-effect") {
      state.activeEffects[item.id] = !state.activeEffects[item.id];
      saveTreeState();
      renderAll();
    }
  }

  /* --- Ekwipunek zawieszek --- */
  function renderInventory() {
    inventoryGridEl.innerHTML = "";
    const ownedOrnaments = window.SHOP_DATA.ornaments.filter((o) => (state.owned[o.id] || 0) > 0);
    const totalFree = ownedOrnaments.reduce((acc, o) => acc + getAvailableCount(o.id), 0);

    inventorySummaryEl.textContent = `Wolne do powieszenia: ${totalFree} • Na choince: ${state.placed.length}`;

    if (ownedOrnaments.length === 0) {
      inventoryGridEl.innerHTML = `<span class="empty-inv-msg">Nie masz jeszcze żadnych zawieszek. Kup pierwszą ozdobę w Sklepie świątecznym obok!</span>`;
      selectedOrnamentId = null;
      return;
    }

    // Jeśli wybrany nie ma wolnych sztuk, przełącz na pierwszy dostępny
    if (!selectedOrnamentId || getAvailableCount(selectedOrnamentId) === 0) {
      const firstAvail = ownedOrnaments.find((o) => getAvailableCount(o.id) > 0);
      selectedOrnamentId = firstAvail ? firstAvail.id : null;
    }

    ownedOrnaments.forEach((item) => {
      const free = getAvailableCount(item.id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "inv-chip";
      if (free === 0) chip.classList.add("empty");
      if (!removeMode && selectedOrnamentId === item.id && free > 0) chip.classList.add("selected");

      chip.innerHTML = `
        <svg viewBox="-20 -22 42 42">${item.svg}</svg>
        <span>${item.name}</span>
        <span class="inv-count">${free}</span>
      `;

      chip.addEventListener("click", () => {
        if (free === 0) {
          showToastFn("Wszystkie sztuki tej ozdoby wiszą już na choince!");
          return;
        }
        removeMode = false;
        updateRemoveModeUI();
        selectedOrnamentId = item.id;
        renderInventory();
      });

      inventoryGridEl.appendChild(chip);
    });
  }

  /* --- Renderowanie choinki SVG --- */
  function renderTree() {
    // Efekty specjalne
    layerAura.style.display = state.activeEffects.effect_aura ? "block" : "none";
    layerGarland.style.display = state.activeEffects.effect_garland ? "block" : "none";
    layerLights.style.display = state.activeEffects.effect_lights ? "block" : "none";
    layerPresents.style.display = state.activeEffects.effect_presents ? "block" : "none";

    // Czubek
    layerTopper.innerHTML = "";
    if (state.activeTopper) {
      const topper = window.SHOP_DATA.byId(state.activeTopper);
      if (topper && topper.svg) {
        const g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("transform", "translate(200, 56)");
        g.innerHTML = topper.svg;
        layerTopper.appendChild(g);
      }
    }

    // Zawieszone ozdoby
    layerOrnaments.innerHTML = "";
    state.placed.forEach((p) => {
      const item = window.SHOP_DATA.byId(p.itemId);
      if (!item || !item.svg) return;

      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "placed-ornament");
      g.setAttribute("data-uid", p.uid);
      g.setAttribute("transform", `translate(${p.x}, ${p.y})`);
      g.innerHTML = item.svg;

      // Podwójne kliknięcie zdejmuje ozdobę
      g.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        removePlacedOrnament(p.uid);
      });

      // Przeciąganie / zdejmowanie w trybie usuwania
      g.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        if (removeMode) {
          removePlacedOrnament(p.uid);
          return;
        }
        draggingUid = p.uid;
        dragMoved = false;
        g.classList.add("dragging");
        if (treeSvg.setPointerCapture) {
          try { treeSvg.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });

      layerOrnaments.appendChild(g);
    });
  }

  function removePlacedOrnament(uid) {
    state.placed = state.placed.filter((p) => p.uid !== uid);
    saveTreeState();
    renderAll();
  }

  function getSvgPoint(evt) {
    const rect = treeSvg.getBoundingClientRect();
    const scaleX = 400 / rect.width;
    const scaleY = 500 / rect.height;
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY
    };
  }

  function updateRemoveModeUI() {
    removeModeBtn.classList.toggle("active-mode", removeMode);
    removeModeBtn.textContent = removeMode ? "🗑️ Zdejmowanie: WŁ" : "🗑️ Zdejmij kliknięciem";
    treeSvg.classList.toggle("remove-cursor", removeMode);
  }

  /* --- Interakcje z choinką --- */
  treeSvg.addEventListener("pointermove", (e) => {
    if (!draggingUid) return;
    dragMoved = true;
    const pt = getSvgPoint(e);
    const clamped = clampToTree(pt.x, pt.y);
    const obj = state.placed.find((p) => p.uid === draggingUid);
    if (obj) {
      obj.x = clamped.x;
      obj.y = clamped.y;
      const g = layerOrnaments.querySelector(`[data-uid="${draggingUid}"]`);
      if (g) g.setAttribute("transform", `translate(${obj.x}, ${obj.y})`);
    }
  });

  function endDrag() {
    if (!draggingUid) return;
    const g = layerOrnaments.querySelector(`[data-uid="${draggingUid}"]`);
    if (g) g.classList.remove("dragging");
    draggingUid = null;
    saveTreeState();
  }
  treeSvg.addEventListener("pointerup", endDrag);
  treeSvg.addEventListener("pointercancel", endDrag);

  treeSvg.addEventListener("click", (e) => {
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    if (removeMode) return;

    const pt = getSvgPoint(e);
    if (!isInsideTree(pt.x, pt.y)) {
      showToastFn("Kliknij na zielone gałęzie choinki, aby powiesić ozdobę 🎄");
      return;
    }

    if (!selectedOrnamentId || getAvailableCount(selectedOrnamentId) === 0) {
      showToastFn("Wybierz wolną ozdobę z ekwipunku poniżej lub kup nową w sklepie!");
      return;
    }

    const clamped = clampToTree(pt.x, pt.y);
    state.placed.push({
      uid: "o_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      itemId: selectedOrnamentId,
      x: clamped.x,
      y: clamped.y
    });
    saveTreeState();
    renderAll();
  });

  /* --- Przyciski narzędziowe choinki --- */
  removeModeBtn.addEventListener("click", () => {
    removeMode = !removeMode;
    updateRemoveModeUI();
    renderInventory();
  });

  autoDecorateBtn.addEventListener("click", () => {
    const toPlace = [];
    window.SHOP_DATA.ornaments.forEach((o) => {
      const free = getAvailableCount(o.id);
      for (let i = 0; i < free; i++) toPlace.push(o.id);
    });

    if (toPlace.length === 0) {
      showToastFn("Nie masz wolnych ozdób do powieszenia — kup nowe w Sklepie!");
      return;
    }

    // Estetyczne rozłożenie w rzędach na gałęziach choinki
    const slots = [
      [200, 118],
      [176, 155], [224, 155],
      [158, 198], [200, 192], [242, 198],
      [140, 245], [180, 240], [220, 240], [260, 245],
      [122, 294], [162, 288], [200, 295], [238, 288], [278, 294],
      [105, 346], [148, 340], [186, 348], [224, 342], [262, 348], [298, 345],
      [96, 386], [138, 384], [180, 388], [222, 386], [264, 384], [306, 386]
    ];

    let slotIdx = 0;
    toPlace.forEach((itemId) => {
      let x, y;
      // Znajdź wolny slot, który nie koliduje z już wiszącymi
      while (slotIdx < slots.length) {
        const [sx, sy] = slots[slotIdx++];
        const occupied = state.placed.some((p) => Math.hypot(p.x - sx, p.y - sy) < 22);
        if (!occupied) {
          x = sx;
          y = sy;
          break;
        }
      }
      if (x === undefined) {
        y = 110 + Math.random() * 275;
        const ratio = (y - 55) / (405 - 55);
        const hw = 14 + ratio * 124;
        x = 200 + (Math.random() * 2 - 1) * hw;
      }
      const pos = clampToTree(x, y);
      state.placed.push({
        uid: "o_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        itemId,
        x: pos.x,
        y: pos.y
      });
    });

    saveTreeState();
    launchConfettiFn();
    renderAll();
    showToastFn("Choinka została udekorowana automatycznie! ✨");
  });

  clearTreeBtn.addEventListener("click", () => {
    if (state.placed.length === 0) {
      showToastFn("Na choince nie ma jeszcze żadnych zawieszek.");
      return;
    }
    state.placed = [];
    saveTreeState();
    renderAll();
    showToastFn("Zdjęto wszystkie zawieszki (wróciły do ekwipunku).");
  });

  exportPngBtn.addEventListener("click", () => {
    const clone = treeSvg.cloneNode(true);
    clone.setAttribute("xmlns", SVG_NS);
    clone.setAttribute("width", "800");
    clone.setAttribute("height", "1000");

    const svgData = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 800;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");

      // Świąteczne tło
      const grad = ctx.createRadialGradient(400, 350, 40, 400, 500, 620);
      grad.addColorStop(0, "#16335d");
      grad.addColorStop(0.7, "#0a1830");
      grad.addColorStop(1, "#061020");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 1000);

      ctx.drawImage(img, 0, 0, 800, 1000);

      // Podpis
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.font = "bold 22px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Matematyczny Kalendarz Adwentowy Maturzysty", 400, 968);

      URL.revokeObjectURL(url);

      const link = document.createElement("a");
      link.download = "moja-choinka-maturalna.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToastFn("Zapisano obrazek Twojej choinki (PNG)! 📸");
    };
    img.src = url;
  });

  /* --- Zakładki sklepu --- */
  shopTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentShopTab = btn.dataset.shopTab;
      shopTabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderShop();
    });
  });

  function renderAll() {
    updateWalletUI();
    renderShop();
    renderInventory();
    renderTree();
  }

  /* --- API publiczne dla app.js --- */
  window.TREE_APP = {
    init: function ({ getEarnedPoints, showToast, launchConfetti }) {
      getEarnedPointsFn = getEarnedPoints;
      showToastFn = showToast;
      launchConfettiFn = launchConfetti;
      renderAll();
    },
    refresh: function () {
      renderAll();
    },
    resetAll: function () {
      state = createEmptyTreeState();
      selectedOrnamentId = null;
      removeMode = false;
      updateRemoveModeUI();
      saveTreeState();
      renderAll();
    }
  };
})();

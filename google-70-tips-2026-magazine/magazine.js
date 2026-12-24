/* ==========================================================================
   FUTURE · ISSUE NO.15 · Interactive Almanac Engine (v1)
   Search, Chapter Filter, Prompt Copy, Star Bookmarks, Starter Picker & Dark Mode
   ========================================================================== */
(function () {
  "use strict";

  const CHAPTERS = window.TIPS_CHAPTERS || [];
  const TIPS = window.TIPS_DATA || [];
  const STORAGE_THEME = "future_google70_theme_v3";
  const STORAGE_STARS = "future_google70_stars_v3";

  const SVG_SUN = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;
  const SVG_MOON = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`;

  let activeFilter = "all";
  let searchQuery = "";
  let currentStarter = null;
  let starred = loadJSON(STORAGE_STARS, []);

  function loadJSON(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }
  function saveJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }
  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function highlight(text, q) {
    const safe = escapeHtml(text);
    if (!q) return safe;
    const esc = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${esc})`, "gi"), '<mark class="hl">$1</mark>');
  }

  // Update prompt count badge accurately
  const promptTotal = TIPS.filter((t) => Boolean(t.prompt)).length;
  const promptCountStat = document.getElementById("promptCountStat");
  if (promptCountStat) promptCountStat.textContent = `${promptTotal} 条`;

  // ---------- 1. Theme Toggle ----------
  const themeBtn = document.getElementById("themeToggleBtn");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.innerHTML = theme === "dark" ? `${SVG_SUN}<span class="desktop-only">亮纸</span>` : `${SVG_MOON}<span class="desktop-only">暗夜</span>`;
      themeBtn.setAttribute("aria-label", theme === "dark" ? "切换亮纸浅色模式" : "切换黑曜石暗夜模式");
    }
  }
  applyTheme(localStorage.getItem(STORAGE_THEME) || "light");
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    saveJSON(STORAGE_THEME, next);
    applyTheme(next);
  });

  // ---------- 2. Scroll Progress & Section Folio ----------
  const progressFill = document.getElementById("progressFill");
  const folioSection = document.getElementById("folioSection");
  window.addEventListener("scroll", () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressFill) progressFill.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    let label = "ISSUE NO.15 · Google 2026 年度 70 条指南";
    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(`ch-${ch.id}`);
      if (el && el.getBoundingClientRect().top <= 160) {
        label = `CH ${ch.num} · ${ch.title}`;
      }
    });
    if (folioSection) folioSection.textContent = label;
  }, { passive: true });

  // ---------- 3. Copy Prompt Helper ----------
  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    const orig = btn.textContent;
    btn.classList.add("copied");
    btn.textContent = "已复制 ✓";
    setTimeout(() => { btn.classList.remove("copied"); btn.textContent = orig; }, 1600);
  }

  // ---------- 4. TOC Drawer ----------
  const backdrop = document.getElementById("drawerBackdrop");
  const tocDrawer = document.getElementById("tocDrawer");
  const openTocBtn = document.getElementById("openTocBtn");
  const tocDrawerList = document.getElementById("tocDrawerList");
  let lastFocus = null;

  if (tocDrawerList) {
    tocDrawerList.innerHTML = CHAPTERS.map((ch) => {
      const cnt = TIPS.filter((t) => t.ch === ch.id).length;
      return `<a class="drawer-toc-item" href="#ch-${ch.id}">
        <span class="drawer-toc-num c-${ch.color} tabular">${ch.num}</span>
        <span class="drawer-toc-name">${escapeHtml(ch.title)}</span>
        <span class="drawer-toc-count tabular">${cnt} 条</span>
      </a>`;
    }).join("");
  }

  function closeToc() {
    backdrop?.classList.remove("open");
    tocDrawer?.classList.remove("open");
    tocDrawer?.setAttribute("aria-hidden", "true");
    openTocBtn?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    lastFocus?.focus?.();
  }
  function openToc() {
    lastFocus = document.activeElement;
    backdrop?.classList.add("open");
    tocDrawer?.classList.add("open");
    tocDrawer?.setAttribute("aria-hidden", "false");
    openTocBtn?.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
    document.getElementById("closeTocBtn")?.focus();
  }
  openTocBtn?.addEventListener("click", openToc);
  document.getElementById("closeTocBtn")?.addEventListener("click", closeToc);
  backdrop?.addEventListener("click", closeToc);
  tocDrawerList?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeToc));

  // ---------- 5. Render Filter Chips & 70 Tip Cards ----------
  const filterChips = document.getElementById("filterChips");
  const chaptersRoot = document.getElementById("chaptersRoot");
  const resultCountLabel = document.getElementById("resultCountLabel");
  const emptyState = document.getElementById("emptyState");

  function matchTip(t, q) {
    if (!q) return true;
    const hay = `${t.n} ${t.tag} ${t.title} ${t.desc} ${t.prompt}`.toLowerCase();
    return hay.includes(q);
  }

  function renderChips() {
    if (!filterChips) return;
    const q = searchQuery.trim().toLowerCase();
    const matchedAll = TIPS.filter((t) => matchTip(t, q));
    const chips = [
      { id: "all", label: "全部", count: matchedAll.length },
      { id: "prompts", label: "含提示词", count: matchedAll.filter((t) => Boolean(t.prompt)).length },
      { id: "starred", label: "★ 已收藏", count: matchedAll.filter((t) => starred.includes(t.n)).length },
      ...CHAPTERS.map((ch) => ({
        id: ch.id,
        label: `${ch.num} ${ch.shortTitle || ch.title.slice(0, 4)}`,
        count: matchedAll.filter((t) => t.ch === ch.id).length
      }))
    ];
    filterChips.innerHTML = chips.map((c) => `
      <button type="button" class="filter-chip ${activeFilter === c.id ? "active" : ""}" data-filter="${c.id}" role="tab" aria-selected="${activeFilter === c.id}">
        <span>${c.label}</span>
        <span class="cnt tabular">${c.count}</span>
      </button>`).join("");
    filterChips.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        renderAll();
      });
    });
  }

  function renderChapters() {
    if (!chaptersRoot) return;
    const rawQ = searchQuery.trim();
    const q = rawQ.toLowerCase();
    let totalShown = 0;
    const parts = [];

    CHAPTERS.forEach((ch, idx) => {
      if (activeFilter !== "all" && activeFilter !== "prompts" && activeFilter !== "starred" && activeFilter !== ch.id) {
        return;
      }
      const tips = TIPS.filter((t) => {
        if (t.ch !== ch.id) return false;
        if (activeFilter === "prompts" && !t.prompt) return false;
        if (activeFilter === "starred" && !starred.includes(t.n)) return false;
        return matchTip(t, q);
      });
      if (!tips.length) return;
      totalShown += tips.length;

      const artHtml = ch.art && !q && activeFilter === "all"
        ? `<figure class="chapter-art">
             <img src="${ch.art}" alt="${escapeHtml(ch.artAlt)}" decoding="async" />
             <figcaption><span><strong>CHAPTER ${ch.num}</strong> · ${escapeHtml(ch.en)}</span><span class="tabular">${tips.length} 条精选</span></figcaption>
           </figure>`
        : "";

      const cardsHtml = tips.map((t) => {
        const isStarred = starred.includes(t.n);
        const promptHtml = t.prompt
          ? `<div class="prompt-box">
               <div class="prompt-content">
                 <div class="prompt-label">OFFICIAL PROMPT · 官方英文提示词</div>
                 <div class="prompt-text">${highlight(t.prompt, rawQ)}</div>
               </div>
               <button type="button" class="copy-btn" data-copy-n="${t.n}">复制提示词</button>
             </div>`
          : "";
        return `<article class="tip-card bd-${ch.color} ${t.prompt ? "has-prompt" : ""}" id="tip-${t.n}">
          <div>
            <div class="tip-top">
              <div class="tip-meta-left">
                <span class="tip-num c-${ch.color} tabular">${String(t.n).padStart(2, "0")}</span>
                <span class="tip-pill bg-${ch.color}">${highlight(t.tag, rawQ)}</span>
                ${t.featured ? `<span class="tip-star-label">★ 编辑力荐</span>` : ""}
              </div>
              <button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-star-n="${t.n}" aria-label="${isStarred ? "取消收藏" : "收藏此条"}">${isStarred ? "★" : "☆"}</button>
            </div>
            <h3 class="tip-title">${highlight(t.title, rawQ)}</h3>
            <p class="tip-desc">${highlight(t.desc, rawQ)}</p>
          </div>
          ${promptHtml}
        </article>`;
      }).join("");

      parts.push(`<section class="chapter-section ${idx % 2 === 1 ? "alt" : ""}" id="ch-${ch.id}">
        <div class="container-wide">
          <div class="chapter-head">
            <div>
              <div class="chapter-kicker c-${ch.color}">CHAPTER ${ch.num} · ${escapeHtml(ch.en)}</div>
              <h2 class="chapter-title">${escapeHtml(ch.title)}</h2>
              <p class="chapter-desc">${escapeHtml(ch.desc)}</p>
            </div>
            <span class="chapter-badge bg-${ch.color} tabular">${tips.length} 条技巧</span>
          </div>
          ${artHtml}
          <div class="tips-grid">${cardsHtml}</div>
        </div>
      </section>`);
    });

    chaptersRoot.innerHTML = parts.join("");
    if (resultCountLabel) resultCountLabel.textContent = `当前显示 ${totalShown} / ${TIPS.length} 条技巧`;
    if (emptyState) emptyState.hidden = totalShown > 0;

    chaptersRoot.querySelectorAll("[data-star-n]").forEach((b) => {
      b.addEventListener("click", () => {
        const n = Number(b.getAttribute("data-star-n"));
        starred = starred.includes(n) ? starred.filter((x) => x !== n) : [n, ...starred];
        saveJSON(STORAGE_STARS, starred);
        renderAll();
      });
    });
    chaptersRoot.querySelectorAll("[data-copy-n]").forEach((b) => {
      b.addEventListener("click", () => {
        const t = TIPS.find((x) => x.n === Number(b.getAttribute("data-copy-n")));
        if (t?.prompt) copyText(t.prompt, b);
      });
    });
  }

  function renderAll() {
    renderChips();
    renderChapters();
  }

  // Search Input
  const searchWrap = document.getElementById("searchWrap");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  function setSearch(val) {
    searchQuery = val;
    if (searchInput && searchInput.value !== val) searchInput.value = val;
    searchWrap?.classList.toggle("has-value", val.trim().length > 0);
    renderAll();
  }
  searchInput?.addEventListener("input", (e) => setSearch(e.target.value));
  clearSearchBtn?.addEventListener("click", () => { setSearch(""); searchInput?.focus(); });
  document.getElementById("resetFilterBtn")?.addEventListener("click", () => { activeFilter = "all"; setSearch(""); });

  // ---------- 6. Random Starter Picker Modal ----------
  const starterModal = document.getElementById("starterModal");
  function openStarter() {
    const pool = TIPS.filter((t) => t.featured || t.prompt);
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (currentStarter && pool.length > 1 && pick.n === currentStarter.n) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    currentStarter = pick;
    const ch = CHAPTERS.find((c) => c.id === pick.ch);
    document.getElementById("starterMeta").textContent = `NO.${String(pick.n).padStart(2, "0")} · ${ch ? ch.title : ""} · ${pick.tag}`;
    document.getElementById("starterTitle").textContent = pick.title;
    document.getElementById("starterDesc").textContent = pick.desc;
    const slot = document.getElementById("starterPromptSlot");
    if (slot) {
      slot.innerHTML = pick.prompt
        ? `<div class="prompt-box" style="margin-top:0;"><div class="prompt-content"><div class="prompt-label">OFFICIAL PROMPT</div><div class="prompt-text">${escapeHtml(pick.prompt)}</div></div><button type="button" class="copy-btn" id="modalCopyBtn">复制提示词</button></div>`
        : "";
      document.getElementById("modalCopyBtn")?.addEventListener("click", (e) => copyText(pick.prompt, e.currentTarget));
    }
    starterModal?.classList.add("open");
    document.body.classList.add("drawer-open");
  }
  function closeStarter() {
    starterModal?.classList.remove("open");
    document.body.classList.remove("drawer-open");
  }
  document.getElementById("randomStarterBtn")?.addEventListener("click", openStarter);
  document.getElementById("coverStarterBtn")?.addEventListener("click", openStarter);
  document.getElementById("rerollStarterBtn")?.addEventListener("click", openStarter);
  document.getElementById("closeStarterBtn")?.addEventListener("click", closeStarter);
  starterModal?.addEventListener("click", (e) => { if (e.target === starterModal) closeStarter(); });
  document.getElementById("jumpStarterBtn")?.addEventListener("click", () => {
    closeStarter();
    activeFilter = "all";
    setSearch("");
    setTimeout(() => {
      document.getElementById(`tip-${currentStarter?.n}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeToc();
      closeStarter();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  // ---------- 6.5 Distribution SVG Bar Jump ----------
  document.querySelectorAll("[data-jump-ch]").forEach((row) => {
    const go = () => {
      const chId = row.getAttribute("data-jump-ch");
      if (!chId) return;
      activeFilter = "all";
      setSearch("");
      setTimeout(() => {
        document.getElementById(`ch-${chId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    };
    row.addEventListener("click", go);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });

  renderAll();
})();

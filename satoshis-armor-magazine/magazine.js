/* ==========================================================================
   FUTURE Magazine · ISSUE NO.13 ·《中本聪的铠甲》Interactive Engine (v2)
   Exact continuous Landauer physics model + accessible focus-managed drawers
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_THEME = "future_armor_theme_v3";

  const SVG_SUN = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;
  const SVG_MOON = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`;

  const NOTES_DATA = [
    {
      id: 1,
      title: "1. 关于密钥数量",
      body: "21,954 是根据 2026 年 12 月的一份数据快照统计得出的不同公钥数量，这些公钥对应于被认为属于中本聪的早期挖矿奖励。这一统计建立在塞尔吉奥·莱纳（Sergio Lerner）的“Patoshi”研究基础之上。这些区块是否真正属于中本聪仍然属于推测；已发表的相关研究通常认为，这类区块的数量约为 22,000 个。"
    },
    {
      id: 2,
      title: "2. 关于悬赏金额",
      body: "约 110 万枚比特币，按照 2026 年 12 月中旬每枚比特币约 44,000 至 47,000 美元的价格计算，合计价值约 500 亿美元。"
    },
    {
      id: 3,
      title: "3. 关于攻击方法",
      body: "针对 secp256k1 椭圆曲线，采用标准取负加速优化的 Pollard's Rho 算法，平均需要执行 <code>√(πn/4) ≈ 3.0 × 10<sup>38</sup></code> 次椭圆曲线运算（约 <code>2<sup>128</sup></code> 量级）。目前尚无公开已知的、更有效的经典计算方法。"
    },
    {
      id: 4,
      title: "4. 关于硬件",
      body: "文章假设 100 兆瓦的计算设施每秒能够执行 <code>2.5 × 10<sup>15</sup></code>（2,500 万亿）次椭圆曲线运算，相当于每焦耳能源完成 2,500 万次运算。这大致相当于 25 万块功耗为 400 瓦的顶级 GPU 运行最快的公开代码所能提供的计算能力，且没有计入任何冷却系统的能源消耗。这一估算对攻击者而言已经十分宽松。"
    },
    {
      id: 5,
      title: "5. 关于人类的能源消耗",
      body: "约 19 太瓦（19 TW），即全球一次能源消耗对应的平均功率，相当于 19 万座上述 100 兆瓦超级数据中心的总功率。"
    },
    {
      id: 6,
      title: "6. 关于兰道尔极限",
      body: "兰道尔极限的计算公式为 <code>E<sub>min</sub> = kT ln 2</code>。在 300 开尔文温度下，每擦除 1 比特信息的最低能耗约为 <code>2.9 × 10<sup>-21</sup> 焦耳</code>。假设设施功率为 100 兆瓦且每次运算仅擦除 1 比特，该设施每秒最多执行约 <code>3.5 × 10<sup>28</sup></code> 次运算。这就是文章称其为“速度上限”的原因。该限制适用于不可逆计算机，而可逆计算目前尚未在具有实际用途的规模上实现。"
    },
    {
      id: 7,
      title: "7. 关于铠甲上的划痕与 3.5 亿美元成本账",
      body: "一座 100 兆瓦数据中心运行一整年的综合成本约 3.4 亿美元（取整 3.5 亿美元）：① <strong>芯片及服务器约 1.9 亿美元</strong>（25 万块 GPU 及配套服务器总价值约 7.5 亿美元，按 4 年使用寿命摊销）；② <strong>建筑及维护约 1 亿美元</strong>（建设成本约 10 亿美元，按 15 年摊销并计入维护）；③ <strong>电力消耗约 5,000 万美元</strong>（年耗约 877,000 兆瓦时，按每兆瓦时 50–60 美元计）。按 2026 年 12 月 18 日每枚比特币 44,442 美元计，相当于约 7,900–8,000 枚比特币；如果租赁数据中心 GPU，成本将远远超过 10 亿美元。在 21,954 个密钥中即使有 1 个被破解，铠甲完整度依然为 99.995%。"
    }
  ];

  // ---------- 1. Theme Management ----------
  const themeBtn = document.getElementById("themeToggleBtn");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.innerHTML =
        theme === "dark"
          ? `${SVG_SUN}<span class="desktop-only">暖纸</span>`
          : `${SVG_MOON}<span class="desktop-only">暗夜</span>`;
      themeBtn.setAttribute("aria-label", theme === "dark" ? "切换暖纸浅色模式" : "切换黑曜石暗夜模式");
    }
    onScroll();
  }
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_THEME, next);
    applyTheme(next);
  });

  // ---------- 2. Scroll Progress & Section Folio ----------
  const progressTrack = document.getElementById("progressTrack");
  const progressFill = document.getElementById("progressFill");
  const folioBar = document.getElementById("folioBar");
  const folioSection = document.getElementById("folioSection");
  const sectionLabels = [
    { id: "cover", label: "封面 · ISSUE NO.13 · 中本聪的铠甲", dark: true },
    { id: "toc", label: "P.02 · 序章与全刊目录", dark: false },
    { id: "ch1", label: "P.06 · 一、悬赏、晴雨表与预警灯塔", dark: false },
    { id: "ch2", label: "P.12 · 二–三、椭圆曲线与能源上限", dark: false },
    { id: "ch4", label: "P.18 · 四–六、兰道尔热力学红墙", dark: true },
    { id: "ch7", label: "P.26 · 七、一道划痕与经济账", dark: false },
    { id: "ch8", label: "P.32 · 八、从容有序的技术升级", dark: false },
    { id: "ch9", label: "P.38 · 九、100% 完整度与全部注释", dark: false }
  ];

  function onScroll() {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressFill) progressFill.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;

    let active = sectionLabels[0];
    for (const s of sectionLabels) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= 140) active = s;
    }
    if (folioSection) folioSection.textContent = active.label;
    if (folioBar) {
      const isGlobalDark = document.documentElement.getAttribute("data-theme") === "dark";
      const onDark = isGlobalDark || active.dark;
      folioBar.classList.toggle("on-dark", onDark);
      progressTrack?.classList.toggle("on-dark", onDark);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  applyTheme(localStorage.getItem(STORAGE_THEME) || "light");

  // ---------- 3. Accessible Drawers with Focus Management & Scroll Lock ----------
  const backdrop = document.getElementById("drawerBackdrop");
  const tocDrawer = document.getElementById("tocDrawer");
  const notesDrawer = document.getElementById("notesDrawer");
  const openTocBtn = document.getElementById("openTocBtn");
  const openNotesBtn = document.getElementById("openNotesBtn");
  let lastTriggerEl = null;

  function closeDrawers() {
    backdrop?.classList.remove("open");
    [tocDrawer, notesDrawer].forEach((d) => {
      d?.classList.remove("open");
      d?.setAttribute("aria-hidden", "true");
    });
    openTocBtn?.setAttribute("aria-expanded", "false");
    openNotesBtn?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openDrawer(drawer, triggerBtn) {
    lastTriggerEl = triggerBtn || document.activeElement;
    [tocDrawer, notesDrawer].forEach((d) => {
      d?.classList.remove("open");
      d?.setAttribute("aria-hidden", "true");
    });
    backdrop?.classList.add("open");
    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    openTocBtn?.setAttribute("aria-expanded", String(drawer === tocDrawer));
    openNotesBtn?.setAttribute("aria-expanded", String(drawer === notesDrawer));
    const closeBtn = drawer?.querySelector(".drawer-close");
    closeBtn?.focus();
  }

  openTocBtn?.addEventListener("click", () => openDrawer(tocDrawer, openTocBtn));
  document.getElementById("coverTocBtn")?.addEventListener("click", (e) => openDrawer(tocDrawer, e.currentTarget));
  openNotesBtn?.addEventListener("click", () => {
    renderDrawerNotes("");
    openDrawer(notesDrawer, openNotesBtn);
  });
  backdrop?.addEventListener("click", closeDrawers);
  document.querySelectorAll("[data-close-drawer]").forEach((b) => b.addEventListener("click", closeDrawers));
  document.querySelectorAll("#tocDrawer a").forEach((a) => a.addEventListener("click", closeDrawers));

  document.addEventListener("keydown", (e) => {
    const activeDrawer = [tocDrawer, notesDrawer].find((d) => d?.classList.contains("open"));
    if (!activeDrawer) return;
    if (e.key === "Escape") {
      closeDrawers();
    } else if (e.key === "Tab") {
      const focusables = Array.from(activeDrawer.querySelectorAll("a[href], button:not([disabled]), input:not([disabled])"));
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  // Render inline notes + drawer notes
  const inlineNotesGrid = document.getElementById("inlineNotesGrid");
  if (inlineNotesGrid) {
    inlineNotesGrid.innerHTML = NOTES_DATA.map(
      (n) => `
      <article class="note-card" id="note-${n.id}">
        <h4>${n.title}</h4>
        <p style="margin:0;">${n.body}</p>
      </article>`
    ).join("");
  }

  const notesListContainer = document.getElementById("notesListContainer");
  const notesSearchInput = document.getElementById("notesSearchInput");
  function renderDrawerNotes(query, highlightId) {
    if (!notesListContainer) return;
    const q = (query || "").trim().toLowerCase();
    const list = NOTES_DATA.filter((n) => !q || (n.title + n.body).toLowerCase().includes(q));
    notesListContainer.innerHTML = list.length
      ? list
          .map(
            (n) => `
          <div class="ref-item ${highlightId === n.id ? "highlight" : ""}" data-ref-id="${n.id}">
            <div><span class="ref-num">[${n.id}]</span><strong>${n.title.replace(/^\d+\.\s*/, "")}</strong></div>
            <div style="margin-top:4px;color:var(--ink-soft);">${n.body}</div>
          </div>`
          )
          .join("")
      : `<p style="color:var(--ink-muted);font-size:0.88rem;">未找到匹配的注释条目。</p>`;
  }
  renderDrawerNotes("");
  notesSearchInput?.addEventListener("input", (e) => renderDrawerNotes(e.target.value));

  document.querySelectorAll("[data-open-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-open-note"));
      if (notesSearchInput) notesSearchInput.value = "";
      renderDrawerNotes("", id);
      openDrawer(notesDrawer, btn);
      const target = notesListContainer?.querySelector(`[data-ref-id="${id}"]`);
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // ---------- 4. Interactive #1: Chapter 1 Three-Layer Shield Tabs + SVG Highlight ----------
  const PILLAR_CONTENT = {
    bounty: {
      metric: "约 500 亿美元 · 110 万 BTC",
      title: "它是一笔史无前例的公开悬赏",
      body: `每个公钥都获得了 50 枚比特币的早期挖矿奖励，合计约 110 万枚比特币，按当前价格估算约值 500 亿美元<sup class="cite-sup">[2]</sup>。任何能推导出其中一个私钥的人，都能将这笔财富据为己有。它宛如密码学界的诺贝尔奖且附带天文奖金——既能名垂青史，又能一夜暴富。然而近 18 年来，无人成功领取哪怕一枚。`,
      svgId: "svgNodeBounty"
    },
    barometer: {
      metric: "0 / 21,954 · 完整度 100%",
      title: "它是衡量比特币安全性的诚实晴雨表",
      body: `正因为这笔悬赏如此庞大、如此公开、毫无门槛，它所反映的安全读数才绝对可信。在 21,954 个公开公钥中，没有任何一个被破解<sup class="cite-sup">[1]</sup>。铠甲完整度依然是 100%，世界上任何人都可以随时在链上亲自验证这一结果。`,
      svgId: "svgNodeBarometer"
    },
    beacon: {
      metric: "近 18 年静默 · 远程预警系统",
      title: "它是一座面向未来的早期预警灯塔",
      body: "这些密钥是比特币网络中暴露程度最高、价值最大的目标之一。如果其中任何一个被破解，我们就会立刻知道有人发现了超越现有经典计算方法的新技术，而且极有可能最先在这里观察到它，从而为全网赢得宝贵的响应窗口。",
      svgId: "svgNodeBeacon"
    }
  };
  const pillarPanel = document.getElementById("pillarPanel");
  function selectPillar(key) {
    const data = PILLAR_CONTENT[key];
    if (!data || !pillarPanel) return;
    document.querySelectorAll(".pillar-tab").forEach((t) => {
      const active = t.getAttribute("data-pillar") === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    ["svgNodeBounty", "svgNodeBarometer", "svgNodeBeacon"].forEach((id) => {
      const rect = document.getElementById(id);
      if (!rect) return;
      const isActive = id === data.svgId;
      rect.setAttribute("fill", isActive ? "#882216" : "#221C19");
      rect.setAttribute("stroke", isActive ? "#E59235" : "#BFA98E");
      rect.setAttribute("stroke-width", isActive ? "2" : "1.5");
    });
    pillarPanel.innerHTML = `
      <div class="pillar-panel-metric tabular">${data.metric}</div>
      <h4>${data.title}</h4>
      <p>${data.body}</p>`;
  }
  document.querySelectorAll(".pillar-tab").forEach((tab) => {
    tab.addEventListener("click", () => selectPillar(tab.getAttribute("data-pillar")));
  });
  document.querySelectorAll("[data-pillar-target]").forEach((node) => {
    node.addEventListener("click", () => selectPillar(node.getAttribute("data-pillar-target")));
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectPillar(node.getAttribute("data-pillar-target"));
      }
    });
  });

  // ---------- 5. Interactive #2: Cosmic Log-Scale SVG Label Toggle ----------
  document.querySelectorAll("[data-scale-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-scale-mode");
      document.querySelectorAll("[data-scale-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll("#cosmicSvg .cosmic-lbl").forEach((el) => {
        el.textContent = el.getAttribute(mode === "sun" ? "data-sun" : "data-log");
      });
    });
  });

  // ---------- 6. Interactive #3: Continuous Physics Landauer Wall Sandbox ----------
  // Exact physical constants matching Notes [3][4][6]:
  //   N_ops = 3.0e38 (Pollard's Rho)
  //   baseOps = 2.5e15 ops/s (100 MW modern GPUs)
  //   wallOps = 3.5e28 ops/s (100 MW at Landauer limit 300K, 1 bit/op)
  //   => d_wall = log2(3.5e28 / 2.5e15) = 43.6705 doublings (~44x), T_wall = 271.6 yr (~270 yr)
  //   => d_horizon (1 yr) = log2(3.0e38 / (2.5e15 * 3.15576e7)) = 51.756 doublings (~52x), wallRatio = 271.6x (~270x)
  const N_OPS = 3.0e38;
  const BASE_OPS = 2.5e15;
  const WALL_OPS = 3.5e28;
  const SEC_PER_YEAR = 3.15576e7;
  const WALL_D = Math.log2(WALL_OPS / BASE_OPS); // 43.6705
  const HORIZON_D = 51.76; // exact 1.0 yr elliptic horizon (51.756 -> 272x Landauer limit)

  const slider = document.getElementById("doublingSlider");
  const sliderValLabel = document.getElementById("sliderValLabel");
  const readoutFactor = document.getElementById("readoutFactor");
  const readoutTime = document.getElementById("readoutTime");
  const readoutWallRatio = document.getElementById("readoutWallRatio");
  const sandboxStatusBadge = document.getElementById("sandboxStatusBadge");
  const sandboxNote = document.getElementById("sandboxNote");
  const svgActiveDot = document.getElementById("svgActiveDot");
  const svgActiveGlow = document.getElementById("svgActiveGlow");

  function formatFactor(val) {
    if (val < 1.05) return "1 倍（当今）";
    if (val < 1e4) return `约 ${Math.round(val).toLocaleString()} 倍`;
    if (val < 1e8) return `约 ${(val / 1e4).toFixed(1).replace(/\.0$/, "")} 万倍`;
    if (val < 1e12) return `约 ${(val / 1e8).toFixed(1).replace(/\.0$/, "")} 亿倍`;
    if (val < 1e15) return `约 ${(val / 1e12).toFixed(1).replace(/\.0$/, "")} 万亿倍`;
    return `约 ${(val / 1e15).toFixed(1).replace(/\.0$/, "")} 千万亿倍`;
  }

  function formatYears(years) {
    if (years >= 1e15) return `约 ${(years / 1e15).toFixed(1).replace(/\.0$/, "")} 千万亿年`;
    if (years >= 1e12) return `约 ${(years / 1e12).toFixed(1).replace(/\.0$/, "")} 万亿年`;
    if (years >= 1e8) return `约 ${(years / 1e8).toFixed(1).replace(/\.0$/, "")} 亿年`;
    if (years >= 1e4) return `约 ${Math.round(years / 1e4).toLocaleString()} 万年`;
    if (years >= 10) return `约 ${Math.round(years).toLocaleString()} 年`;
    return `约 ${years.toFixed(1)} 年`;
  }

  function updateSandbox(rawD) {
    const d = Math.max(0, Math.min(HORIZON_D, Number(rawD)));
    const factor = Math.pow(2, d);
    const ops = BASE_OPS * factor;
    const years = N_OPS / (ops * SEC_PER_YEAR);
    const ratioToWall = ops / WALL_OPS;

    if (slider) slider.value = d.toFixed(2);
    if (sliderValLabel) {
      if (Math.abs(d - WALL_D) < 0.15) sliderValLabel.textContent = "约 44 次（43.7）";
      else if (Math.abs(d - HORIZON_D) < 0.15) sliderValLabel.textContent = "约 52 次（51.8）";
      else sliderValLabel.textContent = `${Math.abs(d - Math.round(d)) < 0.05 ? Math.round(d) : d.toFixed(1)} 次`;
    }
    if (readoutFactor) readoutFactor.textContent = formatFactor(factor);
    if (readoutTime) readoutTime.textContent = formatYears(years);

    if (readoutWallRatio) {
      if (d < WALL_D - 0.15) {
        readoutWallRatio.textContent = ratioToWall < 0.01 ? "< 1% 物理上限" : `${(ratioToWall * 100).toFixed(1)}% 物理上限`;
      } else if (Math.abs(d - WALL_D) <= 0.15) {
        readoutWallRatio.textContent = "1.0× 极限封顶";
      } else {
        readoutWallRatio.textContent = `${Math.round(ratioToWall)}× 物理上限`;
      }
    }

    // Exact SVG coordinate sync: x(d) = 44 + (d / 51.76) * 430, y(d) = 162 - (d / 51.76) * 116
    const cx = 44 + (d / HORIZON_D) * 430;
    const cy = 162 - (d / HORIZON_D) * 116;
    svgActiveDot?.setAttribute("cx", cx.toFixed(1));
    svgActiveDot?.setAttribute("cy", cy.toFixed(1));
    svgActiveGlow?.setAttribute("cx", cx.toFixed(1));
    svgActiveGlow?.setAttribute("cy", cy.toFixed(1));

    if (sandboxStatusBadge && sandboxNote) {
      if (d < WALL_D - 0.15) {
        sandboxStatusBadge.className = "status-badge badge-ok";
        sandboxStatusBadge.textContent = `${Math.round(d)} 次 · 物理允许区间`;
        sandboxNote.textContent = `在效率翻倍 ${Math.abs(d - Math.round(d)) < 0.05 ? Math.round(d) : d.toFixed(1)} 次时，单座 100 兆瓦数据中心破解单枚密钥仍需 ${formatYears(years)}，远未触及一年内破解的“椭圆曲线地平线”。`;
      } else if (Math.abs(d - WALL_D) <= 0.15) {
        sandboxStatusBadge.className = "status-badge badge-wall";
        sandboxStatusBadge.textContent = "约 44 次 · 撞上兰道尔红墙";
        sandboxNote.textContent = "已精确抵达兰道尔热力学极限（约 44 次翻倍）：即便是一台贴着物理边界运转的完美 100 兆瓦机器，破解一个密钥仍需约 270 年；要在一年内完成破解，其速度必须达到热力学定律上限的约 270 倍。";
      } else {
        sandboxStatusBadge.className = "status-badge badge-impossible";
        sandboxStatusBadge.textContent = `${Math.round(d)} 次 · 超越热力学禁区`;
        sandboxNote.textContent = `热力学禁区告警：此处要求 100 兆瓦机器以室温兰道尔速度上限的约 ${Math.round(ratioToWall)} 倍运转（地平线处约 270 倍），直接违背信息擦除最低能耗定律，经典不可逆计算机永远无法抵达。`;
      }
    }

    document.querySelectorAll(".preset-btn").forEach((b) => {
      const target = Number(b.getAttribute("data-doubling"));
      b.classList.toggle("active", Math.abs(target - d) < 0.2);
    });
  }

  slider?.addEventListener("input", (e) => updateSandbox(e.target.value));
  document.querySelectorAll(".preset-btn").forEach((b) => {
    b.addEventListener("click", () => updateSandbox(b.getAttribute("data-doubling")));
  });
  updateSandbox(WALL_D);

  // ---------- 7. Interactive #4: Clickable 200-Cell Armor Scratch Matrix ----------
  const armorMatrix = document.getElementById("armorMatrix");
  const scratchToggleBtn = document.getElementById("scratchToggleBtn");
  const integrityPctDisplay = document.getElementById("integrityPctDisplay");
  const integrityStatusLabel = document.getElementById("integrityStatusLabel");
  const scratchExplain = document.getElementById("scratchExplain");

  let scratchedIndex = -1;
  if (armorMatrix) {
    const cells = [];
    for (let i = 0; i < 200; i++) {
      cells.push(`<div class="armor-cell" data-cell="${i}" title="公钥分片 #${i + 1}（点击模拟划痕）"></div>`);
    }
    armorMatrix.innerHTML = cells.join("");
  }

  function setScratchState(idx) {
    armorMatrix?.querySelectorAll(".armor-cell.scratched").forEach((c) => c.classList.remove("scratched"));
    scratchedIndex = idx;
    const isScratched = scratchedIndex >= 0;
    if (isScratched) {
      armorMatrix?.querySelector(`[data-cell="${scratchedIndex}"]`)?.classList.add("scratched");
    }
    if (integrityPctDisplay) integrityPctDisplay.textContent = isScratched ? "99.995%" : "100%";
    if (integrityStatusLabel) {
      integrityStatusLabel.textContent = isScratched
        ? `21,953 / 21,954 完好（第 #${scratchedIndex + 1} 区块划痕）`
        : "21,954 / 21,954 完好";
    }
    if (scratchExplain) {
      scratchExplain.textContent = isScratched
        ? "假设情景：即便耗资 3.5 亿美元（约 8,000 BTC）攻破其中 1 个公钥，也只拿走 50 BTC，其余 21,953 个密钥安然无恙——铠甲仅添一道划痕。"
        : "当前真实状态：近 18 年公开挑战下，21,954 个公钥无一被破，完整度保持 100%。";
    }
    if (scratchToggleBtn) {
      scratchToggleBtn.textContent = isScratched ? "恢复当前真实状态（100%）" : "模拟假设：1 枚密钥被攻破 →";
    }
  }

  armorMatrix?.addEventListener("click", (e) => {
    const cell = e.target.closest(".armor-cell");
    if (!cell) return;
    const idx = Number(cell.getAttribute("data-cell"));
    setScratchState(scratchedIndex === idx ? -1 : idx);
  });

  scratchToggleBtn?.addEventListener("click", () => {
    setScratchState(scratchedIndex >= 0 ? -1 : 109);
  });

  // ---------- 8. Interactive #5: Quantum Warning Pace Switch ----------
  const PACE_DATA = {
    weekly: {
      title: "高频预警：共识迅速形成，托管与交易所即刻联动",
      body: "如果每周都有早期公钥被破解，全球资产托管机构、交易所与政府将立即标记并追踪受影响的比特币，评估攻击速度并采取相应制裁措施；与此同时，清晰可验证的实证威胁将推动社区迅速凝聚技术升级共识。"
    },
    decade: {
      title: "慢速预警：数十年缓冲窗口，升级更加从容优雅",
      body: "如果每十年才有一个早期密钥被破解，中本聪的铠甲就为全人类拉开了跨越数十年的预警缓冲带。社区、开发者与持币人完全可以按 Taproot 式的软分叉节奏，不紧不慢地完成安全平滑过渡。"
    }
  };
  const pacePanel = document.getElementById("pacePanel");
  document.querySelectorAll("[data-pace]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-pace");
      const data = PACE_DATA[key];
      if (!data || !pacePanel) return;
      document.querySelectorAll("[data-pace]").forEach((b) => b.classList.toggle("active", b === btn));
      pacePanel.innerHTML = `<h4>${data.title}</h4><p>${data.body}</p>`;
    });
  });
})();

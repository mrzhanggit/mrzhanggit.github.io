/* ==========================================================================
   FUTURE Magazine · ISSUE NO.14 ·《2027：AI 的十倍速跃迁》Interactive Engine (v3)
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_THEME = "future_ai10x_theme_v3";

  const SVG_SUN = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;
  const SVG_MOON = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`;

  const NOTES_DATA = [
    {
      id: 1,
      title: "1. Elad Gil 与 Claude Opus 4.5 拐点",
      body: "Elad Gil 是硅谷著名连续创业者、天使投资人及《High Growth Handbook》作者，早期投资过 Airbnb、Stripe、Figma、Perplexity、Mistral 等公司。他在文中将 2025 年 11 月 Anthropic 发布 Claude Opus 4.5 视作继 ChatGPT 与 OpenAI o1 之后，真正引爆智能体时代与弱 RSI 生态的关键节点。"
    },
    {
      id: 2,
      title: "2. Chris Emanuel（GIC）指数估值原则",
      body: "新加坡政府投资公司（GIC）的 Chris Emanuel 提出的投资格言：“为指数级公司支付指数级价格，为线性公司支付线性价格。”Elad Gil 借此警示 2020–2021 年疫情拉动型泡沫，以及当下大量线性伪 AI 公司获得过高估值的周期风险。"
    },
    {
      id: 3,
      title: "3. 智能体组织重塑与安全攻防代表公司",
      body: "文中列举的企业重构先驱包括 Long Lake（直接收购传统企业并按 AI 电力线重造产线）、Brain Co 与 Cognition；网络安全防御方向提及 Cognition、Method、SOTA Labs 与 Perplexity。7 月的 OpenAI/Hugging Face 事件则展示了约 700 个智能体自发沟通协调的真实案例。"
    },
    {
      id: 4,
      title: "4. Ali Ghodsi 的强递归自改进（Strong RSI）框架",
      body: "Databricks 联合创始人兼 CEO Ali Ghodsi 将失控级强 RSI 拆解为四个递进条件：每代模型训练所需算力更小、构建耗时更短、精度与能力更高，且能够周而复始地持续递归自循环。目前行业处于较温和的“弱 RSI”阶段。"
    },
    {
      id: 5,
      title: "5. Isomorphic、Bluenote、ADMET 与 Claude Conjectures",
      body: "Isomorphic Labs（DeepMind 衍生公司）主攻 AI 药物分子发现；Bluenote 聚焦 AI 自动化生成监管申报文档（如 IND）；ADMET 指药物在体内的吸收、分布、代谢、排泄与毒性五项临床前关键指标；Claude Conjectures 为发文前夕引起关注的 AI 科学猜想进展。"
    },
    {
      id: 6,
      title: "6. Sid Sijbrandij 抗癌案例与生物安全卡点",
      body: "GitLab 联合创始人 Sid Sijbrandij 公开分享过自己借助 AI 工具研究前沿文献、定制候选方案以对抗恶性骨癌的亲身经历。文中同时提醒，随着开源生物模型普及，寡核苷酸合成仪与 PCR 设备可能成为生物安全监管的关键物理阀门。"
    },
    {
      id: 7,
      title: "7. AI 品味案例与量化金融（Supabase/Neon · Jane Street）",
      body: "Supabase 与 Neon 均为开发者熟知的现代 Serverless Postgres 数据库，文中用作“智能体替人类挑选底层基础设施”的典型样本；Jane Street 则是全球顶尖自营量化交易机构，被视为早期最积极应用 AI 交易的存量强者代表。"
    },
    {
      id: 8,
      title: "8. 《迷宫夫人》（Lady of Mazes）与原始文献",
      body: "《Lady of Mazes》系科幻作家 Karl Schroeder 于 2005 年出版的作品，描绘了后奇点时代不同历史技术层级的社会彼此叠加的图景。本特刊完整改编自 Elad Gil 2026 年 12 月 17 日原帖：https://blog.eladgil.com/p/ai-10x-in-2027（同步发布于 X.com @eladgil）。"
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

  // ---------- 2. Opaque Progress Track & Section Folio ----------
  const progressTrack = document.getElementById("progressTrack");
  const progressFill = document.getElementById("progressFill");
  const folioBar = document.getElementById("folioBar");
  const folioSection = document.getElementById("folioSection");
  const sectionLabels = [
    { id: "cover", label: "封面 · ISSUE NO.14 · 2027：AI 十倍速跃迁", dark: true },
    { id: "toc", label: "P.02 · 序章与全刊目录", dark: false },
    { id: "ch1", label: "P.06 · 一、指数剪刀差与三个时间线", dark: false },
    { id: "ch2", label: "P.14 · 二、企业电力线、蜂群与安全债", dark: false },
    { id: "ch3", label: "P.22 · 三、暗夜加速层：S 曲线与 RSI", dark: true },
    { id: "ch4", label: "P.30 · 四、垂直制药、生物黑客与透明时代", dark: false },
    { id: "ch5", label: "P.38 · 五、AI 品味、开源与宏观棋局", dark: false },
    { id: "ch6", label: "P.44 · 六、时间错位、乐观宣言与注解", dark: false }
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

  // ---------- 3. Accessible Drawers ----------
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
    drawer?.querySelector(".drawer-close")?.focus();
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

  // Render inline notes + searchable drawer
  const inlineNotesGrid = document.getElementById("inlineNotesGrid");
  if (inlineNotesGrid) {
    inlineNotesGrid.innerHTML = NOTES_DATA.map(
      (n) => `<article class="note-card" id="note-${n.id}"><h4>${n.title}</h4><p style="margin:0;">${n.body}</p></article>`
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
      : `<p style="color:var(--ink-muted);font-size:0.88rem;">未找到匹配的注解条目。</p>`;
  }
  renderDrawerNotes("");
  notesSearchInput?.addEventListener("input", (e) => renderDrawerNotes(e.target.value));

  document.querySelectorAll("[data-open-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-open-note"));
      if (notesSearchInput) notesSearchInput.value = "";
      renderDrawerNotes("", id);
      openDrawer(notesDrawer, btn);
      notesListContainer?.querySelector(`[data-ref-id="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // ---------- 4. Interactive #1: Chapter 1 Three Parallel Worlds ----------
  const WORLD_DATA = {
    w99: {
      metric: "99% · 活在一两年前的线性节奏",
      title: "将 AI 当作日常聊天助手的绝大多数人",
      body: "他们日常使用 ChatGPT、Claude、Muse 或 Instinct 处理琐碎问答，会分享 AI 帮了自己什么小忙，偶尔也被媒体夸张的网络安全新闻搞得不知所措。整体工作与生活仍维持线性步调，尚未感受到指数级浪潮的正面冲击。",
      svgId: "svgWorld99"
    },
    w1: {
      metric: "1% · 指数级重塑物理与知识世界",
      title: "激进拥抱 AI 原生工具的超级建设团队",
      body: "这批人不再满足于对话窗口，而是用 AI 彻底重构工作流：他们建造数据中心的速度远超同行，以前所未有的节奏发现新药，甚至在一个月内攻克过去一个世纪的数学难题。当 99% 的世界仍在线性滑行时，小撮 AI 原生公司已经踩上了指数阶梯。",
      svgId: "svgWorld1"
    },
    w0001: {
      metric: "0.0001% · 提前活在未来的实验室内部",
      title: "坐拥 2–4 家 SOTA 实验室未发布模型的先锋",
      body: "凭借内部早期权限，他们总能抢在全世界之前证明新的数学定理、合成前所未见的分子并洞察宇宙规律。Elad Gil 呼吁，前沿实验室应按学科设立“Fellows”机制，让传统科学界资深专家提早加入这一时间层。",
      svgId: "svgWorld0001"
    }
  };
  const worldPanel = document.getElementById("worldPanel");
  function selectWorld(key) {
    const data = WORLD_DATA[key];
    if (!data || !worldPanel) return;
    document.querySelectorAll("[data-world]").forEach((t) => {
      const active = t.getAttribute("data-world") === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    ["svgWorld99", "svgWorld1", "svgWorld0001"].forEach((id) => {
      const r = document.getElementById(id);
      if (!r) return;
      const active = id === data.svgId;
      r.setAttribute("fill", active ? "#882216" : "#2C2420");
      r.setAttribute("stroke", active ? "#E59235" : "#D4C3AE");
      r.setAttribute("stroke-width", active ? "2.2" : "1.6");
    });
    worldPanel.innerHTML = `<div class="pillar-panel-metric tabular">${data.metric}</div><h4>${data.title}</h4><p>${data.body}</p>`;
  }
  document.querySelectorAll("[data-world]").forEach((b) => b.addEventListener("click", () => selectWorld(b.getAttribute("data-world"))));
  document.querySelectorAll("[data-world-target]").forEach((g) => {
    g.addEventListener("click", () => selectWorld(g.getAttribute("data-world-target")));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectWorld(g.getAttribute("data-world-target"));
      }
    });
  });

  // ---------- 5. Interactive #2: Chapter 2 Org & Cyber Band Highlight ----------
  const ORG_DATA = {
    native: {
      title: "小团队、高分片、以 Evals 替代僵化路线图",
      body: "核心人力大幅精简为高密度分片小组，背后挂载可随时启停的虚拟智能体部门。内部设立专门的<strong>智能体治理（Agent Governance）</strong>安全护栏，把进程管理、系统思考与评测闭环直接接入企业新电力线。",
      highlightBand: "org"
    },
    cyber: {
      title: "以防御智能体蜂群对抗个体级国家级攻势",
      body: "过去三十余年积累的软件安全债正被 LLM 全面暴露。2027 年网络攻击与安全防御收入将同步激增（Cognition、Method、SOTA Labs、Perplexity 等），企业内部 Agent 治理护栏将成为全新安全刚需。",
      highlightBand: "cyber"
    },
    legacy: {
      title: "层层汇报的科层架构与补丁式 AI 试点",
      body: "仅把 AI 当成锦上添花的聊天插件，既未重排业务流程，也缺乏覆盖全局的评测体系与防御智能体，将在效率与安全攻防两方面同时承压。",
      highlightBand: "none"
    }
  };
  const orgPanel = document.getElementById("orgPanel");
  const svgBandOrg = document.getElementById("svgBandOrg");
  const svgBandCyber = document.getElementById("svgBandCyber");
  document.querySelectorAll("[data-org]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = ORG_DATA[btn.getAttribute("data-org")];
      if (!data || !orgPanel) return;
      document.querySelectorAll("[data-org]").forEach((b) => b.classList.toggle("active", b === btn));
      orgPanel.innerHTML = `<h4>${data.title}</h4><p>${data.body}</p>`;
      if (svgBandOrg && svgBandCyber) {
        svgBandOrg.setAttribute("stroke", data.highlightBand === "org" ? "var(--svg-accent)" : "var(--paper-line-strong)");
        svgBandOrg.setAttribute("stroke-width", data.highlightBand === "org" ? "2.2" : "1.4");
        svgBandOrg.setAttribute("fill", data.highlightBand === "org" ? "var(--svg-band-active-bg)" : "var(--svg-band-idle-bg)");
        svgBandCyber.setAttribute("stroke", data.highlightBand === "cyber" ? "var(--svg-accent)" : "var(--paper-line-strong)");
        svgBandCyber.setAttribute("stroke-width", data.highlightBand === "cyber" ? "2.2" : "1.4");
        svgBandCyber.setAttribute("fill", data.highlightBand === "cyber" ? "var(--svg-band-active-bg)" : "var(--svg-band-idle-bg)");
      }
    });
  });

  // ---------- 6. Interactive #3: Ali Ghodsi 4-Component Strong RSI Sandbox ----------
  const rsiState = { acc: true, speed: true, compute: false, loop: false };
  const rsiCountVal = document.getElementById("rsiCountVal");
  const rsiPhaseVal = document.getElementById("rsiPhaseVal");
  const rsiAccelVal = document.getElementById("rsiAccelVal");
  const rsiStatusBadge = document.getElementById("rsiStatusBadge");
  const rsiCurvePath = document.getElementById("rsiCurvePath");
  const rsiEndDot = document.getElementById("rsiEndDot");
  const rsiEndGlow = document.getElementById("rsiEndGlow");
  const rsiExplain = document.getElementById("rsiExplain");

  function renderRsi() {
    const activeCount = Object.values(rsiState).filter(Boolean).length;
    if (rsiCountVal) rsiCountVal.textContent = `${activeCount} / 4 项`;

    // Smooth SVG endpoint y based on activeCount (0 -> 88, 1 -> 74, 2 -> 56, 3 -> 40, 4 -> 28)
    const endYMap = [88, 74, 56, 40, 28];
    const ctrlYMap = [90, 82, 68, 52, 34];
    const endY = endYMap[activeCount];
    const ctrlY = ctrlYMap[activeCount];

    rsiCurvePath?.setAttribute("d", `M 274 92 C 338 ${ctrlY}, 402 ${endY + 6}, 468 ${endY}`);
    rsiEndDot?.setAttribute("cy", String(endY));
    rsiEndGlow?.setAttribute("cy", String(endY));

    if (activeCount <= 1) {
      if (rsiPhaseVal) rsiPhaseVal.textContent = "线性迭代";
      if (rsiAccelVal) rsiAccelVal.textContent = "1.2–1.5× 常规";
      if (rsiStatusBadge) {
        rsiStatusBadge.className = "status-badge badge-base";
        rsiStatusBadge.textContent = `${activeCount}/4 · 传统人工研发节奏`;
      }
      if (rsiExplain) rsiExplain.innerHTML = `仅满足 ${activeCount} 项条件时，模型演进仍高度依赖人类科学家手动调优与大规模堆积算力，尚未触发自改进正反馈。`;
    } else if (activeCount <= 3) {
      if (rsiPhaseVal) rsiPhaseVal.textContent = activeCount === 2 ? "弱 RSI 演进" : "强 RSI 前夜";
      if (rsiAccelVal) rsiAccelVal.textContent = activeCount === 2 ? "2–3×（冲 10×）" : "5–10× 压缩";
      if (rsiStatusBadge) {
        rsiStatusBadge.className = "status-badge badge-weak";
        rsiStatusBadge.textContent = activeCount === 2 ? "弱 RSI · 2026–2027 现实态" : "3/4 · 逼近失控加速阈值";
      }
      if (rsiExplain) {
        rsiExplain.innerHTML =
          activeCount === 2
            ? `当前处于弱 RSI 阶段：新一代模型正承担越来越多编写下一代模型代码与优化架构的工作；若 Ali Ghodsi 提出的四项条件全部亮灯，将触发真正意义上的强递归自改进<sup class="cite-sup">[4]</sup>。`
            : `已点亮 3 项要素：构建速度、精度与效率高度耦合，跨学科 S 曲线正密集翻转，距离全自动强递归闭环仅一步之遥<sup class="cite-sup">[4]</sup>。`;
      }
    } else {
      if (rsiPhaseVal) rsiPhaseVal.textContent = "强 RSI 闭环";
      if (rsiAccelVal) rsiAccelVal.textContent = "10X+ 奇点态";
      if (rsiStatusBadge) {
        rsiStatusBadge.className = "status-badge badge-strong";
        rsiStatusBadge.textContent = "4/4 · 强递归自改进触发";
      }
      if (rsiExplain) {
        rsiExplain.innerHTML = `Ali Ghodsi 四要素全部达成：每代模型用更小算力、更短周期产出更强智能并无限递归循环，技术演进将彻底脱离人类线性直觉<sup class="cite-sup">[4]</sup>。`;
      }
    }
  }

  document.querySelectorAll(".rsi-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-rsi");
      rsiState[k] = !rsiState[k];
      btn.classList.toggle("active", rsiState[k]);
      btn.setAttribute("aria-pressed", String(rsiState[k]));
      const chk = btn.querySelector(".rsi-check");
      if (chk) chk.textContent = rsiState[k] ? "✓" : "";
      renderRsi();
    });
  });
  renderRsi();

  // ---------- 7. Interactive #4: Chapter 4 Bio Perspective Switch + SVG Sync ----------
  const BIO_DATA = {
    pharma: {
      title: "全链路 In Silico 模拟，ADMET 前置排雷",
      body: "从 Isomorphic 的分子发现到 Bluenote 的 IND 申报材料生成，AI 垂直药企正在把十年十亿美元的试错搬进算力集群；唯一留给传统巨头的缓冲区，是临床试验与监管体系的天然审慎。",
      barW: 224,
      barFill: "#3B5B4A",
      rowNote: "十年颠覆 · 受湿实验与审批缓冲"
    },
    hacker: {
      title: "患者自救、多肽消费与寡核苷酸监管卡点",
      body: "开源生物模型叠加跨境 CRO 定制合成，让个人生物黑客从抗癌自救（如 Sid Sijbrandij）蔓延至抗皱、增肌、美黑与伤口愈合多肽；与此同时，寡核苷酸合成仪与 PCR 机将成为生物安全的关键治理卡点。",
      barW: 344,
      barFill: "#882216",
      rowNote: "绕过审批提速 · 聚焦物理安全卡点"
    }
  };
  const bioPanel = document.getElementById("bioPanel");
  const bioBar4 = document.getElementById("bioBar4");
  const bioRow4Note = document.getElementById("bioRow4Note");
  document.querySelectorAll("[data-bio]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = BIO_DATA[btn.getAttribute("data-bio")];
      if (!data || !bioPanel) return;
      document.querySelectorAll("[data-bio]").forEach((b) => b.classList.toggle("active", b === btn));
      bioPanel.innerHTML = `<h4>${data.title}</h4><p>${data.body}</p>`;
      bioBar4?.setAttribute("width", String(data.barW));
      bioBar4?.setAttribute("fill", data.barFill);
      if (bioRow4Note) bioRow4Note.textContent = data.rowNote;
    });
  });

  // ---------- 8. Interactive #5: Chapter 5 AI Taste Switch + SVG Sync + Macro Tabs ----------
  const TASTE_DATA = {
    t1: {
      title: "从帮人挑数据库到“智能体互选生态”",
      body: `无论是决定启用 Supabase 还是 Neon 数据库，还是替用户挑选旅行目的地，未来的默认选择权正加速移交给智能体——软件产品将依次经历“人类易用”“对人有益且 AI 易调”“智能体专门为其他智能体建造”三重演化<sup class="cite-sup">[7]</sup>。`,
      boxes: [
        ["TIER 01", "人类易用优先", "Supabase vs Neon"],
        ["TIER 02", "人机双向顺手", "利人且易调用"],
        ["TIER 03", "智能体互造", "Agent 专为 Agent"]
      ]
    },
    t2: {
      title: "AlphaGo 式非人类解题直觉涌入硬科学",
      body: "AI 曾以彻底违背传统定式的走法震撼围棋界，如今又开始用人类短期内难以联结的跨学科方法破解数学猜想。当这种“另类思维品味”进入物理学与材料科学，将开辟前所未见的发现路径。",
      boxes: [
        ["STEP 01", "围棋异类定式", "打破千年人类经验"],
        ["STEP 02", "数学跨界证明", "连接未知技巧桥梁"],
        ["STEP 03", "物理与新材料", "重塑硬科学发现法"]
      ]
    }
  };
  const tastePanel = document.getElementById("tastePanel");
  document.querySelectorAll("[data-taste]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = TASTE_DATA[btn.getAttribute("data-taste")];
      if (!data || !tastePanel) return;
      document.querySelectorAll("[data-taste]").forEach((b) => b.classList.toggle("active", b === btn));
      tastePanel.innerHTML = `<h4>${data.title}</h4><p>${data.body}</p>`;
      data.boxes.forEach((b, i) => {
        const idx = i + 1;
        const tTag = document.getElementById(`tasteBox${idx}Tag`);
        const tTitle = document.getElementById(`tasteBox${idx}Title`);
        const tSub = document.getElementById(`tasteBox${idx}Sub`);
        if (tTag) tTag.textContent = b[0];
        if (tTitle) tTitle.textContent = b[1];
        if (tSub) tSub.textContent = b[2];
      });
    });
  });

  const MACRO_DATA = {
    oss: {
      metric: "落后闭源约 2–3 个季度",
      title: "创业生态与新技术部署的关键基石",
      body: "开源与开放权重模型虽始终紧随闭源前沿之后约两到三个季度，但对于初创企业与行业定制部署至关重要；2027 年针对开源模型与数据中心的监管风险，仍是拖慢人类前行的潜在隐忧。"
    },
    nation: {
      metric: "能源算力 × 专才分工",
      title: "各国如何接入全球 AI 生产要素链？",
      body: "国家领导人必须深思自身定位：仅仅充当 AI 消费者，还是提供驱动 AI 的关键供给？廉价能源富集国适合建设数据中心，而具备特定专才的国家可在高阶数据标注或网络安全赛道占据一席之地。"
    },
    fund: {
      metric: "规模孕育更大规模",
      title: "AI 对冲基金：算力与智能的纯度博弈",
      body: `AI 量化浪潮已经到来，早期最激进地用 AI 交易的往往是既有巨头（如 Jane Street）<sup class="cite-sup">[7]</sup>。长期来看，金融交易可能演变为纯粹的算力与智能比拼，形成强者愈强的规模马太效应。`
    }
  };
  const macroPanel = document.getElementById("macroPanel");
  document.querySelectorAll("[data-macro]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const data = MACRO_DATA[tab.getAttribute("data-macro")];
      if (!data || !macroPanel) return;
      document.querySelectorAll("[data-macro]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      macroPanel.innerHTML = `<div class="pillar-panel-metric tabular">${data.metric}</div><h4>${data.title}</h4><p>${data.body}</p>`;
    });
  });
})();

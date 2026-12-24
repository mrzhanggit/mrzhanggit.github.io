/* ==========================================================================
   FUTURE · ISSUE NO.16 · Interactive Medical Editorial Magazine Engine (v1)
   Exact data-driven SVGs, drawers, sandboxes, tabs & dark-mode theme switch
   ========================================================================== */
(function () {
  "use strict";

  const R = window.HC_REPORT;
  if (!R) return;

  const THEME_KEY = "future_hc_theme_v4";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const SVG_SUN = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;
  const SVG_MOON = `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`;

  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function elSVG(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------- 1. Theme Toggle ---------- */
  const themeBtn = document.getElementById("themeToggleBtn");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.innerHTML = t === "dark" ? `${SVG_SUN}<span class="desktop-only">亮纸</span>` : `${SVG_MOON}<span class="desktop-only">暗夜</span>`;
      themeBtn.setAttribute("aria-label", t === "dark" ? "切换暖棉纸浅色模式" : "切换深海暗夜模式");
    }
  }
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    applyTheme(next);
  });

  /* ---------- 2. Progress Bar & Dynamic Folio Bar ---------- */
  const progressFill = document.getElementById("progressFill");
  const folioBar = document.getElementById("folioBar");
  const folioSection = document.getElementById("folioSection");
  const sections = [
    { id: "cover", label: "ISSUE NO.16 · 中国社区慢病管理（2026—2031）", dark: true, sub: "封面" },
    { id: "exec-summary", label: "卷首语 · 核心仪表盘与四大研判", dark: false, sub: "8项核心KPI与四大战略判断" },
    { id: "ch-policy", label: "CH 01 · 政策演进与宏观全景（2009—2026）", dark: false, sub: "十七年政策表、流行病学与公报数据" },
    { id: "ch-loops", label: "CH 02 · 一线业务四大闭环", dark: false, sub: "早筛早诊、共管分级、长处方、体卫融合" },
    { id: "ch-benchmarks", label: "CH 03 · 全国六大地方标杆", dark: false, sub: "厦门/上海/罗湖/浙江/北京/区域矩阵" },
    { id: "ch-pain", label: "CH 04 · 深层痛点与“低水平锁死”", dark: true, sub: "剪刀差、药械短板、倦怠与控费沙盘" },
    { id: "ch-trends", label: "CH 05 · 未来五年十大趋势与三圈层", dark: false, sub: "老龄化预测、AI平台与考核转向" },
    { id: "ch-roadmap", label: "CH 06 · 三阶段路线图与分层策略", dark: false, sub: "2026—2031 时间表与四类主体建议" }
  ];

  function onScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressFill) progressFill.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    let cur = sections[0];
    sections.forEach((s) => {
      const node = document.getElementById(s.id);
      if (node && node.getBoundingClientRect().top <= 84) cur = s;
    });
    if (folioSection) folioSection.textContent = cur.label;
    folioBar?.classList.toggle("on-dark", cur.dark);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Drawers (TOC & Searchable Citations) ---------- */
  const backdrop = document.getElementById("drawerBackdrop");
  const tocDrawer = document.getElementById("tocDrawer");
  const citeDrawer = document.getElementById("citeDrawer");
  let lastFocus = null;

  document.getElementById("tocList").innerHTML = sections.slice(1).map((s, i) => `
    <a href="#${s.id}" class="toc-item" data-toc-link>
      <span class="toc-num tabular">0${i + 1}</span>
      <div><div class="toc-name">${esc(s.label)}</div><div class="toc-sub">${esc(s.sub)}</div></div>
    </a>`).join("");

  function closeDrawers() {
    backdrop?.classList.remove("open");
    [tocDrawer, citeDrawer].forEach((d) => { d?.classList.remove("open"); d?.setAttribute("aria-hidden", "true"); });
    document.getElementById("openTocBtn")?.setAttribute("aria-expanded", "false");
    document.getElementById("openCiteBtn")?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    lastFocus?.focus?.();
  }
  function openDrawer(drawer, btn) {
    lastFocus = document.activeElement;
    closeDrawers();
    backdrop?.classList.add("open");
    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    btn?.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  }
  document.getElementById("openTocBtn")?.addEventListener("click", (e) => openDrawer(tocDrawer, e.currentTarget));
  document.getElementById("openCiteBtn")?.addEventListener("click", (e) => openDrawer(citeDrawer, e.currentTarget));
  document.getElementById("coverCiteBtn")?.addEventListener("click", () => openDrawer(citeDrawer, document.getElementById("openCiteBtn")));
  document.querySelectorAll("[data-open-cite]").forEach((b) => b.addEventListener("click", () => openDrawer(citeDrawer, document.getElementById("openCiteBtn"))));
  document.querySelectorAll("[data-close-drawer]").forEach((b) => b.addEventListener("click", closeDrawers));
  document.querySelectorAll("[data-toc-link]").forEach((a) => a.addEventListener("click", closeDrawers));
  backdrop?.addEventListener("click", closeDrawers);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawers(); });

  function renderCitations(q = "") {
    const key = q.trim().toLowerCase();
    const rows = R.citations.filter((c) => !key || `${c.cat} ${c.id} ${c.text}`.toLowerCase().includes(key));
    document.getElementById("citeList").innerHTML = rows.length
      ? rows.map((c) => `<div class="cite-card"><div class="cite-card-head"><span class="cite-cat">${esc(c.cat)}</span><span>[${esc(c.id)}]</span></div><div>${esc(c.text)}</div></div>`).join("")
      : `<p style="font-size:0.86rem;color:var(--ink-muted);">未匹配到相关文献，试试关键词「医保发」「BMJ」「宝安」。</p>`;
  }
  renderCitations();
  document.getElementById("citeSearchInput")?.addEventListener("input", (e) => renderCitations(e.target.value));
  document.querySelectorAll("[data-cite]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-cite") || "";
      const input = document.getElementById("citeSearchInput");
      if (input) input.value = code;
      renderCitations(code);
      openDrawer(citeDrawer, document.getElementById("openCiteBtn"));
    });
  });

  /* ---------- 4. Exec Summary KPIs & Four Theses ---------- */
  document.getElementById("heroKpiGrid").innerHTML = R.heroKpis.map((k) => `
    <div class="kpi-card t-${k.tone}">
      <div class="kpi-num">${esc(k.num)}<span class="kpi-unit">${esc(k.unit)}</span></div>
      <div class="kpi-label">${esc(k.label)}</div>
      <div class="kpi-note">${esc(k.note)}</div>
    </div>`).join("");

  document.getElementById("fourThesesGrid").innerHTML = R.fourTheses.map((t) => `
    <article class="thesis-card">
      <div class="thesis-top"><span class="thesis-num tabular">${esc(t.num)}</span><span class="thesis-tag">${esc(t.tag)}</span></div>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.body)}</p>
    </article>`).join("");

  /* ---------- 5. Exact Data SVGs (Semantic Theme Variables + Larger Legible Type) ---------- */
  // SVG 1: Public Health Subsidy 2009–2026 + Interactive Tooltip
  const s1 = document.getElementById("svgSubsidy");
  const subTip = document.getElementById("subsidyTooltip");
  if (s1) {
    const base = 188, maxH = 140, maxV = 110;
    s1.appendChild(elSVG("line", { x1: 36, y1: base, x2: 506, y2: base, stroke: "var(--svg-grid)", "stroke-width": 1 }));
    [0, 50, 99].forEach((tick) => {
      const y = base - (tick / maxV) * maxH;
      s1.appendChild(elSVG("line", { x1: 36, y1: y, x2: 506, y2: y, stroke: "var(--svg-grid)", "stroke-dasharray": "3 3" }));
      s1.appendChild(elSVG("text", { x: 30, y: y + 4, "text-anchor": "end", fill: "var(--ink-muted)", "font-size": 12, "font-family": "JetBrains Mono, monospace" }, tick));
    });
    const bw = 26, gap = 12, x0 = 44;
    R.phSubsidy.forEach((d, i) => {
      const h = (d.v / maxV) * maxH;
      const x = x0 + i * (bw + gap);
      const isKey = d.y === "2024" || d.y === "2025" || d.y === "2026";
      const g = elSVG("g", { style: "cursor:pointer", tabindex: "0", role: "button", "aria-label": `${d.y}年 ${d.v}元 ${d.note}` });
      g.appendChild(elSVG("rect", {
        x, y: base - h, width: bw, height: h, rx: 4,
        fill: isKey ? "var(--svg-amber)" : "var(--svg-teal)", opacity: d.y === "2026" ? "1" : "0.9"
      }));
      g.appendChild(elSVG("text", {
        x: x + bw / 2, y: base - h - 6, "text-anchor": "middle",
        fill: "var(--ink)", "font-size": 11.5, "font-weight": 700, "font-family": "JetBrains Mono, monospace"
      }, d.v));
      g.appendChild(elSVG("text", {
        x: x + bw / 2, y: base + 17, "text-anchor": "middle",
        fill: "var(--ink-muted)", "font-size": 11.2, "font-family": "JetBrains Mono, monospace"
      }, d.y.slice(2)));
      const show = () => {
        if (subTip) subTip.textContent = `${d.y} 年 · ${d.v} 元/人·年${d.note ? " — " + d.note : "（常规稳步提标）"}`;
      };
      g.addEventListener("mouseenter", show);
      g.addEventListener("click", show);
      g.addEventListener("focus", show);
      s1.appendChild(g);
    });
    s1.appendChild(elSVG("text", { x: 44, y: 20, fill: "var(--svg-amber)", "font-size": 12, "font-weight": 700 }, "★ 2024 慢阻肺纳入 | 2026 稳标99·三色分级"));
  }

  // SVG 2: Chronic Burden vs Managed Coverage
  const s2 = document.getElementById("svgCoverage");
  if (s2) {
    const items = [
      { label: "高血压", total: 2.45, totalLbl: "2.45亿", managed: 1.18, pct: "48.1%" },
      { label: "糖尿病", total: 1.48, totalLbl: "1.48亿", managed: 0.43, pct: "28.8%" },
      { label: "慢阻肺", total: 1.00, totalLbl: "约1.00亿", managed: 0.031, pct: "3.1%" }
    ];
    const maxTotal = 2.6, maxW = 290, x0 = 104;
    items.forEach((d, i) => {
      const y = 46 + i * 58;
      s2.appendChild(elSVG("text", { x: x0 - 10, y: y + 19, "text-anchor": "end", fill: "var(--ink)", "font-size": 13.5, "font-weight": 700 }, d.label));
      s2.appendChild(elSVG("rect", { x: x0, y, width: (d.total / maxTotal) * maxW, height: 26, rx: 5, fill: "var(--svg-grid)" }));
      s2.appendChild(elSVG("rect", { x: x0, y, width: Math.max(6, (d.managed / maxTotal) * maxW), height: 26, rx: 5, fill: "var(--svg-teal)" }));
      s2.appendChild(elSVG("text", { x: x0 + (d.total / maxTotal) * maxW + 8, y: y + 18, fill: "var(--ink)", "font-size": 12.2, "font-weight": 700, "font-family": "JetBrains Mono, monospace" }, d.totalLbl));
      s2.appendChild(elSVG("text", { x: x0 + 2, y: y + 43, fill: "var(--ink-muted)", "font-size": 12 }, `在管 ${d.managed} 亿（估算覆盖 ${d.pct}）`));
    });
    s2.appendChild(elSVG("rect", { x: 104, y: 12, width: 10, height: 10, rx: 2, fill: "var(--svg-grid)" }));
    s2.appendChild(elSVG("text", { x: 118, y: 21, fill: "var(--ink-muted)", "font-size": 12 }, "总患病盘"));
    s2.appendChild(elSVG("rect", { x: 186, y: 12, width: 10, height: 10, rx: 2, fill: "var(--svg-teal)" }));
    s2.appendChild(elSVG("text", { x: 200, y: 21, fill: "var(--ink-muted)", "font-size": 12 }, "2025 基层在管"));
  }

  // SVG 3 (NEW): Managed Populations Trend 2020–2025 (表 1-3)
  const sM = document.getElementById("svgManaged");
  if (sM) {
    const base = 190, maxH = 132, maxV = 16000;
    [0, 5000, 10000, 15000].forEach((tk) => {
      const y = base - (tk / maxV) * maxH;
      sM.appendChild(elSVG("line", { x1: 54, y1: y, x2: 500, y2: y, stroke: "var(--svg-grid)", "stroke-dasharray": "3 3" }));
      sM.appendChild(elSVG("text", { x: 48, y: y + 4, "text-anchor": "end", fill: "var(--ink-muted)", "font-size": 11.2, "font-family": "JetBrains Mono, monospace" }, tk === 0 ? "0" : `${tk / 1000}千万`));
    });
    R.managedSeries.forEach((d, i) => {
      const gx = 68 + i * 72;
      const bars = [
        { v: d.elderly, c: "var(--svg-bar-navy)" },
        { v: d.htn, c: "var(--svg-teal)" },
        { v: d.dm, c: "var(--svg-amber)" }
      ];
      bars.forEach((b, j) => {
        const h = (b.v / maxV) * maxH;
        sM.appendChild(elSVG("rect", { x: gx + j * 16, y: base - h, width: 14, height: h, rx: 3, fill: b.c }));
      });
      if (d.copd) {
        const ly = base - (d.elderly / maxV) * maxH;
        const offset = d.y === "2024" ? 18 : 8;
        sM.appendChild(elSVG("text", {
          x: gx + 23, y: ly - offset, "text-anchor": "middle", fill: "var(--svg-alert)",
          "font-size": 10.5, "font-weight": 700,
          style: "paint-order:stroke;stroke:var(--paper-card);stroke-width:4px;"
        }, `慢阻肺 ${d.copd}万`));
      }
      sM.appendChild(elSVG("text", { x: gx + 23, y: base + 18, "text-anchor": "middle", fill: "var(--ink-muted)", "font-size": 12, "font-family": "JetBrains Mono, monospace" }, d.y));
    });
    sM.appendChild(elSVG("rect", { x: 54, y: 10, width: 10, height: 10, rx: 2, fill: "var(--svg-bar-navy)" }));
    sM.appendChild(elSVG("text", { x: 68, y: 19, fill: "var(--ink-muted)", "font-size": 11.4 }, "65岁+老年"));
    sM.appendChild(elSVG("rect", { x: 140, y: 10, width: 10, height: 10, rx: 2, fill: "var(--svg-teal)" }));
    sM.appendChild(elSVG("text", { x: 154, y: 19, fill: "var(--ink-muted)", "font-size": 11.4 }, "高血压"));
    sM.appendChild(elSVG("rect", { x: 204, y: 10, width: 10, height: 10, rx: 2, fill: "var(--svg-amber)" }));
    sM.appendChild(elSVG("text", { x: 218, y: 19, fill: "var(--ink-muted)", "font-size": 11.4 }, "糖尿病"));
    sM.appendChild(elSVG("text", { x: 274, y: 19, fill: "var(--svg-alert)", "font-size": 11.4, "font-weight": 700 }, "红字：2024起新增慢阻肺"));
  }

  // SVG 4: Scissor Gap (Dark Spread)
  const s3 = document.getElementById("svgScissor");
  if (s3) {
    const groups = [
      { label: "高血压", real: 12.9, rep: 67.7, gap: "差 +54.8 pct" },
      { label: "糖尿病", real: 31.5, rep: 63.6, gap: "差 +32.1 pct" }
    ];
    const base = 178, maxH = 122, maxV = 80;
    [0, 20, 40, 60, 80].forEach((t) => {
      const y = base - (t / maxV) * maxH;
      s3.appendChild(elSVG("line", { x1: 48, y1: y, x2: 495, y2: y, stroke: "rgba(245,241,232,0.12)", "stroke-dasharray": "3 3" }));
      s3.appendChild(elSVG("text", { x: 40, y: y + 4, "text-anchor": "end", fill: "#AFC0D4", "font-size": 12, "font-family": "JetBrains Mono, monospace" }, `${t}%`));
    });
    groups.forEach((g, i) => {
      const gx = 92 + i * 210;
      const hReal = (g.real / maxV) * maxH;
      const hRep = (g.rep / maxV) * maxH;
      s3.appendChild(elSVG("rect", { x: gx, y: base - hReal, width: 54, height: hReal, rx: 4, fill: "#EE7E78" }));
      s3.appendChild(elSVG("text", { x: gx + 27, y: base - hReal - 7, "text-anchor": "middle", fill: "#FFACA6", "font-size": 12.8, "font-weight": 700, "font-family": "JetBrains Mono, monospace" }, `${g.real}%`));
      s3.appendChild(elSVG("text", { x: gx + 27, y: base + 19, "text-anchor": "middle", fill: "#D4DCE6", "font-size": 12 }, "真实流调"));

      s3.appendChild(elSVG("rect", { x: gx + 70, y: base - hRep, width: 54, height: hRep, rx: 4, fill: "#55C2BE" }));
      s3.appendChild(elSVG("text", { x: gx + 97, y: base - hRep - 7, "text-anchor": "middle", fill: "#8DE5E2", "font-size": 12.8, "font-weight": 700, "font-family": "JetBrains Mono, monospace" }, `${g.rep}%`));
      s3.appendChild(elSVG("text", { x: gx + 97, y: base + 19, "text-anchor": "middle", fill: "#D4DCE6", "font-size": 12 }, "公卫上报"));

      s3.appendChild(elSVG("text", { x: gx + 62, y: 26, "text-anchor": "middle", fill: "#E8A252", "font-size": 13, "font-weight": 700 }, `${g.label} · ${g.gap}`));
    });
  }

  // SVG 5: Shortfalls (Dark Spread)
  const s4 = document.getElementById("svgShortfall");
  if (s4) {
    const rows = [
      { l: "全科中高度压力", v: 83.9, c: "#EE7E78" },
      { l: "基层职业倦怠上限", v: 76.9, c: "#EE7E78" },
      { l: "全科离职意愿", v: 42.3, c: "#E8A252" },
      { l: "宝安1年死档率", v: 40.7, c: "#E8A252" },
      { l: "慢阻肺长效吸入剂", v: 23.9, c: "#55C2BE" },
      { l: "肺功能仪(社区中心)", v: 18.6, c: "#55C2BE" },
      { l: "噻托溴铵配备率", v: 12.5, c: "#55C2BE" }
    ];
    rows.forEach((r, i) => {
      const y = 18 + i * 29;
      s4.appendChild(elSVG("text", { x: 162, y: y + 14, "text-anchor": "end", fill: "#DCE4EE", "font-size": 12.5 }, r.l));
      s4.appendChild(elSVG("rect", { x: 170, y: y + 2, width: 274, height: 15, rx: 4, fill: "rgba(255,255,255,0.08)" }));
      s4.appendChild(elSVG("rect", { x: 170, y: y + 2, width: (r.v / 100) * 274, height: 15, rx: 4, fill: r.c }));
      s4.appendChild(elSVG("text", { x: 452, y: y + 14, fill: "#F5F1E8", "font-size": 12.2, "font-weight": 700, "font-family": "JetBrains Mono, monospace" }, `${r.v}%`));
    });
  }

  // SVG 6: Aging Curve 2021–2035E
  const s5 = document.getElementById("svgAging");
  if (s5) {
    const pts = [
      { y: "2021", p60: 18.9, p65: 14.2 },
      { y: "2025", p60: 23.0, p65: 15.9 },
      { y: "2030E", p60: 25.0, p65: 19.0 },
      { y: "2035E", p60: 30.5, p65: 20.5 }
    ];
    const base = 186, maxH = 136, maxV = 36;
    const line20 = base - (20 / maxV) * maxH;
    s5.appendChild(elSVG("line", { x1: 36, y1: line20, x2: 495, y2: line20, stroke: "var(--svg-alert)", "stroke-dasharray": "4 4", "stroke-width": 1.5 }));
    pts.forEach((d, i) => {
      const gx = 74 + i * 112;
      const h60 = (d.p60 / maxV) * maxH;
      const h65 = (d.p65 / maxV) * maxH;
      s5.appendChild(elSVG("rect", { x: gx, y: base - h60, width: 32, height: h60, rx: 4, fill: "var(--svg-bar-navy)" }));
      s5.appendChild(elSVG("text", { x: gx + 16, y: base - h60 - 6, "text-anchor": "middle", fill: "var(--ink)", "font-size": 11.5, "font-weight": 700, "font-family": "JetBrains Mono, monospace", style: "paint-order:stroke;stroke:var(--paper-card);stroke-width:4px;" }, i === 3 ? ">30%" : `${d.p60}%`));
      s5.appendChild(elSVG("rect", { x: gx + 36, y: base - h65, width: 32, height: h65, rx: 4, fill: "var(--svg-teal)" }));
      s5.appendChild(elSVG("text", { x: gx + 52, y: base - h65 - 6, "text-anchor": "middle", fill: "var(--svg-accent)", "font-size": 11.5, "font-weight": 700, "font-family": "JetBrains Mono, monospace", style: "paint-order:stroke;stroke:var(--paper-card);stroke-width:4px;" }, i === 3 ? ">20%" : `${d.p65}%`));
      s5.appendChild(elSVG("text", { x: gx + 34, y: base + 19, "text-anchor": "middle", fill: "var(--ink-muted)", "font-size": 12, "font-family": "JetBrains Mono, monospace" }, d.y));
    });
    // Clean color-coded inline legend (zero overlap with bars)
    s5.appendChild(elSVG("rect", { x: 42, y: 11, width: 10, height: 10, rx: 2, fill: "var(--svg-bar-navy)" }));
    s5.appendChild(elSVG("text", { x: 56, y: 20, fill: "var(--ink-muted)", "font-size": 11.5 }, "60岁+占比"));
    s5.appendChild(elSVG("rect", { x: 126, y: 11, width: 10, height: 10, rx: 2, fill: "var(--svg-teal)" }));
    s5.appendChild(elSVG("text", { x: 140, y: 20, fill: "var(--ink-muted)", "font-size": 11.5 }, "65岁+占比"));
    s5.appendChild(elSVG("line", { x1: 214, y1: 16, x2: 234, y2: 16, stroke: "var(--svg-alert)", "stroke-dasharray": "4 3", "stroke-width": 2 }));
    s5.appendChild(elSVG("text", { x: 240, y: 20, fill: "var(--svg-alert)", "font-size": 11.5, "font-weight": 700 }, "重度老龄化线 (65岁+ ≥20%)"));
  }

  /* ---------- 6. Policy Table & Filter ---------- */
  const stages = ["全部", "制度奠基", "战略升维", "提质扩面", "强基攻坚"];
  let activeStage = "全部";
  function renderPolicies() {
    document.getElementById("policyStageTabs").innerHTML = stages.map((st) => `
      <button type="button" class="tab-pill ${st === activeStage ? "active" : ""}" data-stage="${st}" role="tab" aria-selected="${st === activeStage}">${st}</button>`).join("");
    document.querySelectorAll("[data-stage]").forEach((b) => b.addEventListener("click", () => {
      activeStage = b.getAttribute("data-stage");
      renderPolicies();
    }));
    const rows = R.policies.filter((p) => activeStage === "全部" || p.stage === activeStage);
    document.getElementById("policyTableBody").innerHTML = rows.map((p) => `
      <tr>
        <td data-label="年份" class="td-strong tabular nowrap mob-half">${esc(p.year)}</td>
        <td data-label="阶段" class="td-teal nowrap mob-half">${esc(p.stage)}</td>
        <td data-label="核心政策文件与文号">${esc(p.doc)}</td>
        <td data-label="发文主体">${esc(p.issuer)}</td>
        <td data-label="关键突破与量化部署">${esc(p.breakthrough)}</td>
      </tr>`).join("");
  }
  renderPolicies();

  /* Diseases & Macro Tables */
  document.getElementById("diseaseTableBody").innerHTML = R.diseases.map((d) => `
    <tr>
      <td data-label="疾病/危险因素" class="td-strong">${esc(d.name)}</td>
      <td data-label="流行病学规模">${esc(d.scale)}</td>
      <td data-label="死亡与负担">${esc(d.burden)}</td>
      <td data-label="临床三率">${esc(d.rates)}</td>
      <td data-label="2025 在管/覆盖" class="td-teal">${esc(d.managed)}</td>
    </tr>`).join("");

  document.getElementById("macroTableBody").innerHTML = R.macroSeries.map((m) => `
    <tr>
      <td data-label="指标名称" class="td-strong">${esc(m.metric)}</td>
      <td data-label="2019">${esc(m.y2019)}</td>
      <td data-label="2021">${esc(m.y2021)}</td>
      <td data-label="2023">${esc(m.y2023)}</td>
      <td data-label="2024">${esc(m.y2024)}</td>
      <td data-label="2025" class="td-strong">${esc(m.y2025)}</td>
      <td data-label="趋势/变化" class="${m.delta.includes("虹吸") || m.delta.includes("五成") || m.delta.includes("36.8%") ? "td-alert" : "td-teal"}">${esc(m.delta)}</td>
    </tr>`).join("");

  /* ---------- 7. Chapter 2 Four Loops ---------- */
  document.getElementById("loopsGrid").innerHTML = R.loops.map((l) => `
    <article class="loop-card">
      <div class="loop-num tabular">${l.num}</div>
      <h3>${esc(l.title)}</h3>
      <p class="loop-sub">${esc(l.sub)}</p>
      <div class="loop-stats tabular">${esc(l.stats)}</div>
      <ul>${l.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
    </article>`).join("");

  /* ---------- 8. Chapter 3 Six Benchmarks ---------- */
  let activeCity = R.benchmarks[0].id;
  function renderBenchmarks() {
    document.getElementById("benchmarkTabs").innerHTML = R.benchmarks.map((b) => `
      <button type="button" class="tab-pill ${b.id === activeCity ? "active" : ""}" data-city="${b.id}" role="tab" aria-selected="${b.id === activeCity}">${esc(b.city)} · ${esc(b.tag)}</button>`).join("");
    document.querySelectorAll("[data-city]").forEach((btn) => btn.addEventListener("click", () => {
      activeCity = btn.getAttribute("data-city");
      renderBenchmarks();
    }));
    const cur = R.benchmarks.find((b) => b.id === activeCity) || R.benchmarks[0];
    document.getElementById("benchmarkSpotlight").innerHTML = `
      <div class="city-spotlight">
        <div class="city-head">
          <h3 class="city-name">${esc(cur.city)}模式：${esc(cur.headline)}</h3>
          <span class="thesis-tag">可复制性：${esc(cur.copyability)}</span>
        </div>
        <div class="city-grid">
          <div class="city-cell"><strong>主导机制</strong>${esc(cur.mechanism)}</div>
          <div class="city-cell"><strong>组织形态</strong>${esc(cur.org)}</div>
          <div class="city-cell"><strong>医保激励杠杆</strong>${esc(cur.pay)}</div>
          <div class="city-cell"><strong>数智赋能底座</strong>${esc(cur.ai)}</div>
          <div class="city-cell"><strong>代表量化成效</strong>${esc(cur.effect)}</div>
          <div class="city-cell"><strong>适用条件</strong>${esc(cur.fitNote)}</div>
        </div>
      </div>`;
  }
  renderBenchmarks();

  document.getElementById("benchmarkTableBody").innerHTML = R.benchmarks.map((b) => `
    <tr>
      <td data-label="标杆模式" class="td-strong nowrap">${esc(b.city)}</td>
      <td data-label="核心机制" class="td-teal nowrap">${esc(b.tag)}</td>
      <td data-label="医保激励">${esc(b.pay)}</td>
      <td data-label="代表成效">${esc(b.effect)}</td>
      <td data-label="可复制性" class="td-strong">${esc(b.copyability)}</td>
    </tr>`).join("");

  /* ---------- 9. Chapter 4 Lock-In Cycle Toggle, Expandable Pain Detail & Simulator ---------- */
  let unlocked = false;
  let selectedPainId = R.painMatrix[0].id;
  function renderCycle() {
    document.getElementById("cycleHeading").textContent = unlocked
      ? "当前视图：正向破局「价值健康守门人」循环"
      : "当前视图：负向耦合「低水平锁死」循环";
    const btn = document.getElementById("toggleCycleBtn");
    btn.textContent = unlocked ? "切回「低水平锁死」现状 ←" : "切换至「价值健康破局」态 →";
    btn.setAttribute("aria-pressed", String(unlocked));
    document.getElementById("painCycleGrid").innerHTML = R.painMatrix.map((p) => `
      <button type="button" class="pain-mini ${unlocked ? "unlocked" : ""} ${p.id === selectedPainId ? "selected" : ""}" data-pain-id="${p.id}">
        <div class="pain-mini-num">${p.num}</div>
        <div class="pain-mini-title">${esc(p.short)}</div>
        <div class="pain-mini-kpi tabular">${esc(unlocked ? p.kpiUnlock : p.kpiLock)}</div>
      </button>`).join("");
    document.querySelectorAll("[data-pain-id]").forEach((b) => b.addEventListener("click", () => {
      selectedPainId = b.getAttribute("data-pain-id");
      renderCycle();
    }));
    const cur = R.painMatrix.find((p) => p.id === selectedPainId) || R.painMatrix[0];
    document.getElementById("painDetailPanel").innerHTML = unlocked
      ? `<strong>${cur.num} · ${esc(cur.short)} — 破局杠杆：</strong>${esc(cur.fix)}`
      : `<strong>${cur.num} · ${esc(cur.short)} — 实证锁死：</strong>${esc(cur.evidence)}`;
  }
  renderCycle();
  document.getElementById("toggleCycleBtn")?.addEventListener("click", () => { unlocked = !unlocked; renderCycle(); });

  const shiftSlider = document.getElementById("shiftSlider");
  function updateSim() {
    const pct = Number(shiftSlider?.value || 53.1);
    const deltaPct = Math.max(0, pct - 53.1);
    const visits = (106.5 * deltaPct) / 100;
    const savings = visits * 232.0; // (382.1 - 150.1) yuan/visit static order-of-magnitude
    const gap = Math.max(0, 65.0 - pct);
    document.getElementById("shiftPctLabel").textContent = deltaPct < 0.05 ? `${pct.toFixed(1)}%（2025 现状）` : `${pct.toFixed(1)}%（+${deltaPct.toFixed(1)} pct）`;
    document.getElementById("simVisits").textContent = `${visits.toFixed(1)} 亿人次`;
    document.getElementById("simSavings").textContent = `${Math.round(savings).toLocaleString()} 亿元/年`;
    document.getElementById("simGap").textContent = gap < 0.05 ? "已达 65% 目标 ✓" : `距目标 ${gap.toFixed(1)} pct`;
  }
  shiftSlider?.addEventListener("input", updateSim);
  updateSim();

  document.getElementById("painTableBody").innerHTML = R.painMatrix.map((p) => `
    <tr>
      <td data-label="痛点维度" class="td-strong" style="color:#F5F1E8 !important;">${esc(p.short)}</td>
      <td data-label="核心问题" style="color:#D8E0EA;">${esc(p.problem)}</td>
      <td data-label="机制根源" style="color:#C2CDD9;">${esc(p.root)}</td>
      <td data-label="实证数据" style="color:#FFACA6;font-weight:600;">${esc(p.evidence)}</td>
      <td data-label="破解方向" style="color:#7EE3DF;">${esc(p.fix)}</td>
    </tr>`).join("");

  /* ---------- 10. Chapter 5 Trends, AI Platforms & KPI Shift ---------- */
  document.getElementById("trendsGrid").innerHTML = R.trends.map((t) => `
    <div class="trend-item">
      <div class="trend-n tabular">${t.n}</div>
      <div>
        <h4>${esc(t.title)}</h4>
        <div class="trend-meta"><strong>驱动：</strong>${esc(t.drive)}<br /><strong>目标：</strong>${esc(t.goal)}</div>
      </div>
    </div>`).join("");

  document.getElementById("aiTableBody").innerHTML = R.aiPlatforms.map((a) => `
    <tr>
      <td data-label="实践主体" class="td-strong">${esc(a.vendor)}</td>
      <td data-label="产品与底座" class="td-teal">${esc(a.product)}</td>
      <td data-label="落地规模与实效">${esc(a.scale)}</td>
      <td data-label="核心赋能环节">${esc(a.role)}</td>
    </tr>`).join("");

  document.getElementById("kpiShiftBody").innerHTML = R.kpiShift.map((k) => `
    <tr>
      <td data-label="评价维度" class="td-strong">${esc(k.dim)}</td>
      <td data-label="传统过程导向">${esc(k.old)}</td>
      <td data-label="新型结果导向" class="td-teal">${esc(k.next)}</td>
      <td data-label="核查与激励">${esc(k.verify)}</td>
    </tr>`).join("");

  /* ---------- 11. Chapter 6 Roadmap & Playbooks ---------- */
  let activePhase = 0;
  function renderRoadmap() {
    document.getElementById("roadmapTabs").innerHTML = R.roadmap.map((p, i) => `
      <button type="button" class="tab-pill ${i === activePhase ? "active" : ""}" data-phase="${i}" role="tab" aria-selected="${i === activePhase}">${p.phase} · ${p.years}（${p.theme}）</button>`).join("");
    document.querySelectorAll("[data-phase]").forEach((b) => b.addEventListener("click", () => {
      activePhase = Number(b.getAttribute("data-phase"));
      renderRoadmap();
    }));
    const p = R.roadmap[activePhase];
    document.getElementById("roadmapPanel").innerHTML = `
      <div class="city-spotlight">
        <div class="city-head">
          <h3 class="city-name">${p.years} · ${p.theme}</h3>
          <span class="thesis-tag">${esc(p.tag)}</span>
        </div>
        <div class="stage-grid">
          <div class="stage-box"><h4>政策与制度里程碑</h4><ul>${p.policy.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div class="stage-box"><h4>病种与服务模式演进</h4><ul>${p.service.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div class="stage-box"><h4>数智化与 AI 基础设施</h4><ul>${p.digital.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div class="stage-box"><h4>筹资支付与考核变革</h4><ul>${p.pay.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        </div>
      </div>`;
  }
  renderRoadmap();

  let activeRole = 0;
  function renderPlaybooks() {
    document.getElementById("playbookTabs").innerHTML = R.playbooks.map((r, i) => `
      <button type="button" class="tab-pill ${i === activeRole ? "active" : ""}" data-role="${i}" role="tab" aria-selected="${i === activeRole}">${esc(r.role)}</button>`).join("");
    document.querySelectorAll("[data-role]").forEach((b) => b.addEventListener("click", () => {
      activeRole = Number(b.getAttribute("data-role"));
      renderPlaybooks();
    }));
    const r = R.playbooks[activeRole];
    document.getElementById("playbookPanel").innerHTML = `
      <div class="stage-box" style="border-left:4px solid var(--teal);">
        <h3 style="font-family:var(--font-serif-cn);margin:0 0 4px;">${esc(r.role)}</h3>
        <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);margin-bottom:12px;">${esc(r.sub)}</div>
        <ul>${r.items.map((x) => `<li style="margin-bottom:8px;">${esc(x)}</li>`).join("")}</ul>
      </div>`;
  }
  renderPlaybooks();
})();

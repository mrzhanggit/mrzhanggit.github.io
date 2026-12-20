/* ==========================================================================
   FUTURE Magazine · Interactive Engine (v3)
   ========================================================================== */
(function () {
  "use strict";

  const refs = Array.isArray(window.FUTURE_REFS) ? window.FUTURE_REFS : [];
  const refMap = new Map(refs.map((r) => [r.id, r]));

  // 1. Reading progress bar & dynamic folio header
  const progressFill = document.getElementById("progressFill");
  const folioBar = document.getElementById("folioBar");
  const folioSection = document.getElementById("folioSection");

  const sectionMeta = [
    { id: "cover", label: "封面 · 2026年12月刊", dark: true },
    { id: "toc", label: "P.02 · 卷首语与目录", dark: false },
    { id: "feature-1", label: "P.08 · 封面故事：大脑的隐形欠条", dark: false },
    { id: "feature-2", label: "P.22 · 深度特稿：孤独的人群与消失的梯子", dark: false },
    { id: "feature-3", label: "P.34 · 技术前线：不必开颅的赛博格", dark: false },
    { id: "feature-4", label: "P.42 · 未来图谱：大脑的三维重构", dark: true },
    { id: "feature-5", label: "P.50 · 2031 沙盘：K 型认知分岔路口", dark: false },
    { id: "debate", label: "P.58 · 圆桌激辩：五大未解争议", dark: false },
    { id: "field-guide", label: "P.62 · 行动手册与认知诊断签", dark: false },
    { id: "colophon", label: "P.68 · 文献档案与版权页", dark: true },
  ];

  function updateScrollUI() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressFill) progressFill.style.width = pct.toFixed(2) + "%";

    const probeY = window.scrollY + 120;
    let current = sectionMeta[0];
    for (const s of sectionMeta) {
      const el = document.getElementById(s.id);
      if (el && el.offsetTop <= probeY) current = s;
    }
    if (folioSection) folioSection.textContent = current.label;
    if (folioBar) folioBar.classList.toggle("on-dark", current.dark);
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Slide-over Drawers + Static Colophon 50-Ref Archive + Hover Tooltip
  const backdrop = document.getElementById("drawerBackdrop");
  const tocDrawer = document.getElementById("tocDrawer");
  const refDrawer = document.getElementById("refDrawer");

  function closeDrawers() {
    backdrop?.classList.remove("open");
    tocDrawer?.classList.remove("open");
    refDrawer?.classList.remove("open");
  }
  function openDrawer(drawer) {
    closeDrawers();
    backdrop?.classList.add("open");
    drawer?.classList.add("open");
  }

  document.getElementById("openTocBtn")?.addEventListener("click", () => openDrawer(tocDrawer));
  document.getElementById("coverTocBtn")?.addEventListener("click", () => openDrawer(tocDrawer));
  document.getElementById("openRefBtn")?.addEventListener("click", () => openDrawer(refDrawer));
  document.getElementById("colophonRefBtn")?.addEventListener("click", () => openDrawer(refDrawer));
  backdrop?.addEventListener("click", closeDrawers);
  document.querySelectorAll("[data-close-drawer]").forEach((btn) => btn.addEventListener("click", closeDrawers));
  document.querySelectorAll(".drawer-toc-item").forEach((link) => link.addEventListener("click", closeDrawers));

  const refListEl = document.getElementById("refListContainer");
  const refSearchEl = document.getElementById("refSearchInput");
  function renderRefs(filterText, highlightId) {
    if (!refListEl) return;
    const q = (filterText || "").trim().toLowerCase();
    const filtered = refs.filter((r) => !q || String(r.id) === q || r.citation.toLowerCase().includes(q));
    refListEl.innerHTML = filtered
      .map(
        (r) => `
      <div class="ref-item ${highlightId === r.id ? "highlight" : ""}" data-ref-id="${r.id}" id="ref-row-${r.id}">
        <span class="ref-num">[${r.id}]</span>
        <span>${r.citation}</span>
        ${r.url ? ` <a href="${r.url}" target="_blank" rel="noopener" style="color:#882216;text-decoration:underline;font-size:0.78rem;">原文 ↗</a>` : ""}
      </div>`
      )
      .join("");
  }
  renderRefs("", null);
  refSearchEl?.addEventListener("input", (e) => renderRefs(e.target.value, null));

  const staticRefList = document.getElementById("staticRefList");
  if (staticRefList && refs.length) {
    staticRefList.innerHTML = refs
      .map((r) => `<li data-ref-id="${r.id}"><strong>[${r.id}]</strong>${r.citation}</li>`)
      .join("");
  }

  // Hover Tooltip on Citation Superscripts + Click to jump into drawer
  const tooltip = document.createElement("div");
  tooltip.className = "cite-tooltip";
  document.body.appendChild(tooltip);

  document.querySelectorAll(".cite-btn").forEach((btn) => {
    const id = Number(btn.getAttribute("data-cite"));
    const item = refMap.get(id);
    btn.addEventListener("mouseenter", () => {
      if (!item || window.innerWidth < 768) return;
      const shortCite = item.citation.length > 130 ? item.citation.slice(0, 128) + "…" : item.citation;
      tooltip.innerHTML = `<span class="cite-tooltip-num">[${id}]</span>${shortCite}`;
      const r = btn.getBoundingClientRect();
      tooltip.style.left = Math.min(window.innerWidth - 356, Math.max(12, r.left - 20)) + "px";
      tooltip.style.top = Math.max(66, r.top - 78) + "px";
      tooltip.classList.add("show");
    });
    btn.addEventListener("mouseleave", () => tooltip.classList.remove("show"));
    btn.addEventListener("click", () => {
      tooltip.classList.remove("show");
      if (refSearchEl) refSearchEl.value = "";
      renderRefs("", id);
      openDrawer(refDrawer);
      setTimeout(() => {
        document.getElementById("ref-row-" + id)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 240);
    });
  });

  // 3. Chart 1 Filter Tabs (Works on BOTH SVG 01A and HTML 01B!)
  const dTabs = document.querySelectorAll("[data-decoupling-filter]");
  dTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.getAttribute("data-decoupling-filter");
      dTabs.forEach((t) => t.classList.toggle("active", t === tab));
      document.querySelectorAll("[data-viz-cat]").forEach((el) => {
        const cat = el.getAttribute("data-viz-cat");
        const active = mode === "all" || cat === mode;
        if (el.tagName.toLowerCase() === "g") {
          el.setAttribute("opacity", active ? "1" : "0.22");
        } else {
          el.style.opacity = active ? "1" : "0.25";
        }
      });
    });
  });

  // 4. Mid-Magazine 10-Second Blind Test (METR 19% Slowdown)
  const blindReveal = document.getElementById("blindReveal");
  document.querySelectorAll(".blind-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-choice");
      document.querySelectorAll(".blind-opt").forEach((b) => {
        b.classList.remove("picked", "correct");
        if (b.getAttribute("data-choice") === "slow19") b.classList.add("correct");
      });
      if (choice !== "slow19") btn.classList.add("picked");
      if (blindReveal) {
        blindReveal.innerHTML =
          choice === "slow19"
            ? "<strong>直觉敏锐！你猜中了反直觉真相：</strong>METR 严格随机对照实验实测，16 名开源老兵在百万行成熟代码库上使用 AI 反而<strong>慢了 19%</strong>——但事后他们仍坚信快了 20%，构成了整整 <strong>39 个百分点的感知幻觉</strong>。反复审查与修补隐蔽漏洞的“验证税”吃光了生成红利。"
            : "<strong>和大多数老兵一样，你的直觉也被“顺滑错觉”骗过了：</strong>METR 实测结果并非提速，而是<strong>实际慢了 19%</strong>！但那 16 名资深开发者事后依然坚信自己快了 20%，构成了高达 <strong>39 个百分点的感知背离</strong>——AI 代码采纳率不足 44%，验证与排错耗掉了全部时间红利。";
        blindReveal.classList.add("show");
      }
    });
  });

  // 5. Interactive 2031 Scenario Simulator WITH Synced Right-Panel Reading & Reset
  const scenarioPresets = {
    A: {
      edu: 15, org: 15, proto: 15,
      modeBadge: "情景 A · 萎缩警报区间",
      title: "情景 A：认知萎缩与依赖陷阱（“Wall-E 化”风险）",
      desc: "全天候零摩擦外脑叠加商业注意力收割与谄媚算法，诱导绝大多数人交出认知治理权。表层效率惊人，底层心智图式却在不知不觉中空心化，陷入“二阶元认知去技能化”与“认知单一种植”。",
      indicators: [
        "OECD PISA / PIAAC 多国无辅助读写与推理持续下滑（2024 PIAAC 已现 11 国成人读写下降先兆）",
        "医疗、金融与司法领域因自动化盲审导致的低级事故率逆势抬头",
        "基础模型透明度恶化（Stanford 评分 58 → 40），少数闭源巨头锁定个人常驻记忆"
      ],
      highlightPaths: ["path-A"]
    },
    B: {
      edu: 45, org: 40, proto: 40,
      modeBadge: "情景 B · 2027–2031 基准轨道",
      title: "情景 B：K 型认知大分化【基准情景 55%–60%】",
      desc: "AI 成为元认知能力、基础专长与上下文主权的超级放大器。顶部 15%–20% 的“AI 指挥官”借高摩擦精英教育与多智能体实现 5x–10x 认知跃迁；下支大众停留在单轮代写，初级入口收窄且错觉自己更聪明。",
      indicators: [
        "同职业 Top 10% 与 Bottom 50% 薪酬离散度拉大（78% 企业主预期增收，仅 49% 普通雇员如此）",
        "22–25 岁高暴露岗位就业持续承压，“领域专长 + 多代理编排”溢价超 30%",
        "“无屏苏格拉底私校”与“廉价通用 AI 补师资公校”的双轨教育鸿沟固化"
      ],
      highlightPaths: ["path-B-up", "path-B-down"]
    },
    C: {
      edu: 85, org: 82, proto: 85,
      modeBadge: "情景 C · 人机共生跃迁区间",
      title: "情景 C：人机共生与智力跃迁【需强制度作为】",
      desc: "依托 2027–2029 黄金窗口期的制度设计，AI 从“思考替代品”转型为普惠的“苏格拉底式脚手架”。人类安全卸载机械负荷后，将脑力投入高阶提问、跨界原创与具身协作，逼近 WEF 测算的 6.2 万亿美元脑资本红利上限。",
      indicators: [
        "主流消费与教育 AI 默认启用“先思考后解锁（Engage-to-Unlock）”防剧透模式且留存不降反升",
        "中等与弱势背景学生在撤除 AI 后的独立闭卷考试中显著超越传统对照组",
        "个人记忆可迁移开放协议（MCP / OMP / HCP）成为监管标配或行业通用标准"
      ],
      highlightPaths: ["path-C"]
    }
  };

  const sEdu = document.getElementById("sliderEdu");
  const sOrg = document.getElementById("sliderOrg");
  const sProto = document.getElementById("sliderProto");
  const vEdu = document.getElementById("valEdu");
  const vOrg = document.getElementById("valOrg");
  const vProto = document.getElementById("valProto");
  const simPath = document.getElementById("path-custom");
  const simDot = document.getElementById("dot-custom");
  const swingPctText = document.getElementById("swingPctText");
  const swingBarUp = document.getElementById("swingBarUp");
  const scenarioBtns = document.querySelectorAll("[data-scenario-tab]");
  const scenBadge = document.getElementById("scenarioModeBadge");
  const scenTitle = document.getElementById("scenarioTitle");
  const scenDesc = document.getElementById("scenarioDesc");
  const scenIndicators = document.getElementById("scenarioIndicators");

  function applyScenarioText(key, isCustom) {
    const d = scenarioPresets[key];
    if (!d) return;
    scenarioBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-scenario-tab") === key));
    if (scenBadge) scenBadge.textContent = isCustom ? `自定义杠杆推演 · 已进入${d.modeBadge}` : d.modeBadge;
    if (scenTitle) scenTitle.textContent = d.title;
    if (scenDesc) scenDesc.textContent = d.desc;
    if (scenIndicators) scenIndicators.innerHTML = d.indicators.map((i) => `<li>${i}</li>`).join("");

    ["path-A", "path-B-up", "path-B-down", "path-C"].forEach((pid) => {
      const el = document.getElementById(pid);
      if (!el) return;
      const active = d.highlightPaths.includes(pid);
      el.setAttribute("stroke-opacity", active ? "0.95" : "0.24");
      el.setAttribute("stroke-width", active ? "3.2" : "1.8");
    });
  }

  function updateSimulatorFromSliders(fromUserDrag) {
    const e = Number(sEdu?.value || 45);
    const o = Number(sOrg?.value || 40);
    const p = Number(sProto?.value || 40);
    if (vEdu) vEdu.textContent = e + "%";
    if (vOrg) vOrg.textContent = o + "%";
    if (vProto) vProto.textContent = p + "%";

    const score = (e * 0.38 + o * 0.34 + p * 0.28) / 100;
    // Compact viewBox 360x262: x from 44 to 292, y from 212 (atrophy) to 56 (symbiotic)
    const y2031 = Math.round(212 - score * 156);
    const y2029 = Math.round(140 + (y2031 - 140) * 0.52);
    const y2027 = Math.round(140 + (y2031 - 140) * 0.16);
    if (simPath) simPath.setAttribute("d", `M 44 140 Q 126 ${y2027}, 192 ${y2029} T 292 ${y2031}`);
    if (simDot) simDot.setAttribute("cy", String(y2031));

    const upwardShare = Math.round(15 + score * 72);
    if (swingBarUp) swingBarUp.style.width = upwardShare + "%";
    if (swingPctText) {
      swingPctText.textContent =
        score >= 0.72
          ? `推演结果：中部 40%–50% 人群中约 ${upwardShare}% 被托举至人机共生上支`
          : score >= 0.35
          ? `推演结果：约 ${upwardShare}% 上跃、${100 - upwardShare}% 下滑，社会呈典型 K 型分化`
          : `高危警报：仅 ${upwardShare}% 守住高地，多数中部人群滑向无痛依赖陷阱`;
    }

    if (fromUserDrag) {
      const targetKey = score >= 0.72 ? "C" : score >= 0.35 ? "B" : "A";
      applyScenarioText(targetKey, true);
    }
  }

  function selectScenario(key) {
    const d = scenarioPresets[key];
    if (!d) return;
    if (sEdu) sEdu.value = String(d.edu);
    if (sOrg) sOrg.value = String(d.org);
    if (sProto) sProto.value = String(d.proto);
    applyScenarioText(key, false);
    updateSimulatorFromSliders(false);
  }

  scenarioBtns.forEach((btn) => btn.addEventListener("click", () => selectScenario(btn.getAttribute("data-scenario-tab"))));
  [sEdu, sOrg, sProto].forEach((sl) => sl?.addEventListener("input", () => updateSimulatorFromSliders(true)));
  document.getElementById("resetLeverBtn")?.addEventListener("click", () => selectScenario("B"));
  selectScenario("B");

  // 6. Action Field Guide Tabs
  const guideTabs = document.querySelectorAll("[data-guide-tab]");
  const guidePanels = document.querySelectorAll("[data-guide-panel]");
  function activateGuideTab(id) {
    guideTabs.forEach((t) => t.classList.toggle("active", t.getAttribute("data-guide-tab") === id));
    guidePanels.forEach((p) => p.classList.toggle("active", p.getAttribute("data-guide-panel") === id));
  }
  guideTabs.forEach((tab) => tab.addEventListener("click", () => activateGuideTab(tab.getAttribute("data-guide-tab"))));

  // 7. Visualized Cognitive Offloading Self-Check (Transparent Unanswered State + Copy Card!)
  const answers = {};
  const quizResultBox = document.getElementById("quizResult");
  const ringCircle = document.getElementById("diagRingProgress");
  const ringText = document.getElementById("diagRingScore");
  const ringTier = document.getElementById("diagTierBadge");
  const diagTitle = document.getElementById("quizResultTitle");
  const diagDesc = document.getElementById("quizResultDesc");
  const copyToast = document.getElementById("copyDiagToast");
  let lastSummaryText = "";

  document.querySelectorAll(".quiz-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      const qid = opt.getAttribute("data-q");
      const score = Number(opt.getAttribute("data-score"));
      answers[qid] = score;
      document.querySelectorAll(`.quiz-option[data-q="${qid}"]`).forEach((o) => o.classList.toggle("selected", o === opt));

      const count = Object.keys(answers).length;
      if (count >= 3 && quizResultBox) {
        const total = Object.values(answers).reduce((a, b) => a + b, 0);
        const pct = Math.round((total / (count * 3)) * 100);
        quizResultBox.classList.add("visible");

        if (ringCircle) ringCircle.setAttribute("stroke-dashoffset", (289 - (289 * pct) / 100).toFixed(1));
        if (ringText) ringText.textContent = String(pct);

        // P2-9 FIX: Transparently mark unanswered dimensions as "待作答" instead of faking 67%!
        const setDim = (id, valOrNull) => {
          const b = document.getElementById("bar-" + id);
          const v = document.getElementById("val-" + id);
          if (valOrNull === null) {
            if (b) b.style.width = "0%";
            if (v) v.textContent = "待作答";
          } else {
            if (b) b.style.width = valOrNull + "%";
            if (v) v.textContent = valOrNull + "%";
          }
        };

        const q12 = [answers["1"], answers["2"]].filter((x) => x !== undefined);
        setDim("agency", q12.length ? Math.round((q12.reduce((a, b) => a + b, 0) / (q12.length * 3)) * 100) : null);
        setDim("verify", answers["3"] !== undefined ? Math.round((answers["3"] / 3) * 100) : null);
        setDim("resilience", answers["4"] !== undefined ? Math.round((answers["4"] / 3) * 100) : null);
        setDim("memory", answers["5"] !== undefined ? Math.round((answers["5"] / 3) * 100) : null);

        const suffix = count < 5 ? `（已答 ${count}/5 题，补完余题可解锁全部四维诊断）` : "（已完成全部 5 题评估）";
        if (pct >= 80) {
          ringTier.innerHTML = "顶部 15%–20%<br />半人马飞地";
          diagTitle.textContent = "半人马领航者：你牢牢握着思考方向盘";
          diagDesc.textContent =
            "你已自然践行 Brain-to-LLM 与自主式卸载路径，规避了 MIT 实验中 83.3% 受试者出现的认知所有权流失。建议建立兼容 MCP/OMP 协议的可迁移外脑，每周保留 1 个 AI-Free 深度创作半天。" + suffix;
        } else if (pct >= 58) {
          ringTier.innerHTML = "中部 40%–50%<br />战略争夺带";
          diagTitle.textContent = "摇摆争夺带：隐形认知负债正在悄悄记账";
          diagDesc.textContent =
            "你享受到了 AI 带来的流畅效率，但在部分深读或核查环节已滑向“加工流畅性错觉”。请立刻启用 Think-First 四步法：重要判断前先手写 5 行核心假设，警惕阿尔托大学揭示的高熟练度过度自信陷阱。" + suffix;
        } else {
          ringTier.innerHTML = "底部 30%–40%<br />高危认知负债区";
          diagTitle.textContent = "警报响起：你正在不知不觉中“在方向盘后睡着”";
          diagDesc.textContent =
            "你的协作高度偏向依赖式卸载——正如波兰内镜医师 3 个月检出率暴跌 6 个百分点所警示的，表层顺滑正在透支你的底层排错直觉。请立刻设定每周两次 90 分钟无 AI 认知健身房，把提示词从“替我写”改为“挑出我推理的三个死穴”。" + suffix;
        }
        lastSummaryText = `【FUTURE 2026年12月刊 · 认知健康诊断签】综合得分：${pct}/100 | 落点：${ringTier.textContent} | 诊断：${diagTitle.textContent}`;
      }
    });
  });

  document.getElementById("copyDiagBtn")?.addEventListener("click", async () => {
    if (!lastSummaryText) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(lastSummaryText);
      copied = true;
    } catch (_) {
      try {
        const ta = document.createElement("textarea");
        ta.value = lastSummaryText;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (__) {
        copied = false;
      }
    }
    if (copyToast) {
      copyToast.textContent = copied ? "✓ 诊断签已复制，可贴入笔记定期复盘" : "当前环境限制自动复制，请长按诊断文本手动保存";
      setTimeout(() => { copyToast.textContent = ""; }, 3200);
    }
  });

  document.getElementById("jumpPersonalGuideBtn")?.addEventListener("click", () => {
    activateGuideTab("personal");
    document.querySelector(".guide-tabs")?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("printBtn")?.addEventListener("click", () => window.print());
})();

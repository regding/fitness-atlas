/* 动起来 · 健身图鉴 — 交互与动画引擎（纯静态，无依赖） */
(function () {
  "use strict";
  const D = window.FITNESS_DATA;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const muscleById = Object.fromEntries(D.muscles.map(m => [m.id, m]));
  const sceneName = id => isEN() && I.scenes[id] ? I.scenes[id][0]
    : ((D.scenes.find(s => s.id === id) || {}).name || id);
  const sceneDesc = id => isEN() && I.scenes[id] ? I.scenes[id][1]
    : ((D.scenes.find(s => s.id === id) || {}).desc || "");
  const partName = id => isEN() && I.parts[id] ? I.parts[id]
    : ((D.parts.find(p => p.id === id) || {}).name || id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* ---------- 中英双语 ---------- */
  const I = window.FITNESS_I18N || { ui: {}, scenes: {}, parts: {}, levels: {}, goals: {}, muscles: {}, exercises: {}, weekly: [] };
  let lang = localStorage.getItem("fa-lang") || "zh";
  const isEN = () => lang === "en";
  const ZH = {
    brand: "动起来 · 健身图鉴",
    navGoals: "目标课程", navExercises: "动作库", navMuscles: "肌肉详解", navNutrition: "健康饮食",
    navBodymap: "人体图", navPlanner: "今日计划", navWeekly: "一周安排",
    heroEyebrow: "免部署 · 纯静态 · 打开就能练",
    heroTitle: "先定目标，再挑动作；<br>练哪里，就看懂哪块肌肉。",
    heroSub: "按<strong>目标</strong>（减脂 / 增肌 / 缓解疼痛 / 拉伸 / 体态 / 心肺）定制课程，再按<strong>场景</strong>（家里 / 健身房 / 办公室 / 户外 / 宿舍 / 旅行）和<strong>部位</strong>筛选动作。每个动作都有真人形体双帧动图、目标肌肉、关节动态、呼吸与常见错误；每块肌肉都有位置、起止点、功能与训练讲解。",
    heroCtaGoals: "按目标选课", heroCtaExercises: "开始挑动作", heroCtaPlan: "生成今日计划",
    heroCap: "真人形体双帧动图 · 深蹲：髋膝同步屈曲，股四头肌与臀大肌离心刹车、向心站起",
    statExercises: "个动作 · 真人动图", statGoals: "大目标课程", statMuscles: "块肌肉详解",
    statScenes: "种训练场景", statParts: "大训练部位",
    goalsTitle: "按目标选课",
    goalsSub: "先选你的目标：减脂、增肌、缓解疼痛、拉伸灵活、体态改善还是心肺体能。每个目标有训练原则、参数和可定制的周课程表（每周天数 × 单次时长），点任意一课即可加入今日计划。",
    exercisesTitle: "动作库",
    exercisesSub: "先选场景，再选部位，也可以直接搜索动作名或肌肉名。点任意卡片看动图大图与完整讲解。",
    filterScene: "场景", filterGoal: "目标", filterPart: "部位",
    searchPlaceholder: "搜索：俯卧撑 / 背阔肌 / 弹力带…",
    levelLabel: "难度", levelAll: "全部", favOnly: "只看收藏 ★",
    emptyTip: "这个组合下暂时没有动作，换个场景或部位试试。",
    resultCount: n => `共 ${n} 个动作`,
    bodymapTitle: "人体肌肉图",
    bodymapSub: "专业解剖图上点肌肉标记（或下方名称），右侧显示详细介绍，并可一键筛出练它的动作。",
    front: "正面", back: "背面",
    bodymapHint: '解剖图：OpenStax《Anatomy and Physiology》图 11.5 全身肌肉正/背面图，<a href="https://commons.wikimedia.org/wiki/File:1105_Anterior_and_Posterior_Views_of_Muscles.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>，CC BY 4.0。图上一侧为浅层肌肉、另一侧为深层解剖。',
    musclesTitle: "肌肉详解",
    musclesSub: "位置、起止点、功能、运动中的动态、怎么练、发力感与注意事项——练之前先认识它。",
    plannerTitle: "今日计划",
    plannerSub: "选场景、部位和时长，一键生成一套能直接开练的计划；也可以在动作卡片上点「＋计划」自己组。计划保存在本机浏览器。",
    planScene: "场景", planPart: "部位", planDuration: "时长",
    minutes: n => `约 ${n} 分钟`,
    genPlan: "生成计划",
    seconds: n => `${n} 秒`, timerStop: "停止", timerStart: "开始！",
    timerHint: "组间休息计时器，到时震动+提示音（需浏览器允许）。",
    myPlan: "我的计划", planCount: n => `（${n} 个动作）`, clear: "清空",
    planEmpty: "还没有计划。点「生成计划」，或在动作卡片上点「＋计划」。",
    planAdded: name => `已加入「${name}」，到下方「今日计划」查看。`,
    planNote: "热身 3–5 分钟（开合跳/原地踏步+关节活动）→ 主训练 → 拉伸放松。同一肌群两次大强度训练至少间隔 48 小时。",
    weeklyTitle: "一周参考安排",
    weeklySub: "推 / 拉 / 腿的分化思路，新手也可以改成隔天全身循环。关键是规律与渐进，而不是一次练到废。",
    principlesTitle: "四条基本原则",
    principles: [
      "<strong>渐进超负荷：</strong>当一组能轻松做到次数上限，下次加次数、加组数或加一点重量。",
      "<strong>动作质量优先：</strong>变形借力等于把负荷转给关节；宁可退阶，也别硬撑。",
      "<strong>恢复即生长：</strong>肌肉在休息时修复，睡眠与蛋白质（约 1.6 g/kg 体重/天）跟上。",
      "<strong>疼痛是信号：</strong>肌肉酸胀正常，关节刺痛、麻木、胸闷头晕要立刻停下，必要时就医。"
    ],
    footerMain: '动起来 · 健身图鉴 — 纯静态站点，托管于 GitHub Pages，无需部署与后端。动作图来自 <a href="https://github.com/hitmanrepo/open-exercise-illustrations" target="_blank" rel="noopener">Open Exercise Illustrations</a>（CC0 公共领域）。',
    footerDisclaimer: "本站内容为一般健身科普，不构成医疗建议。有伤病、心血管疾病或孕期等情况，请先咨询医生或专业教练。动作图为起始/结束双帧示意（Open Exercise Illustrations，CC0 公共领域），请结合文字要点练习。",
    clickDetail: "点击看详情", viewGuide: "看讲解", addPlan: "＋ 计划",
    primaryMuscles: "主要肌肉（点击看详解）", secondaryMuscles: "协同肌肉",
    howTo: "动作步骤", dynamics: "身体动态", breathing: "呼吸",
    mistakes: "常见错误", easier: "太难了？退阶", harder: "太轻松？进阶",
    addToPlan: "＋ 加入今日计划",
    where: "位置", origin: "起点（Origin）", insertion: "止点（Insertion）", func: "功能",
    dynamicsLabel: "运动中的动态", trainLabel: "怎么练",
    feelLabel: "正确发力感", careLabel: "注意事项",
    frontVisible: "正面可见", backVisible: "背面可见",
    filterMuscleBtn: name => `在动作库中筛选练${name}的动作`,
    relatedExercises: "主练它的动作",
    goalRelated: n => `${n} 个相关动作`,
    goalPrinciples: "训练原则",
    paramSets: "组数", paramReps: "次数", paramRest: "休息", paramIntensity: "强度",
    customize: "定制你的课程：", perWeek: "每周", perSession: "单次",
    daysUnit: n => `${n} 天`, minsUnit: n => `${n} 分钟`,
    note20: "20 分钟版精选每课前 4 个动作", note40: "40 分钟标准版",
    note60: "60 分钟版在 6 个动作基础上每轮多加 1 组",
    addSession: "＋ 加入今日计划",
    goalFilterBtn: name => `在动作库只看「${name}」相关动作`,
    targetMuscle: "目标肌肉",
    startPose: "起始姿势", endPose: "结束姿势",
    allGoals: "全部目标",
    animCap: "真人形体双帧动图：起始 ⇄ 结束姿势",
    suggested: "建议量", restNote: "（组间休息 60–90 秒）",
    favOn: "★ 已收藏", favOff: "☆ 收藏", none: "暂无",
    kcalPerMin: (k, w) => `≈${k} 千卡/分钟（${w}kg）`,
    kcalSession: k => `本课约消耗 ${k} 千卡`,
    kcalPlanTotal: k => `预计消耗 ≈${k} 千卡`,
    kcalNote: "热量按 MET 值估算，实际消耗随强度与体成分浮动。",
    bodyWeight: "体重",
    nutritionTitle: "健康饮食 · 配合健身",
    nutritionSub: "训练负责破坏，饮食负责重建。选你的目标看饮食原则与一日食谱示例，再用计算器算出适合你的热量与蛋白质。",
    calcTitle: "热量与蛋白质计算器",
    calcSex: "性别", calcMale: "男", calcFemale: "女",
    calcAge: "年龄", calcHeight: "身高（cm）", calcWeight: "体重（kg）",
    calcActivity: "日常活动量",
    act1: "久坐（办公室）", act2: "轻度（每周练1–3次）",
    act3: "中度（每周练3–5次）", act4: "高度（每周练6–7次）",
    calcGoal: "目标",
    resBMR: "基础代谢", resTDEE: "维持热量", resTarget: "目标摄入",
    resProtein: "蛋白质", resFat: "脂肪", resCarbs: "碳水",
    perDay: "/天", gramUnit: "克",
    calcNote: "按 Mifflin-St Jeor 公式估算，仅作一般参考，不构成医疗或营养师建议。用 2–3 周体重趋势校准。",
    dietPoints: "该目标的饮食原则", sampleMenu: "一日食谱示例",
    foodsTitle: "常见食物热量与蛋白质",
    foodsSub: "除注明外均为每 100g。减脂时重点看蛋白质密度（每千卡含多少蛋白质）。",
    foodName: "食物", foodKcal: "千卡", foodProtein: "蛋白质（克）", foodNote: "备注",
    startWorkout: "▶ 开始跟练", woSet: (s, total) => `第 ${s}/${total} 组`,
    woDoneSet: "✓ 完成这一组", woRest: "休息一下", woNext: "下一个：",
    woSkipRest: "跳过休息", woSkip: "跳过动作", woPrev: "上一个", woExit: "退出",
    woDone: (mins, kcal) => `🎉 训练完成！用时约 ${mins} 分钟，消耗约 ${kcal} 千卡，已打卡。`,
    recordsTitle: "训练记录", recStreak: "连续打卡", recWeek: "近7天训练",
    recTotal: "累计训练", recKcal: "累计消耗", recDaysUnit: "天", recTimesUnit: "次",
    weightTitle: "体重记录", weightPlaceholder: "今日体重 kg", logWeight: "记录",
    weightHint: "记录两次以上体重后，这里会显示趋势曲线。体重同时用于热量估算。",
    sharePlan: "分享计划", shareCopied: "计划链接已复制，发给朋友打开就是这套计划。"
  };
  const t = key => (isEN() && I.ui[key] !== undefined ? I.ui[key] : ZH[key]);
  const exName = ex => isEN() ? ex.en : ex.name;
  const exSub = ex => isEN() ? ex.name : ex.en;
  const exF = (ex, f) => (isEN() && I.exercises[ex.id] && I.exercises[ex.id][f]) || ex[f];
  const mName = m => isEN() ? m.en : m.name;
  const mSub = m => isEN() ? m.name : m.en;
  const mF = (m, f) => (isEN() && I.muscles[m.id] && I.muscles[m.id][f]) || m[f];
  const gF = (g, f) => (isEN() && I.goals[g.id] && I.goals[g.id][f]) || g[f];
  const gParam = (g, f) => (isEN() && I.goals[g.id] && I.goals[g.id].params[f]) || g.params[f];
  const sessF = (g, s, i, f) => (isEN() && I.goals[g.id] && I.goals[g.id].sessions[i] && I.goals[g.id].sessions[i][f]) || s[f];
  const levelName = lv => isEN() ? (I.levels[lv] || D.levels[lv]) : D.levels[lv];


  /* ---------- 主题 ---------- */
  const savedTheme = localStorage.getItem("fa-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark";
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("fa-theme", next);
  });

/* ---------- 真人形体双帧动图 ----------
     动作图来自 Open Exercise Illustrations（CC0 公共领域）：
     每个动作有起始/结束两帧真实形体图，交叉淡入形成动图效果。 */
  const IMG_BASE = "https://cdn.jsdelivr.net/gh/hitmanrepo/open-exercise-illustrations@2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/";
  const IMG_FALLBACK = "https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/";
  const HOLD_IMGS = new Set(["plank","wall-sit","childs-pose","cobra-stretch","doorway-chest-stretch",
    "kneeling-hip-flexor-stretch","pigeon-stretch","seated-hamstring-stretch","standing-quad-stretch",
    "cross-body-shoulder-stretch","wall-calf-stretch","neck-side-stretch"]);
  function framesFor(ex) {
    if (HOLD_IMGS.has(ex.img)) return ["hold"];
    if (ex.img === "burpees") return ["start", "mid", "end"];
    return ["start", "end"];
  }
  function frameStackHTML(ex, cls, eager) {
    const frames = framesFor(ex);
    const imgs = frames.map((f, i) =>
      `<img class="frame f${i}" src="${IMG_BASE}${ex.img}/${f}.webp" data-fb="${IMG_FALLBACK}${ex.img}/${f}.webp" alt="${esc(exName(ex))}${frames.length > 1 ? " " + (i === 0 ? t("startPose") : t("endPose")) : ""}" ${eager ? "" : 'loading="lazy"'} decoding="async" onerror="if(this.dataset.fb){this.src=this.dataset.fb;delete this.dataset.fb}else{this.remove()}">`
    ).join("");
    return `<div class="frame-stack frames-${frames.length} ${cls || ""}">${imgs}</div>`;
  }

  /* ---------- 状态 ---------- */
  const state = { scene: "all", part: "all", goal: "all", level: 0, query: "", favOnly: false, musclePart: "all" };
  const favorites = new Set(JSON.parse(localStorage.getItem("fa-favs") || "[]"));
  let plan = JSON.parse(localStorage.getItem("fa-plan") || "[]"); // [{id, done}]
  const saveFavs = () => localStorage.setItem("fa-favs", JSON.stringify([...favorites]));
  const savePlan = () => localStorage.setItem("fa-plan", JSON.stringify(plan));

  /* ---------- Hero ---------- */
  function renderHeroStats() {
    $("#heroStats").innerHTML = [
      [D.exercises.length, t("statExercises")],
      [D.goals.length, t("statGoals")],
      [D.muscles.length, t("statMuscles")],
      [D.scenes.length - 1, t("statScenes")],
      [D.parts.length - 1, t("statParts")]
    ].map(([n, label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`).join("");
  }

  /* ---------- 筛选 chips ---------- */
  function renderChips(el, items, current, onPick, withDesc) {
    el.innerHTML = items.map(it =>
      `<button type="button" class="chip ${it.id === current ? "active" : ""}" data-id="${it.id}">${it.icon ? it.icon + " " : ""}${esc(it.name)}${withDesc && it.desc ? `<span class="chip-desc">${esc(it.desc)}</span>` : ""}</button>`
    ).join("");
    $$(".chip", el).forEach(ch => ch.addEventListener("click", () => onPick(ch.dataset.id)));
  }
  function renderFilters() {
    renderChips($("#sceneChips"), D.scenes.map(s => ({ id: s.id, icon: s.icon, name: sceneName(s.id), desc: sceneDesc(s.id) })),
      state.scene, id => { state.scene = id; renderFilters(); renderExercises(); }, true);
    renderChips($("#partChips"), D.parts.map(p => ({ id: p.id, name: partName(p.id) })),
      state.part, id => { state.part = id; renderFilters(); renderExercises(); });
    renderChips($("#goalChips"), [{ id: "all", name: t("allGoals") }].concat(
      D.goals.map(g => ({ id: g.id, icon: g.icon, name: gF(g, "name") }))), state.goal,
      id => { state.goal = id; renderFilters(); renderExercises(); });
    renderChips($("#musclePartChips"), D.parts.map(p => ({ id: p.id, name: partName(p.id) })),
      state.musclePart, id => { state.musclePart = id; renderFilters(); renderMuscles(); });
  }
  $("#searchInput").addEventListener("input", e => { state.query = e.target.value.trim(); renderExercises(); });
  $("#levelSelect").addEventListener("change", e => { state.level = +e.target.value; renderExercises(); });
  $("#favOnly").addEventListener("change", e => { state.favOnly = e.target.checked; renderExercises(); });

  /* ---------- 动作库 ---------- */
  function filteredExercises() {
    const q = state.query.toLowerCase();
    return D.exercises.filter(ex => {
      if (state.scene !== "all" && !ex.scenes.includes(state.scene)) return false;
      if (state.part !== "all" && ex.part !== state.part) return false;
      if (state.goal !== "all" && !(ex.goals || []).includes(state.goal)) return false;
      if (state.level && ex.level !== state.level) return false;
      if (state.favOnly && !favorites.has(ex.id)) return false;
      if (q) {
        const hay = [ex.name, ex.en, ex.equip, exF(ex, "equip"), partName(ex.part),
          ...ex.scenes.map(sceneName),
          ...(ex.goals || []).flatMap(id => { const g = D.goals.find(x => x.id === id); return g ? [g.name, gF(g, "name")] : []; }),
          ...ex.primary.concat(ex.secondary).flatMap(id => muscleById[id] ? [muscleById[id].name, muscleById[id].en] : [])
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }
  function renderExercises() {
    const list = filteredExercises();
    $("#resultCount").textContent = t("resultCount")(list.length);
    $("#emptyTip").hidden = list.length > 0;
    const grid = $("#exerciseGrid");
    grid.innerHTML = list.map(ex => `
      <article class="ex-card">
        <div class="ex-anim" data-open="${ex.id}" title="${t("clickDetail")}">
          ${frameStackHTML(ex)}
          <span class="level-badge">${levelName(ex.level)}</span>
          <button type="button" class="fav-btn ${favorites.has(ex.id) ? "on" : ""}" data-fav="${ex.id}" aria-label="收藏">${favorites.has(ex.id) ? "★" : "☆"}</button>
        </div>
        <div class="ex-body">
          <div class="ex-title" data-open="${ex.id}">${esc(exName(ex))}</div>
          <div class="ex-en">${esc(exSub(ex))}</div>
          <div class="tag-row">
            <span class="tag part">${partName(ex.part)}</span>
            ${ex.scenes.map(s => `<span class="tag">${sceneName(s)}</span>`).join("")}
          </div>
          <div class="tag-row">
            ${ex.primary.map(id => `<span class="tag muscle">${mName(muscleById[id])}</span>`).join("")}
          </div>
          <div class="ex-meta">${esc(exF(ex, "equip"))} · ${esc(exF(ex, "sets"))} · 🔥 ${t("kcalPerMin")(kcalPerMin(ex), bodyWeight)}</div>
          <div class="ex-actions">
            <button type="button" class="btn" data-open="${ex.id}">${t("viewGuide")}</button>
            <button type="button" class="btn" data-add="${ex.id}">${t("addPlan")}</button>
          </div>
        </div>
      </article>`).join("");
    $$("[data-open]", grid).forEach(el => el.addEventListener("click", ev => {
      if (ev.target.closest("[data-fav]")) return;
      openExercise(el.dataset.open);
    }));
    $$("[data-fav]", grid).forEach(el => el.addEventListener("click", ev => {
      ev.stopPropagation();
      const id = el.dataset.fav;
      favorites.has(id) ? favorites.delete(id) : favorites.add(id);
      saveFavs(); renderExercises();
    }));
    $$("[data-add]", grid).forEach(el => el.addEventListener("click", () => addToPlan(el.dataset.add)));
  }

  /* ---------- 动作详情弹窗 ---------- */
  const backdrop = $("#modalBackdrop");
  function openExercise(id) {
    const ex = D.exercises.find(e => e.id === id); if (!ex) return;
    const muscleTags = ids => ids.map(m =>
      `<button type="button" class="chip" data-muscle="${m}">${mName(muscleById[m])}</button>`).join(" ");
    $("#modalContent").innerHTML = `
      <div class="modal-head">
        <div class="modal-anim">
          ${frameStackHTML(ex, "modal-frames", true)}
          <p class="hero-anim-cap">${t("animCap")}</p>
        </div>
        <div>
          <h3 id="modalTitle">${esc(exName(ex))}</h3>
          <p class="ex-en">${esc(exSub(ex))} · ${levelName(ex.level)} · ${esc(exF(ex, "equip"))}</p>
          <div class="tag-row">
            <span class="tag part">${partName(ex.part)}</span>
            ${ex.scenes.map(s => `<span class="tag">${sceneName(s)}</span>`).join("")}
          </div>
          <dl class="kv">
            <dt>${t("suggested")}</dt><dd>${esc(exF(ex, "sets"))}${t("restNote")} · 🔥 ${t("kcalPerMin")(kcalPerMin(ex), bodyWeight)}</dd>
            <dt>${t("breathing")}</dt><dd>${esc(exF(ex, "breath"))}</dd>
            <dt>${t("dynamics")}</dt><dd>${esc(exF(ex, "dynamics"))}</dd>
          </dl>
          <div class="ex-actions">
            <button type="button" class="btn primary" id="modalAdd">${t("addToPlan")}</button>
            <button type="button" class="btn" id="modalFav">${favorites.has(ex.id) ? t("favOn") : t("favOff")}</button>
          </div>
        </div>
      </div>
      <div class="detail-block"><h4>${t("howTo")}</h4>
        <ol>${exF(ex, "steps").map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>
      <div class="detail-block"><h4>${t("primaryMuscles")}</h4><div class="chip-row">${muscleTags(ex.primary)}</div></div>
      ${ex.secondary.length ? `<div class="detail-block"><h4>${t("secondaryMuscles")}</h4><div class="chip-row">${muscleTags(ex.secondary)}</div></div>` : ""}
      <div class="detail-block"><h4>${t("mistakes")}</h4><p>${esc(exF(ex, "mistakes"))}</p></div>
      <div class="detail-grid">
        <div><dt>${t("easier")}</dt><dd>${esc(exF(ex, "easier"))}</dd></div>
        <div><dt>${t("harder")}</dt><dd>${esc(exF(ex, "harder"))}</dd></div>
      </div>`;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalAdd").addEventListener("click", () => addToPlan(ex.id));
    $("#modalFav").addEventListener("click", ev => {
      favorites.has(ex.id) ? favorites.delete(ex.id) : favorites.add(ex.id);
      saveFavs(); ev.target.textContent = favorites.has(ex.id) ? t("favOn") : t("favOff");
      renderExercises();
    });
    $$("[data-muscle]", $("#modalContent")).forEach(el => el.addEventListener("click", () => {
      closeModal(); selectMuscle(el.dataset.muscle, true);
    }));
  }
  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }
  $("#modalClose").addEventListener("click", closeModal);
  backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !backdrop.hidden) closeModal(); });

  /* ---------- 人体肌肉图 ---------- */
  const PART_COLORS = { chest: "#ff5a3c", back: "#7c5cff", shoulder: "#ff9f2e", arms: "#e5488c", legs: "#0e9f8a", core: "#2e9bff", full: "#888" };
  // 专业解剖图（OpenStax 图 11.5，CC BY 4.0）：上半正面、下半背面，
  // 标记点坐标为图上肌肉中心（裁剪区内百分比，实测定位）
  const PLATE_PINS = {
    front: [
      ["deltoid", 38, 16], ["pectoralis", 42, 20], ["serratus", 58, 24],
      ["biceps", 61, 24], ["forearm", 64, 32], ["rectus", 50, 29],
      ["obliques", 41, 31], ["hipflexors", 55, 39], ["quads", 42, 51],
      ["calves", 42, 69]
    ],
    back: [
      ["trapezius", 54, 19], ["deltoid", 61, 20], ["triceps", 35, 27],
      ["forearm", 65, 35], ["latissimus", 56, 31], ["erector", 47, 39],
      ["glutes", 43, 44], ["hamstrings", 43, 55], ["calves", 55, 69]
    ]
  };
  let bodySide = "front", selectedMuscle = "pectoralis";
  function renderBody() {
    const plate = $("#bodyPlate");
    plate.classList.toggle("show-back", bodySide === "back");
    $("#bodyPins").innerHTML = PLATE_PINS[bodySide].map(([id, x, y]) => {
      const m = muscleById[id];
      return `<button type="button" class="pin ${id === selectedMuscle ? "selected" : ""}"
        data-muscle="${id}" style="left:${x}%;top:${y}%" aria-label="${mName(m)}" title="${mName(m)}（${mSub(m)}）">
        <span class="pin-dot"></span><span class="pin-label">${mName(m)}</span></button>`;
    }).join("");
    $("#muscleChips").innerHTML = PLATE_PINS[bodySide].map(([id]) => {
      const m = muscleById[id];
      return `<button type="button" class="mchip ${id === selectedMuscle ? "active" : ""}"
        data-muscle="${id}">${mName(m)}</button>`;
    }).join("");
    $$("#bodyPins .pin, #muscleChips .mchip").forEach(el =>
      el.addEventListener("click", () => selectMuscle(el.dataset.muscle, false)));
  }
  $$(".bodymap-tabs .tab").forEach(tab => tab.addEventListener("click", () => {
    bodySide = tab.dataset.side;
    $$(".bodymap-tabs .tab").forEach(t => t.classList.toggle("active", t === tab));
    renderBody();
  }));

  function muscleDetailHTML(m) {
    const related = D.exercises.filter(e => e.primary.includes(m.id));
    return `
      <h3>${mName(m)} <span class="en">${mSub(m)}</span></h3>
      <div class="tag-row" style="margin:8px 0">
        <span class="tag part">${partName(m.part)}</span>
        <span class="tag">${m.side === "front" ? t("frontVisible") : t("backVisible")}</span>
      </div>
      <p>${esc(mF(m, "where"))}</p>
      <dl class="detail-grid">
        <div><dt>${t("origin")}</dt><dd>${esc(mF(m, "origin"))}</dd></div>
        <div><dt>${t("insertion")}</dt><dd>${esc(mF(m, "insertion"))}</dd></div>
        <div><dt>${t("func")}</dt><dd>${esc(mF(m, "func"))}</dd></div>
        <div><dt>${t("trainLabel")}</dt><dd>${esc(mF(m, "train"))}</dd></div>
      </dl>
      <div class="detail-block"><h4>${t("dynamicsLabel")}</h4><p>${esc(mF(m, "dynamics"))}</p></div>
      <div class="detail-block"><h4>${t("feelLabel")}</h4><p>${esc(mF(m, "feel"))}</p></div>
      <div class="detail-block"><h4>${t("careLabel")}</h4><p>${esc(mF(m, "care"))}</p></div>
      <div class="detail-block"><h4>${t("relatedExercises")}（${related.length}）</h4>
        <div class="chip-row">${related.map(e =>
          `<button type="button" class="chip" data-open-ex="${e.id}">${esc(exName(e))}</button>`).join("") || t("none")}</div>
      </div>
      <button type="button" class="btn primary" data-filter-muscle="${m.id}">${t("filterMuscleBtn")(mName(m))}</button>`;
  }
  function renderMuscleDetail() {
    const m = muscleById[selectedMuscle];
    const box = $("#muscleDetail");
    box.innerHTML = muscleDetailHTML(m);
    $$("[data-open-ex]", box).forEach(el => el.addEventListener("click", () => openExercise(el.dataset.openEx)));
    const fb = $("[data-filter-muscle]", box);
    if (fb) fb.addEventListener("click", () => {
      state.scene = "all"; state.part = m.part; state.query = mName(m);
      $("#searchInput").value = mName(m);
      renderFilters(); renderExercises();
      $("#exercises").scrollIntoView({ behavior: "smooth" });
    });
  }
  function selectMuscle(id, scroll) {
    selectedMuscle = id;
    const m = muscleById[id];
    if (m && m.side !== bodySide) {
      bodySide = m.side;
      $$(".bodymap-tabs .tab").forEach(t => t.classList.toggle("active", t.dataset.side === bodySide));
    }
    renderBody();
    renderMuscleDetail();
    if (scroll) $("#bodymap").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- 肌肉详解列表 ---------- */
  function renderMuscles() {
    const list = D.muscles.filter(m => state.musclePart === "all" || m.part === state.musclePart);
    $("#muscleGrid").innerHTML = list.map(m => `
      <article class="card muscle-card" data-muscle-card="${m.id}">
        <h3>${mName(m)} <span class="en" style="color:var(--muted);font-size:14px">${mSub(m)}</span></h3>
        <div class="tag-row" style="margin:8px 0"><span class="tag part">${partName(m.part)}</span></div>
        <p style="margin:0">${esc(mF(m, "where"))}</p>
        <p style="margin:10px 0 0;color:var(--muted)"><strong style="color:var(--accent2)">${t("func")}${isEN() ? ": " : "："}</strong>${esc(mF(m, "func"))}</p>
      </article>`).join("");
    $$("[data-muscle-card]").forEach(el =>
      el.addEventListener("click", () => selectMuscle(el.dataset.muscleCard, true)));
  }

  /* ---------- 热量消耗估算（MET） ---------- */
  const MET = {
    "cat-cow": 2.5, "childs-pose": 2.3, "cobra-stretch": 2.3, "doorway-chest-stretch": 2.3,
    "kneeling-hip-flexor-stretch": 2.3, "pigeon-stretch": 2.3, "seated-hamstring-stretch": 2.3,
    "standing-quad-stretch": 2.3, "cross-body-shoulder-stretch": 2.3, "wall-calf-stretch": 2.3,
    "thoracic-rotations": 2.5, "neck-side-stretch": 2.0,
    "pushup": 3.8, "incline-pushup": 3.5, "db-bench": 5.0, "db-fly": 3.5, "dips": 5.0, "band-fly": 3.5,
    "pullup": 5.0, "lat-pulldown": 5.0, "band-row": 3.8, "db-row": 5.0, "superman": 3.5,
    "db-press": 5.0, "lateral-raise": 3.5, "rear-fly": 3.5, "pike-pushup": 5.0, "face-pull": 3.5,
    "db-curl": 3.5, "hammer-curl": 3.5, "chair-dip": 3.8, "diamond-pushup": 3.8, "overhead-ext": 3.5,
    "squat": 5.0, "lunge": 5.5, "glute-bridge": 3.8, "rdl": 5.0, "bulgarian": 6.0,
    "calf-raise": 3.5, "wall-sit": 4.0, "chair-squat": 4.0,
    "plank": 3.5, "dead-bug": 3.0, "crunch": 3.5, "russian-twist": 4.0, "bird-dog": 3.0,
    "mountain-climber": 8.0, "jumping-jack": 8.0, "burpee": 10.0, "high-knees": 9.0,
    "bear-crawl": 7.0, "kettlebell-swing": 9.8, "farmer-walk": 5.5,
    "bench-press": 5.0, "incline-bench-press": 5.0, "cable-crossover": 3.5, "deadlift": 6.0, "bent-over-row": 5.0, "seated-cable-row": 4.0, "straight-arm-pulldown": 3.5, "overhead-press": 5.0, "arnold-press": 4.0, "cable-lateral-raise": 3.5, "barbell-curl": 3.5, "preacher-curl": 3.5, "close-grip-bench-press": 5.0, "barbell-squat": 6.0, "leg-press": 5.0, "leg-extension": 3.5, "leg-curl": 3.5, "hip-thrust": 5.0, "goblet-squat": 5.0, "hanging-leg-raise": 4.0, "cable-crunch": 3.5, "shrugs": 3.5
  };
  let bodyWeight = +(localStorage.getItem("fa-weight") || 70);
  const kcalPerMin = ex => Math.round((MET[ex.id] || 4) * 3.5 * bodyWeight / 200 * 10) / 10;
  const sessionKcal = (ids, totalMins) => {
    if (!ids.length) return 0;
    const per = totalMins / ids.length;
    return Math.round(ids.reduce((sum, id) => {
      const ex = D.exercises.find(e => e.id === id);
      return sum + (ex ? kcalPerMin(ex) * per : 0);
    }, 0));
  };
  const planKcal = () => Math.round(plan.reduce((sum, p) => {
    const ex = D.exercises.find(e => e.id === p.id);
    if (!ex) return sum;
    const sets = parseSets(ex);
    return sum + kcalPerMin(ex) * sets * 1.5;
  }, 0));

  /* ---------- 跟练模式 ---------- */
  let wo = null; // {idx, set, setsTotal, restTimer, startedAt}
  function parseSets(ex) {
    const s = ex.sets;
    let m = s.match(/(\d+)\s*组/);
    if (m) return +m[1];
    m = s.match(/×\s*(\d+)/);
    if (m) return +m[1];
    if (/每侧/.test(s)) return 2;
    return Math.min(6, Math.max(1, parseInt((s.match(/\d+/) || [3])[0], 10)));
  }
  function woSets(ex) { return parseSets(ex); }
  function startWorkout() {
    if (!plan.length) return;
    wo = { idx: 0, set: 1, startedAt: Date.now(), restTimer: null };
    $("#workoutOverlay").hidden = false;
    document.body.style.overflow = "hidden";
    renderWorkout();
  }
  function endWorkout(finished) {
    if (!wo) return;
    clearInterval(wo.restTimer);
    const mins = Math.max(1, Math.round((Date.now() - wo.startedAt) / 60000));
    if (finished) {
      plan.forEach(p => p.done = true);
      savePlan(); renderPlan();
      const hist = JSON.parse(localStorage.getItem("fa-history") || "[]");
      hist.push({ date: todayStr(), exercises: plan.length, kcal: planKcal(), mins });
      localStorage.setItem("fa-history", JSON.stringify(hist));
      renderRecords();
    }
    wo = null;
    $("#workoutOverlay").hidden = true;
    document.body.style.overflow = "";
    if (finished) flashPlan(t("woDone")(mins, planKcal()));
  }
  function renderWorkout(restLeft) {
    if (!wo) return;
    const ex = D.exercises.find(e => e.id === plan[wo.idx].id);
    const total = woSets(ex);
    const pct = Math.round(((wo.idx + (wo.set - 1) / total) / plan.length) * 100);
    const box = $("#workoutBox");
    if (restLeft !== undefined) {
      const nextEx = wo.set < total ? ex
        : D.exercises.find(e => e.id === (plan[wo.idx + 1] || {}).id);
      box.innerHTML = `
        <div class="wo-progress"><div style="width:${pct}%"></div></div>
        <div class="wo-rest-label">${t("woRest")}</div>
        <div class="wo-rest-time" id="woRestTime">${restLeft}</div>
        <div class="wo-next">${nextEx ? t("woNext") + esc(exName(nextEx)) : ""}</div>
        <div class="wo-actions">
          <button type="button" class="btn" id="woRestPlus">+10s</button>
          <button type="button" class="btn primary" id="woRestSkip">${t("woSkipRest")}</button>
        </div>`;
      $("#woRestSkip").addEventListener("click", () => { clearInterval(wo.restTimer); advanceWorkout(); });
      $("#woRestPlus").addEventListener("click", () => { wo.restLeft += 10; });
      return;
    }
    box.innerHTML = `
      <div class="wo-progress"><div style="width:${pct}%"></div></div>
      <div class="wo-count">${wo.idx + 1} / ${plan.length} · ${t("woSet")(wo.set, total)}</div>
      <div class="wo-anim">${frameStackHTML(ex, "wo-frames", true)}</div>
      <h3 class="wo-name">${esc(exName(ex))}</h3>
      <div class="wo-sets">${esc(exF(ex, "sets"))} · 🔥 ${t("kcalPerMin")(kcalPerMin(ex), bodyWeight)}</div>
      <p class="wo-cue">${esc(exF(ex, "steps")[0] || "")}</p>
      <div class="wo-actions">
        <button type="button" class="btn" id="woPrev" ${wo.idx === 0 && wo.set === 1 ? "disabled" : ""}>${t("woPrev")}</button>
        <button type="button" class="btn primary big" id="woDoneSet">${t("woDoneSet")}</button>
        <button type="button" class="btn" id="woNextBtn">${t("woSkip")}</button>
      </div>`;
    $("#woDoneSet").addEventListener("click", () => {
      const isLast = wo.idx === plan.length - 1 && wo.set === total;
      if (isLast) { endWorkout(true); return; }
      wo.restLeft = 60;
      renderWorkout(wo.restLeft);
      clearInterval(wo.restTimer);
      wo.restTimer = setInterval(() => {
        wo.restLeft--;
        const el = $("#woRestTime");
        if (el) el.textContent = wo.restLeft;
        if (wo.restLeft <= 0) { clearInterval(wo.restTimer); beep(); advanceWorkout(); }
      }, 1000);
    });
    $("#woNextBtn").addEventListener("click", () => {
      if (wo.idx >= plan.length - 1) endWorkout(true);
      else { wo.idx++; wo.set = 1; renderWorkout(); }
    });
    const prev = $("#woPrev");
    if (prev) prev.addEventListener("click", () => {
      if (wo.set > 1) wo.set--;
      else if (wo.idx > 0) { wo.idx--; wo.set = woSets(D.exercises.find(e => e.id === plan[wo.idx].id)); }
      renderWorkout();
    });
  }
  function advanceWorkout() {
    const ex = D.exercises.find(e => e.id === plan[wo.idx].id);
    if (wo.set < woSets(ex)) wo.set++;
    else { wo.idx++; wo.set = 1; }
    if (wo.idx >= plan.length) { endWorkout(true); return; }
    renderWorkout();
  }

  /* ---------- 训练记录 ---------- */
  const todayStr = () => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  function renderRecords() {
    const hist = JSON.parse(localStorage.getItem("fa-history") || "[]");
    const days = new Set(hist.map(h => h.date));
    let streak = 0;
    const cursor = new Date();
    if (!days.has(todayStr())) cursor.setDate(cursor.getDate() - 1);
    while (true) {
      const s = cursor.getFullYear() + "-" + String(cursor.getMonth() + 1).padStart(2, "0") + "-" + String(cursor.getDate()).padStart(2, "0");
      if (!days.has(s)) break;
      streak++; cursor.setDate(cursor.getDate() - 1);
    }
    const weekAgo = Date.now() - 7 * 864e5;
    const weekCount = hist.filter(h => new Date(h.date).getTime() >= weekAgo).length;
    const totalKcal = hist.reduce((s, h) => s + (h.kcal || 0), 0);
    const last7 = [...Array(7)].map((_, i) => {
      const d = new Date(); d.setDate(d.getDate() - (6 - i));
      const s = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      const label = isEN() ? "SMTWTFS"[d.getDay()] : "日一二三四五六"[d.getDay()];
      return `<span class="rec-day ${days.has(s) ? "hit" : ""}" title="${s}">${label}</span>`;
    }).join("");
    $("#recordStats").innerHTML = [
      [streak + " " + t("recDaysUnit"), t("recStreak")],
      [weekCount + " " + t("recTimesUnit"), t("recWeek")],
      [hist.length + " " + t("recTimesUnit"), t("recTotal")],
      [totalKcal + " kcal", t("recKcal")]
    ].map(([v, k]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join("")
      + `<div class="rec-week">${last7}</div>`;
    renderWeightChart();
  }
  function renderWeightChart() {
    const log = JSON.parse(localStorage.getItem("fa-weight-log") || "[]");
    const box = $("#weightChart");
    if (log.length < 2) { box.innerHTML = `<p class="timer-hint">${t("weightHint")}</p>`; return; }
    const pts = log.slice(-30);
    const min = Math.min(...pts.map(p => p.kg)) - 1, max = Math.max(...pts.map(p => p.kg)) + 1;
    const W = 560, H = 140, pad = 28;
    const xy = pts.map((p, i) => [
      pad + i * (W - pad * 2) / (pts.length - 1),
      H - pad - (p.kg - min) / (max - min) * (H - pad * 2)
    ]);
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="weight-svg" role="img">
      <polyline points="${xy.map(p => p.join(",")).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
      ${xy.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="var(--accent)"><title>${pts[i].date} ${pts[i].kg}kg</title></circle>`).join("")}
      <text x="${pad}" y="14" fill="var(--muted)" font-size="12">${max.toFixed(0)}kg</text>
      <text x="${pad}" y="${H - 6}" fill="var(--muted)" font-size="12">${min.toFixed(0)}kg</text>
      <text x="${W - pad}" y="14" text-anchor="end" fill="var(--accent)" font-weight="700" font-size="13">${pts[pts.length - 1].kg}kg</text>
    </svg>`;
  }
  function bindRecords() {
    $("#startWorkoutBtn").addEventListener("click", startWorkout);
    $("#woExit").addEventListener("click", () => endWorkout(false));
    $("#logWeightBtn").addEventListener("click", () => {
      const v = +$("#weightInput").value;
      if (!v || v < 35 || v > 200) return;
      const log = JSON.parse(localStorage.getItem("fa-weight-log") || "[]")
        .filter(p => p.date !== todayStr());
      log.push({ date: todayStr(), kg: v });
      log.sort((a, b) => a.date < b.date ? -1 : 1);
      localStorage.setItem("fa-weight-log", JSON.stringify(log));
      bodyWeight = v;
      localStorage.setItem("fa-weight", v);
      $("#calcWeight").value = v;
      renderRecords(); renderCalc(); renderGoals(); renderPlan(); renderExercises();
    });
  }

  /* ---------- 健康饮食 ---------- */
  let dietGoal = "fatloss";
  const calc = { sex: "male", age: 30, height: 175, activity: 1.55 };
  function nutritionByGoal(id) {
    const base = D.nutrition.byGoal[id];
    const en = isEN() && I.nutrition && I.nutrition.byGoal[id];
    return { ...base, points: en ? en.points : base.points, menu: en ? en.menu : base.menu };
  }
  function renderNutrition() {
    const principles = isEN() && I.nutrition ? I.nutrition.principles : D.nutrition.principles;
    $("#nutritionPrinciples").innerHTML = principles.map(p => `
      <div class="card principle-card"><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div>`).join("");
    $("#dietGoalCards").innerHTML = D.goals.map(g => `
      <button type="button" class="chip ${g.id === dietGoal ? "active" : ""}" data-diet-goal="${g.id}">${g.icon} ${esc(gF(g, "name"))}</button>`).join("");
    $$("#dietGoalCards [data-diet-goal]").forEach(el => el.addEventListener("click", () => {
      dietGoal = el.dataset.dietGoal; renderNutrition();
    }));
    const diet = nutritionByGoal(dietGoal);
    $("#dietDetail").innerHTML = `
      <div class="goal-cols">
        <div>
          <h4>${t("dietPoints")}</h4>
          <ul class="principle-list">${diet.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>${t("sampleMenu")}</h4>
          <ul class="principle-list">${diet.menu.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
        </div>
      </div>`;
    const foods = D.nutrition.foods.map((f, i) => {
      const en = isEN() && I.nutrition && I.nutrition.foods[i];
      return { ...f, name: en ? en.name : f.name, note: en ? en.note : f.note };
    });
    $("#foodTable").innerHTML = `
      <table class="food-table">
        <thead><tr><th>${t("foodName")}</th><th>${t("foodKcal")}</th><th>${t("foodProtein")}</th><th>${t("foodNote")}</th></tr></thead>
        <tbody>${foods.map(f => `<tr><td>${esc(f.name)}</td><td>${f.kcal}</td><td>${f.protein}</td><td>${esc(f.note)}</td></tr>`).join("")}</tbody>
      </table>`;
    renderCalc();
  }
  function renderCalc() {
    const goalSel = $("#calcGoal");
    const gv = goalSel.value || dietGoal;
    goalSel.innerHTML = D.goals.map(g =>
      `<option value="${g.id}">${esc(gF(g, "name"))}</option>`).join("");
    goalSel.value = D.goals.some(g => g.id === gv) ? gv : dietGoal;
    const w = bodyWeight;
    const bmr = Math.round(10 * w + 6.25 * calc.height - 5 * calc.age + (calc.sex === "male" ? 5 : -161));
    const tdee = Math.round(bmr * calc.activity);
    const diet = D.nutrition.byGoal[goalSel.value];
    const target = Math.max(1200, tdee + diet.kcalDelta);
    const protein = Math.round(diet.protein * w);
    const fat = Math.round(target * diet.fatPct / 9);
    const carbs = Math.max(0, Math.round((target - protein * 4 - fat * 9) / 4));
    $("#calcResult").innerHTML = [
      [t("resBMR"), bmr + " kcal"], [t("resTDEE"), tdee + " kcal"],
      [t("resTarget"), target + " kcal" + t("perDay")],
      [t("resProtein"), protein + " " + t("gramUnit") + t("perDay")],
      [t("resFat"), fat + " " + t("gramUnit") + t("perDay")],
      [t("resCarbs"), carbs + " " + t("gramUnit") + t("perDay")]
    ].map(([k, v]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join("");
  }
  function bindCalc() {
    $("#calcWeight").value = bodyWeight;
    $("#calcSex").addEventListener("change", e => { calc.sex = e.target.value; renderCalc(); });
    $("#calcAge").addEventListener("input", e => { calc.age = +e.target.value || 30; renderCalc(); });
    $("#calcHeight").addEventListener("input", e => { calc.height = +e.target.value || 175; renderCalc(); });
    $("#calcWeight").addEventListener("input", e => {
      bodyWeight = Math.min(200, Math.max(35, +e.target.value || 70));
      localStorage.setItem("fa-weight", bodyWeight);
      renderCalc(); renderGoals(); renderPlan(); renderExercises();
    });
    $("#calcActivity").addEventListener("change", e => { calc.activity = +e.target.value; renderCalc(); });
    $("#calcGoal").addEventListener("change", e => { dietGoal = e.target.value; renderNutrition(); });
  }

  /* 一眼看全的动作行：缩略动图 + 名称/组数/目标肌肉/一句话要点 */
  function glanceRowHTML(ex, extra) {
    const muscles = ex.primary.map(id => mName(muscleById[id])).join(isEN() ? ", " : "、");
    const cue = exF(ex, "steps")[0] || "";
    return `<div class="glance-row">
      <div class="glance-thumb" data-open-ex="${ex.id}" title="${t("clickDetail")}">${frameStackHTML(ex, "thumb-frames")}</div>
      <div class="glance-main">
        <div class="glance-head">
          <a href="#" data-open-ex="${ex.id}" class="glance-name">${esc(exName(ex))}</a>
          <span class="glance-sets">${esc(exF(ex, "sets"))}</span>
        </div>
        <div class="glance-meta">${t("targetMuscle")}${isEN() ? ": " : "："}${esc(muscles)} · ${esc(exF(ex, "equip"))} · <span class="glance-kcal">🔥 ${t("kcalPerMin")(kcalPerMin(ex), bodyWeight)}</span></div>
        <div class="glance-cue">${esc(cue)}</div>
      </div>
      ${extra || ""}
    </div>`;
  }
  function bindGlanceRows(root) {
    $$("[data-open-ex]", root).forEach(el => el.addEventListener("click", e => {
      e.preventDefault(); openExercise(el.dataset.openEx);
    }));
  }

  /* ---------- 目标课程 ---------- */
  let selectedGoal = "fatloss", goalDays = 3, goalMins = 40;
  const goalById = id => D.goals.find(g => g.id === id);
  function renderGoals() {
    $("#goalCards").innerHTML = D.goals.map(g => `
      <button type="button" class="goal-card ${g.id === selectedGoal ? "active" : ""}" data-goal="${g.id}">
        <span class="goal-icon">${g.icon}</span>
        <span class="goal-name">${esc(gF(g, "name"))}</span>
        <span class="goal-tag">${esc(gF(g, "tagline"))}</span>
        <span class="goal-count">${t("goalRelated")(D.exercises.filter(e => (e.goals || []).includes(g.id)).length)}</span>
      </button>`).join("");
    $$("#goalCards .goal-card").forEach(el => el.addEventListener("click", () => {
      selectedGoal = el.dataset.goal; renderGoals();
    }));

    const g = goalById(selectedGoal);
    const weekdayNames = isEN() ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      : ["周一", "周二", "周三", "周四", "周五", "周六"];
    const weekdays = { 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5] }[goalDays]
      .map(i => weekdayNames[i]);
    const perSession = goalMins <= 20 ? 4 : 6;
    const course = weekdays.map((day, i) => {
      const si = i % g.sessions.length;
      const s = g.sessions[si];
      return { day, session: s, sessionIndex: si, exercises: s.exercises.slice(0, perSession) };
    });
    const seg = (attr, values, current, label) =>
      `<span class="seg-label">${label}</span>` + values.map(v =>
        `<button type="button" class="seg ${v === current ? "active" : ""}" data-${attr}="${v}">${attr === "days" ? t("daysUnit")(v) : t("minsUnit")(v)}</button>`).join("");

    $("#goalDetail").innerHTML = `
      <div class="goal-head">
        <h3>${g.icon} ${esc(gF(g, "name"))}</h3>
        <p>${esc(gF(g, "desc"))}</p>
      </div>
      <div class="goal-cols">
        <div>
          <h4>${t("goalPrinciples")}</h4>
          <ul class="principle-list">${gF(g, "principles").map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          <p class="goal-caution">⚠ ${esc(gF(g, "caution"))}</p>
        </div>
        <dl class="detail-grid goal-params">
          <div><dt>${t("paramSets")}</dt><dd>${esc(gParam(g, "sets"))}</dd></div>
          <div><dt>${t("paramReps")}</dt><dd>${esc(gParam(g, "reps"))}</dd></div>
          <div><dt>${t("paramRest")}</dt><dd>${esc(gParam(g, "rest"))}</dd></div>
          <div><dt>${t("paramIntensity")}</dt><dd>${esc(gParam(g, "intensity"))}</dd></div>
        </dl>
      </div>
      <div class="course-custom">
        <strong>${t("customize")}</strong>
        ${seg("days", [3, 4, 5], goalDays, t("perWeek"))}
        ${seg("mins", [20, 40, 60], goalMins, t("perSession"))}
        <span class="course-note">${goalMins >= 60 ? t("note60") : goalMins <= 20 ? t("note20") : t("note40")}</span>
      </div>
      <div class="course-grid">
        ${course.map((c, i) => `
          <div class="course-day">
            <div class="course-day-head"><span class="day">${c.day}</span><strong>${esc(sessF(g, c.session, c.sessionIndex, "title"))}</strong></div>
            <div class="course-focus">${esc(sessF(g, c.session, c.sessionIndex, "focus"))} · ${esc(gParam(g, "sets"))} · ${t("paramRest")} ${esc(gParam(g, "rest"))} · <strong class="glance-kcal">🔥 ${t("kcalSession")(sessionKcal(c.exercises, goalMins))}</strong></div>
            <div class="course-exercises">
              ${c.exercises.map(id => glanceRowHTML(D.exercises.find(e => e.id === id))).join("")}
            </div>
            <button type="button" class="btn small" data-add-session="${i}">${t("addSession")}</button>
          </div>`).join("")}
      </div>
      <button type="button" class="btn" id="goalFilterBtn">${t("goalFilterBtn")(esc(gF(g, "name")))}</button>`;

    $$("#goalDetail [data-days]").forEach(el => el.addEventListener("click", () => { goalDays = +el.dataset.days; renderGoals(); }));
    $$("#goalDetail [data-mins]").forEach(el => el.addEventListener("click", () => { goalMins = +el.dataset.mins; renderGoals(); }));
    bindGlanceRows($("#goalDetail"));
    $$("#goalDetail [data-add-session]").forEach(el => el.addEventListener("click", () => {
      const c = course[+el.dataset.addSession];
      plan = c.exercises.map(id => ({ id, done: false }));
      savePlan(); renderPlan();
      $("#planner").scrollIntoView({ behavior: "smooth" });
    }));
    $("#goalFilterBtn").addEventListener("click", () => {
      state.goal = selectedGoal; renderFilters(); renderExercises();
      $("#exercises").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- 今日计划 ---------- */
  function addToPlan(id) {
    if (!plan.some(p => p.id === id)) { plan.push({ id, done: false }); savePlan(); renderPlan(); }
    const ex = D.exercises.find(e => e.id === id);
    $("#planCount").textContent = plan.length ? t("planCount")(plan.length) : "";
    if (ex) flashPlan(exName(ex));
  }
  let flashTimer;
  function flashPlan(name) {
    const el = $("#planEmpty");
    if (plan.length) {
      el.hidden = false;
      el.textContent = t("planAdded")(name);
      clearTimeout(flashTimer);
      flashTimer = setTimeout(renderPlan, 2200);
    }
  }
  function renderPlan() {
    const list = $("#planList");
    $("#planCount").textContent = plan.length
      ? t("planCount")(plan.length) + " · 🔥 " + t("kcalPlanTotal")(planKcal()) : "";
    $("#planEmpty").hidden = plan.length > 0;
    if (!plan.length) $("#planEmpty").textContent = t("planEmpty");
    list.innerHTML = plan.map((p, i) => {
      const ex = D.exercises.find(e => e.id === p.id); if (!ex) return "";
      return `<li class="plan-item ${p.done ? "done" : ""}">
        <input type="checkbox" data-done="${i}" ${p.done ? "checked" : ""} aria-label="done">
        ${glanceRowHTML(ex)}
        <button type="button" class="remove" data-remove="${i}" aria-label="remove">✕</button>
      </li>`;
    }).join("");
    bindGlanceRows(list);
    $$("[data-done]", list).forEach(el => el.addEventListener("change", () => {
      plan[+el.dataset.done].done = el.checked; savePlan(); renderPlan();
    }));
    $$("[data-remove]", list).forEach(el => el.addEventListener("click", () => {
      plan.splice(+el.dataset.remove, 1); savePlan(); renderPlan();
    }));
  }
  $("#clearPlanBtn").addEventListener("click", () => { plan = []; savePlan(); renderPlan(); });

  const planScene = $("#planScene"), planPart = $("#planPart");
  function renderPlanOptions() {
    const sv = planScene.value || "home", pv = planPart.value || "all";
    planScene.innerHTML = D.scenes.map(s => `<option value="${s.id}">${esc(sceneName(s.id))}</option>`).join("");
    planPart.innerHTML = D.parts.map(p => `<option value="${p.id}">${esc(partName(p.id))}</option>`).join("");
    planScene.value = sv; planPart.value = pv;
  }
  $("#genPlanBtn").addEventListener("click", () => {
    const scene = planScene.value, part = planPart.value, mins = +$("#planMinutes").value;
    const count = mins <= 10 ? 4 : mins <= 20 ? 6 : mins <= 35 ? 8 : 10;
    let pool = D.exercises.filter(e =>
      (scene === "all" || e.scenes.includes(scene)) && (part === "all" || e.part === part));
    if (pool.length < count) pool = D.exercises.filter(e => scene === "all" || e.scenes.includes(scene));
    // 优先入门/进阶，随机打散，并尽量覆盖不同主要肌肉
    pool = pool.slice().sort(() => Math.random() - .5)
      .sort((a, b) => a.level - b.level);
    const picked = [], usedMuscles = new Set();
    for (const ex of pool) {
      if (picked.length >= count) break;
      if (ex.primary.some(m => usedMuscles.has(m)) && pool.length > count) continue;
      picked.push(ex); ex.primary.forEach(m => usedMuscles.add(m));
    }
    for (const ex of pool) { if (picked.length >= count) break; if (!picked.includes(ex)) picked.push(ex); }
    plan = picked.map(e => ({ id: e.id, done: false }));
    savePlan(); renderPlan();
    $("#planner").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- 休息计时器 ---------- */
  let timerId = null;
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, .25, .5].forEach(off => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(.18, ctx.currentTime + off);
        g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + off + .2);
        o.start(ctx.currentTime + off); o.stop(ctx.currentTime + off + .22);
      });
    } catch (e) { /* 无音频权限时静默 */ }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  function startTimer(sec) {
    clearInterval(timerId);
    let left = sec;
    const disp = $("#timerDisplay");
    const show = () => disp.textContent =
      String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    show();
    timerId = setInterval(() => {
      left--; show();
      if (left <= 0) { clearInterval(timerId); disp.textContent = t("timerStart"); beep(); }
    }, 1000);
  }
  $$("[data-timer]").forEach(b => b.addEventListener("click", () => startTimer(+b.dataset.timer)));
  $("#timerStop").addEventListener("click", () => {
    clearInterval(timerId); $("#timerDisplay").textContent = "01:00";
  });

  /* ---------- 一周安排 ---------- */
  function renderWeekly() {
    const rows = isEN() && I.weekly.length ? I.weekly : D.weeklySplit;
    $("#weeklyGrid").innerHTML = rows.map(d => `
      <div class="day-card"><div class="day">${esc(d.day)}</div>
      <div class="focus">${esc(d.focus)}</div><div class="note">${esc(d.note)}</div></div>`).join("");
    $("#principlesList").innerHTML = t("principles").map(p => `<li>${p}</li>`).join("");
  }

  /* ---------- 静态文案与语言切换 ---------- */
  function applyStaticI18n() {
    document.documentElement.lang = isEN() ? "en" : "zh-CN";
    document.title = isEN() ? "Move · Fitness Atlas | Goals · Settings · Body Parts · Muscle Guide"
      : "动起来 · 健身图鉴 | 按目标 · 分场景 · 分部位 · 肌肉详解";
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $$("#levelSelect option").forEach(o => {
      o.textContent = o.value === "0" ? t("levelAll") : levelName(+o.value);
    });
    $$("#planMinutes option").forEach(o => { o.textContent = t("minutes")(+o.value); });
    $$("[data-timer]").forEach(b => { b.textContent = t("seconds")(+b.dataset.timer); });
    $("#langZh").classList.toggle("active", !isEN());
    $("#langEn").classList.toggle("active", isEN());
  }
  function renderAll() {
    applyStaticI18n();
    renderHeroStats();
    renderFilters();
    renderGoals();
    renderExercises();
    renderMuscles();
    renderBody();
    renderMuscleDetail();
    renderPlanOptions();
    renderPlan();
    renderNutrition();
    renderRecords();
    renderWeekly();
  }
  function setLang(next) {
    lang = next;
    localStorage.setItem("fa-lang", lang);
    renderAll();
  }
  $("#langZh").addEventListener("click", () => setLang("zh"));
  $("#langEn").addEventListener("click", () => setLang("en"));

  /* ---------- 分享计划链接 ---------- */
  (function loadSharedPlan() {
    const ids = new URLSearchParams(location.search).get("plan");
    if (!ids) return;
    const valid = ids.split(",").filter(id => D.exercises.some(e => e.id === id));
    if (valid.length) {
      plan = valid.map(id => ({ id, done: false }));
      savePlan();
    }
  })();
  $("#sharePlanBtn").addEventListener("click", async () => {
    if (!plan.length) return;
    const url = location.origin + location.pathname + "?plan=" +
      plan.map(p => p.id).join(",") + "#planner";
    try { await navigator.clipboard.writeText(url); flashPlan(t("shareCopied")); }
    catch (e) { prompt(t("sharePlan"), url); }
  });
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  /* ---------- 初始化 ---------- */
  bindCalc();
  bindRecords();
  renderAll();
  // 主题切换后重绘人体图配色
  $("#themeBtn").addEventListener("click", renderBody);
})();

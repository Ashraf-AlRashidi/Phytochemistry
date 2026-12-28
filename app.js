/* ==========================================================================
   منصة Phytochemistry (PPC 303) - إعداد البشمهندس أشروووف
   المنطق التفاعلي: الشرح، أطلس الـ 45 Structure مع التكبير، مختبر الفايتو،
   أسئلة الفاينل، التدريب، محاكي الامتحان بالتايمر، البصمجة، وتفاعل أفاتار أشرف
   ========================================================================== */

let finalStudyMode = true;
let normalStudyMode = false;
let structQuizMode = false;

let finalUserAnswers = {};
let finalRevealedComplete = {};
let normalUserAnswers = {};
let revealedStructIds = {};
let completedUnits = {};

let finalQMap = {};
let normalQMap = {};

// حالة مصنف المسارات الحيوية في مختبر الفايتو
let pathwayMode = "vo"; // "vo" | "alk"
let pathwayDeck = [];
let pathwayIdx = 0;
let pathwayCorrect = 0;
let pathwayTotal = 0;
let pathwayAnswered = false;
let pathwayChosen = "";

// حالة محاكي الامتحان بالتايمر
let simActive = false;
let simSubmitted = false;
let simQuestions = [];
let simAnswers = {};
let simTimerInterval = null;
let simSecondsLeft = 0;
let simReviewFilter = "all";

const UNIT_LABELS = {
  vo1: "V.O. 1 - مقدمة واستخلاص وخواص الزيوت الطيارة",
  vo2: "V.O. 2 - الهيدروكربونات التربينية والكحولات",
  vo3: "V.O. 3 - الإسترات، الألدهيدات، الكيتونات، الفينولات، والأكاسيد",
  alk1: "Alk. 1 - أساسيات القلويدات، البروتوقلويدات، والبيريدين",
  alk2: "Alk. 2 - التروبان، الأفيون، الإندول، الإيميدازول، والبيورين",
  carb_glyc: "Carbs & Glyc - الكربوهيدرات والجليكوسيدات"
};

const LETTERS = ["A", "B", "C", "D"];

function notifyAvatar(event, detail) {
  if (window.AshrafAvatar && typeof window.AshrafAvatar.react === "function") {
    window.AshrafAvatar.react(event, detail);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadSavedProgress();
  renderPdfLinks();
  populateUnitSelects();
  renderExplainSection();
  renderStructuresAtlas();
  renderLabColorTests();
  setPathwayMode("vo", true);
  renderLabFlowcharts();
  renderFinalQuestions();
  renderNormalQuestions();
  renderBasmagaTriggers();
  renderBasmagaComparisons();
  renderBasmagaNumbers();
  renderBasmagaTraps();
  applyInitialHash();
  sendVisitorNotification();

  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape") closeStructureLightbox();
  });
});

function applyInitialHash() {
  const h = (window.location && window.location.hash || "").replace("#", "").toLowerCase();
  if (h === "structures") { switchSection("explain", true); switchExplainView("structures", true); }
  else if (h === "lab") { switchSection("explain", true); switchExplainView("lab", true); }
  else if (h === "final") { switchSection("final", true); }
  else if (h === "practice") { switchSection("practice", true); }
  else if (h === "simulator") { switchSection("practice", true); switchPracticeView("simulator", true); }
  else if (h === "basmaga") { switchSection("basmaga", true); }
}

/* ==================== المظهر (النهاري الافتراضي / الليلي الهادئ) ==================== */
function initTheme() {
  const saved = localStorage.getItem("ashraf_phyto_theme_v2");
  applyTheme(saved === "dark", true);
}

function toggleTheme() {
  const isDark = !document.body.classList.contains("dark-mode");
  localStorage.setItem("ashraf_phyto_theme_v2", isDark ? "dark" : "light");
  applyTheme(isDark, false);
}

function applyTheme(isDark, silent) {
  document.body.classList.toggle("dark-mode", isDark);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#111614" : "#F5F7F5");
  if (!silent) notifyAvatar(isDark ? "dark_mode" : "light_mode");
}

/* ==================== التنقل بين الأقسام الرئيسية والفرعية ==================== */
function switchSection(secId, silent) {
  document.querySelectorAll(".section-view").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(`sec-${secId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".tab-btn, .mnav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sec === secId);
  });

  if (!silent) {
    if (secId === "final") notifyAvatar("section_final");
    else if (secId === "basmaga") notifyAvatar("section_basmaga");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchExplainView(view, silent) {
  const isLec = view === "lectures";
  const isStr = view === "structures";
  const isLab = view === "lab";

  document.getElementById("explainLecturesPane").classList.toggle("active", isLec);
  document.getElementById("explainStructuresPane").classList.toggle("active", isStr);
  document.getElementById("explainLabPane").classList.toggle("active", isLab);

  document.getElementById("explainTabLectures").classList.toggle("active", isLec);
  document.getElementById("explainTabStructures").classList.toggle("active", isStr);
  document.getElementById("explainTabLab").classList.toggle("active", isLab);

  if (!silent) {
    if (isStr) notifyAvatar("open_structures");
    else if (isLab) notifyAvatar("open_lab");
  }
}

function switchLabTab(tabId) {
  document.querySelectorAll(".lab-panel").forEach(p => p.classList.remove("active"));
  const panel = document.getElementById(`lab-${tabId}`);
  if (panel) panel.classList.add("active");

  document.querySelectorAll(".ltab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.ltab === tabId);
  });
}

function switchPracticeView(view, silent) {
  const isBank = view === "bank";
  document.getElementById("practiceBankPane").classList.toggle("active", isBank);
  document.getElementById("practiceSimPane").classList.toggle("active", !isBank);
  document.getElementById("practiceTabBank").classList.toggle("active", isBank);
  document.getElementById("practiceTabSim").classList.toggle("active", !isBank);
  if (!silent && !isBank) notifyAvatar("section_sim");
}

function switchBasmagaTab(tabId) {
  document.querySelectorAll(".basmaga-panel").forEach(p => p.classList.remove("active"));
  const panel = document.getElementById(`basmaga-${tabId}`);
  if (panel) panel.classList.add("active");

  document.querySelectorAll(".btab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.btab === tabId);
  });
}

/* ==================== نافذة تكبير الـ Structure (Lightbox) ==================== */
function openStructureLightbox(imgSrc, caption) {
  const modal = document.getElementById("structLightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (!modal || !img) return;
  img.src = imgSrc;
  if (cap) cap.textContent = caption || "Chemical Structure";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeStructureLightbox() {
  const modal = document.getElementById("structLightbox");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

/* ==================== تقدم المذاكرة وملفات PDF ==================== */
function loadSavedProgress() {
  try {
    const raw = localStorage.getItem("ashraf_phyto_done_units_v1");
    if (raw) completedUnits = JSON.parse(raw) || {};
  } catch (_) {
    completedUnits = {};
  }
  updateStudyProgressBar();
}

function toggleUnitDone(unitId) {
  completedUnits[unitId] = !completedUnits[unitId];
  try {
    localStorage.setItem("ashraf_phyto_done_units_v1", JSON.stringify(completedUnits));
  } catch (_) {}
  updateStudyProgressBar();
  const btn = document.getElementById(`done-btn-${unitId}`);
  if (btn) {
    const done = !!completedUnits[unitId];
    btn.classList.toggle("is-done", done);
    btn.textContent = done ? "تمت المراجعة" : "تحديد كمُراجَع";
    if (done) notifyAvatar("unit_done");
  }
}

function updateStudyProgressBar() {
  const total = COURSE_DATA.units.length;
  const doneCount = COURSE_DATA.units.filter(u => completedUnits[u.id]).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const txt = document.getElementById("studyProgressText");
  const fill = document.getElementById("studyProgressFill");
  if (txt) txt.textContent = `تمت مراجعة ${doneCount} من ${total} وحدات (${pct}%)`;
  if (fill) fill.style.width = `${pct}%`;
}

function togglePdfDrawer() {
  const el = document.getElementById("pdfDrawer");
  if (!el) return;
  el.style.display = el.style.display === "none" ? "block" : "none";
}

function renderPdfLinks() {
  const box = document.getElementById("pdfLinksList");
  if (!box) return;
  box.innerHTML = COURSE_DATA.meta.pdfs
    .map(p => `<a class="pdf-link" href="${encodeURI(p.file)}" target="_blank" rel="noopener">${escapeHtml(p.title)}</a>`)
    .join("");
}

function populateUnitSelects() {
  const explainSel = document.getElementById("explainUnitSelect");
  const finalSel = document.getElementById("finalUnitSelect");
  const normalSel = document.getElementById("normalUnitSelect");

  COURSE_DATA.units.forEach(u => {
    if (explainSel) {
      const opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = `${u.code} - ${u.title}`;
      explainSel.appendChild(opt);
    }

    const fCount = FINAL_QUESTIONS.filter(q => q.unit === u.id).length;
    if (finalSel) {
      const opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = `${u.code} (${fCount} سؤال)`;
      finalSel.appendChild(opt);
    }

    const nCount = NORMAL_QUESTIONS.filter(q => q.unit === u.id).length;
    if (normalSel) {
      const opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = `${u.code} (${nCount} سؤال)`;
      normalSel.appendChild(opt);
    }
  });

  const finalBadge = document.getElementById("finalTotalBadge");
  if (finalBadge) finalBadge.textContent = `${FINAL_QUESTIONS.length} سؤال`;

  const pracTab = document.getElementById("practiceTabBank");
  if (pracTab) pracTab.textContent = `بنك التدريب (${NORMAL_QUESTIONS.length} سؤال)`;
}

/* ==================== 1A. قسم الشرح ==================== */
function renderExplainSection() {
  const container = document.getElementById("explainContainer");
  if (!container) return;

  const sel = document.getElementById("explainUnitSelect")?.value || "all";
  const q = (document.getElementById("explainSearchInput")?.value || "").trim().toLowerCase();

  let list = COURSE_DATA.units;
  if (sel === "vo_all") list = list.filter(u => u.group === "vo");
  else if (sel === "alk_all") list = list.filter(u => u.group === "alk");
  else if (sel !== "all") list = list.filter(u => u.id === sel);

  if (q) {
    list = list.filter(u => JSON.stringify(u).toLowerCase().includes(q));
  }

  if (!list.length) {
    container.innerHTML = `<div class="empty-box">لا توجد نتائج مطابقة للبحث داخل الشرح.</div>`;
    return;
  }

  container.innerHTML = list.map(u => {
    const done = !!completedUnits[u.id];
    const blocksHtml = u.blocks.map(b => {
      let inner = `<div class="block-heading">${b.heading}</div>`;

      if (b.bullets && b.bullets.length) {
        inner += `<ul class="bullet-list">${b.bullets.map(item => `<li>${item}</li>`).join("")}</ul>`;
      }

      if (b.subBlocks && b.subBlocks.length) {
        inner += b.subBlocks.map(sb => `
          <div class="sub-block">
            <div class="sub-block-title">${sb.subTitle}</div>
            <ul class="bullet-list">${sb.bullets.map(item => `<li>${item}</li>`).join("")}</ul>
          </div>
        `).join("");
      }

      if (b.table) inner += renderTableHtml(b.table);
      if (b.note) inner += `<div class="note-box">${b.note}</div>`;

      return `<div class="summary-block">${inner}</div>`;
    }).join("");

    return `
      <article class="lecture-card">
        <div class="lecture-head">
          <div class="lecture-head-main">
            <div class="lecture-meta-row">
              <span class="unit-code-badge">${escapeHtml(u.code)}</span>
              <span class="doctor-badge">${escapeHtml(u.doctor)}</span>
            </div>
            <h2 class="lecture-title">${escapeHtml(u.title)}</h2>
            <div class="lecture-sub">${escapeHtml(u.subtitle)}</div>
          </div>
          <button
            id="done-btn-${u.id}"
            class="done-toggle-btn ${done ? "is-done" : ""}"
            type="button"
            onclick="toggleUnitDone('${u.id}')"
          >${done ? "تمت المراجعة" : "تحديد كمُراجَع"}</button>
        </div>
        ${blocksHtml}
      </article>
    `;
  }).join("");
}

function renderTableHtml(tbl) {
  const ths = tbl.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
  const trs = tbl.rows
    .map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
    .join("");
  return `<div class="table-wrap"><table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

/* ==================== 1B. أطلس الـ 45 Structure ==================== */
function toggleStructureQuizMode() {
  structQuizMode = !structQuizMode;
  revealedStructIds = {};
  const btn = document.getElementById("structQuizModeBtn");
  if (btn) {
    btn.textContent = structQuizMode
      ? "إلغاء وضع التسميع (إظهار كل الأسماء)"
      : "تفعيل وضع تسميع الـ Structures (إخفاء الأسماء)";
  }
  if (structQuizMode) notifyAvatar("structure_quiz_on");
  renderStructuresAtlas();
}

function revealAllStructures() {
  COURSE_DATA.structures.forEach(s => { revealedStructIds[s.id] = true; });
  renderStructuresAtlas();
}

function revealSingleStructure(id) {
  revealedStructIds[id] = true;
  const s = COURSE_DATA.structures.find(x => x.id === id);
  const card = document.getElementById(`struct-card-${id}`);
  if (s && card) card.innerHTML = buildStructureCardInner(s);
}

function buildStructureCardInner(s) {
  const isHidden = structQuizMode && !revealedStructIds[s.id];
  const captionArg = escapeJsAttr(isHidden ? "Structure Self-Test" : `${s.name} - ${s.chemClass}`);

  let detailsHtml = "";
  if (isHidden) {
    detailsHtml = `
      <div class="struct-hidden-box">
        <div class="struct-hidden-hint">حاول تتعرف على الاسم، المجموعة، الاستخدام، والاختبار من الرسمة فقط</div>
        <button class="btn-primary btn-sm" type="button" onclick="revealSingleStructure('${s.id}')">
          إظهار الاسم والتفاصيل
        </button>
      </div>
    `;
  } else {
    const rows = [
      ["Class", s.chemClass],
      ["Pathway", s.pathway],
      ["Source", s.source],
      ["Properties", s.props],
      ["Uses", s.uses],
      ["Tests / Assay", s.tests],
      ["Reactions / Notes", s.reactions]
    ].filter(([, val]) => val && val !== "-");

    detailsHtml = `
      <div class="struct-name">${escapeHtml(s.name)}</div>
      <div class="struct-meta-list">
        ${rows.map(([k, v]) => `<div class="struct-row"><strong>${k}:</strong> ${escapeHtml(v)}</div>`).join("")}
      </div>
    `;
  }

  return `
    <div class="struct-top">
      <span class="struct-group-tag">${escapeHtml(s.groupLabel)}</span>
      <span class="struct-ref">${escapeHtml(s.ref)}</span>
    </div>
    <div class="struct-img-box" onclick="openStructureLightbox('${s.img}', '${captionArg}')">
      <img src="${s.img}" alt="${isHidden ? "Chemical structure" : escapeHtml(s.name)}" loading="lazy" />
      <span class="zoom-hint">تكبير</span>
    </div>
    ${detailsHtml}
  `;
}

function renderStructuresAtlas() {
  const grid = document.getElementById("structuresGrid");
  if (!grid) return;

  const grp = document.getElementById("structGroupSelect")?.value || "all";
  const q = (document.getElementById("structSearchInput")?.value || "").trim().toLowerCase();

  let list = COURSE_DATA.structures;
  if (grp !== "all") list = list.filter(s => s.group === grp);
  if (q) {
    list = list.filter(s =>
      `${s.name} ${s.chemClass} ${s.pathway} ${s.source} ${s.props} ${s.uses} ${s.tests} ${s.reactions}`
        .toLowerCase()
        .includes(q)
    );
  }

  const badge = document.getElementById("structCountBadge");
  if (badge) badge.textContent = `${list.length} مركب`;

  if (!list.length) {
    grid.innerHTML = `<div class="empty-box">لا يوجد مركب مطابق للبحث.</div>`;
    return;
  }

  grid.innerHTML = list
    .map(s => `<div class="struct-card" id="struct-card-${s.id}">${buildStructureCardInner(s)}</div>`)
    .join("");
}

/* ==================== 1C. مختبر الفايتو المتخصص (Color Tests, Pathways, Flowcharts) ==================== */
function renderLabColorTests() {
  const grid = document.getElementById("labColorGrid");
  if (!grid || !COURSE_DATA.lab) return;

  const fam = document.getElementById("labColorFilter")?.value || "all";
  const q = (document.getElementById("labColorSearch")?.value || "").trim().toLowerCase();

  const list = COURSE_DATA.lab.colorTests.filter(c => {
    if (fam !== "all" && c.family !== fam) return false;
    if (q && !`${c.reagent} ${c.compound} ${c.resultText} ${c.note}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (!list.length) {
    grid.innerHTML = `<div class="empty-box">لا يوجد اختبار مطابق للبحث.</div>`;
    return;
  }

  grid.innerHTML = list.map(c => `
    <div class="lab-card">
      <div class="color-swatch-bar" style="background: ${c.swatchBg};"></div>
      <div class="lab-reagent">${escapeHtml(c.reagent)}</div>
      <div class="lab-compound">${escapeHtml(c.compound)}</div>
      <div class="lab-result">${escapeHtml(c.resultText)}</div>
      <div class="lab-note">${escapeHtml(c.note)}</div>
    </div>
  `).join("");
}

function setPathwayMode(m, silent) {
  pathwayMode = m;
  pathwayDeck = shuffleArray(COURSE_DATA.lab.pathwayItems.filter(x => x.mode === m));
  pathwayIdx = 0;
  pathwayCorrect = 0;
  pathwayTotal = 0;
  pathwayAnswered = false;
  pathwayChosen = "";

  const voBtn = document.getElementById("pwModeVoBtn");
  const alkBtn = document.getElementById("pwModeAlkBtn");
  if (voBtn && alkBtn) {
    voBtn.className = m === "vo" ? "btn-primary" : "btn-outline";
    alkBtn.className = m === "alk" ? "btn-primary" : "btn-outline";
  }

  renderPathwayCard();
  if (!silent && window.AshrafAvatar && window.AshrafAvatar.say) {
    window.AshrafAvatar.say(
      m === "vo"
        ? "تحدي الزيوت الطيارة: اختار Mevalonic أو Shikimic لكل مركب!"
        : "تحدي أصل القلويدات: حدد الحمض الأميني السلف أو Pseudoalkaloid!",
      3600
    );
  }
}

function answerPathway(choice) {
  if (pathwayAnswered || !pathwayDeck.length) return;
  const item = pathwayDeck[pathwayIdx];
  pathwayAnswered = true;
  pathwayChosen = choice;
  pathwayTotal++;
  const isRight = choice === item.answer;
  if (isRight) {
    pathwayCorrect++;
    notifyAvatar("lab_correct", `مظبوط! ${item.name} -> ${item.answer}`);
  } else {
    notifyAvatar("lab_wrong", `الإجابة الصحيحة لـ ${item.name} هي ${item.answer}`);
  }
  renderPathwayCard();
}

function nextPathwayCard() {
  if (!pathwayDeck.length) return;
  pathwayIdx = (pathwayIdx + 1) % pathwayDeck.length;
  if (pathwayIdx === 0) pathwayDeck = shuffleArray(pathwayDeck);
  pathwayAnswered = false;
  pathwayChosen = "";
  renderPathwayCard();
}

function renderPathwayCard() {
  const box = document.getElementById("pathwayTrainerCard");
  const pill = document.getElementById("pathwayScorePill");
  if (pill) pill.textContent = `النتيجة: ${pathwayCorrect} / ${pathwayTotal}`;
  if (!box || !pathwayDeck.length) return;

  const item = pathwayDeck[pathwayIdx];
  const opts = pathwayMode === "vo"
    ? ["Mevalonic acid", "Shikimic acid"]
    : ["Phenylalanine", "Tryptophan", "Histidine", "Pseudoalkaloid (No AA)"];

  const imgHtml = item.img
    ? `<div class="q-img-wrap" onclick="openStructureLightbox('${item.img}', '${escapeJsAttr(item.name)}')"><img src="${item.img}" alt="${escapeHtml(item.name)}" /><span class="zoom-hint">تكبير</span></div>`
    : "";

  const optsHtml = opts.map(o => {
    let cls = "pw-opt-btn";
    if (pathwayAnswered) {
      if (o === item.answer) cls += " correct";
      else if (o === pathwayChosen) cls += " wrong";
    }
    return `<button class="${cls}" type="button" onclick="answerPathway('${escapeJsAttr(o)}')">${escapeHtml(o)}</button>`;
  }).join("");

  const expHtml = pathwayAnswered
    ? `
      <div class="q-exp"><strong>التفسير:</strong> ${escapeHtml(item.hint)}</div>
      <div style="margin-top:10px;">
        <button class="btn-primary" type="button" onclick="nextPathwayCard()">المركب التالي</button>
      </div>
    `
    : "";

  box.innerHTML = `
    <div class="pathway-box">
      <div class="q-meta">
        <span class="q-num">بطاقة ${pathwayIdx + 1} من ${pathwayDeck.length}</span>
        <span class="q-tag">${pathwayMode === "vo" ? "Volatile Oils Pathway" : "Alkaloid Precursor"}</span>
      </div>
      ${imgHtml}
      <div class="pathway-compound-name">${escapeHtml(item.name)}</div>
      <div class="pathway-options">${optsHtml}</div>
      ${expHtml}
    </div>
  `;
}

function renderLabFlowcharts() {
  const box = document.getElementById("labFlowchartsList");
  if (!box || !COURSE_DATA.lab) return;

  box.innerHTML = COURSE_DATA.lab.flowcharts.map(f => `
    <div class="flow-card">
      <div class="flow-title">${escapeHtml(f.title)}</div>
      <div class="flow-node">${escapeHtml(f.start)}</div>
      <div class="flow-reagent">${escapeHtml(f.reagent)}</div>
      <div class="flow-branches">
        ${f.branches.map(b => `
          <div class="flow-branch">
            <div class="flow-branch-lbl">${escapeHtml(b.label)}</div>
            <div class="flow-branch-txt">${escapeHtml(b.detail)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

/* ==================== 2. قسم أسئلة الفاينل والميدتيرم السابق ==================== */
function toggleFinalStudyMode() {
  finalStudyMode = !finalStudyMode;
  const btn = document.getElementById("finalModeBtn");
  if (btn) {
    btn.textContent = finalStudyMode
      ? "التبديل إلى وضع التدريب التفاعلي"
      : "التبديل إلى وضع المذاكرة (إظهار الإجابات)";
  }
  renderFinalQuestions();
}

function resetFinalAnswers() {
  finalUserAnswers = {};
  finalRevealedComplete = {};
  renderFinalQuestions();
}

function getFilteredFinalQuestions() {
  const unit = document.getElementById("finalUnitSelect")?.value || "all";
  const type = document.getElementById("finalTypeSelect")?.value || "all";
  const q = (document.getElementById("finalSearchInput")?.value || "").trim().toLowerCase();

  return FINAL_QUESTIONS.filter(item => {
    if (unit !== "all" && item.unit !== unit) return false;
    if (type !== "all" && item.type !== type) return false;
    if (q) {
      const hay = `${item.q} ${item.sourceTag || ""} ${(item.options || []).join(" ")} ${item.answerText || ""} ${item.exp || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderFinalQuestions() {
  const container = document.getElementById("finalQuestionsContainer");
  if (!container) return;

  const list = getFilteredFinalQuestions();
  finalQMap = {};
  list.forEach((item, idx) => { finalQMap[item.id] = { item, num: idx + 1 }; });

  updateFinalStats(list);

  if (!list.length) {
    container.innerHTML = `<div class="empty-box">لا توجد أسئلة مطابقة للتصفية الحالية.</div>`;
    return;
  }

  container.innerHTML = list
    .map((item, idx) => `<div class="q-card" id="fq-${item.id}">${buildQuestionCardInner(item, idx + 1, "final")}</div>`)
    .join("");
}

function updateFinalStats(list) {
  const el = document.getElementById("finalStatsLine");
  if (!el) return;
  if (finalStudyMode) {
    el.textContent = `المعروض: ${list.length} سؤال (وضع المذاكرة - الإجابات والتفسيرات ظاهرة)`;
    return;
  }
  const objList = list.filter(x => x.type !== "complete");
  let solved = 0;
  let correct = 0;
  objList.forEach(x => {
    if (finalUserAnswers[x.id] !== undefined) {
      solved++;
      if (finalUserAnswers[x.id] === x.ans) correct++;
    }
  });
  el.textContent = `المعروض: ${list.length} سؤال | تم حل: ${solved} من ${objList.length} (موضوعي) | الإجابات الصحيحة: ${correct}`;
}

function answerFinalQuestion(qId, optIdx) {
  if (finalStudyMode) return;
  finalUserAnswers[qId] = optIdx;
  const entry = finalQMap[qId];
  const card = document.getElementById(`fq-${qId}`);
  if (entry && card) {
    card.innerHTML = buildQuestionCardInner(entry.item, entry.num, "final");
    notifyAvatar(optIdx === entry.item.ans ? "answer_correct" : "answer_wrong");
  }
  updateFinalStats(getFilteredFinalQuestions());
}

function revealCompleteAnswer(qId) {
  finalRevealedComplete[qId] = true;
  const entry = finalQMap[qId];
  const card = document.getElementById(`fq-${qId}`);
  if (entry && card) card.innerHTML = buildQuestionCardInner(entry.item, entry.num, "final");
}

/* ==================== 3. قسم بنك التدريب العادي ==================== */
function toggleNormalStudyMode() {
  normalStudyMode = !normalStudyMode;
  const btn = document.getElementById("normalModeBtn");
  if (btn) {
    btn.textContent = normalStudyMode
      ? "التبديل إلى وضع التدريب التفاعلي"
      : "إظهار كل الإجابات (وضع المذاكرة)";
  }
  renderNormalQuestions();
}

function resetNormalAnswers() {
  normalUserAnswers = {};
  renderNormalQuestions();
}

function getFilteredNormalQuestions() {
  const unit = document.getElementById("normalUnitSelect")?.value || "all";
  const q = (document.getElementById("normalSearchInput")?.value || "").trim().toLowerCase();

  return NORMAL_QUESTIONS.filter(item => {
    if (unit !== "all" && item.unit !== unit) return false;
    if (q) {
      const hay = `${item.q} ${(item.options || []).join(" ")} ${item.exp || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderNormalQuestions() {
  const container = document.getElementById("normalQuestionsContainer");
  if (!container) return;

  const list = getFilteredNormalQuestions();
  normalQMap = {};
  list.forEach((item, idx) => { normalQMap[item.id] = { item, num: idx + 1 }; });

  updateNormalStats(list);

  if (!list.length) {
    container.innerHTML = `<div class="empty-box">لا توجد أسئلة مطابقة للبحث.</div>`;
    return;
  }

  let html = "";
  let lastUnit = null;
  list.forEach((item, idx) => {
    if (item.unit !== lastUnit) {
      lastUnit = item.unit;
      const unitCount = list.filter(x => x.unit === lastUnit).length;
      html += `
        <div class="group-divider">
          <span>${escapeHtml(UNIT_LABELS[lastUnit] || lastUnit)}</span>
          <span>${unitCount} سؤال</span>
        </div>
      `;
    }
    html += `<div class="q-card" id="nq-${item.id}">${buildQuestionCardInner(item, idx + 1, "normal")}</div>`;
  });

  container.innerHTML = html;
}

function updateNormalStats(list) {
  const el = document.getElementById("normalStatsLine");
  if (!el) return;
  if (normalStudyMode) {
    el.textContent = `المعروض: ${list.length} سؤال (وضع المذاكرة - الإجابات ظاهرة)`;
    return;
  }
  let solved = 0;
  let correct = 0;
  list.forEach(x => {
    if (normalUserAnswers[x.id] !== undefined) {
      solved++;
      if (normalUserAnswers[x.id] === x.ans) correct++;
    }
  });
  el.textContent = `المعروض: ${list.length} سؤال | تم حل: ${solved} | الإجابات الصحيحة: ${correct}`;
}

function answerNormalQuestion(qId, optIdx) {
  if (normalStudyMode) return;
  normalUserAnswers[qId] = optIdx;
  const entry = normalQMap[qId];
  const card = document.getElementById(`nq-${qId}`);
  if (entry && card) {
    card.innerHTML = buildQuestionCardInner(entry.item, entry.num, "normal");
    notifyAvatar(optIdx === entry.item.ans ? "answer_correct" : "answer_wrong");
  }
  updateNormalStats(getFilteredNormalQuestions());
}

/* ==================== بناء كارت السؤال المشترك ==================== */
function buildQuestionCardInner(item, num, scope) {
  const studyMode = scope === "final" ? finalStudyMode : normalStudyMode;
  const chosen = scope === "final" ? finalUserAnswers[item.id] : normalUserAnswers[item.id];
  const clickFn = scope === "final" ? "answerFinalQuestion" : "answerNormalQuestion";

  const typeLabelMap = {
    structure: "Structure ID",
    mcq: "MCQ",
    tf: "True / False",
    complete: "Complete"
  };

  const tagText = item.sourceTag || `${UNIT_LABELS[item.unit]?.split(" - ")[0] || item.unit} - ${typeLabelMap[item.type] || ""}`;

  let imgHtml = "";
  if (item.img) {
    imgHtml = `
      <div class="q-img-wrap" onclick="openStructureLightbox('${item.img}', 'سؤال ${num} - Chemical Structure')">
        <img src="${item.img}" alt="Chemical structure question" loading="lazy" />
        <span class="zoom-hint">تكبير</span>
      </div>
    `;
  }

  let bodyHtml = "";
  let showExp = false;

  if (item.type === "complete") {
    const revealed = studyMode || !!finalRevealedComplete[item.id];
    if (revealed) {
      bodyHtml = `<div class="complete-box"><div class="complete-answer">Answer: ${escapeHtml(item.answerText)}</div></div>`;
      showExp = true;
    } else {
      bodyHtml = `
        <div class="complete-box">
          <button class="btn-outline btn-sm" type="button" onclick="revealCompleteAnswer('${item.id}')">
            إظهار الإجابة النموذجية والتفسير
          </button>
        </div>
      `;
    }
  } else {
    const answered = chosen !== undefined;
    showExp = studyMode || answered;

    const optsHtml = item.options
      .map((optText, i) => {
        let cls = "opt-btn";
        if (studyMode) {
          if (i === item.ans) cls += " correct";
        } else if (answered) {
          if (i === item.ans) cls += " correct";
          else if (i === chosen) cls += " wrong";
        }
        return `
          <button class="${cls}" type="button" onclick="${clickFn}('${item.id}', ${i})">
            <span class="opt-letter">${LETTERS[i] || i + 1}.</span>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    bodyHtml = `<div class="q-options">${optsHtml}</div>`;
  }

  const expHtml = showExp && item.exp
    ? `<div class="q-exp"><strong>التفسير:</strong> ${escapeHtml(item.exp)}</div>`
    : "";

  return `
    <div class="q-meta">
      <span class="q-num">سؤال ${num}</span>
      <span class="q-tag">${escapeHtml(tagText)}</span>
    </div>
    ${imgHtml}
    <div class="q-text">${escapeHtml(item.q)}</div>
    ${bodyHtml}
    ${expHtml}
  `;
}

/* ==================== محاكي الامتحان بالتايمر ==================== */
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildAll45StructureDrillQuestions() {
  return shuffleArray(COURSE_DATA.structures).map((s, idx) => {
    const sameGroup = shuffleArray(COURSE_DATA.structures.filter(x => x.id !== s.id && x.group === s.group));
    const others = shuffleArray(COURSE_DATA.structures.filter(x => x.id !== s.id && x.group !== s.group));
    const distractors = [...sameGroup, ...others].slice(0, 3);
    const pool = shuffleArray([s, ...distractors]);
    const ansIdx = pool.findIndex(x => x.id === s.id);

    return {
      id: `sim_s_${s.id}_${idx}`,
      unit: s.group,
      type: "structure",
      sourceTag: `Structure Drill - ${s.groupLabel}`,
      img: s.img,
      q: "Identify the compound shown in this chemical structure:",
      options: pool.map(x => `${x.name} (${x.chemClass})`),
      ans: ansIdx,
      exp: `الإجابة: ${s.name} | المصدر: ${s.source !== "-" ? s.source : "مقرر الفاينال"} | المسار/الفئة: ${s.pathway !== "-" ? s.pathway : s.chemClass} | الاستخدام: ${s.uses !== "-" ? s.uses : s.props}${s.tests !== "-" ? " | الاختبار: " + s.tests : ""}`
    };
  });
}

function startExamSimulator(mode) {
  clearInterval(simTimerInterval);
  simActive = true;
  simSubmitted = false;
  simAnswers = {};
  simReviewFilter = "all";

  const objectivePool = [
    ...FINAL_QUESTIONS.filter(q => q.type !== "complete"),
    ...NORMAL_QUESTIONS
  ];

  let title = "";
  let minutes = 15;

  if (mode === "quick") {
    simQuestions = shuffleArray(objectivePool).slice(0, 20);
    title = "اختبار سريع (20 سؤال)";
    minutes = 15;
  } else if (mode === "final45") {
    simQuestions = shuffleArray(objectivePool).slice(0, 45);
    title = "امتحان فاينال تجريبي (45 سؤال)";
    minutes = 35;
  } else if (mode === "structures45") {
    simQuestions = buildAll45StructureDrillQuestions();
    title = "تحدي الـ 45 Structure كامل";
    minutes = 30;
  } else {
    simQuestions = shuffleArray(objectivePool);
    title = `الامتحان الشامل (${simQuestions.length} سؤال)`;
    minutes = 60;
  }

  simSecondsLeft = minutes * 60;

  document.getElementById("simSetupView").style.display = "none";
  document.getElementById("simActiveView").style.display = "block";
  document.getElementById("simResultBox").style.display = "none";
  document.getElementById("simSubmitBtn").style.display = "inline-block";
  document.getElementById("simTitleText").textContent = title;

  updateSimHud();
  renderSimQuestions();
  updateSimTimerDisplay();

  simTimerInterval = setInterval(() => {
    simSecondsLeft--;
    updateSimTimerDisplay();
    if (simSecondsLeft <= 0) finishExamSimulator();
  }, 1000);

  if (window.AshrafAvatar && window.AshrafAvatar.say) {
    window.AshrafAvatar.say(`بدأت ${title} — ركز يا دكتور وهتقفلها بإذن الله!`, 3600);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateSimTimerDisplay() {
  const el = document.getElementById("simTimerDisplay");
  if (!el) return;
  const mins = Math.max(0, Math.floor(simSecondsLeft / 60));
  const secs = Math.max(0, simSecondsLeft % 60);
  el.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  el.classList.toggle("low-time", simSecondsLeft <= 120);
}

function updateSimHud() {
  const answered = Object.keys(simAnswers).length;
  const el = document.getElementById("simProgressText");
  if (el) el.textContent = `تم حل ${answered} من ${simQuestions.length}`;
}

function selectSimAnswer(qIdx, optIdx) {
  if (simSubmitted) return;
  simAnswers[qIdx] = optIdx;
  updateSimHud();
  const card = document.getElementById(`sim-q-${qIdx}`);
  if (card) card.innerHTML = buildSimCardInner(simQuestions[qIdx], qIdx);
}

function buildSimCardInner(item, idx) {
  const chosen = simAnswers[idx];
  const imgHtml = item.img
    ? `<div class="q-img-wrap" onclick="openStructureLightbox('${item.img}', 'سؤال ${idx + 1} - Structure')"><img src="${item.img}" alt="Structure question" loading="lazy" /><span class="zoom-hint">تكبير</span></div>`
    : "";

  const optsHtml = item.options
    .map((optText, i) => {
      let cls = "opt-btn";
      if (!simSubmitted) {
        if (chosen === i) cls += " selected";
      } else {
        if (i === item.ans) cls += " correct";
        else if (i === chosen) cls += " wrong";
      }
      return `
        <button class="${cls}" type="button" onclick="selectSimAnswer(${idx}, ${i})">
          <span class="opt-letter">${LETTERS[i] || i + 1}.</span>
          <span>${escapeHtml(optText)}</span>
        </button>
      `;
    })
    .join("");

  const expHtml = simSubmitted && item.exp
    ? `<div class="q-exp"><strong>التفسير:</strong> ${escapeHtml(item.exp)}</div>`
    : "";

  return `
    <div class="q-meta">
      <span class="q-num">سؤال ${idx + 1} من ${simQuestions.length}</span>
      <span class="q-tag">${escapeHtml(item.sourceTag || UNIT_LABELS[item.unit]?.split(" - ")[0] || "")}</span>
    </div>
    ${imgHtml}
    <div class="q-text">${escapeHtml(item.q)}</div>
    <div class="q-options">${optsHtml}</div>
    ${expHtml}
  `;
}

function renderSimQuestions() {
  const container = document.getElementById("simQuestionsList");
  if (!container) return;

  const items = simQuestions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q, idx }) => {
      if (!simSubmitted || simReviewFilter === "all") return true;
      return simAnswers[idx] !== q.ans;
    });

  if (!items.length) {
    container.innerHTML = `<div class="empty-box">لا توجد أخطاء - إجاباتك كلها صحيحة بالكامل!</div>`;
    return;
  }

  container.innerHTML = items
    .map(({ q, idx }) => `<div class="q-card" id="sim-q-${idx}">${buildSimCardInner(q, idx)}</div>`)
    .join("");
}

function setSimReviewFilter(mode) {
  simReviewFilter = mode;
  renderSimQuestions();
}

function finishExamSimulator() {
  clearInterval(simTimerInterval);
  simSubmitted = true;
  document.getElementById("simSubmitBtn").style.display = "none";

  let correct = 0;
  simQuestions.forEach((q, idx) => {
    if (simAnswers[idx] === q.ans) correct++;
  });

  const total = simQuestions.length;
  const wrong = total - correct;
  const pct = total ? Math.round((correct / total) * 100) : 0;

  let grade = "تحتاج مراجعة البصمجة ومختبر الألوان مرة أخرى";
  if (pct >= 90) grade = "ممتاز مع مرتبة الشرف (A+) - جاهز لتقفيل الفاينال";
  else if (pct >= 80) grade = "جيد جداً مرتفع (A) - راجع أخطاءك وهتقفلها";
  else if (pct >= 70) grade = "جيد (B) - خطوة كمان وتبقى جاهز 100%";
  else if (pct >= 60) grade = "مقبول (C) - راجع الأخطاء وقسم البصمجة";

  const box = document.getElementById("simResultBox");
  box.style.display = "block";
  box.innerHTML = `
    <div class="result-card">
      <div class="result-score">${correct} / ${total} (${pct}%)</div>
      <div class="result-grade">${grade}</div>
      <div class="result-sub">إجابات صحيحة: ${correct} | أخطاء أو متروكة: ${wrong} | منصة البشمهندس أشروووف</div>
      <div class="btn-row">
        <button class="btn-primary" type="button" onclick="setSimReviewFilter('wrong')">عرض الأخطاء فقط (${wrong})</button>
        <button class="btn-outline" type="button" onclick="setSimReviewFilter('all')">عرض كل الأسئلة (${total})</button>
      </div>
    </div>
  `;

  notifyAvatar("exam_finish", { pct, correct, total });
  renderSimQuestions();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function exitExamSimulator() {
  clearInterval(simTimerInterval);
  simActive = false;
  simSubmitted = false;
  document.getElementById("simActiveView").style.display = "none";
  document.getElementById("simSetupView").style.display = "block";
}

/* ==================== 4. قسم البصمجة ==================== */
function renderBasmagaTriggers() {
  const container = document.getElementById("basmagaTriggersList");
  if (!container) return;

  const grp = document.getElementById("basmagaGroupSelect")?.value || "all";
  const q = (document.getElementById("basmagaSearchInput")?.value || "").trim().toLowerCase();

  const list = COURSE_DATA.basmaga.triggers.filter(t => {
    if (grp !== "all" && t.group !== grp) return false;
    if (q && !`${t.clue} ${t.answer}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (!list.length) {
    container.innerHTML = `<div class="empty-box">لا توجد شفرة مطابقة للبحث.</div>`;
    return;
  }

  container.innerHTML = list
    .map(t => `
      <div class="trigger-card">
        <div class="trigger-clue">If you see: ${escapeHtml(t.clue)}</div>
        <div class="trigger-ans">Choose -> ${escapeHtml(t.answer)}</div>
      </div>
    `)
    .join("");
}

function renderBasmagaComparisons() {
  const container = document.getElementById("basmagaComparisonsList");
  if (!container) return;

  container.innerHTML = COURSE_DATA.basmaga.comparisons
    .map(c => `
      <div class="comp-card">
        <div class="comp-title">${escapeHtml(c.title)}</div>
        ${renderTableHtml({ headers: c.headers, rows: c.rows })}
      </div>
    `)
    .join("");
}

function renderBasmagaNumbers() {
  const container = document.getElementById("basmagaNumbersList");
  if (!container) return;

  container.innerHTML = COURSE_DATA.basmaga.numbers
    .map(n => `
      <div class="num-card">
        <div class="num-val">${escapeHtml(n.value)}</div>
        <div class="num-lbl">${escapeHtml(n.label)}</div>
      </div>
    `)
    .join("");
}

function renderBasmagaTraps() {
  const container = document.getElementById("basmagaTrapsList");
  if (!container) return;

  container.innerHTML = COURSE_DATA.basmaga.traps
    .map(t => `
      <div class="trap-card">
        <div class="trap-stmt">${escapeHtml(t.statement)}</div>
        <span class="trap-badge">${escapeHtml(t.answer)}</span>
        <div class="trap-fix">التصحيح: ${escapeHtml(t.fix)}</div>
      </div>
    `)
    .join("");
}

/* ==================== أدوات مساعدة ==================== */
function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeJsAttr(str) {
  return String(str == null ? "" : str)
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, "&quot;");
}

/* ==================== إشعار دخول الزوار الصامت (ntfy.sh / Webhook) ==================== */
function sendVisitorNotification() {
  try {
    if (window.location && window.location.search && window.location.search.includes("notrack=1")) return;
    const cfg = COURSE_DATA.config?.notifications;
    if (!cfg || !cfg.enabled) return;
    if (cfg.notifyOncePerSession && sessionStorage.getItem("ashraf_phyto_site_visited")) return;

    const ua = navigator.userAgent || "";
    const deviceType = /Mobi|Android|iPhone|iPad/i.test(ua) ? "Mobile" : "Desktop";
    const now = new Date().toLocaleString("ar-EG");
    const screenRes = window.screen ? `${window.screen.width}x${window.screen.height}` : "unknown";
    const msg = `زائر جديد دخل موقع Phytochemistry (PPC 303)\nالجهاز: ${deviceType} (${screenRes})\nالوقت: ${now}`;

    if (cfg.ntfyTopic) {
      fetch(`https://ntfy.sh/${encodeURIComponent(cfg.ntfyTopic)}`, {
        method: "POST",
        keepalive: true,
        headers: {
          "Title": "New Visitor - Phytochemistry PPC303",
          "Priority": "default"
        },
        body: msg
      }).catch(() => {});
    }

    if (cfg.emailWeb3FormsKey) {
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: cfg.emailWeb3FormsKey,
          subject: `زائر جديد في موقع Phytochemistry (${deviceType})`,
          from_name: COURSE_DATA.config.developerName,
          message: msg
        })
      }).catch(() => {});
    }

    if (cfg.emailFormSubmitAddress) {
      fetch(`https://formsubmit.co/ajax/${cfg.emailFormSubmitAddress}`, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `زائر جديد في موقع Phytochemistry (${deviceType})`,
          device: deviceType,
          time: now,
          screen: screenRes
        })
      }).catch(() => {});
    }

    if (cfg.telegramBotToken && cfg.telegramChatId) {
      fetch(`https://api.telegram.org/bot${cfg.telegramBotToken}/sendMessage`, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: cfg.telegramChatId, text: msg })
      }).catch(() => {});
    }

    if (cfg.customWebhookUrl) {
      fetch(cfg.customWebhookUrl, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: msg, deviceType, time: now, screenRes })
      }).catch(() => {});
    }

    sessionStorage.setItem("ashraf_phyto_site_visited", "true");
  } catch (_) {}
}

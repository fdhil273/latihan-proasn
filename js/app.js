/**
 * Orkestrasi Aplikasi Latihan ProASN BKN 2026
 * Menggabungkan Beranda Adaptif, Materi SE BKN 6/2026, Latihan Soal, Simulasi CAT,
 * Kuesioner Tripatha/Talent DNA, serta Tutor & Generator Soal AI (BYOK).
 */

import {
  PROASN_OVERVIEW,
  MANSOSKUL_GUIDE,
  DIGITAL_LITERACY_GUIDE,
  POTENSI_AND_CAREER_GUIDE,
  EXAM_CHECKLIST
} from './data/materials.js';
import {
  QUESTION_BANK,
  CAREER_QUESTIONNAIRE,
  SUBTOPIC_LABELS
} from './data/questions.js';
import {
  buildAiProfileContext,
  filterQuestionsByLevel,
  getAdaptiveQueue,
  getAiQuestions,
  getCareerResult,
  getChecklistState,
  getFontScale,
  getLevelFilter,
  getReadinessSummary,
  recordAnswer,
  resetProgress,
  saveAiQuestions,
  saveCareerResult,
  scoreQuestion,
  setFontScale,
  setLevelFilter,
  toggleChecklistItem
} from './adaptive.js';
import {
  askAiTutor,
  clearAiConfig,
  generateAdaptiveQuestions,
  getAiConfig,
  hasApiKey,
  saveAiConfig,
  testAiConnection
} from './ai.js';
import { createCatSimulator } from './cat-sim.js';

// ============================================================================
// State Aplikasi
// ============================================================================
let activeTab = 'home'; // 'home' | 'materi' | 'latihan' | 'simulasi' | 'kuesioner'
let activeLevelFilter = getLevelFilter();
let fontScale = getFontScale();
let confirmResetArmed = false;

// State Latihan
let practiceTopic = 'adaptif'; // 'adaptif' | 'all' | 'potensi' | 'mansoskul_lv23' | 'mansoskul_lv34' | 'literasi_digital' | 'ai'
let practiceSubtopic = 'all';
let practiceQueue = [];
let practiceIndex = 0;
let practiceAnswers = {}; // { [qId]: selectedIndex }
let aiGenBanner = null; // { type: 'ok' | 'err' | 'loading', message: string }

// State Kuesioner Tripatha & Talent DNA
let careerAnswers = {}; // { [itemId]: optionIndex }
let careerIndex = 0;
let careerViewMode = 'run'; // 'run' | 'result'

// State Tutor AI
let aiChatHistory = [];
let aiActiveQuestion = null;
let aiBusy = false;

const mainEl = document.getElementById('main-content');

function getAllQuestions() {
  return [...QUESTION_BANK, ...getAiQuestions()];
}

function parseTrustedSvg(svgString) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) {
    return null;
  }
  return document.importNode(svgEl, true);
}

// ============================================================================
// Rendering Teks AI Secara Aman (Tanpa innerHTML untuk Output AI)
// ============================================================================
function appendInlineFormattedText(parentEl, text) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parentEl.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      const strong = document.createElement('strong');
      strong.textContent = token.slice(2, -2);
      parentEl.appendChild(strong);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const code = document.createElement('code');
      code.textContent = token.slice(1, -1);
      parentEl.appendChild(code);
    }
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < text.length) {
    parentEl.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderFormattedText(container, rawText) {
  container.textContent = '';
  const lines = String(rawText || '').split(/\r?\n/);
  let currentUl = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      currentUl = null;
      continue;
    }

    const bulletMatch = line.match(/^([-*•]|\d+\.)\s+(.*)$/);
    if (bulletMatch) {
      if (!currentUl) {
        currentUl = document.createElement('ul');
        container.appendChild(currentUl);
      }
      const li = document.createElement('li');
      appendInlineFormattedText(li, bulletMatch[2]);
      currentUl.appendChild(li);
      continue;
    }

    currentUl = null;
    const p = document.createElement('p');
    const cleanHeading = line.replace(/^#{1,4}\s+/, '');
    appendInlineFormattedText(p, cleanHeading);
    container.appendChild(p);
  }
}

// ============================================================================
// Pengaturan Ukuran Huruf, Filter Jenjang & Status AI
// ============================================================================
function applyFontScale() {
  document.documentElement.style.fontSize = `${fontScale}%`;
}

function syncHeaderControls() {
  document.querySelectorAll('.level-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.level === activeLevelFilter);
  });

  const dot = document.getElementById('ai-status-dot');
  if (dot) {
    dot.classList.toggle('is-ready', hasApiKey());
  }

  const modeBadge = document.getElementById('ai-tutor-mode-badge');
  if (modeBadge) {
    const cfg = getAiConfig();
    modeBadge.textContent = cfg.apiKey
      ? `Terhubung: ${cfg.provider.toUpperCase()} (${cfg.model})`
      : 'Mode Asisten Offline (API Key belum diisi)';
  }
}

// ============================================================================
// Simulator CAT
// ============================================================================
const catSimulator = createCatSimulator({
  getAllQuestions,
  getLevelFilter: () => activeLevelFilter,
  onProgressUpdated: () => {
    if (activeTab === 'home') renderActiveTab();
  },
  onAskAiQuestion: (q) => openAiTutorWithQuestion(q),
  onAskAiSummary: (summary) => {
    const prompt = `Saya baru saja menyelesaikan ${summary.title} dengan skor total ${summary.overallPct}% (${summary.answeredCount}/${summary.totalQuestions} terjawab). Tolong analisis hasil saya berdasarkan profil latihan dan berikan 3 fokus belajar paling efektif untuk ujian besok.`;
    openAiTutorWithPrompt(prompt, null);
  },
  onGenerateWeaknessQuestions: () => triggerGenerateAdaptiveQuestions('lemah', true)
});

// ============================================================================
// Generator Soal Adaptif AI
// ============================================================================
async function triggerGenerateAdaptiveQuestions(targetTopic = 'lemah', switchToPracticeAfter = false) {
  if (!hasApiKey()) {
    aiGenBanner = {
      type: 'err',
      message: 'API key AI belum diisi. Buka Pengaturan AI di pojok kanan atas untuk menempelkan API key Bapak/Ibu.'
    };
    renderActiveTab();
    return;
  }

  aiGenBanner = {
    type: 'loading',
    message: 'Sedang membuat 5 soal latihan baru sesuai kelemahan Bapak... Mohon tunggu sebentar.'
  };
  renderActiveTab();

  const profileContext = buildAiProfileContext(getAllQuestions());
  const res = await generateAdaptiveQuestions({
    profileContext,
    targetTopic,
    levelFilter: activeLevelFilter,
    count: 5
  });

  if (!res.ok) {
    aiGenBanner = { type: 'err', message: res.error };
    renderActiveTab();
    return;
  }

  saveAiQuestions(res.questions);
  aiGenBanner = {
    type: 'ok',
    message: `Berhasil membuat ${res.questions.length} soal latihan adaptif baru! Soal baru sudah ditambahkan ke menu Latihan.`
  };

  if (switchToPracticeAfter) {
    practiceTopic = 'ai';
    practiceSubtopic = 'all';
    rebuildPracticeQueue();
    switchTab('latihan');
  } else {
    renderActiveTab();
  }
}

// ============================================================================
// TAB 1: BERANDA (Dashboard Kesiapan, 9-Box, AI Coach, Checklist)
// ============================================================================
function renderHomeTab() {
  const allQuestions = getAllQuestions();
  const summary = getReadinessSummary(allQuestions);
  const checklistState = getChecklistState();

  // 1. Hero Card Kesiapan
  const hero = document.createElement('section');
  hero.className = 'card card-hero';
  hero.innerHTML = `
    <span class="hero-eyebrow">Persiapan Ujian ProASN BKN • Besok Siap!</span>
    <h1 style="font-size:1.35rem; margin-bottom:0.35rem;">Selamat Belajar, Bapak!</h1>
    <p style="margin:0; opacity:0.94;">Aplikasi ini menyesuaikan latihan dengan kelemahan Bapak secara otomatis. Tidak ada nilai gugur — fokus tenang, teliti, dan tuntas.</p>
  `;

  const statGrid = document.createElement('div');
  statGrid.className = 'stat-grid';
  statGrid.innerHTML = `
    <div class="stat-box">
      <p class="stat-label">Kesiapan Latihan</p>
      <p class="stat-value">${summary.hasData ? `${summary.readinessPct}%` : 'Siap Mulai'}</p>
    </div>
    <div class="stat-box">
      <p class="stat-label">Soal Dicoba</p>
      <p class="stat-value">${summary.attemptedCount}/${summary.totalBank}</p>
    </div>
    <div class="stat-box">
      <p class="stat-label">Simulasi CAT</p>
      <p class="stat-value">${summary.catSessionCount} Kali</p>
    </div>
  `;
  hero.appendChild(statGrid);

  const heroBtnRow = document.createElement('div');
  heroBtnRow.className = 'btn-row';
  const startAdaptifBtn = document.createElement('button');
  startAdaptifBtn.type = 'button';
  startAdaptifBtn.className = 'btn-secondary';
  startAdaptifBtn.textContent = '🎯 Mulai Latihan Adaptif';
  startAdaptifBtn.addEventListener('click', () => {
    practiceTopic = 'adaptif';
    practiceSubtopic = 'all';
    rebuildPracticeQueue();
    switchTab('latihan');
  });

  const startCatBtn = document.createElement('button');
  startCatBtn.type = 'button';
  startCatBtn.className = 'btn-secondary';
  startCatBtn.textContent = '🖥️ Coba Simulasi CAT';
  startCatBtn.addEventListener('click', () => switchTab('simulasi'));

  heroBtnRow.append(startAdaptifBtn, startCatBtn);
  hero.appendChild(heroBtnRow);
  mainEl.appendChild(hero);

  // 2. Rekomendasi Langkah Berikut & Kekuatan/Kelemahan
  const recCard = document.createElement('section');
  recCard.className = 'card';
  const recTitle = document.createElement('h2');
  recTitle.className = 'section-title';
  recTitle.textContent = 'Saran Belajar Adaptif Malam Ini';

  const recBox = document.createElement('div');
  recBox.className = 'info-callout';
  const recP = document.createElement('p');
  recP.style.margin = '0';
  recP.textContent = summary.recommendedAction;
  recBox.appendChild(recP);

  const badgeRow = document.createElement('div');
  badgeRow.style.display = 'flex';
  badgeRow.style.flexWrap = 'wrap';
  badgeRow.style.gap = '0.5rem';
  badgeRow.style.marginTop = '0.5rem';

  if (summary.weakestSubtopic) {
    const weakBadge = document.createElement('span');
    weakBadge.className = 'badge badge-red';
    weakBadge.textContent = `Perlu Diperkuat: ${summary.weakestSubtopic.label} (${summary.weakestSubtopic.masteryPct}%)`;
    badgeRow.appendChild(weakBadge);
  }
  if (summary.strongestSubtopic) {
    const strongBadge = document.createElement('span');
    strongBadge.className = 'badge badge-green';
    strongBadge.textContent = `Terkuat: ${summary.strongestSubtopic.label} (${summary.strongestSubtopic.masteryPct}%)`;
    badgeRow.appendChild(strongBadge);
  }

  recCard.append(recTitle, recBox);
  if (badgeRow.children.length > 0) recCard.appendChild(badgeRow);
  mainEl.appendChild(recCard);

  // 3. AI Adaptive Coach Card
  const aiCard = document.createElement('section');
  aiCard.className = 'card';
  const aiTitle = document.createElement('h2');
  aiTitle.className = 'section-title';
  aiTitle.textContent = 'Asisten & Pelatih AI ProASN';
  const aiSub = document.createElement('p');
  aiSub.className = 'card-subtitle';
  aiSub.textContent = hasApiKey()
    ? 'AI siap menganalisis riwayat tes Bapak, menjelaskan soal yang membingungkan, dan membuat soal latihan khusus kelemahan.'
    : 'Saat ini berjalan dalam Mode Asisten Offline. Untuk analisis bebas dan pembuatan soal baru oleh AI, tempel API key di Pengaturan AI.';

  const aiBtnRow = document.createElement('div');
  aiBtnRow.className = 'btn-row';

  const askAnalysisBtn = document.createElement('button');
  askAnalysisBtn.type = 'button';
  askAnalysisBtn.className = 'btn-primary';
  askAnalysisBtn.textContent = '💬 Minta Analisis & Saran AI';
  askAnalysisBtn.addEventListener('click', () => {
    openAiTutorWithPrompt(
      'Tolong analisis profil latihan saya sejauh ini, jelaskan kekuatan dan kelemahan saya, lalu berikan rencana belajar singkat yang tenang untuk malam ini.',
      null
    );
  });

  const genQuestionsBtn = document.createElement('button');
  genQuestionsBtn.type = 'button';
  genQuestionsBtn.className = 'btn-outline';
  genQuestionsBtn.textContent = '✨ Buat 5 Soal Khusus Kelemahan (AI)';
  genQuestionsBtn.addEventListener('click', () => triggerGenerateAdaptiveQuestions('lemah', false));

  aiBtnRow.append(askAnalysisBtn, genQuestionsBtn);
  aiCard.append(aiTitle, aiSub, aiBtnRow);

  if (aiGenBanner) {
    const bannerDiv = document.createElement('div');
    bannerDiv.className = aiGenBanner.type === 'err' ? 'warn-callout' : 'info-callout';
    bannerDiv.style.marginTop = '0.75rem';
    const bp = document.createElement('p');
    bp.style.margin = '0';
    bp.textContent = aiGenBanner.message;
    bannerDiv.appendChild(bp);

    if (aiGenBanner.type === 'ok') {
      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'btn-primary';
      jumpBtn.style.marginTop = '0.55rem';
      jumpBtn.textContent = 'Kerjakan Soal Buatan AI Sekarang →';
      jumpBtn.addEventListener('click', () => {
        practiceTopic = 'ai';
        practiceSubtopic = 'all';
        rebuildPracticeQueue();
        switchTab('latihan');
      });
      bannerDiv.appendChild(jumpBtn);
    }
    aiCard.appendChild(bannerDiv);
  }
  mainEl.appendChild(aiCard);

  // 4. Simulasi 9-Box Talent Matrix
  const boxCard = document.createElement('section');
  boxCard.className = 'card';
  boxCard.innerHTML = `
    <h2 class="section-title">Perkiraan Posisi 9-Box Talent Matrix</h2>
    <p class="card-subtitle">Sumbu Tegak = Capaian Tes Potensi • Sumbu Mendatar = Capaian Mansoskul &amp; Literasi Digital.</p>
  `;

  // Urutan grid dari baris atas (Potensi Tinggi) ke bawah (Potensi Dasar)
  const cells = [
    { box: 6, label: 'Kotak 6', sub: 'Potensi Tinggi' },
    { box: 8, label: 'Kotak 8', sub: 'Kandidat Kuat' },
    { box: 9, label: 'Kotak 9', sub: 'Talenta Unggul', top: true },
    { box: 3, label: 'Kotak 3', sub: 'Potensi Sedang' },
    { box: 5, label: 'Kotak 5', sub: 'Seimbang' },
    { box: 7, label: 'Kotak 7', sub: 'Kompeten' },
    { box: 1, label: 'Kotak 1', sub: 'Perlu Dasar' },
    { box: 2, label: 'Kotak 2', sub: 'Cukup' },
    { box: 4, label: 'Kotak 4', sub: 'Teknis Kuat' }
  ];

  const gridEl = document.createElement('div');
  gridEl.className = 'nine-box-grid';
  cells.forEach((c) => {
    const cell = document.createElement('div');
    cell.className = 'nine-cell';
    if (c.top) cell.classList.add('is-top');
    if (summary.nineBoxNumber === c.box) cell.classList.add('is-active');
    cell.innerHTML = `<span>${c.label}</span><span style="font-weight:500;font-size:0.7rem;">${c.sub}</span>`;
    gridEl.appendChild(cell);
  });

  const boxLabel = document.createElement('p');
  boxLabel.style.fontWeight = '700';
  boxLabel.style.margin = '0.45rem 0 0.25rem';
  boxLabel.textContent = `Posisi Saat Ini: ${summary.nineBoxLabel}`;

  const disclaimer = document.createElement('p');
  disclaimer.className = 'muted-note';
  disclaimer.textContent =
    'Catatan: Ini hanyalah estimasi latihan berdasarkan soal yang Bapak kerjakan di web ini, bukan hasil resmi BKN.';

  boxCard.append(gridEl, boxLabel, disclaimer);
  mainEl.appendChild(boxCard);

  // 5. Penguasaan Per Aspek & Subtopik
  const masteryCard = document.createElement('section');
  masteryCard.className = 'card';
  const mTitle = document.createElement('h2');
  mTitle.className = 'section-title';
  mTitle.textContent = 'Penguasaan per Aspek Ujian';
  masteryCard.appendChild(mTitle);

  Object.values(summary.categories).forEach((cat) => {
    const row = document.createElement('div');
    row.className = 'topic-row';
    const pct = cat.masteryPct;
    const pctText = pct === null ? 'Belum dicoba' : `${pct}%`;
    const fillClass = pct === null ? '' : pct >= 75 ? 'is-good' : pct >= 55 ? 'is-warn' : 'is-weak';

    row.innerHTML = `
      <div class="topic-row-head">
        <span>${cat.label}</span>
        <span>${pctText} (${cat.attemptedQuestions}/${cat.totalQuestions})</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${fillClass}" style="width:${pct ?? 0}%"></div>
      </div>
    `;
    masteryCard.appendChild(row);
  });

  const subDetails = document.createElement('details');
  subDetails.style.marginTop = '0.7rem';
  const subSummary = document.createElement('summary');
  subSummary.style.fontWeight = '700';
  subSummary.style.cursor = 'pointer';
  subSummary.textContent = 'Lihat Rincian per Subtopik (Verbal, Numerik, SJT, Pilar Digital)';
  subDetails.appendChild(subSummary);

  const subList = document.createElement('div');
  subList.style.marginTop = '0.5rem';
  Object.values(summary.subtopics).forEach((sub) => {
    const row = document.createElement('div');
    row.className = 'topic-row';
    const pct = sub.masteryPct;
    const fillClass = pct === null ? '' : pct >= 75 ? 'is-good' : pct >= 55 ? 'is-warn' : 'is-weak';
    row.innerHTML = `
      <div class="topic-row-head">
        <span>${sub.label}</span>
        <span>${pct === null ? 'Belum dicoba' : `${pct}%`}</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${fillClass}" style="width:${pct ?? 0}%"></div>
      </div>
    `;
    subList.appendChild(row);
  });
  subDetails.appendChild(subList);
  masteryCard.appendChild(subDetails);
  mainEl.appendChild(masteryCard);

  // 6. Checklist Persiapan Besok Pagi
  const chkCard = document.createElement('section');
  chkCard.className = 'card';
  const chkDone = EXAM_CHECKLIST.filter((c) => checklistState[c.id]).length;
  const chkTitle = document.createElement('h2');
  chkTitle.className = 'section-title';
  chkTitle.textContent = `Checklist Persiapan Besok Pagi (${chkDone}/${EXAM_CHECKLIST.length})`;

  const chkList = document.createElement('div');
  chkList.className = 'checklist-list';

  EXAM_CHECKLIST.forEach((item) => {
    const checked = Boolean(checklistState[item.id]);
    const wrap = document.createElement('div');
    wrap.className = `checklist-item ${checked ? 'is-checked' : ''}`;

    const label = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = checked;
    cb.addEventListener('change', () => {
      toggleChecklistItem(item.id, cb.checked);
      renderActiveTab();
    });

    const textBox = document.createElement('span');
    const tSpan = document.createElement('span');
    tSpan.className = 'checklist-title';
    tSpan.textContent = item.title;
    const dSpan = document.createElement('span');
    dSpan.className = 'checklist-detail';
    dSpan.textContent = item.detail;
    textBox.append(tSpan, dSpan);

    label.append(cb, textBox);
    wrap.appendChild(label);
    chkList.appendChild(wrap);
  });

  chkCard.append(chkTitle, chkList);
  mainEl.appendChild(chkCard);

  // 7. Reset Progress (2 langkah aman)
  const resetCard = document.createElement('section');
  resetCard.className = 'card';
  const resetRow = document.createElement('div');
  resetRow.className = 'btn-row';
  if (!confirmResetArmed) {
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn-danger-outline';
    resetBtn.textContent = 'Reset Catatan Skor Latihan';
    resetBtn.addEventListener('click', () => {
      confirmResetArmed = true;
      renderActiveTab();
    });
    resetRow.appendChild(resetBtn);
  } else {
    const msg = document.createElement('p');
    msg.style.margin = '0 0 0.5rem';
    msg.style.fontWeight = '700';
    msg.textContent = 'Yakin hapus seluruh riwayat skor & checklist latihan di perangkat ini? (API key AI tetap aman tersimpan)';
    resetCard.appendChild(msg);

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn-secondary';
    cancelBtn.textContent = 'Batal';
    cancelBtn.addEventListener('click', () => {
      confirmResetArmed = false;
      renderActiveTab();
    });

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'btn-danger-outline';
    confirmBtn.textContent = 'Ya, Hapus Progres';
    confirmBtn.addEventListener('click', () => {
      resetProgress();
      practiceAnswers = {};
      careerAnswers = {};
      confirmResetArmed = false;
      rebuildPracticeQueue();
      renderActiveTab();
    });
    resetRow.append(cancelBtn, confirmBtn);
  }
  resetCard.appendChild(resetRow);
  mainEl.appendChild(resetCard);
}

// ============================================================================
// TAB 2: MATERI RINGKAS & PANDUAN RESMI
// ============================================================================
function renderMateriTab() {
  // 1. Overview ProASN 2026
  const d1 = document.createElement('details');
  d1.className = 'materi-details';
  d1.open = true;
  d1.innerHTML = `<summary class="materi-summary">📘 1. Ringkasan Resmi ProASN BKN 2026 (SE BKN 6/2026)</summary>`;
  const b1 = document.createElement('div');
  b1.className = 'materi-body';

  const introP = document.createElement('p');
  introP.textContent = PROASN_OVERVIEW.summary;
  b1.appendChild(introP);

  const factsGrid = document.createElement('div');
  factsGrid.className = 'stat-grid';
  PROASN_OVERVIEW.facts.forEach((f) => {
    const box = document.createElement('div');
    box.className = 'stat-box';
    box.innerHTML = `<p class="stat-label">${f.label}</p><p style="margin:0.15rem 0 0;font-weight:800;font-size:0.92rem;">${f.value}</p>`;
    factsGrid.appendChild(box);
  });
  b1.appendChild(factsGrid);

  PROASN_OVERVIEW.aspects.forEach((asp) => {
    const sc = document.createElement('div');
    sc.className = 'subcard';
    sc.innerHTML = `<h3>${asp.name} <span class="badge badge-blue">${asp.subtests}</span></h3><p style="margin:0;">${asp.detail}</p>`;
    b1.appendChild(sc);
  });

  const rulesBox = document.createElement('div');
  rulesBox.className = 'warn-callout';
  const rulesTitle = document.createElement('p');
  rulesTitle.style.margin = '0 0 0.35rem';
  rulesTitle.innerHTML = '<strong>Aturan Teknis Layar CAT Besok:</strong>';
  const ul = document.createElement('ul');
  ul.style.margin = '0';
  ul.style.paddingLeft = '1.2rem';
  PROASN_OVERVIEW.examRules.forEach((r) => {
    const li = document.createElement('li');
    li.textContent = r;
    ul.appendChild(li);
  });
  rulesBox.append(rulesTitle, ul);
  b1.appendChild(rulesBox);
  d1.appendChild(b1);
  mainEl.appendChild(d1);

  // 2. Mansoskul Guide
  const d2 = document.createElement('details');
  d2.className = 'materi-details';
  d2.innerHTML = `<summary class="materi-summary">🤝 2. Panduan 8 Manajerial + 1 Sosial Kultural (Lv 2–4)</summary>`;
  const b2 = document.createElement('div');
  b2.className = 'materi-body';
  const intro2 = document.createElement('p');
  intro2.textContent = MANSOSKUL_GUIDE.intro;
  b2.appendChild(intro2);

  MANSOSKUL_GUIDE.competencies.forEach((c) => {
    const sc = document.createElement('div');
    sc.className = 'subcard';
    sc.innerHTML = `
      <h3>${c.name}</h3>
      <p style="margin:0 0 0.35rem;"><strong>Pengawas:</strong> ${c.lv23}</p>
      <p style="margin:0 0 0.35rem;"><strong>Administrator:</strong> ${c.lv34}</p>
      <p style="margin:0 0 0.3rem;color:#15803d;"><strong>✓ Kata Kunci Skor 4:</strong> ${c.keywords4}</p>
      <p style="margin:0;color:#b91c1c;"><strong>✕ Jebakan Skor 1:</strong> ${c.trap1}</p>
    `;
    b2.appendChild(sc);
  });
  d2.appendChild(b2);
  mainEl.appendChild(d2);

  // 3. Literasi Digital
  const d3 = document.createElement('details');
  d3.className = 'materi-details';
  d3.innerHTML = `<summary class="materi-summary">💻 3. 4 Pilar Literasi Digital &amp; Netralitas ASN</summary>`;
  const b3 = document.createElement('div');
  b3.className = 'materi-body';
  const intro3 = document.createElement('p');
  intro3.textContent = DIGITAL_LITERACY_GUIDE.intro;
  b3.appendChild(intro3);

  DIGITAL_LITERACY_GUIDE.pillars.forEach((p) => {
    const sc = document.createElement('div');
    sc.className = 'subcard';
    const h3 = document.createElement('h3');
    h3.textContent = p.name;
    const ulP = document.createElement('ul');
    ulP.style.margin = '0';
    ulP.style.paddingLeft = '1.2rem';
    p.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      ulP.appendChild(li);
    });
    sc.append(h3, ulP);
    b3.appendChild(sc);
  });
  d3.appendChild(b3);
  mainEl.appendChild(d3);

  // 4. Potensi, Tripatha Karier & Talent DNA
  const d4 = document.createElement('details');
  d4.className = 'materi-details';
  d4.innerHTML = `<summary class="materi-summary">🧭 4. Trik Tes Potensi, Tripatha Karier &amp; Talent DNA</summary>`;
  const b4 = document.createElement('div');
  b4.className = 'materi-body';

  POTENSI_AND_CAREER_GUIDE.potensiTips.forEach((pt) => {
    const sc = document.createElement('div');
    sc.className = 'subcard';
    sc.innerHTML = `<h3>${pt.subtest}</h3><p style="margin:0;">${pt.tip}</p>`;
    b4.appendChild(sc);
  });

  const cBox = document.createElement('div');
  cBox.className = 'info-callout';
  const cTitle = document.createElement('p');
  cTitle.style.margin = '0 0 0.35rem';
  cTitle.innerHTML = '<strong>Kunci Mengerjakan Tripatha Karier &amp; Talent DNA:</strong>';
  const ulC = document.createElement('ul');
  ulC.style.margin = '0';
  ulC.style.paddingLeft = '1.2rem';
  POTENSI_AND_CAREER_GUIDE.careerTips.forEach((tip) => {
    const li = document.createElement('li');
    li.textContent = tip;
    ulC.appendChild(li);
  });
  cBox.append(cTitle, ulC);
  b4.appendChild(cBox);
  d4.appendChild(b4);
  mainEl.appendChild(d4);
}

// ============================================================================
// TAB 3: LATIHAN ADAPTIF & PILIH TOPIK
// ============================================================================
function rebuildPracticeQueue() {
  const all = getAllQuestions();
  const levelEligible = filterQuestionsByLevel(all, activeLevelFilter);
  practiceAnswers = {};
  practiceIndex = 0;

  if (practiceTopic === 'adaptif') {
    practiceQueue = getAdaptiveQueue(all, activeLevelFilter, 15);
    return;
  }

  let pool = levelEligible;
  if (practiceTopic === 'ai') {
    pool = getAiQuestions();
  } else if (practiceTopic !== 'all') {
    pool = all.filter((q) => q.category === practiceTopic);
  }

  if (practiceSubtopic !== 'all') {
    pool = pool.filter((q) => q.subtopic === practiceSubtopic);
  }

  practiceQueue = pool;
}

function renderLatihanTab() {
  if (practiceQueue.length === 0 && practiceTopic === 'adaptif') {
    rebuildPracticeQueue();
  }

  const aiCount = getAiQuestions().length;

  // Panel pemilih mode & topik
  const filterCard = document.createElement('section');
  filterCard.className = 'card';
  const fTitle = document.createElement('h2');
  fTitle.className = 'section-title';
  fTitle.textContent = 'Mode Belajar & Latihan Soal';

  const topicChoices = [
    { id: 'adaptif', label: '🎯 Mode Adaptif (Kelemahan)' },
    { id: 'all', label: 'Semua Soal' },
    { id: 'potensi', label: 'Tes Potensi' },
    { id: 'mansoskul_lv23', label: 'Mansoskul Lv 2–3' },
    { id: 'mansoskul_lv34', label: 'Mansoskul Lv 3–4' },
    { id: 'literasi_digital', label: 'Literasi Digital' },
    { id: 'ai', label: `✨ Soal Buatan AI (${aiCount})` }
  ];

  const pills = document.createElement('div');
  pills.className = 'filter-pills';
  topicChoices.forEach((tc) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `filter-pill ${practiceTopic === tc.id ? 'is-active' : ''}`;
    b.textContent = tc.label;
    b.addEventListener('click', () => {
      practiceTopic = tc.id;
      practiceSubtopic = 'all';
      rebuildPracticeQueue();
      renderActiveTab();
    });
    pills.appendChild(b);
  });
  filterCard.append(fTitle, pills);

  // Subtopik jika Potensi atau Literasi Digital dipilih
  if (practiceTopic === 'potensi' || practiceTopic === 'literasi_digital') {
    const subOpts =
      practiceTopic === 'potensi'
        ? [
            { id: 'all', label: 'Semua Potensi' },
            { id: 'verbal', label: 'Verbal' },
            { id: 'numerik', label: 'Numerik' },
            { id: 'figural', label: 'Figural Gambar' },
            { id: 'kepribadian', label: 'Kepribadian' }
          ]
        : [
            { id: 'all', label: 'Semua Pilar' },
            { id: 'cakap', label: 'Cakap Digital' },
            { id: 'aman', label: 'Aman Digital' },
            { id: 'budaya', label: 'Budaya Digital' },
            { id: 'etika', label: 'Etika Digital' }
          ];
    const subRow = document.createElement('div');
    subRow.className = 'filter-pills';
    subRow.style.marginTop = '0.55rem';
    subOpts.forEach((so) => {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = `filter-pill ${practiceSubtopic === so.id ? 'is-active' : ''}`;
      sb.textContent = so.label;
      sb.addEventListener('click', () => {
        practiceSubtopic = so.id;
        rebuildPracticeQueue();
        renderActiveTab();
      });
      subRow.appendChild(sb);
    });
    filterCard.appendChild(subRow);
  }

  const toolsRow = document.createElement('div');
  toolsRow.className = 'btn-row';
  toolsRow.style.marginTop = '0.75rem';

  if (practiceTopic === 'adaptif') {
    const reshuffleBtn = document.createElement('button');
    reshuffleBtn.type = 'button';
    reshuffleBtn.className = 'btn-secondary';
    reshuffleBtn.textContent = '↻ Susun Ulang Antrean Adaptif';
    reshuffleBtn.addEventListener('click', () => {
      rebuildPracticeQueue();
      renderActiveTab();
    });
    toolsRow.appendChild(reshuffleBtn);
  }

  const genBtn = document.createElement('button');
  genBtn.type = 'button';
  genBtn.className = 'btn-outline';
  genBtn.textContent = '✨ Buat 5 Soal Adaptif Baru (AI)';
  genBtn.addEventListener('click', () => {
    const target =
      practiceTopic === 'potensi' || practiceTopic === 'literasi_digital' || practiceTopic.startsWith('mansoskul')
        ? practiceTopic
        : 'lemah';
    triggerGenerateAdaptiveQuestions(target, true);
  });
  toolsRow.appendChild(genBtn);
  filterCard.appendChild(toolsRow);

  if (aiGenBanner) {
    const bDiv = document.createElement('div');
    bDiv.className = aiGenBanner.type === 'err' ? 'warn-callout' : 'info-callout';
    bDiv.style.marginTop = '0.7rem';
    bDiv.textContent = aiGenBanner.message;
    filterCard.appendChild(bDiv);
  }

  mainEl.appendChild(filterCard);

  // Jika kosong (misalnya belum ada Soal AI)
  if (practiceQueue.length === 0) {
    const empty = document.createElement('section');
    empty.className = 'card';
    empty.innerHTML = `
      <h3>Belum ada soal di kategori ini</h3>
      <p class="card-subtitle">${practiceTopic === 'ai' ? 'Bapak belum membuat soal khusus dengan AI. Pastikan API key sudah diisi di Pengaturan AI, lalu tekan tombol "Buat 5 Soal Adaptif Baru (AI)" di atas.' : 'Silakan pilih topik lain untuk melanjutkan latihan.'}</p>
    `;
    mainEl.appendChild(empty);
    return;
  }

  if (practiceIndex >= practiceQueue.length) practiceIndex = 0;
  const q = practiceQueue[practiceIndex];
  const selectedIdx = practiceAnswers[q.id];
  const isAnswered = selectedIdx !== undefined && selectedIdx !== null;
  const letters = ['A', 'B', 'C', 'D'];

  const qCard = document.createElement('section');
  qCard.className = 'card';

  const meta = document.createElement('div');
  meta.className = 'question-meta';
  const countBadge = document.createElement('span');
  countBadge.className = 'badge badge-blue';
  countBadge.textContent = `Soal ${practiceIndex + 1} dari ${practiceQueue.length}`;

  const subBadge = document.createElement('span');
  subBadge.className = 'badge';
  subBadge.textContent = `${SUBTOPIC_LABELS[q.subtopic] || q.category} • ${q.levelTag || ''}`;

  meta.append(countBadge, subBadge);
  if (q.isAiGenerated) {
    const aiBadge = document.createElement('span');
    aiBadge.className = 'badge badge-amber';
    aiBadge.textContent = '✨ Soal Baru AI';
    meta.appendChild(aiBadge);
  }

  const qText = document.createElement('p');
  qText.className = 'question-text';
  qText.textContent = q.question;
  qCard.append(meta, qText);

  if (q.svg) {
    const svgNode = parseTrustedSvg(q.svg);
    if (svgNode) {
      const svgBox = document.createElement('div');
      svgBox.className = 'svg-prompt-box';
      svgBox.appendChild(svgNode);
      qCard.appendChild(svgBox);
    }
  }

  // Opsi jawaban
  let bestIdx = q.correctIndex ?? 0;
  if (q.type === 'sjt' && Array.isArray(q.scores)) {
    bestIdx = q.scores.indexOf(Math.max(...q.scores));
  }

  const optList = document.createElement('div');
  optList.className = 'options-list';
  q.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';

    if (isAnswered) {
      btn.disabled = true;
      if (idx === bestIdx) {
        btn.classList.add('is-best');
      } else if (idx === selectedIdx) {
        btn.classList.add(q.type === 'sjt' && q.scores[idx] >= 3 ? 'is-selected' : 'is-wrong');
      }
    }

    const mainSpan = document.createElement('span');
    mainSpan.className = 'option-main';
    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = letters[idx];
    const textSpan = document.createElement('span');
    textSpan.textContent = optText;
    mainSpan.append(letterSpan, textSpan);
    btn.appendChild(mainSpan);

    if (isAnswered && q.type === 'sjt' && Array.isArray(q.scores)) {
      const scoreTag = document.createElement('span');
      scoreTag.className = 'option-score-tag';
      scoreTag.textContent = `Skor ${q.scores[idx]}`;
      btn.appendChild(scoreTag);
    }

    btn.addEventListener('click', () => {
      if (isAnswered) return;
      practiceAnswers[q.id] = idx;
      const scored = scoreQuestion(q, idx);
      recordAnswer(q, idx, scored.pointsEarned, scored.maxPoints);
      renderActiveTab();
    });

    optList.appendChild(btn);
  });
  qCard.appendChild(optList);

  // Umpan balik langsung setelah memilih
  if (isAnswered) {
    const scored = scoreQuestion(q, selectedIdx);
    const fb = document.createElement('div');
    fb.className = 'feedback-box';

    const title = document.createElement('p');
    title.className = 'feedback-title';
    if (q.type === 'sjt') {
      if (scored.pointsEarned === 4) {
        fb.classList.add('is-good');
        title.textContent = '✓ Skor 4/4 — Pilihan Terbaik!';
      } else if (scored.pointsEarned === 3) {
        fb.classList.add('is-mid');
        title.textContent = `Skor 3/4 — Sudah Baik, namun opsi ${letters[bestIdx]} mendapat Skor 4`;
      } else {
        fb.classList.add('is-bad');
        title.textContent = `Skor ${scored.pointsEarned}/4 — Pilihan terbaik adalah ${letters[bestIdx]} (Skor 4)`;
      }
    } else if (scored.isBest) {
      fb.classList.add('is-good');
      title.textContent = '✓ Jawaban Benar!';
    } else {
      fb.classList.add('is-bad');
      title.textContent = `✕ Kurang Tepat — Jawaban yang benar adalah ${letters[bestIdx]}`;
    }

    const exp = document.createElement('p');
    exp.style.margin = '0 0 0.75rem';
    exp.textContent = q.explanation;

    const askAiBtn = document.createElement('button');
    askAiBtn.type = 'button';
    askAiBtn.className = 'btn-ai-cta';
    askAiBtn.textContent = '💬 Bingung? Tanya AI Soal Ini';
    askAiBtn.addEventListener('click', () => openAiTutorWithQuestion(q));

    fb.append(title, exp, askAiBtn);
    qCard.appendChild(fb);
  }

  // Navigasi soal
  const navRow = document.createElement('div');
  navRow.className = 'btn-row';
  navRow.style.marginTop = '1rem';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'btn-secondary';
  prevBtn.textContent = '← Soal Sebelumnya';
  prevBtn.disabled = practiceIndex === 0;
  prevBtn.addEventListener('click', () => {
    if (practiceIndex > 0) {
      practiceIndex -= 1;
      renderActiveTab();
    }
  });

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn-primary';
  const atEnd = practiceIndex === practiceQueue.length - 1;
  nextBtn.textContent = atEnd ? '↻ Buat Sesi Adaptif Baru' : 'Soal Berikutnya →';
  nextBtn.addEventListener('click', () => {
    if (atEnd) {
      if (practiceTopic !== 'adaptif') practiceTopic = 'adaptif';
      rebuildPracticeQueue();
    } else {
      practiceIndex += 1;
    }
    renderActiveTab();
  });

  navRow.append(prevBtn, nextBtn);
  qCard.appendChild(navRow);

  mainEl.appendChild(qCard);
}

// ============================================================================
// TAB 4: SIMULASI CAT
// ============================================================================
function renderSimulasiTab() {
  const host = document.createElement('div');
  mainEl.appendChild(host);
  catSimulator.mount(host);
}

// ============================================================================
// TAB 5: KUESIONER TRIPATHA KARIER & TALENT DNA
// ============================================================================
function calculateCareerSummary(answersMap) {
  const traitTotals = {
    pemimpin: 0,
    analis: 0,
    pelayanan: 0,
    inovator: 0
  };
  const pairSelections = {};

  CAREER_QUESTIONNAIRE.forEach((item) => {
    const idx = answersMap[item.id];
    if (idx === undefined || idx === null) return;
    const chosen = item.options[idx];
    if (!chosen) return;

    if (item.format === 'choice') {
      traitTotals[chosen.trait] = (traitTotals[chosen.trait] || 0) + 2;
      if (item.pairId) {
        if (!pairSelections[item.pairId]) pairSelections[item.pairId] = [];
        pairSelections[item.pairId].push(chosen.trait);
      }
    } else if (item.format === 'likert') {
      traitTotals[item.trait] = (traitTotals[item.trait] || 0) + Number(chosen.weight || 0);
    }
  });

  // Hitung skor konsistensi dari 5 pasang forced-choice
  let matchedPairs = 0;
  let totalPairs = 0;
  Object.values(pairSelections).forEach((traits) => {
    if (traits.length >= 2) {
      totalPairs += 1;
      if (traits[0] === traits[1]) matchedPairs += 1;
    }
  });
  const consistencyPct = totalPairs > 0 ? Math.round((matchedPairs / totalPairs) * 100) : 100;

  const traitNames = {
    pemimpin: 'Pemimpin & Penggerak Organisasi (Jalur Manajerial)',
    analis: 'Analis Kebijakan & Spesialis Teknis (Jalur Fungsional/Keahlian)',
    pelayanan: 'Pelayan Publik Empatik & Pembina SDM',
    inovator: 'Inovator Sistem & Agen Transformasi Digital'
  };

  const sortedTraits = Object.entries(traitTotals)
    .map(([key, score]) => ({ key, name: traitNames[key], score }))
    .sort((a, b) => b.score - a.score);

  return {
    consistencyPct,
    matchedPairs,
    totalPairs,
    dominant: sortedTraits[0],
    secondary: sortedTraits[1],
    breakdown: sortedTraits
  };
}

function renderKuesionerTab() {
  const savedResult = getCareerResult();
  if (savedResult && careerViewMode === 'result' && Object.keys(careerAnswers).length === 0) {
    // Tampilkan hasil tersimpan
  }

  const introCard = document.createElement('section');
  introCard.className = 'card';
  introCard.innerHTML = `
    <span class="badge badge-blue">Simulasi Tripatha Karier &amp; Talent DNA</span>
    <h2 class="section-title" style="margin-top:0.45rem;">Latihan Kuesioner Preferensi &amp; Konsistensi</h2>
    <div class="info-callout">
      <p style="margin:0;"><strong>Penting:</strong> Tidak ada jawaban benar atau salah. Jawab secara <strong>jujur dan konsisten</strong> sesuai gaya kerja asli Bapak sehari-hari, karena sistem ProASN mengukur keselarasan profil dan konsistensi jawaban.</p>
    </div>
  `;
  mainEl.appendChild(introCard);

  if (careerViewMode === 'result' && savedResult) {
    const resCard = document.createElement('section');
    resCard.className = 'card';
    const consBadgeClass = savedResult.consistencyPct >= 80 ? 'badge-green' : savedResult.consistencyPct >= 60 ? 'badge-amber' : 'badge-red';

    resCard.innerHTML = `
      <span class="badge ${consBadgeClass}">Skor Konsistensi: ${savedResult.consistencyPct}% (${savedResult.matchedPairs}/${savedResult.totalPairs} pasangan selaras)</span>
      <h2 class="section-title" style="margin-top:0.55rem;">Kecenderungan Utama: ${savedResult.dominant.name}</h2>
      <p class="card-subtitle">Kecenderungan pendukung: ${savedResult.secondary.name}.</p>
    `;

    const maxPossible = Math.max(...savedResult.breakdown.map((b) => b.score), 1);
    savedResult.breakdown.forEach((b) => {
      const pct = Math.round((b.score / maxPossible) * 100);
      const row = document.createElement('div');
      row.className = 'topic-row';
      row.innerHTML = `
        <div class="topic-row-head">
          <span>${b.name}</span>
          <span>Skor ${b.score}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill is-good" style="width:${pct}%"></div>
        </div>
      `;
      resCard.appendChild(row);
    });

    const tipBox = document.createElement('div');
    tipBox.className = 'subcard';
    tipBox.style.marginTop = '0.75rem';
    tipBox.innerHTML = `
      <h3>Saran Menghadapi 258 Soal Tripatha &amp; Talent DNA Besok:</h3>
      <p style="margin:0;">${
        savedResult.consistencyPct >= 80
          ? 'Konsistensi Bapak sudah sangat baik! Pertahankan pola menjawab jujur sesuai intuisi pertama tanpa terlalu lama ragu.'
          : 'Beberapa pasangan pernyataan dijawab berbeda. Besok, fokuslah memilih respons yang benar-benar menggambarkan kebiasaan kerja Bapak sehari-hari — bukan memilih berdasarkan mana yang terdengar paling "wah".'
      }</p>
    `;
    resCard.appendChild(tipBox);

    const btnRow = document.createElement('div');
    btnRow.className = 'btn-row';
    btnRow.style.marginTop = '0.85rem';

    const askAiBtn = document.createElement('button');
    askAiBtn.type = 'button';
    askAiBtn.className = 'btn-primary';
    askAiBtn.textContent = '💬 Diskusikan Hasil Profil dengan AI';
    askAiBtn.addEventListener('click', () => {
      openAiTutorWithPrompt(
        `Saya baru menyelesaikan latihan Tripatha Karier & Talent DNA dengan kecenderungan utama "${savedResult.dominant.name}", kecenderungan kedua "${savedResult.secondary.name}", dan skor konsistensi ${savedResult.consistencyPct}%. Bagaimana strategi terbaik saat mengerjakan kuesioner ProASN besok?`,
        null
      );
    });

    const redoBtn = document.createElement('button');
    redoBtn.type = 'button';
    redoBtn.className = 'btn-secondary';
    redoBtn.textContent = '↻ Ulangi Kuesioner';
    redoBtn.addEventListener('click', () => {
      careerAnswers = {};
      careerIndex = 0;
      careerViewMode = 'run';
      renderActiveTab();
    });

    btnRow.append(askAiBtn, redoBtn);
    resCard.appendChild(btnRow);
    mainEl.appendChild(resCard);
    return;
  }

  // Mode mengerjakan kuesioner
  const item = CAREER_QUESTIONNAIRE[careerIndex];
  const answeredTotal = Object.keys(careerAnswers).length;

  const qCard = document.createElement('section');
  qCard.className = 'card';
  const meta = document.createElement('div');
  meta.className = 'question-meta';
  meta.innerHTML = `
    <span class="badge badge-blue">Butir ${careerIndex + 1} dari ${CAREER_QUESTIONNAIRE.length}</span>
    <span class="badge">${item.instrument} • Terisi ${answeredTotal}/${CAREER_QUESTIONNAIRE.length}</span>
  `;

  const promptP = document.createElement('p');
  promptP.className = 'question-text';
  promptP.textContent = item.prompt;

  const optList = document.createElement('div');
  optList.className = 'options-list';
  const letters = ['A', 'B', 'C', 'D'];
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `option-btn ${careerAnswers[item.id] === idx ? 'is-selected' : ''}`;
    btn.innerHTML = `<span class="option-main"><span class="option-letter">${letters[idx]}</span><span></span></span>`;
    btn.querySelector('span:last-child').textContent = opt.label;
    btn.addEventListener('click', () => {
      careerAnswers[item.id] = idx;
      if (careerIndex < CAREER_QUESTIONNAIRE.length - 1) {
        careerIndex += 1;
        renderActiveTab();
      } else {
        const result = calculateCareerSummary(careerAnswers);
        saveCareerResult(result);
        careerViewMode = 'result';
        renderActiveTab();
      }
    });
    optList.appendChild(btn);
  });

  const navRow = document.createElement('div');
  navRow.className = 'btn-row';
  navRow.style.marginTop = '1rem';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'btn-secondary';
  prevBtn.textContent = '← Sebelumnya';
  prevBtn.disabled = careerIndex === 0;
  prevBtn.addEventListener('click', () => {
    if (careerIndex > 0) {
      careerIndex -= 1;
      renderActiveTab();
    }
  });

  const nextOrFinish = document.createElement('button');
  nextOrFinish.type = 'button';
  nextOrFinish.className = 'btn-primary';
  const isLast = careerIndex === CAREER_QUESTIONNAIRE.length - 1;
  nextOrFinish.textContent = isLast ? 'Lihat Hasil Profil →' : 'Lewati / Berikutnya →';
  nextOrFinish.addEventListener('click', () => {
    if (isLast) {
      const result = calculateCareerSummary(careerAnswers);
      saveCareerResult(result);
      careerViewMode = 'result';
      renderActiveTab();
    } else {
      careerIndex += 1;
      renderActiveTab();
    }
  });

  navRow.append(prevBtn, nextOrFinish);
  qCard.append(meta, promptP, optList, navRow);
  mainEl.appendChild(qCard);

  if (savedResult && answeredTotal === 0) {
    const prevLinkCard = document.createElement('section');
    prevLinkCard.className = 'card';
    const prevBtnView = document.createElement('button');
    prevBtnView.type = 'button';
    prevBtnView.className = 'btn-outline btn-full';
    prevBtnView.textContent = `Lihat Hasil Profil Terakhir (${savedResult.consistencyPct}% Konsisten)`;
    prevBtnView.addEventListener('click', () => {
      careerViewMode = 'result';
      renderActiveTab();
    });
    prevLinkCard.appendChild(prevBtnView);
    mainEl.appendChild(prevLinkCard);
  }
}

// ============================================================================
// DIALOG TUTOR AI
// ============================================================================
const tutorDialog = document.getElementById('ai-tutor-dialog');
const chatLogEl = document.getElementById('ai-chat-log');
const contextBannerEl = document.getElementById('ai-context-banner');
const chatForm = document.getElementById('ai-chat-form');
const chatInput = document.getElementById('ai-chat-input');
const chatSubmitBtn = document.getElementById('ai-chat-submit');

function renderChatLog() {
  chatLogEl.textContent = '';

  if (aiActiveQuestion) {
    contextBannerEl.hidden = false;
    contextBannerEl.textContent = `Konteks Soal: ${aiActiveQuestion.question.slice(0, 120)}${aiActiveQuestion.question.length > 120 ? '...' : ''}`;
  } else {
    contextBannerEl.hidden = true;
    contextBannerEl.textContent = '';
  }

  if (aiChatHistory.length === 0) {
    const welcome = document.createElement('div');
    welcome.className = 'chat-bubble is-ai';
    renderFormattedText(
      welcome,
      'Halo Bapak! Saya **Asisten Belajar ProASN**. Silakan ketik pertanyaan di bawah atau ketuk salah satu tombol cepat agar saya jelaskan secara sederhana.'
    );
    chatLogEl.appendChild(welcome);
  } else {
    aiChatHistory.forEach((msg) => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${msg.role === 'user' ? 'is-user' : 'is-ai'}`;
      if (msg.role === 'user') {
        bubble.textContent = msg.content;
      } else {
        renderFormattedText(bubble, msg.content);
      }
      chatLogEl.appendChild(bubble);
    });
  }

  if (aiBusy) {
    const loadingBubble = document.createElement('div');
    loadingBubble.className = 'chat-bubble is-ai';
    loadingBubble.textContent = 'Sedang menyiapkan penjelasan untuk Bapak...';
    chatLogEl.appendChild(loadingBubble);
  }

  chatLogEl.scrollTop = chatLogEl.scrollHeight;
}

async function sendChatMessage(text) {
  const clean = String(text || '').trim();
  if (!clean || aiBusy) return;

  aiChatHistory.push({ role: 'user', content: clean });
  aiBusy = true;
  chatSubmitBtn.disabled = true;
  renderChatLog();

  const profileContext = buildAiProfileContext(getAllQuestions());
  const reply = await askAiTutor({
    message: clean,
    history: aiChatHistory.slice(0, -1),
    activeQuestion: aiActiveQuestion,
    profileContext
  });

  aiBusy = false;
  chatSubmitBtn.disabled = false;

  if (reply.ok) {
    aiChatHistory.push({ role: 'assistant', content: reply.text });
  } else {
    aiChatHistory.push({ role: 'assistant', content: `⚠️ ${reply.error}` });
  }
  renderChatLog();
}

function openAiTutorWithQuestion(question) {
  aiActiveQuestion = question;
  syncHeaderControls();
  renderChatLog();
  if (!tutorDialog.open) tutorDialog.showModal();
}

function openAiTutorWithPrompt(promptText, question = null) {
  aiActiveQuestion = question;
  syncHeaderControls();
  renderChatLog();
  if (!tutorDialog.open) tutorDialog.showModal();
  sendChatMessage(promptText);
}

// IME-safe Enter-to-submit (modern-web-guidance: ime-safe-enter-submit)
chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    if (event.isComposing || event.keyCode === 229) {
      return;
    }
    chatForm.requestSubmit();
  }
});

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = chatInput.value;
  if (!value.trim()) return;
  chatInput.value = '';
  sendChatMessage(value);
});

document.querySelectorAll('.quick-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const prompt = chip.dataset.prompt;
    if (prompt) sendChatMessage(prompt);
  });
});

// ============================================================================
// DIALOG PENGATURAN AI (BYOK)
// ============================================================================
const settingsDialog = document.getElementById('ai-settings-dialog');
const settingsForm = document.getElementById('ai-settings-form');
const providerSelect = document.getElementById('ai-provider-select');
const baseUrlGroup = document.getElementById('ai-baseurl-group');
const baseUrlInput = document.getElementById('ai-baseurl-input');
const modelInput = document.getElementById('ai-model-input');
const keyInput = document.getElementById('ai-key-input');
const toggleKeyVisBtn = document.getElementById('toggle-key-vis-btn');
const testBtn = document.getElementById('ai-test-btn');
const clearBtn = document.getElementById('ai-clear-btn');
const testFeedbackEl = document.getElementById('ai-test-feedback');

function syncProviderFields(provider, preserveModel = true) {
  baseUrlGroup.hidden = provider !== 'custom';
  if (!preserveModel) {
    if (provider === 'gemini') modelInput.value = 'gemini-2.5-flash';
    else if (provider === 'openai') modelInput.value = 'gpt-4o-mini';
    else if (provider === 'custom') {
      if (!baseUrlInput.value) baseUrlInput.value = 'https://api.groq.com/openai/v1';
      modelInput.value = 'llama-3.3-70b-versatile';
    }
  }
}

function showTestFeedback(ok, msg) {
  testFeedbackEl.hidden = false;
  testFeedbackEl.className = `test-feedback ${ok ? 'is-ok' : 'is-err'}`;
  testFeedbackEl.textContent = msg;
}

function openAiSettingsDialog() {
  const cfg = getAiConfig();
  providerSelect.value = cfg.provider;
  baseUrlInput.value = cfg.baseUrl;
  modelInput.value = cfg.model;
  keyInput.value = cfg.apiKey;
  keyInput.type = 'password';
  toggleKeyVisBtn.textContent = 'Lihat';
  testFeedbackEl.hidden = true;
  syncProviderFields(cfg.provider, true);
  settingsDialog.showModal();
}

providerSelect.addEventListener('change', () => {
  syncProviderFields(providerSelect.value, false);
});

document.querySelectorAll('[data-preset-url]').forEach((btn) => {
  btn.addEventListener('click', () => {
    baseUrlInput.value = btn.dataset.presetUrl || '';
    modelInput.value = btn.dataset.presetModel || '';
  });
});

toggleKeyVisBtn.addEventListener('click', () => {
  const showing = keyInput.type === 'text';
  keyInput.type = showing ? 'password' : 'text';
  toggleKeyVisBtn.textContent = showing ? 'Lihat' : 'Sembunyikan';
});

testBtn.addEventListener('click', async () => {
  testBtn.disabled = true;
  showTestFeedback(true, 'Sedang menguji koneksi ke penyedia AI...');
  const res = await testAiConnection({
    provider: providerSelect.value,
    baseUrl: baseUrlInput.value,
    model: modelInput.value,
    apiKey: keyInput.value
  });
  testBtn.disabled = false;
  showTestFeedback(res.ok, res.message);
});

clearBtn.addEventListener('click', () => {
  clearAiConfig();
  keyInput.value = '';
  syncHeaderControls();
  showTestFeedback(true, 'API key telah dihapus dari perangkat ini. Aplikasi berjalan dalam Mode Offline.');
  if (activeTab === 'home') renderActiveTab();
});

settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  saveAiConfig({
    provider: providerSelect.value,
    baseUrl: baseUrlInput.value,
    model: modelInput.value,
    apiKey: keyInput.value
  });
  syncHeaderControls();
  settingsDialog.close('saved');
  if (activeTab === 'home') renderActiveTab();
});

// ============================================================================
// DIALOG ACCESSIBILITY & SAFARI LIGHT-DISMISS FALLBACK
// ============================================================================
[tutorDialog, settingsDialog].forEach((dlg) => {
  dlg?.addEventListener('close', () => {
    dlg.returnValue = '';
  });
});

if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// ============================================================================
// NAVIGASI & EVENT HEADER
// ============================================================================
function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabId);
  });
  renderActiveTab();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderActiveTab() {
  mainEl.textContent = '';
  syncHeaderControls();

  if (aiGenBanner && activeTab !== 'home' && activeTab !== 'latihan') {
    const globalBanner = document.createElement('section');
    globalBanner.className = 'card';
    const bDiv = document.createElement('div');
    bDiv.className = aiGenBanner.type === 'err' ? 'warn-callout' : 'info-callout';
    bDiv.style.margin = '0';
    bDiv.textContent = aiGenBanner.message;
    globalBanner.appendChild(bDiv);
    mainEl.appendChild(globalBanner);
  }

  if (activeTab === 'home') renderHomeTab();
  else if (activeTab === 'materi') renderMateriTab();
  else if (activeTab === 'latihan') renderLatihanTab();
  else if (activeTab === 'simulasi') renderSimulasiTab();
  else if (activeTab === 'kuesioner') renderKuesionerTab();
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('.level-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeLevelFilter = setLevelFilter(btn.dataset.level);
    rebuildPracticeQueue();
    renderActiveTab();
  });
});

document.getElementById('font-dec-btn').addEventListener('click', () => {
  fontScale = setFontScale(fontScale - 7);
  applyFontScale();
});

document.getElementById('font-inc-btn').addEventListener('click', () => {
  fontScale = setFontScale(fontScale + 7);
  applyFontScale();
});

document.getElementById('open-ai-settings-btn').addEventListener('click', openAiSettingsDialog);
document.getElementById('open-ai-tutor-btn').addEventListener('click', () => {
  openAiTutorWithQuestion(null);
});

// ============================================================================
// INISIALISASI AWAL
// ============================================================================
applyFontScale();
syncHeaderControls();
rebuildPracticeQueue();
renderActiveTab();

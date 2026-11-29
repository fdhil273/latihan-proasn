/**
 * Orkestrasi Aplikasi Ruang ProASN BKN 2026 (Quiet Place Calm Theme)
 * Alur belajar 4 langkah terpandu:
 *   1) Materi Mendalam 6 Bab (Logika, Matematika, Figural, Mansoskul, Digital, Teknis)
 *   2) Latihan Soal Adaptif & Fokus Logika/Matematika
 *   3) Simulasi CAT Merah/Hijau + Survei Evaluasi
 *   4) Kuesioner Tripatha/Talent DNA + Checklist Besok Pagi
 */

import {
  PROASN_OVERVIEW,
  STUDY_CHAPTERS,
  EXAM_CHECKLIST
} from './data/materials.js';
import {
  QUESTION_BANK,
  CAREER_QUESTIONNAIRE,
  SUBTOPIC_LABELS
} from './data/questions.js';
import { GENERATED_BANK } from './data/gen-bank.js';
import { SOURCED_BANK } from './data/src-bank.js';
import {
  buildAiProfileContext,
  filterQuestionsByLevel,
  getAdaptiveQueue,
  getAiQuestions,
  getCareerResult,
  getChecklistState,
  getCompletedChapters,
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
  toggleChapterCompleted,
  toggleChecklistItem
} from './adaptive.js';
import {
  askAiTutor,
  generateAdaptiveQuestions
} from './ai.js';
import { createCatSimulator } from './cat-sim.js';

// ============================================================================
// State Aplikasi
// ============================================================================
let activeTab = 'home'; // 'home' | 'materi' | 'latihan' | 'simulasi' | 'kuesioner'
let activeChapterId = STUDY_CHAPTERS[0]?.id || 'bab_logika';
let activeLevelFilter = getLevelFilter();
let fontScale = getFontScale();
let confirmResetArmed = false;

// State Latihan
let practiceTopic = 'logika_math'; // 'logika_math' | 'adaptif' | 'all' | 'potensi' | 'mansoskul_lv23' | 'mansoskul_lv34' | 'literasi_digital' | 'ai'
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
let aiActiveChapter = null;
let aiBusy = false;

const mainEl = document.getElementById('main-content');

const QUIET_SCENE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 132" width="100%" role="img" aria-label="Ilustrasi tenang tepi danau dengan pohon pinus dan awan lembut">
  <defs>
    <linearGradient id="qpSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dfece8"/>
      <stop offset="100%" stop-color="#eef5f3"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="640" height="98" fill="url(#qpSky)"/>
  <!-- Awan krim lembut -->
  <ellipse cx="185" cy="72" rx="76" ry="26" fill="#f6f8f2"/>
  <ellipse cx="265" cy="64" rx="84" ry="30" fill="#f6f8f2"/>
  <ellipse cx="360" cy="68" rx="90" ry="28" fill="#f6f8f2"/>
  <ellipse cx="445" cy="74" rx="72" ry="24" fill="#f6f8f2"/>

  <!-- Pepohonan pinus kiri -->
  <g transform="translate(22,12)">
    <rect x="26" y="54" width="6" height="34" fill="#704f3d"/>
    <polygon points="29,6 8,42 50,42" fill="#79a398"/>
    <polygon points="29,22 4,60 54,60" fill="#638e83"/>
    <polygon points="29,40 2,74 56,74" fill="#4f7a70"/>
  </g>
  <g transform="translate(74,26)">
    <rect x="20" y="46" width="5" height="28" fill="#704f3d"/>
    <polygon points="22,6 6,36 38,36" fill="#89b1a6"/>
    <polygon points="22,22 2,54 42,54" fill="#6d998d"/>
  </g>
  <g transform="translate(114,34)">
    <rect x="16" y="40" width="4" height="24" fill="#704f3d"/>
    <polygon points="18,6 4,34 32,34" fill="#7da79c"/>
    <polygon points="18,20 1,48 35,48" fill="#5e8a7f"/>
  </g>

  <!-- Pepohonan pinus kanan -->
  <g transform="translate(490,32)">
    <rect x="16" y="40" width="4" height="24" fill="#704f3d"/>
    <polygon points="18,6 4,34 32,34" fill="#86afa4"/>
    <polygon points="18,20 1,48 35,48" fill="#659186"/>
  </g>
  <g transform="translate(526,18)">
    <rect x="22" y="50" width="5" height="30" fill="#704f3d"/>
    <polygon points="24,6 6,38 42,38" fill="#79a398"/>
    <polygon points="24,22 2,58 46,58" fill="#5c877c"/>
  </g>
  <g transform="translate(570,8)">
    <rect x="24" y="56" width="6" height="34" fill="#704f3d"/>
    <polygon points="27,4 8,42 46,42" fill="#8bb4a9"/>
    <polygon points="27,22 4,60 50,60" fill="#679388"/>
    <polygon points="27,42 2,76 52,76" fill="#4f7a70"/>
  </g>

  <!-- Tepian tanah kiri & kanan -->
  <rect x="0" y="90" width="275" height="9" rx="3" fill="#8fb3a7"/>
  <rect x="385" y="90" width="255" height="9" rx="3" fill="#8fb3a7"/>

  <!-- Bunga koral kecil -->
  <line x1="168" y1="90" x2="168" y2="81" stroke="#4f7a70" stroke-width="2"/>
  <circle cx="168" cy="79" r="4" fill="#e8635a"/>
  <line x1="428" y1="90" x2="428" y2="81" stroke="#4f7a70" stroke-width="2"/>
  <circle cx="428" cy="79" r="4" fill="#e8635a"/>

  <!-- Karakter kecil tenang di tepi air -->
  <g transform="translate(216,58)">
    <rect x="6" y="16" width="14" height="14" rx="4" fill="#e8635a"/>
    <circle cx="13" cy="10" r="6" fill="#ffffff" stroke="#16302b" stroke-width="1.5"/>
    <rect x="8" y="0" width="3" height="7" rx="1.5" fill="#ffffff" stroke="#16302b" stroke-width="1.2"/>
    <rect x="14" y="0" width="3" height="7" rx="1.5" fill="#ffffff" stroke="#16302b" stroke-width="1.2"/>
    <line x1="20" y1="22" x2="48" y2="6" stroke="#704f3d" stroke-width="2"/>
    <line x1="48" y1="6" x2="48" y2="48" stroke="#56726d" stroke-width="1" stroke-dasharray="2 2"/>
  </g>

  <!-- Air danau tenang -->
  <rect x="0" y="98" width="640" height="34" fill="#9ac0b8"/>
  <line x1="65" y1="108" x2="125" y2="108" stroke="#d8eae6" stroke-width="2" stroke-linecap="round"/>
  <line x1="230" y1="114" x2="310" y2="114" stroke="#d8eae6" stroke-width="2" stroke-linecap="round"/>
  <line x1="415" y1="109" x2="485" y2="109" stroke="#d8eae6" stroke-width="2" stroke-linecap="round"/>
  <line x1="150" y1="122" x2="210" y2="122" stroke="#d8eae6" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="495" y1="121" x2="555" y2="121" stroke="#d8eae6" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

function getAllQuestions() {
  return [...QUESTION_BANK, ...GENERATED_BANK, ...SOURCED_BANK, ...getAiQuestions()];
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

function renderStepLines(container, explanationText) {
  container.textContent = '';
  const lines = String(explanationText || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  lines.forEach((line) => {
    const p = document.createElement('p');
    const stepMatch = line.match(/^((?:Langkah|Cara|Skor|Premis|Trik)\s*\d*[^:]*:)\s*(.*)$/i);
    if (stepMatch) {
      const strong = document.createElement('strong');
      strong.textContent = `${stepMatch[1]} `;
      p.appendChild(strong);
      p.appendChild(document.createTextNode(stepMatch[2]));
    } else {
      p.textContent = line;
    }
    container.appendChild(p);
  });
}

// ============================================================================
// Pengaturan Ukuran Huruf
// ============================================================================
function applyFontScale() {
  document.documentElement.style.fontSize = `${fontScale}%`;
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
    openAiTutorWithPrompt(prompt, null, null);
  },
  onGenerateWeaknessQuestions: () => triggerGenerateAdaptiveQuestions('lemah', true),
  onNextStep: () => switchTab('kuesioner')
});

// ============================================================================
// Generator Soal Adaptif AI
// ============================================================================
async function triggerGenerateAdaptiveQuestions(targetTopic = 'lemah', switchToPracticeAfter = false) {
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
    message: `Berhasil membuat ${res.questions.length} soal latihan adaptif baru! Soal baru sudah siap dikerjakan di menu Latihan.`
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
// TAB 1: ALUR BELAJAR 4 LANGKAH (BERANDA QUIET PLACE)
// ============================================================================
function renderHomeTab() {
  const allQuestions = getAllQuestions();
  const summary = getReadinessSummary(allQuestions);
  const checklistState = getChecklistState();
  const completedChapters = getCompletedChapters();
  const careerResult = getCareerResult();

  const doneChaptersCount = STUDY_CHAPTERS.filter((ch) => completedChapters[ch.id]).length;
  const doneChecklistCount = EXAM_CHECKLIST.filter((c) => checklistState[c.id]).length;

  const step1Done = doneChaptersCount >= 2;
  const step2Done = summary.attemptedCount >= 10;
  const step3Done = summary.catSessionCount >= 1;
  const step4Done = Boolean(careerResult) && doneChecklistCount >= 5;

  let currentStep = 1;
  if (step1Done && !step2Done) currentStep = 2;
  else if (step1Done && step2Done && !step3Done) currentStep = 3;
  else if (step1Done && step2Done && step3Done) currentStep = 4;

  // 1. Hero Card Quiet Place
  const hero = document.createElement('section');
  hero.className = 'card card-quiet-hero';

  const eyebrow = document.createElement('span');
  eyebrow.className = 'hero-eyebrow';
  eyebrow.textContent = 'Ruang Tenang Persiapan ProASN BKN • Besok Siap';

  const headline = document.createElement('h1');
  headline.className = 'hero-headline';
  headline.textContent = 'Belajar Pelan, Jelas, dan Terarah Bersama Ayah.';

  const copy = document.createElement('p');
  copy.className = 'hero-copy';
  copy.textContent =
    'Tidak perlu bingung dengan banyak menu. Cukup ikuti 4 langkah berurutan di bawah ini — mulai dari memahami rumus Logika & Matematika sampai mencoba simulasi layar CAT besok.';

  const heroCtaRow = document.createElement('div');
  heroCtaRow.className = 'hero-cta-row';

  const primaryCta = document.createElement('button');
  primaryCta.type = 'button';
  primaryCta.className = 'btn-primary';
  if (currentStep === 1) {
    primaryCta.textContent =
      doneChaptersCount === 0
        ? 'Mulai Langkah 1: Baca Materi →'
        : `Lanjutkan Langkah 1 (${doneChaptersCount}/6 Bab) →`;
    primaryCta.addEventListener('click', () => switchTab('materi'));
  } else if (currentStep === 2) {
    primaryCta.textContent = 'Lanjut Langkah 2: Latihan Soal →';
    primaryCta.addEventListener('click', () => {
      practiceTopic = 'logika_math';
      practiceSubtopic = 'all';
      rebuildPracticeQueue();
      switchTab('latihan');
    });
  } else if (currentStep === 3) {
    primaryCta.textContent = 'Lanjut Langkah 3: Simulasi CAT →';
    primaryCta.addEventListener('click', () => switchTab('simulasi'));
  } else {
    primaryCta.textContent = 'Lanjut Langkah 4: Kuesioner Karier →';
    primaryCta.addEventListener('click', () => switchTab('kuesioner'));
  }

  const mathQuickBtn = document.createElement('button');
  mathQuickBtn.type = 'button';
  mathQuickBtn.className = 'btn-secondary';
  mathQuickBtn.textContent = '🧮 Fokus Logika & Math';
  mathQuickBtn.addEventListener('click', () => {
    practiceTopic = 'logika_math';
    practiceSubtopic = 'all';
    rebuildPracticeQueue();
    switchTab('latihan');
  });

  heroCtaRow.append(primaryCta, mathQuickBtn);

  const statusStrip = document.createElement('div');
  statusStrip.className = 'hero-status-strip';
  statusStrip.innerHTML = `
    <span class="badge">${doneChaptersCount}/6 Bab Dipelajari</span>
    <span class="badge">${summary.attemptedCount}/${summary.totalBank} Soal Dicoba</span>
    <span class="badge">${summary.catSessionCount}× Simulasi CAT</span>
  `;

  hero.append(eyebrow, headline, copy, heroCtaRow, statusStrip);

  const sceneWrap = document.createElement('div');
  sceneWrap.className = 'hero-scene-wrap';
  const sceneSvg = parseTrustedSvg(QUIET_SCENE_SVG);
  if (sceneSvg) sceneWrap.appendChild(sceneSvg);
  hero.appendChild(sceneWrap);

  mainEl.appendChild(hero);

  // 2. Alur Belajar 4 Langkah (Anti-Bingung)
  const flowCard = document.createElement('section');
  flowCard.className = 'card';
  const flowTitle = document.createElement('h2');
  flowTitle.className = 'section-title';
  flowTitle.textContent = 'Alur Belajar 4 Langkah (Ikuti Urutannya)';
  const flowSub = document.createElement('p');
  flowSub.className = 'card-subtitle';
  flowSub.textContent = 'Setiap langkah saling melengkapi. Kerjakan berurutan dari Nomor 1 sampai Nomor 4.';

  const journeyList = document.createElement('div');
  journeyList.className = 'journey-list';

  const steps = [
    {
      num: 1,
      done: step1Done,
      title: 'Pelajari Materi Inti (6 Bab + Rumus & Contoh)',
      desc: `Pahami aturan Logika, rumus Matematika praktis, gambar Figural, Mansoskul, dan Digital. (${doneChaptersCount}/6 bab ditandai selesai)`,
      ctaLabel: doneChaptersCount > 0 ? 'Lanjutkan Baca Materi →' : 'Mulai Baca Bab 1 (Logika) →',
      onClick: () => {
        activeChapterId = 'bab_logika';
        switchTab('materi');
      }
    },
    {
      num: 2,
      done: step2Done,
      title: 'Latihan Soal Terbimbing (Logika, Math & Kasus)',
      desc: `Jawab soal dengan pembahasan langkah demi langkah dan tanya AI jika masih bingung. (${summary.attemptedCount} soal sudah dicoba)`,
      ctaLabel: 'Latihan Fokus Logika & Math →',
      onClick: () => {
        practiceTopic = 'logika_math';
        practiceSubtopic = 'all';
        rebuildPracticeQueue();
        switchTab('latihan');
      },
      extraLabel: '🎯 Mode Adaptif Kelemahan',
      onExtra: () => {
        practiceTopic = 'adaptif';
        practiceSubtopic = 'all';
        rebuildPracticeQueue();
        switchTab('latihan');
      }
    },
    {
      num: 3,
      done: step3Done,
      title: 'Simulasi Layar CAT Merah / Hijau (15 Menit)',
      desc: `Latih manajemen waktu & kebiasaan memeriksa kotak nomor Merah (belum) agar menjadi Hijau (sudah). (${summary.catSessionCount} kali selesai)`,
      ctaLabel: 'Buka Simulasi CAT →',
      onClick: () => switchTab('simulasi')
    },
    {
      num: 4,
      done: step4Done,
      title: 'Kuesioner Karier & Checklist Persiapan Besok',
      desc: `Latih kekonsistenan Tripatha Karier & Talent DNA serta cek perlengkapan besok pagi. (Checklist ${doneChecklistCount}/${EXAM_CHECKLIST.length})`,
      ctaLabel: 'Isi Kuesioner 15 Butir →',
      onClick: () => switchTab('kuesioner')
    }
  ];

  steps.forEach((st) => {
    const el = document.createElement('div');
    el.className = 'journey-step';
    if (st.done) el.classList.add('is-done');
    else if (st.num === currentStep) el.classList.add('is-current');

    const head = document.createElement('div');
    head.className = 'journey-head';

    const topRow = document.createElement('div');
    topRow.className = 'journey-top-row';

    const numEl = document.createElement('span');
    numEl.className = 'step-num';
    numEl.textContent = st.done ? '✓' : String(st.num);

    const statusBadge = document.createElement('span');
    statusBadge.className = st.done ? 'badge badge-green' : st.num === currentStep ? 'badge badge-red' : 'badge';
    statusBadge.textContent = st.done ? 'Selesai' : st.num === currentStep ? 'Fokus Sekarang' : 'Berikutnya';

    topRow.append(numEl, statusBadge);

    const wrap = document.createElement('div');
    wrap.className = 'journey-title-wrap';
    const t = document.createElement('h3');
    t.className = 'journey-title';
    t.textContent = `Langkah ${st.num}: ${st.title}`;
    const d = document.createElement('p');
    d.className = 'journey-desc';
    d.textContent = st.desc;
    wrap.append(t, d);

    head.append(topRow, wrap);

    const btnRow = document.createElement('div');
    btnRow.className = 'btn-row';
    const mainBtn = document.createElement('button');
    mainBtn.type = 'button';
    mainBtn.className = st.num === currentStep && !st.done ? 'btn-primary' : 'btn-secondary';
    mainBtn.textContent = st.ctaLabel;
    mainBtn.addEventListener('click', st.onClick);
    btnRow.appendChild(mainBtn);

    if (st.extraLabel && st.onExtra) {
      const exBtn = document.createElement('button');
      exBtn.type = 'button';
      exBtn.className = 'btn-secondary';
      exBtn.textContent = st.extraLabel;
      exBtn.addEventListener('click', st.onExtra);
      btnRow.appendChild(exBtn);
    }

    el.append(head, btnRow);
    journeyList.appendChild(el);
  });

  flowCard.append(flowTitle, flowSub, journeyList);
  mainEl.appendChild(flowCard);

  // 3. Target Jenjang Jabatan (Ringkas & Bersih)
  const levelCard = document.createElement('section');
  levelCard.className = 'card';
  const lvlTitle = document.createElement('h2');
  lvlTitle.className = 'section-title';
  lvlTitle.textContent = 'Target Jenjang Jabatan Ayah';
  const lvlSub = document.createElement('p');
  lvlSub.className = 'card-subtitle';
  lvlSub.textContent = 'Menyesuaikan level studi kasus Mansoskul (PermenPANRB 38/2017):';

  const lvlPills = document.createElement('div');
  lvlPills.className = 'filter-pills';
  [
    { id: 'all_24', label: 'Gabungan Lv 2–4' },
    { id: 'lv23', label: 'Pengawas / JF Muda (Lv 2–3)' },
    { id: 'lv34', label: 'Administrator / JF Madya (Lv 3–4)' }
  ].forEach((opt) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `filter-pill ${activeLevelFilter === opt.id ? 'is-active' : ''}`;
    b.textContent = opt.label;
    b.addEventListener('click', () => {
      activeLevelFilter = setLevelFilter(opt.id);
      rebuildPracticeQueue();
      renderActiveTab();
    });
    lvlPills.appendChild(b);
  });
  levelCard.append(lvlTitle, lvlSub, lvlPills);
  mainEl.appendChild(levelCard);

  // 4. Pelatih AI ProASN
  const aiCard = document.createElement('section');
  aiCard.className = 'card';
  const aiTitle = document.createElement('h2');
  aiTitle.className = 'section-title';
  aiTitle.textContent = 'Asisten & Pelatih AI ProASN';
  const aiSub = document.createElement('p');
  aiSub.className = 'card-subtitle';
  aiSub.textContent =
    'Asisten AI siap membimbing Bapak menghitung pelan-pelan, menganalisis kelemahan, dan membuatkan soal latihan baru khusus bagian yang masih perlu diperkuat.';

  const aiBtnRow = document.createElement('div');
  aiBtnRow.className = 'btn-row';

  const askAnalysisBtn = document.createElement('button');
  askAnalysisBtn.type = 'button';
  askAnalysisBtn.className = 'btn-primary';
  askAnalysisBtn.textContent = '💬 Minta Analisis & Saran AI';
  askAnalysisBtn.addEventListener('click', () => {
    openAiTutorWithPrompt(
      'Tolong analisis profil latihan saya sejauh ini, jelaskan kekuatan dan kelemahan saya, lalu berikan rencana belajar singkat yang tenang untuk malam ini.',
      null,
      null
    );
  });

  const genQuestionsBtn = document.createElement('button');
  genQuestionsBtn.type = 'button';
  genQuestionsBtn.className = 'btn-secondary';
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

  // 5. Checklist Persiapan Besok Pagi
  const chkCard = document.createElement('section');
  chkCard.className = 'card';
  const chkTitle = document.createElement('h2');
  chkTitle.className = 'section-title';
  chkTitle.textContent = `Checklist Persiapan Besok Pagi (${doneChecklistCount}/${EXAM_CHECKLIST.length})`;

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

  // 6. Statistik Lengkap & Estimasi 9-Box (Collapsible agar Beranda tetap tenang)
  const detailCard = document.createElement('section');
  detailCard.className = 'card';
  const detailsEl = document.createElement('details');
  const sumEl = document.createElement('summary');
  sumEl.style.fontWeight = '800';
  sumEl.style.cursor = 'pointer';
  sumEl.textContent = `Lihat Rincian Skor per Aspek & Perkiraan 9-Box (${summary.hasData ? `${summary.readinessPct}%` : 'Belum ada skor'})`;
  detailsEl.appendChild(sumEl);

  const innerStats = document.createElement('div');
  innerStats.style.marginTop = '0.9rem';

  if (summary.weakestSubtopic || summary.strongestSubtopic) {
    const badgeRow = document.createElement('div');
    badgeRow.style.display = 'flex';
    badgeRow.style.flexWrap = 'wrap';
    badgeRow.style.gap = '0.5rem';
    badgeRow.style.marginBottom = '0.75rem';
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
    innerStats.appendChild(badgeRow);
  }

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
    innerStats.appendChild(row);
  });

  const subHeading = document.createElement('h3');
  subHeading.style.marginTop = '1rem';
  subHeading.style.fontSize = '0.98rem';
  subHeading.textContent = 'Perkiraan Posisi 9-Box Talent Matrix (Latihan)';
  innerStats.appendChild(subHeading);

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
    'Catatan: Ini perkiraan latihan berdasarkan soal yang dikerjakan di web ini, bukan nilai resmi BKN.';

  innerStats.append(gridEl, boxLabel, disclaimer);
  detailsEl.appendChild(innerStats);
  detailCard.appendChild(detailsEl);
  mainEl.appendChild(detailCard);

  // 7. Reset Progres Aman 2 Langkah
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
    msg.textContent = 'Yakin hapus seluruh riwayat skor, bab selesai, & checklist di perangkat ini?';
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
// TAB 2: BUKU MODUL MATERI MENDALAM (6 BAB DENGAN RUMUS & CONTOH SOAL)
// ============================================================================
function renderMateriTab() {
  const completedChapters = getCompletedChapters();
  const chapterIndex = Math.max(
    0,
    STUDY_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const chapter = STUDY_CHAPTERS[chapterIndex] || STUDY_CHAPTERS[0];
  const isChapterDone = Boolean(completedChapters[chapter.id]);
  const doneCount = STUDY_CHAPTERS.filter((c) => completedChapters[c.id]).length;

  // Pemilih Bab (6 Bab)
  const navCard = document.createElement('section');
  navCard.className = 'card';
  const navHead = document.createElement('div');
  navHead.className = 'question-meta';
  navHead.innerHTML = `
    <span class="badge badge-blue">Langkah 1 dari 4 • Buku Modul Materi</span>
    <span class="badge badge-green">${doneCount}/${STUDY_CHAPTERS.length} Bab Selesai</span>
  `;

  const navTitle = document.createElement('h2');
  navTitle.className = 'section-title';
  navTitle.textContent = 'Pilih Bab yang Ingin Dipelajari';

  const tabsWrap = document.createElement('div');
  tabsWrap.className = 'chapter-tabs';
  STUDY_CHAPTERS.forEach((ch) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    const done = Boolean(completedChapters[ch.id]);
    pill.className = `chapter-pill ${ch.id === chapter.id ? 'is-active' : ''} ${done ? 'is-done' : ''}`;
    pill.textContent = `${done ? '✓ ' : ''}Bab ${ch.order}: ${ch.title.split(',')[0]}`;
    pill.addEventListener('click', () => {
      activeChapterId = ch.id;
      renderActiveTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    tabsWrap.appendChild(pill);
  });

  navCard.append(navHead, navTitle, tabsWrap);
  mainEl.appendChild(navCard);

  // Header Bab Aktif
  const chHeader = document.createElement('section');
  chHeader.className = 'card';
  const chMeta = document.createElement('div');
  chMeta.className = 'question-meta';
  const badgeLeft = document.createElement('span');
  badgeLeft.className = 'badge badge-amber';
  badgeLeft.textContent = chapter.badge;
  const badgeRight = document.createElement('span');
  badgeRight.className = 'badge';
  badgeRight.textContent = chapter.readTime;
  chMeta.append(badgeLeft, badgeRight);

  const chTitle = document.createElement('h1');
  chTitle.style.fontSize = '1.28rem';
  chTitle.style.marginBottom = '0.45rem';
  chTitle.textContent = `Bab ${chapter.order}: ${chapter.title}`;

  const chIntro = document.createElement('div');
  chIntro.className = 'info-callout';
  const introP = document.createElement('p');
  introP.style.margin = '0';
  introP.textContent = chapter.intro;
  chIntro.appendChild(introP);

  chHeader.append(chMeta, chTitle, chIntro);
  mainEl.appendChild(chHeader);

  // Pelajaran (Lessons) di dalam Bab
  chapter.lessons.forEach((lesson) => {
    const lCard = document.createElement('article');
    lCard.className = 'lesson-card';

    const h2 = document.createElement('h2');
    h2.className = 'lesson-heading';
    h2.textContent = lesson.heading;

    const conceptP = document.createElement('p');
    conceptP.style.margin = '0';
    conceptP.textContent = lesson.concept;

    lCard.append(h2, conceptP);

    if (Array.isArray(lesson.formulas) && lesson.formulas.length > 0) {
      const fBox = document.createElement('div');
      fBox.className = 'formula-box';
      const fTitle = document.createElement('p');
      fTitle.className = 'formula-box-title';
      fTitle.textContent = 'Aturan Kunci & Rumus';
      const fList = document.createElement('ul');
      fList.className = 'formula-list';
      lesson.formulas.forEach((fm) => {
        const li = document.createElement('li');
        li.textContent = fm;
        fList.appendChild(li);
      });
      fBox.append(fTitle, fList);
      lCard.appendChild(fBox);
    }

    if (lesson.svg) {
      const svgNode = parseTrustedSvg(lesson.svg);
      if (svgNode) {
        const svgBox = document.createElement('div');
        svgBox.className = 'svg-prompt-box';
        svgBox.style.marginBottom = '0';
        svgBox.appendChild(svgNode);
        lCard.appendChild(svgBox);
      }
    }

    if (lesson.workedExample) {
      const ex = lesson.workedExample;
      const wBox = document.createElement('div');
      wBox.className = 'worked-example';

      const wLbl = document.createElement('p');
      wLbl.className = 'worked-label';
      wLbl.textContent = 'Contoh Soal & Bedah Langkah demi Langkah';

      const wProb = document.createElement('p');
      wProb.className = 'worked-problem';
      wProb.textContent = ex.problem;

      const wSteps = document.createElement('ol');
      wSteps.className = 'worked-steps';
      ex.steps.forEach((st) => {
        const li = document.createElement('li');
        li.textContent = st;
        wSteps.appendChild(li);
      });

      const wAns = document.createElement('p');
      wAns.className = 'worked-answer';
      wAns.textContent = `✓ Jawaban: ${ex.answer}`;

      const wTrap = document.createElement('p');
      wTrap.className = 'worked-trap';
      wTrap.textContent = `⚠️ Jebakan yang Harus Dihindari: ${ex.commonTrap}`;

      wBox.append(wLbl, wProb, wSteps, wAns, wTrap);
      lCard.appendChild(wBox);
    }

    mainEl.appendChild(lCard);
  });

  // Panel Aksi Penutup Bab
  const actionCard = document.createElement('section');
  actionCard.className = 'card';
  const actionTitle = document.createElement('h3');
  actionTitle.textContent = 'Selesai Membaca Bab Ini?';

  const row1 = document.createElement('div');
  row1.className = 'btn-row';

  const doneBtn = document.createElement('button');
  doneBtn.type = 'button';
  doneBtn.className = isChapterDone ? 'btn-secondary' : 'btn-primary';
  doneBtn.textContent = isChapterDone
    ? '✓ Sudah Dipelajari (Ketuk untuk Batal)'
    : '✓ Tandai Bab Ini Sudah Dipelajari';
  doneBtn.addEventListener('click', () => {
    toggleChapterCompleted(chapter.id, !isChapterDone);
    renderActiveTab();
  });

  const practiceChBtn = document.createElement('button');
  practiceChBtn.type = 'button';
  practiceChBtn.className = 'btn-secondary';
  practiceChBtn.textContent = '✍️ Latihan Soal Bab Ini →';
  practiceChBtn.addEventListener('click', () => {
    practiceTopic = chapter.practiceFilter?.topic || 'logika_math';
    practiceSubtopic = chapter.practiceFilter?.subtopic || 'all';
    rebuildPracticeQueue();
    switchTab('latihan');
  });

  const askChBtn = document.createElement('button');
  askChBtn.type = 'button';
  askChBtn.className = 'btn-ai-cta';
  askChBtn.textContent = '💬 Tanya AI Tentang Bab Ini';
  askChBtn.addEventListener('click', () => openAiTutorWithChapter(chapter));

  row1.append(doneBtn, practiceChBtn, askChBtn);

  const row2 = document.createElement('div');
  row2.className = 'btn-row';
  row2.style.marginTop = '0.65rem';

  if (chapterIndex > 0) {
    const prevChBtn = document.createElement('button');
    prevChBtn.type = 'button';
    prevChBtn.className = 'btn-secondary';
    prevChBtn.textContent = `← Bab ${chapterIndex}`;
    prevChBtn.addEventListener('click', () => {
      activeChapterId = STUDY_CHAPTERS[chapterIndex - 1].id;
      renderActiveTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    row2.appendChild(prevChBtn);
  }

  const nextChBtn = document.createElement('button');
  nextChBtn.type = 'button';
  nextChBtn.className = 'btn-primary';
  const hasNextChapter = chapterIndex < STUDY_CHAPTERS.length - 1;
  if (hasNextChapter) {
    const nextCh = STUDY_CHAPTERS[chapterIndex + 1];
    nextChBtn.textContent = `Lanjut ke Bab ${nextCh.order}: ${nextCh.title.split(',')[0]} →`;
    nextChBtn.addEventListener('click', () => {
      if (!isChapterDone) toggleChapterCompleted(chapter.id, true);
      activeChapterId = nextCh.id;
      renderActiveTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  } else {
    nextChBtn.textContent = 'Selesai Materi! Lanjut Langkah 2: Latihan →';
    nextChBtn.addEventListener('click', () => {
      if (!isChapterDone) toggleChapterCompleted(chapter.id, true);
      practiceTopic = 'logika_math';
      practiceSubtopic = 'all';
      rebuildPracticeQueue();
      switchTab('latihan');
    });
  }
  row2.appendChild(nextChBtn);

  actionCard.append(actionTitle, row1, row2);
  mainEl.appendChild(actionCard);

  // Ringkasan Cepat Fakta ProASN (jika di Bab 6 atau sebagai referensi bawah)
  if (chapter.id === 'bab_teknis') {
    const factsCard = document.createElement('section');
    factsCard.className = 'card';
    factsCard.innerHTML = `<h3 style="margin-bottom:0.5rem;">Fakta Cepat ${PROASN_OVERVIEW.title}</h3>`;
    const grid = document.createElement('div');
    grid.className = 'stat-grid';
    PROASN_OVERVIEW.facts.forEach((f) => {
      const box = document.createElement('div');
      box.className = 'stat-box';
      box.innerHTML = `<p class="stat-label">${f.label}</p><p style="margin:0.15rem 0 0;font-weight:800;font-size:0.9rem;">${f.value}</p>`;
      grid.appendChild(box);
    });
    factsCard.appendChild(grid);
    mainEl.appendChild(factsCard);
  }
}

// ============================================================================
// TAB 3: LATIHAN ADAPTIF & FOKUS LOGIKA / MATEMATIKA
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

  if (practiceTopic === 'logika_math') {
    practiceQueue = getAdaptiveQueue(all, activeLevelFilter, 20, 'logika_math');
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
  if (practiceQueue.length === 0 && (practiceTopic === 'adaptif' || practiceTopic === 'logika_math')) {
    rebuildPracticeQueue();
  }

  const aiCount = getAiQuestions().length;

  // Panel pemilih mode & topik
  const filterCard = document.createElement('section');
  filterCard.className = 'card';
  const fMeta = document.createElement('div');
  fMeta.className = 'question-meta';
  fMeta.innerHTML = `<span class="badge badge-blue">Langkah 2 dari 4 • Latihan Terbimbing</span>`;
  const fTitle = document.createElement('h2');
  fTitle.className = 'section-title';
  fTitle.textContent = 'Pilih Fokus Latihan Soal';

  const topicChoices = [
    { id: 'logika_math', label: '🧮 Fokus Logika & Math' },
    { id: 'adaptif', label: '🎯 Adaptif (Kelemahan)' },
    { id: 'potensi', label: 'Tes Potensi' },
    { id: 'mansoskul_lv23', label: 'Mansoskul Lv 2–3' },
    { id: 'mansoskul_lv34', label: 'Mansoskul Lv 3–4' },
    { id: 'literasi_digital', label: 'Literasi Digital' },
    { id: 'all', label: 'Semua Soal' },
    { id: 'ai', label: `✨ Soal AI (${aiCount})` }
  ];

  const pills = document.createElement('div');
  pills.className = 'filter-pills';
  topicChoices.forEach((tc) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `filter-pill ${
      practiceTopic === tc.id ? (tc.id === 'logika_math' ? 'is-coral-active' : 'is-active') : ''
    }`;
    b.textContent = tc.label;
    b.addEventListener('click', () => {
      practiceTopic = tc.id;
      practiceSubtopic = 'all';
      rebuildPracticeQueue();
      renderActiveTab();
    });
    pills.appendChild(b);
  });
  filterCard.append(fMeta, fTitle, pills);

  // Subtopik jika Potensi atau Literasi Digital dipilih
  if (practiceTopic === 'potensi' || practiceTopic === 'literasi_digital') {
    const subOpts =
      practiceTopic === 'potensi'
        ? [
            { id: 'all', label: 'Semua Potensi' },
            { id: 'verbal', label: 'Verbal & Logika' },
            { id: 'numerik', label: 'Matematika & Deret' },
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

  if (practiceTopic === 'adaptif' || practiceTopic === 'logika_math') {
    const reshuffleBtn = document.createElement('button');
    reshuffleBtn.type = 'button';
    reshuffleBtn.className = 'btn-secondary';
    reshuffleBtn.textContent = '↻ Acak Soal Baru Lagi';
    reshuffleBtn.addEventListener('click', () => {
      rebuildPracticeQueue();
      renderActiveTab();
    });
    toolsRow.appendChild(reshuffleBtn);
  }

  const genBtn = document.createElement('button');
  genBtn.type = 'button';
  genBtn.className = 'btn-secondary';
  genBtn.textContent =
    practiceTopic === 'logika_math'
      ? '✨ Buat 5 Soal Logika/Math Baru (AI)'
      : '✨ Buat 5 Soal Adaptif Baru (AI)';
  genBtn.addEventListener('click', () => {
    const target =
      practiceTopic === 'logika_math'
        ? 'logika_math'
        : practiceTopic === 'potensi' ||
            practiceTopic === 'literasi_digital' ||
            practiceTopic.startsWith('mansoskul')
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
      <p class="card-subtitle">${practiceTopic === 'ai' ? 'Belum ada soal buatan AI tersimpan. Ketuk tombol "Buat 5 Soal Adaptif Baru (AI)" di atas agar AI membuatkan 5 soal khusus untuk Bapak.' : 'Silakan pilih topik lain untuk melanjutkan latihan.'}</p>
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

    const expWrap = document.createElement('div');
    expWrap.className = 'explanation-lines';
    renderStepLines(expWrap, q.explanation);

    const askAiBtn = document.createElement('button');
    askAiBtn.type = 'button';
    askAiBtn.className = 'btn-ai-cta';
    askAiBtn.textContent = '💬 Bingung? Tanya AI Soal Ini';
    askAiBtn.addEventListener('click', () => openAiTutorWithQuestion(q));

    fb.append(title, expWrap, askAiBtn);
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
  nextBtn.textContent = atEnd ? '↻ Buat Antrean Latihan Baru' : 'Soal Berikutnya →';
  nextBtn.addEventListener('click', () => {
    if (atEnd) {
      if (practiceTopic !== 'adaptif' && practiceTopic !== 'logika_math') {
        practiceTopic = 'adaptif';
      }
      rebuildPracticeQueue();
    } else {
      practiceIndex += 1;
    }
    renderActiveTab();
  });

  navRow.append(prevBtn, nextBtn);
  qCard.appendChild(navRow);
  mainEl.appendChild(qCard);

  // Panduan langkah berikutnya
  const nextStepCard = document.createElement('section');
  nextStepCard.className = 'card';
  const nextRow = document.createElement('div');
  nextRow.className = 'btn-row';
  const toMateriBtn = document.createElement('button');
  toMateriBtn.type = 'button';
  toMateriBtn.className = 'btn-secondary';
  toMateriBtn.textContent = '📖 Kembali ke Rumus Materi';
  toMateriBtn.addEventListener('click', () => switchTab('materi'));

  const toSimBtn = document.createElement('button');
  toSimBtn.type = 'button';
  toSimBtn.className = 'btn-secondary';
  toSimBtn.textContent = 'Langkah 3: Coba Simulasi CAT →';
  toSimBtn.addEventListener('click', () => switchTab('simulasi'));
  nextRow.append(toMateriBtn, toSimBtn);
  nextStepCard.appendChild(nextRow);
  mainEl.appendChild(nextStepCard);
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

  const introCard = document.createElement('section');
  introCard.className = 'card';
  introCard.innerHTML = `
    <span class="badge badge-blue">Langkah 4 dari 4 • Tripatha Karier &amp; Talent DNA</span>
    <h2 class="section-title" style="margin-top:0.45rem;">Latihan Kuesioner Preferensi &amp; Konsistensi</h2>
    <div class="info-callout">
      <p style="margin:0;"><strong>Penting:</strong> Tidak ada jawaban benar atau salah. Jawab secara <strong>jujur dan konsisten</strong> sesuai gaya kerja asli Bapak sehari-hari, karena sistem ProASN mengukur keselarasan profil dan konsistensi jawaban.</p>
    </div>
  `;
  mainEl.appendChild(introCard);

  if (careerViewMode === 'result' && savedResult) {
    const resCard = document.createElement('section');
    resCard.className = 'card';
    const consBadgeClass =
      savedResult.consistencyPct >= 80
        ? 'badge-green'
        : savedResult.consistencyPct >= 60
          ? 'badge-amber'
          : 'badge-red';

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
      <h3 style="margin-bottom:0.35rem;">Saran Menghadapi 258 Soal Tripatha &amp; Talent DNA Besok:</h3>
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
        null,
        null
      );
    });

    const toChecklistBtn = document.createElement('button');
    toChecklistBtn.type = 'button';
    toChecklistBtn.className = 'btn-secondary';
    toChecklistBtn.textContent = 'Kembali ke Alur & Checklist Besok →';
    toChecklistBtn.addEventListener('click', () => switchTab('home'));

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

    btnRow.append(askAiBtn, toChecklistBtn, redoBtn);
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
    prevBtnView.className = 'btn-secondary btn-full';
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
  } else if (aiActiveChapter) {
    contextBannerEl.hidden = false;
    contextBannerEl.textContent = `Konteks Materi: Bab ${aiActiveChapter.order} — ${aiActiveChapter.title}`;
  } else {
    contextBannerEl.hidden = true;
    contextBannerEl.textContent = '';
  }

  if (aiChatHistory.length === 0) {
    const welcome = document.createElement('div');
    welcome.className = 'chat-bubble is-ai';
    renderFormattedText(
      welcome,
      'Halo Bapak! Saya **Asisten Belajar ProASN**. Silakan ketik pertanyaan di bawah atau ketuk salah satu tombol cepat agar saya jelaskan langkah demi langkah dengan pelan.'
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
    loadingBubble.textContent = 'Sedang menyiapkan penjelasan langkah demi langkah untuk Bapak...';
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
    activeChapter: aiActiveChapter,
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
  aiActiveChapter = null;
  renderChatLog();
  if (!tutorDialog.open) tutorDialog.showModal();
}

function openAiTutorWithChapter(chapter) {
  aiActiveChapter = chapter;
  aiActiveQuestion = null;
  renderChatLog();
  if (!tutorDialog.open) tutorDialog.showModal();
}

function openAiTutorWithPrompt(promptText, question = null, chapter = null) {
  aiActiveQuestion = question;
  aiActiveChapter = chapter;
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
// DIALOG ACCESSIBILITY & SAFARI LIGHT-DISMISS FALLBACK
// ============================================================================
tutorDialog?.addEventListener('close', () => {
  tutorDialog.returnValue = '';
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

document.getElementById('font-dec-btn').addEventListener('click', () => {
  fontScale = setFontScale(fontScale - 7);
  applyFontScale();
});

document.getElementById('font-inc-btn').addEventListener('click', () => {
  fontScale = setFontScale(fontScale + 7);
  applyFontScale();
});

document.getElementById('open-ai-tutor-btn').addEventListener('click', () => {
  openAiTutorWithQuestion(null);
});

// ============================================================================
// INISIALISASI AWAL
// ============================================================================
applyFontScale();
rebuildPracticeQueue();
renderActiveTab();

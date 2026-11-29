/**
 * Mesin Pembelajaran Adaptif & Pelacakan Kesiapan ProASN
 * Seluruh data tersimpan lokal di browser (localStorage) dengan kunci terversi.
 */

import { SUBTOPIC_LABELS, CATEGORY_META } from './data/questions.js';

const STORAGE_KEY = 'proasn_state_v1';

const DEFAULT_STATE = {
  version: 1,
  fontScale: 106,
  levelFilter: 'all_24',
  questionStats: {},
  catSessions: [],
  aiQuestions: [],
  checklist: {},
  completedChapters: {},
  careerResult: null
};

function createEmptyState() {
  return {
    version: 1,
    fontScale: 106,
    levelFilter: 'all_24',
    questionStats: {},
    catSessions: [],
    aiQuestions: [],
    checklist: {},
    completedChapters: {},
    careerResult: null
  };
}

export function getState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    return {
      ...createEmptyState(),
      ...parsed,
      questionStats: parsed?.questionStats && typeof parsed.questionStats === 'object' ? parsed.questionStats : {},
      catSessions: Array.isArray(parsed?.catSessions) ? parsed.catSessions : [],
      aiQuestions: Array.isArray(parsed?.aiQuestions) ? parsed.aiQuestions : [],
      checklist: parsed?.checklist && typeof parsed.checklist === 'object' ? parsed.checklist : {},
      completedChapters:
        parsed?.completedChapters && typeof parsed.completedChapters === 'object' ? parsed.completedChapters : {}
    };
  } catch {
    return createEmptyState();
  }
}

export function saveState(nextState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Abaikan jika penyimpanan penuh atau mode privat memblokir storage
  }
  return nextState;
}

export function getFontScale() {
  const s = getState().fontScale;
  return Number.isFinite(s) ? Math.min(135, Math.max(95, s)) : 106;
}

export function setFontScale(scale) {
  const clamped = Math.min(135, Math.max(95, Math.round(scale)));
  const state = getState();
  state.fontScale = clamped;
  saveState(state);
  return clamped;
}

export function getLevelFilter() {
  const f = getState().levelFilter;
  return ['all_24', 'lv23', 'lv34'].includes(f) ? f : 'all_24';
}

export function setLevelFilter(levelFilter) {
  const valid = ['all_24', 'lv23', 'lv34'].includes(levelFilter) ? levelFilter : 'all_24';
  const state = getState();
  state.levelFilter = valid;
  saveState(state);
  return valid;
}

export function getChecklistState() {
  return getState().checklist;
}

export function toggleChecklistItem(id, checked) {
  const state = getState();
  state.checklist[id] = Boolean(checked);
  saveState(state);
  return state.checklist;
}

export function getCompletedChapters() {
  return getState().completedChapters;
}

export function toggleChapterCompleted(chapterId, done) {
  const state = getState();
  state.completedChapters[chapterId] = Boolean(done);
  saveState(state);
  return state.completedChapters;
}

export function saveCareerResult(result) {
  const state = getState();
  state.careerResult = {
    ...result,
    updatedAt: Date.now()
  };
  saveState(state);
  return state.careerResult;
}

export function getCareerResult() {
  return getState().careerResult;
}

export function getAiQuestions() {
  return getState().aiQuestions;
}

export function saveAiQuestions(newQuestions) {
  const state = getState();
  const existingIds = new Set(state.aiQuestions.map((q) => q.id));
  const filtered = newQuestions.filter((q) => q && q.id && !existingIds.has(q.id));
  state.aiQuestions = [...filtered, ...state.aiQuestions].slice(0, 60);
  saveState(state);
  return state.aiQuestions;
}

export function resetProgress() {
  const current = getState();
  const fresh = {
    ...createEmptyState(),
    fontScale: current.fontScale,
    levelFilter: current.levelFilter
  };
  saveState(fresh);
  return fresh;
}

/**
 * Menghitung skor suatu soal secara seragam untuk Mode Belajar dan Simulasi CAT.
 */
export function scoreQuestion(question, selectedIndex) {
  if (selectedIndex === null || selectedIndex === undefined || selectedIndex < 0) {
    const maxPoints = question.type === 'sjt' ? 4 : 1;
    return { pointsEarned: 0, maxPoints, isBest: false, isAnswered: false };
  }

  if (question.type === 'sjt' && Array.isArray(question.scores)) {
    const maxPoints = Math.max(...question.scores);
    const pointsEarned = Number(question.scores[selectedIndex] ?? 0);
    return {
      pointsEarned,
      maxPoints,
      isBest: pointsEarned === maxPoints,
      isAnswered: true
    };
  }

  const maxPoints = 1;
  const isBest = selectedIndex === question.correctIndex;
  return {
    pointsEarned: isBest ? 1 : 0,
    maxPoints,
    isBest,
    isAnswered: true
  };
}

export function filterQuestionsByLevel(allQuestions, levelFilter) {
  if (levelFilter === 'lv23') {
    return allQuestions.filter((q) => q.category !== 'mansoskul_lv34');
  }
  if (levelFilter === 'lv34') {
    return allQuestions.filter((q) => q.category !== 'mansoskul_lv23');
  }
  return allQuestions;
}

export function recordAnswer(question, selectedIndex, pointsEarned, maxPoints) {
  const state = getState();
  const prev = state.questionStats[question.id] || {
    attempts: 0,
    correctCount: 0,
    scoreSum: 0,
    maxScoreSum: 0,
    lastResult: 0,
    lastTimestamp: 0,
    category: question.category,
    subtopic: question.subtopic
  };

  const ratio = maxPoints > 0 ? pointsEarned / maxPoints : 0;
  const isFull = pointsEarned >= maxPoints;

  state.questionStats[question.id] = {
    ...prev,
    category: question.category,
    subtopic: question.subtopic,
    attempts: prev.attempts + 1,
    correctCount: prev.correctCount + (isFull ? 1 : 0),
    scoreSum: prev.scoreSum + pointsEarned,
    maxScoreSum: prev.maxScoreSum + maxPoints,
    lastResult: ratio,
    lastSelectedIndex: selectedIndex,
    lastTimestamp: Date.now()
  };

  saveState(state);
  return state.questionStats[question.id];
}

export function recordCatSession(sessionSummary) {
  const state = getState();
  state.catSessions = [sessionSummary, ...state.catSessions].slice(0, 20);
  saveState(state);
  return state.catSessions;
}

function summarizeGroup(items, questionStats) {
  let attemptedQuestions = 0;
  let totalAttempts = 0;
  let scoreSum = 0;
  let maxScoreSum = 0;

  for (const q of items) {
    const st = questionStats[q.id];
    if (st && st.attempts > 0) {
      attemptedQuestions += 1;
      totalAttempts += st.attempts;
      scoreSum += st.scoreSum;
      maxScoreSum += st.maxScoreSum;
    }
  }

  const masteryPct = maxScoreSum > 0 ? Math.round((scoreSum / maxScoreSum) * 100) : null;
  return {
    totalQuestions: items.length,
    attemptedQuestions,
    totalAttempts,
    scoreSum,
    maxScoreSum,
    masteryPct
  };
}

/**
 * Mengembalikan statistik penguasaan per kategori dan per subtopik.
 */
export function getTopicStats(allQuestions) {
  const state = getState();
  const { questionStats } = state;

  const categories = {};
  for (const catKey of Object.keys(CATEGORY_META)) {
    const items = allQuestions.filter((q) => q.category === catKey);
    categories[catKey] = {
      id: catKey,
      label: CATEGORY_META[catKey].label,
      shortLabel: CATEGORY_META[catKey].shortLabel,
      ...summarizeGroup(items, questionStats)
    };
  }

  const subtopics = {};
  const seenSubtopics = new Set(allQuestions.map((q) => q.subtopic).filter(Boolean));
  for (const subKey of seenSubtopics) {
    const items = allQuestions.filter((q) => q.subtopic === subKey);
    subtopics[subKey] = {
      id: subKey,
      label: SUBTOPIC_LABELS[subKey] || subKey,
      ...summarizeGroup(items, questionStats)
    };
  }

  return { categories, subtopics };
}

/**
 * Menyusun antrean latihan adaptif:
 * 1) Soal yang terakhir kali salah / skor belum maksimal
 * 2) Soal dari subtopik / kategori dengan persentase terendah
 * 3) Soal yang belum pernah dikerjakan
 * 4) Soal lama untuk pengulangan
 */
export function getAdaptiveQueue(allQuestions, levelFilter = 'all_24', count = 15, topicFilter = null) {
  const state = getState();
  const { questionStats } = state;
  let eligible = filterQuestionsByLevel(allQuestions, levelFilter);
  if (topicFilter === 'logika_math') {
    eligible = eligible.filter(
      (q) => q.subtopic === 'verbal' || q.subtopic === 'numerik' || q.subtopic === 'figural' || q.subtopic === 'logika'
    );
  }
  const { subtopics, categories } = getTopicStats(eligible);

  const scored = eligible.map((q) => {
    const st = questionStats[q.id];
    const subPct = subtopics[q.subtopic]?.masteryPct;
    const catPct = categories[q.category]?.masteryPct;
    const areaPct = subPct ?? catPct ?? 55;

    let priority = 0;

    if (!st || st.attempts === 0) {
      // Soal baru belum dicoba: prioritas lebih tinggi jika areanya lemah
      priority += 65 + (100 - areaPct) * 0.45;
      if (q.isAiGenerated) priority += 12;
    } else if (st.lastResult < 1) {
      // Pernah salah atau skor SJT < 4: prioritas tertinggi!
      priority += 120 + (1 - st.lastResult) * 40 + (100 - areaPct) * 0.3;
    } else {
      // Sudah betul: prioritas rendah untuk penyegaran
      priority += 15 + (100 - areaPct) * 0.2;
    }

    // Sedikit variasi deterministik-acak agar urutan tidak kaku
    const jitter = Math.random() * 8;
    return { q, priority: priority + jitter };
  });

  scored.sort((a, b) => b.priority - a.priority);
  return scored.slice(0, count).map((item) => item.q);
}

/**
 * Ringkasan kesiapan ujian, titik terlemah/terkuat, saran langkah berikut, dan simulasi 9-Box.
 */
export function getReadinessSummary(allQuestions) {
  const state = getState();
  const { questionStats, catSessions } = state;
  const { categories, subtopics } = getTopicStats(allQuestions);

  let attemptedCount = 0;
  let scoreSum = 0;
  let maxScoreSum = 0;
  for (const q of allQuestions) {
    const st = questionStats[q.id];
    if (st && st.attempts > 0) {
      attemptedCount += 1;
      scoreSum += st.scoreSum;
      maxScoreSum += st.maxScoreSum;
    }
  }

  const hasData = attemptedCount > 0;
  const readinessPct = maxScoreSum > 0 ? Math.round((scoreSum / maxScoreSum) * 100) : 0;

  const triedSubtopics = Object.values(subtopics).filter((s) => s.masteryPct !== null);
  triedSubtopics.sort((a, b) => a.masteryPct - b.masteryPct);

  const weakestSubtopic = triedSubtopics[0] || null;
  const strongestSubtopic = triedSubtopics.length > 0 ? triedSubtopics[triedSubtopics.length - 1] : null;

  const triedCategories = Object.values(categories).filter((c) => c.masteryPct !== null);
  triedCategories.sort((a, b) => a.masteryPct - b.masteryPct);
  const weakestCategory = triedCategories[0] || null;

  let recommendedAction = 'Mulai dengan 10 soal Latihan Adaptif atau baca Panduan Singkat Mansoskul terlebih dahulu.';
  if (hasData) {
    if (weakestSubtopic && weakestSubtopic.masteryPct < 75) {
      recommendedAction = `Fokus perkuat "${weakestSubtopic.label}" (${weakestSubtopic.masteryPct}%) melalui Mode Adaptif atau minta penjelasan AI.`;
    } else if (catSessions.length === 0) {
      recommendedAction = 'Pemahaman dasar sudah baik! Coba 1 kali Simulasi Kilat CAT (15 menit) untuk membiasakan panel Merah/Hijau.';
    } else if (!state.careerResult) {
      recommendedAction = 'Lengkapi Kuesioner Tripatha Karier & Talent DNA agar siap menghadapi 258 soal preferensi besok tanpa ragu.';
    } else {
      recommendedAction = 'Performa sudah stabil! Pertahankan dengan Simulasi Adaptif Kelemahan dan cek Checklist Persiapan Besok Pagi.';
    }
  }

  // Simulasi posisi 9-Box Talent Pool (hanya estimasi latihan berdasarkan Tes Potensi & Mansoskul/Digital)
  const potensiPct = categories.potensi?.masteryPct ?? readinessPct;
  const kompScores = [
    categories.mansoskul_lv23?.masteryPct,
    categories.mansoskul_lv34?.masteryPct,
    categories.literasi_digital?.masteryPct
  ].filter((v) => v !== null && v !== undefined);
  const kompetensiPct =
    kompScores.length > 0
      ? Math.round(kompScores.reduce((acc, v) => acc + v, 0) / kompScores.length)
      : readinessPct;

  let nineBoxLabel = 'Belum Terpetakan (Silakan Kerjakan Latihan)';
  let nineBoxNumber = null;

  if (hasData) {
    const potTier = potensiPct >= 80 ? 3 : potensiPct >= 60 ? 2 : 1;
    const komTier = kompetensiPct >= 80 ? 3 : kompetensiPct >= 60 ? 2 : 1;
    const matrixMap = {
      '1-1': { box: 1, label: 'Kotak 1 — Perlu Penguatan Dasar Potensi & Kompetensi' },
      '1-2': { box: 2, label: 'Kotak 2 — Kompetensi Cukup, Perlu Latihan Potensi' },
      '1-3': { box: 4, label: 'Kotak 4 — Kompetensi Tinggi, Latih Kecepatan Potensi' },
      '2-1': { box: 3, label: 'Kotak 3 — Potensi Baik, Perlu Pendalaman SJT & Digital' },
      '2-2': { box: 5, label: 'Kotak 5 — Siap & Seimbang (Pertahankan Konsistensi)' },
      '2-3': { box: 7, label: 'Kotak 7 — Kompetensi Kuat & Potensi Menengah-Tinggi' },
      '3-1': { box: 6, label: 'Kotak 6 — Potensi Tinggi, Perkuat Studi Kasus Mansoskul' },
      '3-2': { box: 8, label: 'Kotak 8 — Talenta Potensial Tinggi (Hampir Optimal)' },
      '3-3': { box: 9, label: 'Kotak 9 — Siap Optimal / Talenta Unggul (Estimasi Latihan)' }
    };
    const match = matrixMap[`${potTier}-${komTier}`];
    nineBoxNumber = match.box;
    nineBoxLabel = match.label;
  }

  return {
    hasData,
    totalBank: allQuestions.length,
    attemptedCount,
    readinessPct,
    potensiPct,
    kompetensiPct,
    weakestSubtopic,
    strongestSubtopic,
    weakestCategory,
    recommendedAction,
    nineBoxNumber,
    nineBoxLabel,
    catSessionCount: catSessions.length,
    lastCatSession: catSessions[0] || null,
    categories,
    subtopics
  };
}

/**
 * Membuat ringkasan profil latihan ayah untuk dikirim ke Tutor AI & Generator Soal Adaptif.
 */
export function buildAiProfileContext(allQuestions) {
  const state = getState();
  const summary = getReadinessSummary(allQuestions);
  const levelLabel =
    state.levelFilter === 'lv23'
      ? 'Pengawas / JF Muda (Level 2-3)'
      : state.levelFilter === 'lv34'
        ? 'Administrator / JF Madya (Level 3-4)'
        : 'Gabungan Pengawas (Level 2-3) & Administrator (Level 3-4)';

  const subtopicLines = Object.values(summary.subtopics)
    .filter((s) => s.masteryPct !== null)
    .sort((a, b) => a.masteryPct - b.masteryPct)
    .map((s) => `- ${s.label}: ${s.masteryPct}% (${s.attemptedQuestions}/${s.totalQuestions} soal dicoba)`);

  // Ambil maksimal 5 soal terakhir yang pernah salah / skor < maksimal
  const recentMistakes = Object.entries(state.questionStats)
    .filter(([, st]) => st.attempts > 0 && st.lastResult < 1)
    .sort((a, b) => b[1].lastTimestamp - a[1].lastTimestamp)
    .slice(0, 5)
    .map(([qId, st]) => {
      const q = allQuestions.find((item) => item.id === qId);
      if (!q) return null;
      return `- [${SUBTOPIC_LABELS[q.subtopic] || q.subtopic}] "${q.question.slice(0, 110)}..." (capaian terakhir ${Math.round(st.lastResult * 100)}%)`;
    })
    .filter(Boolean);

  return [
    `Target Jenjang: ${levelLabel}`,
    `Kesiapan Keseluruhan: ${summary.hasData ? `${summary.readinessPct}% (${summary.attemptedCount}/${summary.totalBank} soal dicoba)` : 'Belum ada soal dikerjakan'}`,
    `Simulasi CAT Selesai: ${summary.catSessionCount} kali`,
    summary.weakestSubtopic ? `Subtopik Terlemah: ${summary.weakestSubtopic.label} (${summary.weakestSubtopic.masteryPct}%)` : 'Subtopik Terlemah: belum terdeteksi',
    summary.strongestSubtopic ? `Subtopik Terkuat: ${summary.strongestSubtopic.label} (${summary.strongestSubtopic.masteryPct}%)` : '',
    subtopicLines.length ? `Rincian Subtopik:\n${subtopicLines.join('\n')}` : '',
    recentMistakes.length ? `Kesalahan / Skor Belum Maksimal Terbaru:\n${recentMistakes.join('\n')}` : ''
  ]
    .filter(Boolean)
    .join('\n');
}

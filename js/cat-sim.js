/**
 * Simulator Mini CAT ProASN BKN (Panel Merah/Hijau + Survei Kepuasan + Laporan Hasil)
 */

import { SUBTOPIC_LABELS } from './data/questions.js';
import {
  filterQuestionsByLevel,
  getTopicStats,
  recordAnswer,
  recordCatSession,
  scoreQuestion
} from './adaptive.js';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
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

function formatClock(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function createCatSimulator({
  getAllQuestions,
  getLevelFilter,
  onProgressUpdated,
  onAskAiQuestion,
  onAskAiSummary,
  onGenerateWeaknessQuestions,
  onNextStep
}) {
  let container = null;
  let phase = 'picker'; // 'picker' | 'running' | 'survey' | 'report'
  let session = null;
  let timerId = null;
  let navPanelOpen = false;
  let reportFilter = 'all'; // 'all' | 'improve'

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function buildSessionQuestions(modeId) {
    const all = getAllQuestions();
    const levelFilter = getLevelFilter();
    const eligible = filterQuestionsByLevel(all, levelFilter);

    const potensiPool = shuffleArray(eligible.filter((q) => q.category === 'potensi'));
    const mansoskulPool = shuffleArray(
      eligible.filter((q) => q.category === 'mansoskul_lv23' || q.category === 'mansoskul_lv34')
    );
    const digitalPool = shuffleArray(eligible.filter((q) => q.category === 'literasi_digital'));

    if (modeId === 'kilat') {
      const picked = [
        ...potensiPool.slice(0, 7),
        ...mansoskulPool.slice(0, 7),
        ...digitalPool.slice(0, 6)
      ];
      return { title: 'Simulasi Kilat CAT ProASN', durationSec: 15 * 60, questions: picked };
    }

    if (modeId === 'lengkap') {
      const picked = [
        ...potensiPool.slice(0, 14),
        ...mansoskulPool.slice(0, 14),
        ...digitalPool.slice(0, 12)
      ];
      return { title: 'Simulasi Lengkap Berurutan', durationSec: 35 * 60, questions: picked };
    }

    // Mode adaptif kelemahan: prioritaskan subtopik terlemah
    const { subtopics } = getTopicStats(eligible);
    const ranked = [...eligible].sort((a, b) => {
      const scoreA = subtopics[a.subtopic]?.masteryPct ?? 55;
      const scoreB = subtopics[b.subtopic]?.masteryPct ?? 55;
      return scoreA - scoreB + (Math.random() * 14 - 7);
    });
    return {
      title: 'Simulasi Adaptif Kelemahan',
      durationSec: 15 * 60,
      questions: ranked.slice(0, 20)
    };
  }

  function startSession(modeId) {
    stopTimer();
    const built = buildSessionQuestions(modeId);
    session = {
      id: `cat_${Date.now()}`,
      modeId,
      title: built.title,
      questions: built.questions,
      answers: new Array(built.questions.length).fill(null),
      currentIndex: 0,
      remainingSec: built.durationSec,
      totalSec: built.durationSec,
      startedAt: Date.now(),
      surveyRating: null,
      resultSummary: null
    };
    navPanelOpen = false;
    phase = 'running';

    timerId = setInterval(() => {
      if (!session || phase !== 'running') return;
      session.remainingSec -= 1;
      const timerEl = container?.querySelector('#cat-timer-badge');
      if (timerEl) {
        timerEl.textContent = formatClock(session.remainingSec);
        timerEl.classList.toggle('is-amber', session.remainingSec <= 180 && session.remainingSec > 60);
        timerEl.classList.toggle('is-red', session.remainingSec <= 60);
      }
      if (session.remainingSec <= 0) {
        finalizeExam();
      }
    }, 1000);

    render();
  }

  function finalizeExam() {
    stopTimer();
    if (!session) return;

    let totalPoints = 0;
    let maxPoints = 0;
    const aspectTotals = {};
    const breakdown = [];

    session.questions.forEach((q, idx) => {
      const selected = session.answers[idx];
      const scored = scoreQuestion(q, selected);
      totalPoints += scored.pointsEarned;
      maxPoints += scored.maxPoints;

      if (scored.isAnswered) {
        recordAnswer(q, selected, scored.pointsEarned, scored.maxPoints);
      }

      const aspectKey =
        q.category === 'potensi'
          ? 'Tes Potensi'
          : q.category.startsWith('mansoskul')
            ? 'Mansoskul (SJT)'
            : 'Literasi Digital';
      if (!aspectTotals[aspectKey]) {
        aspectTotals[aspectKey] = { earned: 0, max: 0, count: 0 };
      }
      aspectTotals[aspectKey].earned += scored.pointsEarned;
      aspectTotals[aspectKey].max += scored.maxPoints;
      aspectTotals[aspectKey].count += 1;

      breakdown.push({
        index: idx,
        question: q,
        selectedIndex: selected,
        ...scored
      });
    });

    const overallPct = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;
    const aspectSummary = Object.entries(aspectTotals).map(([name, val]) => ({
      name,
      pct: val.max > 0 ? Math.round((val.earned / val.max) * 100) : 0,
      earned: val.earned,
      max: val.max,
      count: val.count
    }));

    session.resultSummary = {
      id: session.id,
      title: session.title,
      overallPct,
      totalPoints,
      maxPoints,
      answeredCount: session.answers.filter((a) => a !== null).length,
      totalQuestions: session.questions.length,
      durationUsedSec: session.totalSec - Math.max(0, session.remainingSec),
      aspectSummary,
      breakdown,
      finishedAt: Date.now()
    };

    recordCatSession({
      id: session.id,
      title: session.title,
      overallPct,
      answeredCount: session.resultSummary.answeredCount,
      totalQuestions: session.resultSummary.totalQuestions,
      finishedAt: session.resultSummary.finishedAt
    });

    if (onProgressUpdated) onProgressUpdated();
    phase = 'survey';
    render();
  }

  async function requestFinishExam() {
    if (!session) return;
    const answered = session.answers.filter((a) => a !== null).length;
    const unanswered = session.questions.length - answered;
    const dialog = document.getElementById('cat-finish-dialog');
    const summaryEl = document.getElementById('cat-finish-summary');
    if (summaryEl) {
      summaryEl.textContent =
        unanswered > 0
          ? `Terjawab (Hijau): ${answered} soal • Belum dijawab (Merah): ${unanswered} soal. Apakah Bapak yakin ingin mengakhiri simulasi sekarang?`
          : `Hebat! Seluruh ${answered} soal sudah berwarna Hijau (terjawab). Klik Ya untuk mengakhiri dan lanjut ke survei penutup.`;
    }
    if (!dialog || typeof dialog.showModal !== 'function') {
      finalizeExam();
      return;
    }

    dialog.returnValue = '';
    let pendingChoice = '';
    const form = dialog.querySelector('#cat-finish-form');
    const confirmBtn = dialog.querySelector('#cat-finish-confirm-btn');
    const cancelBtn = dialog.querySelector('#cat-finish-cancel-btn');

    const onConfirmClick = () => {
      pendingChoice = 'confirm';
    };
    const onCancelClick = () => {
      pendingChoice = 'cancel';
    };
    const onFormSubmit = (e) => {
      if (e.submitter && e.submitter.value) {
        pendingChoice = e.submitter.value;
      }
    };
    const cleanup = () => {
      confirmBtn?.removeEventListener('click', onConfirmClick);
      cancelBtn?.removeEventListener('click', onCancelClick);
      form?.removeEventListener('submit', onFormSubmit);
      dialog.removeEventListener('cancel', onCancelClick);
      dialog.removeEventListener('close', onClose);
    };
    const onClose = () => {
      const choice = pendingChoice || dialog.returnValue;
      dialog.returnValue = '';
      cleanup();
      if (choice === 'confirm') {
        finalizeExam();
      }
    };

    confirmBtn?.addEventListener('click', onConfirmClick);
    cancelBtn?.addEventListener('click', onCancelClick);
    form?.addEventListener('submit', onFormSubmit);
    dialog.addEventListener('cancel', onCancelClick);
    dialog.addEventListener('close', onClose);
    dialog.showModal();
  }

  function renderPicker() {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.gap = '1rem';

    const introCard = document.createElement('section');
    introCard.className = 'card';
    introCard.innerHTML = `
      <span class="badge badge-blue">Langkah 3 dari 4 • Simulasi Layar BKN</span>
      <h2 class="section-title" style="margin-top:0.45rem;">Simulasi Layar CAT proasn.bkn.go.id</h2>
      <p class="card-subtitle">Biasakan diri dengan waktu hitung mundur, kotak navigasi nomor soal <strong>Merah (belum) / Hijau (sudah)</strong>, tombol <strong>SELESAI</strong>, dan kuesioner survei layanan di akhir sesi.</p>
      <div class="info-callout">
        <p style="margin:0;"><strong>Tips Besok:</strong> Lewati soal hitungan atau gambar yang terasa lama (biarkan merah), kerjakan soal yang pasti bisa lebih dulu, lalu kembali periksa kotak merah sebelum waktu habis.</p>
      </div>
    `;

    const modes = [
      {
        id: 'kilat',
        badge: 'Disarankan Malam Ini',
        title: '1. Simulasi Kilat (20 Soal • 15 Menit)',
        desc: 'Campuran seimbang Tes Potensi (Logika/Math), Mansoskul SJT, dan Literasi Digital. Ringan dan pas untuk latihan cepat.'
      },
      {
        id: 'lengkap',
        badge: 'Simulasi Berurutan',
        title: '2. Simulasi Lengkap (40 Soal • 35 Menit)',
        desc: 'Mengikuti urutan subtes resmi ProASN: Tes Potensi → Mansoskul → Literasi Digital dalam satu sesi terpadu.'
      },
      {
        id: 'adaptif',
        badge: 'Fokus Kelemahan',
        title: '3. Simulasi Adaptif Kelemahan (20 Soal • 15 Menit)',
        desc: 'Memprioritaskan subtopik yang nilainya paling rendah dari riwayat latihan Bapak sebelumnya.'
      }
    ];

    wrapper.appendChild(introCard);

    modes.forEach((m) => {
      const card = document.createElement('section');
      card.className = 'card';
      const badge = document.createElement('span');
      badge.className = 'badge badge-green';
      badge.textContent = m.badge;

      const h3 = document.createElement('h3');
      h3.style.marginTop = '0.55rem';
      h3.style.marginBottom = '0.35rem';
      h3.textContent = m.title;

      const p = document.createElement('p');
      p.className = 'card-subtitle';
      p.textContent = m.desc;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = m.id === 'kilat' ? 'btn-primary btn-full' : 'btn-secondary btn-full';
      btn.textContent = 'Mulai Simulasi Sekarang →';
      btn.addEventListener('click', () => startSession(m.id));

      card.append(badge, h3, p, btn);
      wrapper.appendChild(card);
    });

    container.appendChild(wrapper);
  }

  function renderRunning() {
    const q = session.questions[session.currentIndex];
    const answeredCount = session.answers.filter((a) => a !== null).length;
    const letters = ['A', 'B', 'C', 'D'];

    const stack = document.createElement('div');
    stack.style.display = 'flex';
    stack.style.flexDirection = 'column';
    stack.style.gap = '0.9rem';

    // Top CAT bar
    const topBar = document.createElement('div');
    topBar.className = 'cat-topbar';

    const leftInfo = document.createElement('div');
    const titleEl = document.createElement('div');
    titleEl.style.fontWeight = '800';
    titleEl.style.fontSize = '0.92rem';
    titleEl.textContent = `Soal ${session.currentIndex + 1} dari ${session.questions.length}`;
    const countEl = document.createElement('div');
    countEl.style.fontSize = '0.8rem';
    countEl.style.color = '#cce0da';
    countEl.textContent = `Terjawab: ${answeredCount}/${session.questions.length}`;
    leftInfo.append(titleEl, countEl);

    const rightControls = document.createElement('div');
    rightControls.style.display = 'flex';
    rightControls.style.alignItems = 'center';
    rightControls.style.gap = '0.45rem';
    rightControls.style.flexWrap = 'wrap';

    const timerBadge = document.createElement('span');
    timerBadge.id = 'cat-timer-badge';
    timerBadge.className = 'cat-timer';
    if (session.remainingSec <= 180 && session.remainingSec > 60) timerBadge.classList.add('is-amber');
    if (session.remainingSec <= 60) timerBadge.classList.add('is-red');
    timerBadge.textContent = formatClock(session.remainingSec);

    const toggleNavBtn = document.createElement('button');
    toggleNavBtn.type = 'button';
    toggleNavBtn.className = 'btn-cat-chip';
    toggleNavBtn.textContent = navPanelOpen ? 'Tutup Nomor' : 'Nomor Soal';
    toggleNavBtn.addEventListener('click', () => {
      navPanelOpen = !navPanelOpen;
      render();
    });

    const finishBtnTop = document.createElement('button');
    finishBtnTop.type = 'button';
    finishBtnTop.className = 'btn-cat-chip';
    finishBtnTop.style.background = '#2e7d5b';
    finishBtnTop.style.borderColor = '#7ac7a4';
    finishBtnTop.textContent = 'SELESAI';
    finishBtnTop.addEventListener('click', requestFinishExam);

    rightControls.append(timerBadge, toggleNavBtn, finishBtnTop);
    topBar.append(leftInfo, rightControls);
    stack.appendChild(topBar);

    // Panel navigasi Merah / Hijau
    if (navPanelOpen) {
      const navPanel = document.createElement('section');
      navPanel.className = 'cat-nav-panel';
      navPanel.setAttribute('aria-label', 'Navigasi nomor soal CAT');

      const legend = document.createElement('div');
      legend.className = 'cat-legend';
      legend.innerHTML = `
        <span class="legend-item"><span class="legend-swatch is-red" aria-hidden="true"></span>Merah = Belum Dijawab</span>
        <span class="legend-item"><span class="legend-swatch is-green" aria-hidden="true"></span>Hijau = Sudah Dijawab</span>
      `;

      const grid = document.createElement('div');
      grid.className = 'cat-grid';
      session.questions.forEach((_, idx) => {
        const numBtn = document.createElement('button');
        numBtn.type = 'button';
        numBtn.className = 'cat-num-btn';
        if (session.answers[idx] !== null) numBtn.classList.add('is-answered');
        if (idx === session.currentIndex) numBtn.classList.add('is-current');
        numBtn.textContent = String(idx + 1);
        numBtn.setAttribute(
          'aria-label',
          `Soal ${idx + 1}, ${session.answers[idx] !== null ? 'sudah dijawab' : 'belum dijawab'}`
        );
        numBtn.addEventListener('click', () => {
          session.currentIndex = idx;
          render();
        });
        grid.appendChild(numBtn);
      });

      navPanel.append(legend, grid);
      stack.appendChild(navPanel);
    }

    // Card soal aktif
    const qCard = document.createElement('section');
    qCard.className = 'card';

    const meta = document.createElement('div');
    meta.className = 'question-meta';
    const topicBadge = document.createElement('span');
    topicBadge.className = 'badge badge-blue';
    topicBadge.textContent = SUBTOPIC_LABELS[q.subtopic] || q.category;
    const levelBadge = document.createElement('span');
    levelBadge.className = 'badge';
    levelBadge.textContent = q.levelTag || 'ProASN 2026';
    meta.append(topicBadge, levelBadge);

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

    const optList = document.createElement('div');
    optList.className = 'options-list';
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      if (session.answers[session.currentIndex] === optIdx) {
        btn.classList.add('is-selected');
      }

      const mainSpan = document.createElement('span');
      mainSpan.className = 'option-main';
      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = letters[optIdx];
      const textSpan = document.createElement('span');
      textSpan.textContent = optText;

      mainSpan.append(letterSpan, textSpan);
      btn.appendChild(mainSpan);

      btn.addEventListener('click', () => {
        session.answers[session.currentIndex] = optIdx;
        render();
      });
      optList.appendChild(btn);
    });
    qCard.appendChild(optList);

    // Navigation buttons
    const navRow = document.createElement('div');
    navRow.className = 'btn-row';
    navRow.style.marginTop = '1rem';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn-secondary';
    prevBtn.textContent = '← Sebelumnya';
    prevBtn.disabled = session.currentIndex === 0;
    prevBtn.addEventListener('click', () => {
      if (session.currentIndex > 0) {
        session.currentIndex -= 1;
        render();
      }
    });

    const skipOrNextBtn = document.createElement('button');
    skipOrNextBtn.type = 'button';
    skipOrNextBtn.className = 'btn-primary';
    const isLast = session.currentIndex === session.questions.length - 1;
    if (isLast) {
      skipOrNextBtn.textContent = 'Akhiri & Periksa →';
      skipOrNextBtn.addEventListener('click', requestFinishExam);
    } else {
      skipOrNextBtn.textContent =
        session.answers[session.currentIndex] === null ? 'Lewati Dulu →' : 'Berikutnya →';
      skipOrNextBtn.addEventListener('click', () => {
        session.currentIndex += 1;
        render();
      });
    }

    navRow.append(prevBtn, skipOrNextBtn);
    qCard.appendChild(navRow);

    stack.appendChild(qCard);
    container.appendChild(stack);
  }

  function renderSurvey() {
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `
      <span class="badge badge-amber">Tahap Wajib Setelah Ujian ProASN</span>
      <h2 class="section-title" style="margin-top:0.5rem;">Mini Survei Evaluasi Layanan</h2>
      <p class="card-subtitle">Di ruang ujian BKN besok, setelah klik <strong>SELESAI → YA</strong>, peserta wajib mengisi kuesioner evaluasi/survei kepuasan layanan agar laporan hasil resmi terbit di SIASN. Yuk biasakan sekarang dengan 1 ketukan!</p>
      <p style="font-weight:700;">Bagaimana pengalaman Bapak mencoba simulasi CAT ini?</p>
    `;

    const row = document.createElement('div');
    row.className = 'survey-row';
    const ratings = [
      { value: 'Sangat Membantu', label: '😊 Sangat Membantu' },
      { value: 'Cukup Jelas', label: '🙂 Cukup Jelas' },
      { value: 'Perlu Disesuaikan', label: '🤔 Masih Perlu Latihan' }
    ];
    ratings.forEach((r) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'survey-btn';
      b.textContent = r.label;
      b.addEventListener('click', () => {
        session.surveyRating = r.value;
        phase = 'report';
        render();
      });
      row.appendChild(b);
    });

    card.appendChild(row);
    container.appendChild(card);
  }

  function renderReport() {
    const res = session.resultSummary;
    const letters = ['A', 'B', 'C', 'D'];
    const stack = document.createElement('div');
    stack.style.display = 'flex';
    stack.style.flexDirection = 'column';
    stack.style.gap = '1rem';

    const hero = document.createElement('section');
    hero.className = 'card';
    hero.style.background = '#f2f9f5';
    hero.innerHTML = `
      <span class="badge badge-green">Laporan Hasil ${res.title}</span>
      <h2 class="section-title" style="margin-top:0.5rem;">Skor Simulasi: ${res.overallPct}%</h2>
      <p class="card-subtitle" style="margin-bottom:0.6rem;">Terjawab ${res.answeredCount} dari ${res.totalQuestions} soal • Durasi ${Math.max(1, Math.round(res.durationUsedSec / 60))} menit • Survei: ${session.surveyRating || 'Terisi'}</p>
    `;

    const aspectGrid = document.createElement('div');
    aspectGrid.className = 'stat-grid';
    res.aspectSummary.forEach((asp) => {
      const box = document.createElement('div');
      box.className = 'stat-box';
      box.innerHTML = `
        <p class="stat-label">${asp.name} (${asp.count} soal)</p>
        <p class="stat-value">${asp.pct}%</p>
      `;
      aspectGrid.appendChild(box);
    });
    hero.appendChild(aspectGrid);

    const aiActionRow = document.createElement('div');
    aiActionRow.className = 'btn-row';
    aiActionRow.style.marginTop = '0.75rem';

    const askSummaryBtn = document.createElement('button');
    askSummaryBtn.type = 'button';
    askSummaryBtn.className = 'btn-primary';
    askSummaryBtn.textContent = '💬 Minta Analisis & Saran AI';
    askSummaryBtn.addEventListener('click', () => {
      if (onAskAiSummary) onAskAiSummary(res);
    });

    const genWeakBtn = document.createElement('button');
    genWeakBtn.type = 'button';
    genWeakBtn.className = 'btn-secondary';
    genWeakBtn.textContent = '✨ Buat 5 Soal Kelemahan (AI)';
    genWeakBtn.addEventListener('click', () => {
      if (onGenerateWeaknessQuestions) onGenerateWeaknessQuestions();
    });

    const nextStepBtn = document.createElement('button');
    nextStepBtn.type = 'button';
    nextStepBtn.className = 'btn-secondary';
    nextStepBtn.textContent = 'Lanjut ke Langkah 4: Kuesioner →';
    nextStepBtn.addEventListener('click', () => {
      if (onNextStep) onNextStep();
    });

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn-secondary';
    backBtn.textContent = '↻ Simulasi Lagi';
    backBtn.addEventListener('click', () => {
      session = null;
      phase = 'picker';
      render();
    });

    aiActionRow.append(askSummaryBtn, genWeakBtn, nextStepBtn, backBtn);
    hero.appendChild(aiActionRow);
    stack.appendChild(hero);

    // Filter pembahasan
    const filterCard = document.createElement('section');
    filterCard.className = 'card';
    const filterTitle = document.createElement('h3');
    filterTitle.textContent = 'Pembahasan Soal Simulasi';
    const filterPills = document.createElement('div');
    filterPills.className = 'filter-pills';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `filter-pill ${reportFilter === 'all' ? 'is-active' : ''}`;
    allBtn.textContent = `Semua (${res.breakdown.length})`;
    allBtn.addEventListener('click', () => {
      reportFilter = 'all';
      render();
    });

    const impItems = res.breakdown.filter((b) => !b.isBest);
    const impBtn = document.createElement('button');
    impBtn.type = 'button';
    impBtn.className = `filter-pill ${reportFilter === 'improve' ? 'is-active' : ''}`;
    impBtn.textContent = `Perlu Diperbaiki (${impItems.length})`;
    impBtn.addEventListener('click', () => {
      reportFilter = 'improve';
      render();
    });

    filterPills.append(allBtn, impBtn);
    filterCard.append(filterTitle, filterPills);
    stack.appendChild(filterCard);

    const visibleItems = reportFilter === 'improve' ? impItems : res.breakdown;
    if (visibleItems.length === 0) {
      const emptyCard = document.createElement('section');
      emptyCard.className = 'card';
      emptyCard.innerHTML = '<p style="margin:0;font-weight:700;">Luar biasa! Semua soal pada simulasi ini sudah memperoleh skor tertinggi.</p>';
      stack.appendChild(emptyCard);
    } else {
      visibleItems.forEach((item) => {
        const q = item.question;
        const rCard = document.createElement('section');
        rCard.className = 'card';

        const topRow = document.createElement('div');
        topRow.className = 'question-meta';
        const numBadge = document.createElement('span');
        numBadge.className = 'badge badge-blue';
        numBadge.textContent = `No. ${item.index + 1} • ${SUBTOPIC_LABELS[q.subtopic] || q.category}`;

        const resBadge = document.createElement('span');
        if (!item.isAnswered) {
          resBadge.className = 'badge badge-red';
          resBadge.textContent = 'Tidak Dijawab (Merah)';
        } else if (q.type === 'sjt') {
          resBadge.className = item.isBest ? 'badge badge-green' : item.pointsEarned >= 3 ? 'badge badge-amber' : 'badge badge-red';
          resBadge.textContent = `Skor ${item.pointsEarned}/${item.maxPoints}`;
        } else {
          resBadge.className = item.isBest ? 'badge badge-green' : 'badge badge-red';
          resBadge.textContent = item.isBest ? 'Benar' : 'Kurang Tepat';
        }
        topRow.append(numBadge, resBadge);

        const qP = document.createElement('p');
        qP.style.fontWeight = '700';
        qP.textContent = q.question;

        const userChoice =
          item.selectedIndex !== null
            ? `${letters[item.selectedIndex]}. ${q.options[item.selectedIndex]}`
            : 'Belum dipilih';

        let bestIdx = q.correctIndex ?? 0;
        if (q.type === 'sjt' && Array.isArray(q.scores)) {
          bestIdx = q.scores.indexOf(Math.max(...q.scores));
        }
        const bestChoice = `${letters[bestIdx]}. ${q.options[bestIdx]}`;

        const detailDiv = document.createElement('div');
        detailDiv.className = 'subcard';
        const pAns = document.createElement('p');
        pAns.style.margin = '0 0 0.35rem';
        pAns.innerHTML = `<strong>Pilihan Bapak:</strong> `;
        const spanAns = document.createElement('span');
        spanAns.textContent = userChoice;
        pAns.appendChild(spanAns);

        const pBest = document.createElement('p');
        pBest.style.margin = '0 0 0.35rem';
        pBest.innerHTML = `<strong>${q.type === 'sjt' ? 'Pilihan Skor 4 Terbaik' : 'Jawaban Benar'}:</strong> `;
        const spanBest = document.createElement('span');
        spanBest.textContent = bestChoice;
        pBest.appendChild(spanBest);

        const pExp = document.createElement('p');
        pExp.style.margin = '0';
        pExp.className = 'muted-note';
        pExp.textContent = q.explanation;

        detailDiv.append(pAns, pBest, pExp);

        const askBtn = document.createElement('button');
        askBtn.type = 'button';
        askBtn.className = 'btn-ai-cta';
        askBtn.style.marginTop = '0.7rem';
        askBtn.textContent = '💬 Tanya AI soal ini';
        askBtn.addEventListener('click', () => {
          if (onAskAiQuestion) onAskAiQuestion(q);
        });

        rCard.append(topRow, qP, detailDiv, askBtn);
        stack.appendChild(rCard);
      });
    }

    container.appendChild(stack);
  }

  function render() {
    if (!container) return;
    container.textContent = '';
    if (phase === 'picker') renderPicker();
    else if (phase === 'running') renderRunning();
    else if (phase === 'survey') renderSurvey();
    else if (phase === 'report') renderReport();
  }

  return {
    mount(targetEl) {
      container = targetEl;
      render();
    },
    isActiveExam() {
      return phase === 'running';
    },
    stop() {
      stopTimer();
    }
  };
}

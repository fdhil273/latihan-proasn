/**
 * Klien AI Bawaan (Zero-Config untuk Perangkat Bapak) + Fallback Offline Otomatis
 * Menggunakan 7 model cepat dengan rantai fallback otomatis pada gateway Griphub Router.
 */

import { SUBTOPIC_LABELS } from './data/questions.js';

const ENDPOINT = 'https://griphubrouter.web.id/v1/chat/completions';
const API_KEY = 'sk-f7c1cf87505b4556-e5kyg7-475c5a6e';
const MODEL_FALLBACK_CHAIN = [
  'deepseek-v4.1-flash',
  'gpt-6-luna',
  'glm-5.3-flash',
  'qwen-3.8-flash',
  'mimo-v2.6-flash',
  'gpt-5.6-luna',
  'deepseek-v4-flash'
];

export function isAiReady() {
  return true;
}

const TUTOR_SYSTEM_PROMPT = `Anda adalah "Asisten Belajar ProASN", guru pendamping pribadi yang sabar dan hangat untuk seorang ASN senior (sapa dengan hormat menggunakan "Bapak") yang besok akan mengikuti Ujian Profiling ASN (ProASN) BKN 2026 jenjang Pengawas (Level 2-3) dan Administrator (Level 3-4).

Aturan Gaya Penjelasan:
1. Bahasa Indonesia yang tenang, sopan, sederhana, paragraf pendek, mudah dibaca orang tua di layar HP.
2. KHUSUS SOAL MATEMATIKA / NUMERIK / DERET / HITUNGAN:
   Selalu pecah jawaban dengan struktur ini agar Bapak tidak bingung:
   - **Langkah 1 (Yang Diketahui):** tulis angka penting secara ringkas.
   - **Langkah 2 (Pola atau Rumus Sederhana):** jelaskan aturannya dengan kata-kata biasa.
   - **Langkah 3 (Hitung Pelan-pelan):** jabarkan hitungan satu per satu tanpa melompat.
   - **Langkah 4 (Trik Cepat Tanpa Kalkulator):** beri 1 cara cek cepat atau pembulatan.
3. KHUSUS SOAL LOGIKA / SILOGISME / ANALITIS:
   Selalu uraikan:
   - **Premis / Fakta:** pecah kalimat menjadi poin pendek.
   - **Aturan Logika:** jelaskan hukum logikanya (misal: "Semua" tidak bisa dibalik jadi "Semua", Modus Tollens, atau garis urutan).
   - **Kenapa Opsi Lain Jebakan:** jelaskan singkat mengapa pilihan pengecoh salah.
4. KHUSUS MANSOSKUL (SJT) & LITERASI DIGITAL:
   Landaskan pada SE Kepala BKN No. 6 Tahun 2026 dan PermenPANRB No. 38 Tahun 2017; jelaskan mengapa opsi skor 4 lebih baik daripada opsi skor 3/2/1.
5. Jangan pernah menjawab terlalu panjang; padat, jernih, dan langsung membantu Bapak paham.`;

async function callSingleModel({ model, systemPrompt, messages, temperature = 0.35, maxTokens = 2400 }) {
  const payloadMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'assistant' : 'user',
      content: String(m.content || '')
    }))
  ];

  const fetchOpts = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model,
      messages: payloadMessages,
      temperature,
      max_tokens: maxTokens
    })
  };

  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    fetchOpts.signal = AbortSignal.timeout(18000);
  }

  const res = await fetch(ENDPOINT, fetchOpts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(errMsg);
  }

  const text = data?.choices?.[0]?.message?.content?.trim() || '';
  if (!text) {
    throw new Error(`Respons model ${model} kosong.`);
  }
  return { text, model };
}

async function callRouter({ systemPrompt, messages, temperature = 0.35, maxTokens = 2400 }) {
  let lastError = null;
  for (const model of MODEL_FALLBACK_CHAIN) {
    try {
      return await callSingleModel({
        model,
        systemPrompt,
        messages,
        temperature,
        maxTokens
      });
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Layanan AI sedang sibuk.');
}

function formatQuestionContext(q) {
  if (!q) return '';
  const letters = ['A', 'B', 'C', 'D'];
  const optionsText = q.options
    .map((opt, idx) => {
      if (q.type === 'sjt' && Array.isArray(q.scores)) {
        return `${letters[idx]}. ${opt} [Bobot skor: ${q.scores[idx]}]`;
      }
      const mark = idx === q.correctIndex ? ' [Jawaban Benar]' : '';
      return `${letters[idx]}. ${opt}${mark}`;
    })
    .join('\n');

  return [
    `Soal yang sedang dibuka (${q.levelTag || q.category} - ${SUBTOPIC_LABELS[q.subtopic] || q.category}):`,
    q.question,
    optionsText,
    `Penjelasan bank soal: ${q.explanation}`
  ].join('\n');
}

function formatChapterContext(chapter) {
  if (!chapter) return '';
  const headings = (chapter.lessons || []).map((l) => `- ${l.heading}`).join('\n');
  return `Bab materi yang sedang dibaca Bapak: ${chapter.title}\nRingkasan: ${chapter.intro}\nSub-materi:\n${headings}`;
}

function buildOfflineFallback({ message, activeQuestion, activeChapter, profileContext }) {
  const lower = String(message || '').toLowerCase();
  const letters = ['A', 'B', 'C', 'D'];

  if (activeQuestion) {
    let bestIdx = activeQuestion.correctIndex ?? 0;
    if (activeQuestion.type === 'sjt' && Array.isArray(activeQuestion.scores)) {
      bestIdx = activeQuestion.scores.indexOf(Math.max(...activeQuestion.scores));
    }

    return [
      'Koneksi internet sedang kurang stabil, namun berikut panduan langkah-demi-langkah dari catatan bawaan:',
      '',
      `**Pilihan Terbaik (${letters[bestIdx]}):** ${activeQuestion.options[bestIdx]}`,
      `**Penjelasan:** ${activeQuestion.explanation}`,
      '',
      activeQuestion.type === 'sjt'
        ? '**Trik Cepat:** Pilih tindakan yang **proaktif berkolaborasi**, **patuh aturan/SOP**, dan **membina tim/melayani warga secara adil**.'
        : '**Trik Cepat:** Baca dulu apa yang ditanyakan, pecah satu langkah pada satu waktu, lalu coret opsi yang jelas tidak masuk akal.'
    ].join('\n');
  }

  if (activeChapter) {
    return [
      `Koneksi sedang kurang stabil. Bapak sedang membaca **${activeChapter.title}**.`,
      '',
      activeChapter.intro,
      '',
      'Silakan ikuti kotak **Rumus / Aturan Kunci** dan **Contoh Soal Langkah demi Langkah** di halaman materi tersebut, lalu tekan tombol **Latihan Soal Bab Ini**.'
    ].join('\n');
  }

  if (lower.includes('lemah') || lower.includes('analisis') || lower.includes('saran') || lower.includes('siap')) {
    return [
      'Koneksi sedang kurang stabil, berikut ringkasan otomatis dari catatan latihan Bapak saat ini:',
      '',
      profileContext,
      '',
      '**Alur Belajar Paling Efektif Malam Ini:**',
      '1. Baca **Bab 1 (Logika)** dan **Bab 2 (Matematika)** di tab **Materi**.',
      '2. Kerjakan latihan di filter **Fokus Logika & Matematika** pada tab **Latihan**.',
      '3. Tutup dengan 1 kali **Simulasi Kilat CAT** agar terbiasa kotak Merah/Hijau.'
    ].join('\n');
  }

  return [
    'Koneksi internet sedang kurang stabil sementara. Ikuti alur 4 langkah sederhana:',
    '- **Langkah 1 (Materi):** Pahami aturan Logika, Deret/Persen Matematika, dan kunci skor 4 Mansoskul.',
    '- **Langkah 2 (Latihan):** Kerjakan soal sambil membaca pembahasan langkah demi langkah.',
    '- **Langkah 3 (Simulasi):** Coba 15 menit simulasi CAT Merah/Hijau.',
    '- **Langkah 4 (Kuesioner):** Cek kesiapan kuesioner Tripatha/Talent DNA & checklist besok pagi.'
  ].join('\n');
}

export async function askAiTutor({
  message,
  history = [],
  activeQuestion = null,
  activeChapter = null,
  profileContext = ''
}) {
  const contextBlock = [
    profileContext ? `[PROFIL LATIHAN BAPAK SAAT INI]\n${profileContext}` : '',
    activeChapter ? `[KONTEKS BAB MATERI]\n${formatChapterContext(activeChapter)}` : '',
    activeQuestion ? `[KONTEKS SOAL AKTIF]\n${formatQuestionContext(activeQuestion)}` : ''
  ]
    .filter(Boolean)
    .join('\n\n');

  const recentHistory = history.slice(-8).map((h) => ({
    role: h.role,
    content: h.content
  }));

  const userPrompt = contextBlock ? `${contextBlock}\n\n[PERTANYAAN BAPAK]\n${message}` : message;
  const messages = [...recentHistory, { role: 'user', content: userPrompt }];

  try {
    const result = await callRouter({
      systemPrompt: TUTOR_SYSTEM_PROMPT,
      messages,
      temperature: 0.35,
      maxTokens: 2400
    });
    return { ok: true, mode: 'live', model: result.model, text: result.text };
  } catch (err) {
    return {
      ok: true,
      mode: 'offline',
      error: err.message,
      text: buildOfflineFallback({ message, activeQuestion, activeChapter, profileContext })
    };
  }
}

/**
 * Meminta AI membuat 5 soal latihan adaptif baru berformat JSON tervalidasi.
 */
export async function generateAdaptiveQuestions({
  profileContext,
  targetTopic = 'lemah',
  levelFilter = 'all_24',
  count = 5
}) {
  const levelInstruction =
    levelFilter === 'lv23'
      ? 'Fokuskan Mansoskul pada jenjang Pengawas / JF Muda (Level 2-3).'
      : levelFilter === 'lv34'
        ? 'Fokuskan Mansoskul pada jenjang Administrator / JF Madya (Level 3-4).'
        : 'Campurkan skenario Pengawas (Level 2-3) dan Administrator (Level 3-4).';

  const topicInstruction =
    targetTopic === 'logika_math'
      ? 'Fokuskan seluruh 5 soal pada Tes Potensi subtopik "verbal" (logika silogisme/analitis) dan "numerik" (deret angka, persentase anggaran, perbandingan kerja) dengan pembahasan langkah demi langkah yang sangat jelas.'
      : targetTopic === 'lemah'
        ? 'Prioritaskan aspek/subtopik terlemah sesuai profil latihan di bawah (jika belum ada data, prioritaskan Logika, Matematika Numerik, dan Mansoskul).'
        : `Fokuskan seluruh ${count} soal pada topik: ${targetTopic}.`;

  const schemaPrompt = `Buatkan tepat ${count} soal latihan baru Ujian ProASN BKN 2026 dalam Bahasa Indonesia yang realistis, bermutu tinggi, dan ramah dibaca di layar HP.
${levelInstruction}
${topicInstruction}

[PROFIL LATIHAN]
${profileContext}

BALAS HANYA DENGAN JSON ARRAY VALID (tanpa teks pengantar, tanpa markdown tambahan) berisi ${count} objek dengan skema KETAT berikut:

Jika category adalah "mansoskul_lv23" atau "mansoskul_lv34":
{
  "category": "mansoskul_lv23" atau "mansoskul_lv34",
  "subtopic": salah satu dari ["integritas","kerja_sama","komunikasi","orientasi_hasil","pelayanan_publik","pengembangan","mengelola_perubahan","pengambilan_keputusan","perekat_bangsa"],
  "competency": "Nama Kompetensi",
  "type": "sjt",
  "levelTag": "Level 2–3 (Pengawas / JF Muda)" atau "Level 3–4 (Administrator / JF Madya)",
  "question": "Teks studi kasus birokrasi...",
  "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
  "scores": [angka 1..4 yang berbeda untuk masing-masing opsi, acak posisinya jangan selalu indeks 0 yang bernilai 4],
  "explanation": "Penjelasan langkah demi langkah mengapa opsi skor 4 terbaik..."
}

Jika category adalah "potensi" atau "literasi_digital":
{
  "category": "potensi" atau "literasi_digital",
  "subtopic": untuk potensi pilih ["verbal","numerik","kepribadian"], untuk literasi_digital pilih ["cakap","aman","budaya","etika"],
  "type": "mcq",
  "levelTag": "Umum (Semua Jenjang)",
  "question": "Teks pertanyaan...",
  "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
  "correctIndex": 0..3,
  "explanation": "Pembahasan langkah demi langkah (Langkah 1, Langkah 2, Langkah 3) yang sangat mudah diikuti..."
}`;

  try {
    const result = await callRouter({
      systemPrompt: 'Anda adalah pembuat soal asesmen resmi BKN (ProASN). Keluarkan HANYA JSON array valid.',
      messages: [{ role: 'user', content: schemaPrompt }],
      temperature: 0.5,
      maxTokens: 4500
    });

    const cleaned = result.text
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    const startIdx = cleaned.indexOf('[');
    const endIdx = cleaned.lastIndexOf(']');
    if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
      throw new Error('Format JSON dari AI tidak ditemukan.');
    }

    const parsed = JSON.parse(cleaned.slice(startIdx, endIdx + 1));
    if (!Array.isArray(parsed)) {
      throw new Error('Hasil AI bukan array soal.');
    }

    const validCategories = new Set(['potensi', 'mansoskul_lv23', 'mansoskul_lv34', 'literasi_digital']);
    const stamp = Date.now();
    const validated = [];

    parsed.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const category = validCategories.has(item.category) ? item.category : 'potensi';
      const questionText = typeof item.question === 'string' ? item.question.trim() : '';
      const options = Array.isArray(item.options)
        ? item.options.map((o) => String(o || '').trim()).filter(Boolean)
        : [];
      const explanation = typeof item.explanation === 'string' ? item.explanation.trim() : '';

      if (!questionText || options.length !== 4 || !explanation) return;

      const isSjt = category.startsWith('mansoskul') || item.type === 'sjt';
      if (isSjt) {
        const scores = Array.isArray(item.scores) ? item.scores.map((n) => Number(n)) : [];
        if (scores.length !== 4 || scores.some((n) => !Number.isFinite(n) || n < 1 || n > 4)) return;
        if (Math.max(...scores) !== 4) return;
        validated.push({
          id: `ai_${stamp}_${idx}`,
          category: category.startsWith('mansoskul') ? category : 'mansoskul_lv23',
          subtopic: typeof item.subtopic === 'string' && item.subtopic.trim() ? item.subtopic.trim() : 'integritas',
          competency: typeof item.competency === 'string' ? item.competency.trim() : 'Manajerial & Sosial Kultural',
          type: 'sjt',
          levelTag:
            typeof item.levelTag === 'string' && item.levelTag.trim()
              ? item.levelTag.trim()
              : category === 'mansoskul_lv34'
                ? 'Level 3–4 (Administrator / JF Madya)'
                : 'Level 2–3 (Pengawas / JF Muda)',
          question: questionText,
          options,
          scores,
          explanation,
          isAiGenerated: true
        });
      } else {
        const correctIndex = Number(item.correctIndex);
        if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) return;
        validated.push({
          id: `ai_${stamp}_${idx}`,
          category: category === 'potensi' ? 'potensi' : 'literasi_digital',
          subtopic:
            typeof item.subtopic === 'string' && item.subtopic.trim()
              ? item.subtopic.trim()
              : category === 'potensi'
                ? 'numerik'
                : 'aman',
          type: 'mcq',
          levelTag: 'Umum (Semua Jenjang)',
          question: questionText,
          options,
          correctIndex,
          explanation,
          isAiGenerated: true
        });
      }
    });

    if (validated.length === 0) {
      throw new Error('Tidak ada soal valid yang lolos pemeriksaan format. Silakan coba lagi.');
    }

    return { ok: true, questions: validated, model: result.model };
  } catch (err) {
    return {
      ok: false,
      questions: [],
      error: `Gagal membuat soal adaptif: ${err.message}`
    };
  }
}

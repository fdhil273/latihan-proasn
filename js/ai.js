/**
 * Klien AI Bawaan (Zero-Config untuk Perangkat Bapak) + Fallback Offline Otomatis
 * Terhubung ke gateway AI bawaan dengan rantai fallback model cepat Bahasa Indonesia.
 */

import { SUBTOPIC_LABELS } from './data/questions.js';

const ENDPOINT = 'https://griphubrouter.web.id/v1/chat/completions';
const API_KEY = 'sk-f7c1cf87505b4556-e5kyg7-475c5a6e';
const MODEL_FALLBACK_CHAIN = ['gemini-3.8-flash', 'gpt-6-luna', 'claude-haiku-5.5'];

export function isAiReady() {
  return true;
}

const TUTOR_SYSTEM_PROMPT = `Anda adalah "Asisten Belajar ProASN", pendamping belajar khusus untuk seorang ASN senior (sapa dengan ramah dan hormat menggunakan "Bapak") yang besok akan mengikuti Ujian Profiling ASN (ProASN) BKN 2026 untuk jenjang Pengawas (Level 2-3) dan Administrator (Level 3-4).

Pedoman Jawaban:
1. Gunakan Bahasa Indonesia yang hangat, sopan, sabar, dan mudah dipahami orang tua.
2. Buat jawaban ringkas, terstruktur dengan paragraf pendek atau poin bernomor, jangan bertele-tele.
3. Selalu berlandaskan ketentuan resmi SE Kepala BKN No. 6 Tahun 2026 (5 aspek / 16 subtes, 621 soal, maks 180 menit, tanpa passing grade, pemetaan 9-Box Talent Pool) dan PermenPANRB No. 38 Tahun 2017 (8 Kompetensi Manajerial + 1 Sosial Kultural).
4. Bila membahas soal Mansoskul SJT, jelaskan secara gamblang mengapa opsi skor 4 paling ideal dibanding pilihan lain yang tampak mirip.
5. Bila diminta menyusun saran belajar, sesuaikan langsung dengan riwayat kekuatan dan kelemahan Bapak dari profil latihan.`;

async function callSingleModel({ model, systemPrompt, messages, temperature = 0.4, maxTokens = 2200 }) {
  const payloadMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'assistant' : 'user',
      content: String(m.content || '')
    }))
  ];

  const res = await fetch(ENDPOINT, {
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
  });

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

async function callRouter({ systemPrompt, messages, temperature = 0.4, maxTokens = 2200 }) {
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

/**
 * Format deskripsi soal aktif agar mudah dibaca AI maupun fallback offline.
 */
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

/**
 * Fallback otomatis apabila koneksi internet HP sedang terputus sementara.
 */
function buildOfflineFallback({ message, activeQuestion, profileContext }) {
  const lower = String(message || '').toLowerCase();
  const letters = ['A', 'B', 'C', 'D'];

  if (activeQuestion) {
    let bestIdx = activeQuestion.correctIndex ?? 0;
    if (activeQuestion.type === 'sjt' && Array.isArray(activeQuestion.scores)) {
      bestIdx = activeQuestion.scores.indexOf(Math.max(...activeQuestion.scores));
    }

    return [
      'Koneksi internet sedang kurang stabil, namun berikut panduan cepat dari pembahasan bawaan untuk soal yang sedang Bapak buka:',
      '',
      `**Pilihan Terbaik (${letters[bestIdx]}):** ${activeQuestion.options[bestIdx]}`,
      `**Inti Pembahasan:** ${activeQuestion.explanation}`,
      '',
      activeQuestion.type === 'sjt'
        ? '**Trik Cepat Mansoskul:** Cari jawaban yang **aktif menyelesaikan masalah secara kolaboratif**, **patuh aturan/SOP**, dan **mengutamakan pelayanan atau pembinaan tim** — hindari pilihan yang menghindar, menyalahkan, atau memaklumi pelanggaran.'
        : '**Trik Cepat:** Eliminasi opsi yang ekstrem/terlalu sempit, lalu cocokkan dengan aturan dasar materi yang diuji.'
    ].join('\n');
  }

  if (lower.includes('lemah') || lower.includes('analisis') || lower.includes('saran') || lower.includes('siap')) {
    return [
      'Koneksi sedang kurang stabil, berikut ringkasan otomatis dari catatan latihan Bapak saat ini:',
      '',
      profileContext,
      '',
      '**Rekomendasi Malam Ini:**',
      '1. Kerjakan 10–15 soal di menu **Latihan Adaptif** supaya bagian yang masih keliru otomatis muncul kembali.',
      '2. Coba minimal 1 kali **Simulasi Kilat CAT** agar terbiasa dengan kotak nomor **Merah (belum)** dan **Hijau (sudah)**.'
    ].join('\n');
  }

  return [
    'Koneksi internet sedang kurang stabil sementara. Berikut ringkasan penting persiapan **ProASN BKN 2026**:',
    '- **Format 2026:** 5 Aspek / 16 Subtes (621 soal), waktu maksimal **180 menit**.',
    '- **Penilaian:** Tidak ada nilai gugur (*passing grade*); hasilnya memetakan profil talenta (*9-Box Matrix*) di SIASN.',
    '- **Di ruang tes:** Kotak nomor **Merah** = belum dijawab, **Hijau** = sudah dijawab. Jika layar macet tekan **F5**, dan jangan lupa klik **SELESAI → YA** serta isi **kuesioner evaluasi** di akhir.',
    '',
    'Silakan coba kirim pertanyaan lagi saat sinyal kembali normal.'
  ].join('\n');
}

export async function askAiTutor({ message, history = [], activeQuestion = null, profileContext = '' }) {
  const contextBlock = [
    profileContext ? `[PROFIL LATIHAN BAPAK SAAT INI]\n${profileContext}` : '',
    activeQuestion ? `[KONTEKS SOAL AKTIF]\n${formatQuestionContext(activeQuestion)}` : ''
  ]
    .filter(Boolean)
    .join('\n\n');

  const recentHistory = history.slice(-8).map((h) => ({
    role: h.role,
    content: h.content
  }));

  const userPrompt = contextBlock ? `${contextBlock}\n\n[PERTANYAAN USER]\n${message}` : message;
  const messages = [...recentHistory, { role: 'user', content: userPrompt }];

  try {
    const result = await callRouter({
      systemPrompt: TUTOR_SYSTEM_PROMPT,
      messages,
      temperature: 0.45,
      maxTokens: 2200
    });
    return { ok: true, mode: 'live', model: result.model, text: result.text };
  } catch (err) {
    return {
      ok: true,
      mode: 'offline',
      error: err.message,
      text: buildOfflineFallback({ message, activeQuestion, profileContext })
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
    targetTopic === 'lemah'
      ? 'Prioritaskan aspek/subtopik terlemah sesuai profil latihan di bawah.'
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
  "explanation": "Penjelasan mengapa opsi skor 4 terbaik..."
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
  "explanation": "Pembahasan singkat jelas..."
}`;

  try {
    const result = await callRouter({
      systemPrompt: 'Anda adalah pembuat soal asesmen resmi BKN (ProASN). Keluarkan HANYA JSON array valid.',
      messages: [{ role: 'user', content: schemaPrompt }],
      temperature: 0.6,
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
      const category = validCategories.has(item.category) ? item.category : 'mansoskul_lv23';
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
                ? 'verbal'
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

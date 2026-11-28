/**
 * Klien AI Multi-Provider (BYOK - Bring Your Own Key) + Asisten Offline Cerdas
 * API key TIDAK PERNAH disimpan di kode sumber — hanya tersimpan di localStorage perangkat pengguna.
 */

import { SUBTOPIC_LABELS } from './data/questions.js';

const AI_CONFIG_KEY = 'proasn_ai_config_v1';

const DEFAULT_AI_CONFIG = {
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.5-flash',
  baseUrl: ''
};

export function getAiConfig() {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (!raw) return { ...DEFAULT_AI_CONFIG };
    const parsed = JSON.parse(raw);
    return {
      provider: ['gemini', 'openai', 'custom'].includes(parsed?.provider) ? parsed.provider : 'gemini',
      apiKey: typeof parsed?.apiKey === 'string' ? parsed.apiKey.trim() : '',
      model: typeof parsed?.model === 'string' && parsed.model.trim() ? parsed.model.trim() : 'gemini-2.5-flash',
      baseUrl: typeof parsed?.baseUrl === 'string' ? parsed.baseUrl.trim() : ''
    };
  } catch {
    return { ...DEFAULT_AI_CONFIG };
  }
}

export function saveAiConfig(cfg) {
  const clean = {
    provider: ['gemini', 'openai', 'custom'].includes(cfg?.provider) ? cfg.provider : 'gemini',
    apiKey: typeof cfg?.apiKey === 'string' ? cfg.apiKey.trim() : '',
    model: typeof cfg?.model === 'string' && cfg.model.trim() ? cfg.model.trim() : 'gemini-2.5-flash',
    baseUrl: typeof cfg?.baseUrl === 'string' ? cfg.baseUrl.trim() : ''
  };
  try {
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(clean));
  } catch {
    // Abaikan error penyimpanan privat
  }
  return clean;
}

export function clearAiConfig() {
  try {
    localStorage.removeItem(AI_CONFIG_KEY);
  } catch {
    // Abaikan
  }
  return { ...DEFAULT_AI_CONFIG };
}

export function hasApiKey() {
  return Boolean(getAiConfig().apiKey);
}

const TUTOR_SYSTEM_PROMPT = `Anda adalah "Asisten Belajar ProASN", pendamping belajar khusus untuk seorang ASN senior (sapa dengan ramah dan hormat menggunakan "Bapak") yang besok akan mengikuti Ujian Profiling ASN (ProASN) BKN 2026 untuk jenjang Pengawas (Level 2-3) dan Administrator (Level 3-4).

Pedoman Jawaban:
1. Gunakan Bahasa Indonesia yang hangat, sopan, sabar, dan mudah dipahami orang tua.
2. Buat jawaban ringkas, terstruktur dengan paragraf pendek atau poin bernomor, jangan bertele-tele.
3. Selalu berlandaskan ketentuan resmi SE Kepala BKN No. 6 Tahun 2026 (5 aspek / 16 subtes, 621 soal, maks 180 menit, tanpa passing grade, pemetaan 9-Box Talent Pool) dan PermenPANRB No. 38 Tahun 2017 (8 Kompetensi Manajerial + 1 Sosial Kultural).
4. Bila membahas soal Mansoskul SJT, jelaskan secara gamblang mengapa opsi skor 4 paling ideal dibanding pilihan lain yang tampak mirip.
5. Bila diminta menyusun saran belajar, sesuaikan langsung dengan riwayat kekuatan dan kelemahan Bapak dari profil latihan.`;

function resolveOpenAiEndpoint(cfg) {
  const rawBase =
    cfg.provider === 'openai'
      ? 'https://api.openai.com/v1'
      : (cfg.baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  if (rawBase.endsWith('/chat/completions')) return rawBase;
  return `${rawBase}/chat/completions`;
}

async function callGemini({ apiKey, model, systemPrompt, messages, temperature = 0.4, maxTokens = 1200 }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  // Normalisasi agar role bergantian user -> model -> user dan selalu dimulai dari user
  const contents = [];
  for (const msg of messages) {
    const role = msg.role === 'assistant' || msg.role === 'model' ? 'model' : 'user';
    const text = String(msg.content || '').trim();
    if (!text) continue;
    if (contents.length === 0 && role !== 'user') continue;
    const prev = contents[contents.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n\n${text}`;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens
      }
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(errMsg);
  }

  const candidateText =
    data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join('')
      .trim() || '';
  if (!candidateText) {
    throw new Error('Respons Gemini kosong. Coba ulangi pertanyaan.');
  }
  return candidateText;
}

async function callOpenAiCompatible({ cfg, systemPrompt, messages, temperature = 0.4, maxTokens = 1200 }) {
  const endpoint = resolveOpenAiEndpoint(cfg);
  const payloadMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'assistant' : 'user',
      content: String(m.content || '')
    }))
  ];

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.apiKey}`
    },
    body: JSON.stringify({
      model: cfg.model,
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
    throw new Error('Respons model kosong. Coba ulangi pertanyaan.');
  }
  return text;
}

async function callProvider(cfg, { systemPrompt, messages, temperature = 0.4, maxTokens = 1200 }) {
  if (!cfg.apiKey) {
    throw new Error('API key belum diisi.');
  }
  if (cfg.provider === 'gemini') {
    return callGemini({
      apiKey: cfg.apiKey,
      model: cfg.model || 'gemini-2.5-flash',
      systemPrompt,
      messages,
      temperature,
      maxTokens
    });
  }
  return callOpenAiCompatible({
    cfg,
    systemPrompt,
    messages,
    temperature,
    maxTokens
  });
}

export async function testAiConnection(cfg) {
  if (!cfg?.apiKey?.trim()) {
    return { ok: false, message: 'Masukkan API key terlebih dahulu.' };
  }
  if (cfg.provider === 'custom' && !cfg.baseUrl?.trim()) {
    return { ok: false, message: 'Untuk endpoint kustom (Groq/OpenRouter), isi Base URL terlebih dahulu.' };
  }
  try {
    const reply = await callProvider(cfg, {
      systemPrompt: 'Balas singkat dalam 1 kalimat Bahasa Indonesia.',
      messages: [{ role: 'user', content: 'Tes koneksi: jawab "Siap membantu Bapak belajar ProASN."' }],
      temperature: 0.1,
      maxTokens: 80
    });
    return { ok: true, message: `Koneksi berhasil! Balasan AI: "${reply}"` };
  } catch (err) {
    return { ok: false, message: `Gagal terhubung: ${err.message}` };
  }
}

/**
 * Format deskripsi soal aktif agar mudah dibaca AI maupun mode offline.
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
    `Soal yang sedang dibuka (${q.levelTag || q.category} - ${SUBTOPIC_LABELS[q.subtopic] || q.subtopic}):`,
    q.question,
    optionsText,
    `Penjelasan bank soal: ${q.explanation}`
  ].join('\n');
}

/**
 * Balasan asisten offline cerdas bila pengguna belum memasukkan API key.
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
      'Saya sedang berjalan dalam **Mode Asisten Offline** (API key AI belum dimasukkan di menu **Pengaturan AI**), namun saya tetap bisa membantu menjelaskan soal yang sedang Bapak buka:',
      '',
      `**Pilihan Terbaik (${letters[bestIdx]}):** ${activeQuestion.options[bestIdx]}`,
      `**Inti Pembahasan:** ${activeQuestion.explanation}`,
      '',
      activeQuestion.type === 'sjt'
        ? '**Trik Cepat Mansoskul:** Cari jawaban yang **aktif menyelesaikan masalah secara kolaboratif**, **patuh aturan/SOP**, dan **mengutamakan pelayanan atau pembinaan tim** — hindari pilihan yang menghindar, menyalahkan, atau memaklumi pelanggaran.'
        : '**Trik Cepat:** Eliminasi opsi yang ekstrem/terlalu sempit, lalu cocokkan dengan aturan dasar materi yang diuji.',
      '',
      'Jika Bapak/Anak ingin tanya jawab bebas dengan AI sungguhan atau membuat soal adaptif baru, silakan tempel API key di tombol **Pengaturan AI** di kanan atas.'
    ].join('\n');
  }

  if (lower.includes('lemah') || lower.includes('analisis') || lower.includes('saran') || lower.includes('siap')) {
    return [
      'Berikut ringkasan cepat **Mode Asisten Offline** berdasarkan catatan latihan Bapak saat ini:',
      '',
      profileContext,
      '',
      '**Rekomendasi Malam Ini:**',
      '1. Kerjakan 10–15 soal di menu **Latihan Adaptif** supaya bagian yang masih keliru otomatis muncul kembali.',
      '2. Coba minimal 1 kali **Simulasi Kilat CAT** agar terbiasa dengan kotak nomor **Merah (belum)** dan **Hijau (sudah)**.',
      '3. Untuk tanya-jawab interaktif yang lebih luwes, silakan isi API key di **Pengaturan AI**.'
    ].join('\n');
  }

  if (lower.includes('tripatha') || lower.includes('talent dna') || lower.includes('kuesioner')) {
    return [
      '**Panduan Cepat Tripatha Karier & Talent DNA (Mode Offline):**',
      '- Tidak ada jawaban benar atau salah pada kuesioner ini.',
      '- Jawab dengan **jujur dan konsisten** sesuai kebiasaan kerja Bapak sehari-hari.',
      '- Sistem mengecek kekonsistenan pernyataan yang berulang dengan redaksi berbeda.',
      '- Coba tab **Kuesioner** di bawah untuk melatih konsistensi Bapak sebelum ujian besok!'
    ].join('\n');
  }

  return [
    'Halo Bapak! Saat ini saya menggunakan **Mode Asisten Offline** karena API key AI belum diisi pada tombol **Pengaturan AI**.',
    '',
    '**Ringkasan Cepat Ujian ProASN Besok:**',
    '- **Format 2026:** 5 Aspek / 16 Subtes (621 soal), waktu maksimal **180 menit**.',
    '- **Penilaian:** Tidak ada nilai gugur (*passing grade*); hasilnya memetakan profil talenta (*9-Box Matrix*) di SIASN.',
    '- **Di ruang tes:** Kotak nomor **Merah** = belum dijawab, **Hijau** = sudah dijawab. Jika layar macet tekan **F5**, dan jangan lupa klik **SELESAI → YA** serta isi **kuesioner evaluasi** di akhir.',
    '',
    'Silakan buka soal mana saja lalu tekan **"Bingung? Tanya AI"**, atau masukkan API key di **Pengaturan AI** untuk mengaktifkan Tutor AI penuh!'
  ].join('\n');
}

export async function askAiTutor({ message, history = [], activeQuestion = null, profileContext = '' }) {
  const cfg = getAiConfig();
  if (!cfg.apiKey) {
    return {
      ok: true,
      mode: 'offline',
      text: buildOfflineFallback({ message, activeQuestion, profileContext })
    };
  }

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
    const text = await callProvider(cfg, {
      systemPrompt: TUTOR_SYSTEM_PROMPT,
      messages,
      temperature: 0.45,
      maxTokens: 1100
    });
    return { ok: true, mode: 'live', text };
  } catch (err) {
    return {
      ok: false,
      mode: 'live',
      error: `Gagal memanggil AI (${err.message}). Periksa kembali API key / nama model di Pengaturan AI, atau gunakan pembahasan bawaan.`,
      text: ''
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
  const cfg = getAiConfig();
  if (!cfg.apiKey) {
    return {
      ok: false,
      questions: [],
      error: 'API key belum diatur. Buka Pengaturan AI di pojok kanan atas untuk memasukkan API key agar AI bisa membuat soal baru.'
    };
  }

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
    const rawText = await callProvider(cfg, {
      systemPrompt: 'Anda adalah pembuat soal asesmen resmi BKN (ProASN). Keluarkan HANYA JSON array valid.',
      messages: [{ role: 'user', content: schemaPrompt }],
      temperature: 0.6,
      maxTokens: 2800
    });

    const cleaned = rawText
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

    return { ok: true, questions: validated };
  } catch (err) {
    return {
      ok: false,
      questions: [],
      error: `Gagal membuat soal adaptif: ${err.message}`
    };
  }
}

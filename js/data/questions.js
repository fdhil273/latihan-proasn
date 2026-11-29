/**
 * Bank Soal Latihan ProASN BKN 2026 (115 Butir Terkurasi)
 * - 45 soal Tes Potensi (15 Verbal/Logika, 20 Numerik/Matematika, 5 Figural SVG, 5 Kepribadian)
 * - 15 soal Mansoskul Level 2-3 (Pengawas / JF Muda) - SJT skor 1-4
 * - 15 soal Mansoskul Level 3-4 (Administrator / JF Madya) - SJT skor 1-4
 * - 25 soal Literasi Digital (7 Cakap, 7 Aman, 5 Budaya, 6 Etika)
 * - 15 butir Kuesioner Tripatha Karier & Talent DNA
 */

export const CATEGORY_META = {
  potensi: {
    id: 'potensi',
    label: 'Tes Potensi',
    shortLabel: 'Potensi',
    description: 'Verbal, Numerik, Figural, dan Kepribadian Kerja'
  },
  mansoskul_lv23: {
    id: 'mansoskul_lv23',
    label: 'Mansoskul Level 2–3 (Pengawas / JF Muda)',
    shortLabel: 'Mansoskul Lv 2–3',
    description: 'Studi kasus operasional tim & pelayanan publik (skor 1–4)'
  },
  mansoskul_lv34: {
    id: 'mansoskul_lv34',
    label: 'Mansoskul Level 3–4 (Administrator / JF Madya)',
    shortLabel: 'Mansoskul Lv 3–4',
    description: 'Studi kasus koordinasi lintas unit, kebijakan & perubahan (skor 1–4)'
  },
  literasi_digital: {
    id: 'literasi_digital',
    label: 'Literasi Digital ASN',
    shortLabel: 'Literasi Digital',
    description: '4 Pilar: Cakap, Aman, Budaya, dan Etika Digital'
  }
};

export const SUBTOPIC_LABELS = {
  verbal: 'Penalaran Verbal',
  numerik: 'Penalaran Numerik',
  logika: 'Penalaran Logika',
  figural: 'Penalaran Figural',
  kepribadian: 'Kepribadian & Konsistensi',
  integritas: 'Integritas',
  kerja_sama: 'Kerja Sama',
  komunikasi: 'Komunikasi',
  orientasi_hasil: 'Orientasi pada Hasil',
  pelayanan_publik: 'Pelayanan Publik',
  pengembangan: 'Pengembangan Diri & Orang Lain',
  mengelola_perubahan: 'Mengelola Perubahan',
  pengambilan_keputusan: 'Pengambilan Keputusan',
  perekat_bangsa: 'Sosial Kultural (Perekat Bangsa)',
  cakap: 'Cakap Digital',
  aman: 'Aman Digital',
  budaya: 'Budaya Digital',
  etika: 'Etika Digital'
};

export const QUESTION_BANK = [
  // =========================================================================
  // 1. TES POTENSI — VERBAL (10 Soal)
  // =========================================================================
  {
    id: 'pot_v1',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Sinonim (persamaan arti) yang paling tepat untuk kata AKUNTABEL dalam tata kelola pemerintahan adalah...',
    options: [
      'Dapat dipertanggungjawabkan',
      'Bersifat rahasia dan tertutup',
      'Dilakukan secara mendadak',
      'Berorientasi pada keuntungan'
    ],
    correctIndex: 0,
    explanation: 'Akuntabel berarti setiap kegiatan dan hasil akhir kinerja penyelenggara negara harus dapat dipertanggungjawabkan secara transparan kepada masyarakat dan aturan yang berlaku.'
  },
  {
    id: 'pot_v2',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Antonim (lawan kata) yang paling tepat untuk kata STAGNAN adalah...',
    options: [
      'Statis',
      'Tertahan',
      'Dinamis',
      'Terpusat'
    ],
    correctIndex: 2,
    explanation: 'Stagnan berarti terhenti, macet, atau tidak berkembang. Lawan katanya adalah dinamis (terus bergerak, berkembang, dan menyesuaikan diri).'
  },
  {
    id: 'pot_v3',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Pilih pasangan kata yang memiliki hubungan analogi setara: ANGGARAN : AUDIT = ... : ...',
    options: [
      'Pasien : Rumah Sakit',
      'Kinerja : Evaluasi',
      'Pegawai : Pensiun',
      'Dokumen : Lemari'
    ],
    correctIndex: 1,
    explanation: 'Anggaran diperiksa kesesuaian dan akurasinya melalui proses Audit; sama halnya Kinerja diperiksa pencapaiannya melalui proses Evaluasi.'
  },
  {
    id: 'pot_v4',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Analogi kata: REGULASI : KEPATUHAN = KOMPAS : ...',
    options: [
      'Kapal',
      'Arah',
      'Lautan',
      'Nakhoda'
    ],
    correctIndex: 1,
    explanation: 'Regulasi menjadi pedoman untuk memastikan Kepatuhan, sebagaimana Kompas menjadi alat pedoman untuk menunjukkan Arah.'
  },
  {
    id: 'pot_v5',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Semua peserta ProASN wajib membawa kartu peserta dan KTP asli. Pak Rudi adalah peserta ProASN Sesi I. Simpulan yang paling tepat adalah...',
    options: [
      'Pak Rudi mungkin hanya membawa KTP asli saja',
      'Pak Rudi wajib membawa kartu peserta dan KTP asli',
      'Semua pemilik KTP asli adalah peserta ProASN Sesi I',
      'Pak Rudi tidak wajib ikut tes jika lupa membawa kartu peserta'
    ],
    correctIndex: 1,
    explanation: 'Premis umum menyebut "Semua peserta ProASN wajib membawa kartu peserta dan KTP asli". Karena Pak Rudi termasuk peserta ProASN, maka kewajiban tersebut berlaku mutlak bagi Pak Rudi.'
  },
  {
    id: 'pot_v6',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Sebagian ASN di Bidang Pelayanan sudah mahir menggunakan aplikasi e-Kinerja. Semua pegawai yang mahir aplikasi e-Kinerja telah mengikuti bimbingan teknis. Simpulan yang paling sah adalah...',
    options: [
      'Semua ASN di Bidang Pelayanan telah mengikuti bimbingan teknis',
      'Sebagian ASN di Bidang Pelayanan telah mengikuti bimbingan teknis',
      'Tidak ada ASN Bidang Pelayanan yang mengikuti bimbingan teknis',
      'Semua peserta bimbingan teknis berasal dari Bidang Pelayanan'
    ],
    correctIndex: 1,
    explanation: 'Karena hanya "sebagian" ASN Bidang Pelayanan yang mahir e-Kinerja dan seluruh yang mahir pasti ikut bimbingan teknis, maka simpulan yang pasti benar adalah "sebagian" ASN Bidang Pelayanan telah mengikuti bimbingan teknis.'
  },
  {
    id: 'pot_v7',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Sinonim yang paling tepat untuk kata MITIGASI dalam manajemen risiko adalah...',
    options: [
      'Pengabaian',
      'Pengurangan dampak',
      'Penambahan biaya',
      'Penundaan keputusan'
    ],
    correctIndex: 1,
    explanation: 'Mitigasi berarti upaya terencana untuk mengurangi risiko, keparahan, atau dampak buruk dari suatu masalah atau bencana sebelum maupun saat terjadi.'
  },
  {
    id: 'pot_v8',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Jika sistem jaringan kantor pulih, maka layanan verifikasi berkas kembali berjalan normal. Layanan verifikasi berkas saat ini belum berjalan normal. Simpulan yang tepat adalah...',
    options: [
      'Sistem jaringan kantor sudah pulih',
      'Sistem jaringan kantor belum pulih',
      'Semua berkas hilang dari sistem',
      'Pegawai sedang libur bersama'
    ],
    correctIndex: 1,
    explanation: 'Ini pola logika modus tollens: Jika P maka Q; ternyata bukan Q (belum berjalan normal), maka kesimpulannya pasti bukan P (sistem jaringan kantor belum pulih).'
  },
  {
    id: 'pot_v9',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Antonim (lawan kata) yang paling tepat untuk kata KOHEREN dalam penyusunan laporan kinerja adalah...',
    options: [
      'Selaras',
      'Terhubung',
      'Terpecah / tidak nyambung',
      'Konsisten'
    ],
    correctIndex: 2,
    explanation: 'Koheren berarti berhubungan secara logis, padu, dan selaras. Lawan katanya adalah terpecah-pecah atau tidak nyambung (inkoheren).'
  },
  {
    id: 'pot_v10',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dalam antrean rapat paparan anggaran: Bidang A tampil lebih dulu dari Bidang C. Bidang B tampil tepat sebelum Bidang A, sedangkan Bidang D tampil paling akhir. Urutan tampil dari awal ke akhir adalah...',
    options: [
      'A - B - C - D',
      'B - A - C - D',
      'B - C - A - D',
      'C - B - A - D'
    ],
    correctIndex: 1,
    explanation: 'Langkah 1: "B tepat sebelum A" ditulis B → A.\nLangkah 2: "A lebih dulu dari C" membuat urutan menjadi B → A → C.\nLangkah 3: "D paling akhir" memberi urutan final B - A - C - D.'
  },
  {
    id: 'pot_v11',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Ingkaran (negasi) yang paling tepat dari pernyataan: "Semua peserta apel pagi mengenakan seragam batik lengkap" adalah...',
    options: [
      'Semua peserta apel pagi tidak mengenakan seragam batik lengkap',
      'Ada atau sebagian peserta apel pagi yang tidak mengenakan seragam batik lengkap',
      'Tidak ada peserta apel pagi yang mengenakan seragam batik lengkap',
      'Sebagian peserta apel pagi mengenakan seragam batik lengkap'
    ],
    correctIndex: 1,
    explanation: 'Aturan Logika Ingkaran: Lawan dari kata "Semua" bukanlah "Semua tidak", melainkan cukup "Ada/Sebagian yang tidak". Jadi cukup ada satu atau sebagian peserta saja yang tidak memakai batik lengkap, pernyataan "Semua" sudah terbantahkan.'
  },
  {
    id: 'pot_v12',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Jika berkas pengajuan lengkap, maka surat izin terbit hari ini. Jika surat izin terbit hari ini, maka pemohon menerima notifikasi SMS. Kenyataannya, pemohon belum menerima notifikasi SMS. Simpulan yang paling sah adalah...',
    options: [
      'Berkas pengajuan sudah lengkap tetapi SMS gangguan',
      'Berkas pengajuan belum lengkap',
      'Surat izin sudah terbit hari ini namun lupa dikirim',
      'Pemohon salah mencantumkan nomor telepon'
    ],
    correctIndex: 1,
    explanation: 'Langkah 1 (Modus Tollens tahap akhir): Belum menerima SMS ⇒ surat izin BELUM terbit hari ini.\nLangkah 2 (Modus Tollens tahap awal): Surat izin belum terbit hari ini ⇒ berkas pengajuan BELUM lengkap.'
  },
  {
    id: 'pot_v13',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Semua pegawai yang bertugas di loket pelayanan mendapat pelatihan komunikasi publik. Sebagian pegawai Seksi Umum bertugas di loket pelayanan. Simpulan yang tepat adalah...',
    options: [
      'Semua pegawai Seksi Umum mendapat pelatihan komunikasi publik',
      'Sebagian pegawai Seksi Umum mendapat pelatihan komunikasi publik',
      'Semua peserta pelatihan komunikasi publik berasal dari Seksi Umum',
      'Pegawai Seksi Umum yang tidak di loket pasti sudah mendapat pelatihan'
    ],
    correctIndex: 1,
    explanation: 'Premis 1 memakai kata "Semua" (loket → pelatihan), Premis 2 memakai kata "Sebagian" (Seksi Umum → loket). Aturan silogisme: "Semua + Sebagian" menghasilkan kesimpulan "Sebagian pegawai Seksi Umum mendapat pelatihan komunikasi publik".'
  },
  {
    id: 'pot_v14',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Lima laporan dievaluasi berurutan: Laporan Q selesai sebelum P, tetapi setelah S. Laporan R selesai tepat setelah T, dan T adalah laporan paling pertama selesai. Laporan manakah yang selesai pada urutan ketiga?',
    options: [
      'Laporan Q',
      'Laporan R',
      'Laporan S',
      'Laporan P'
    ],
    correctIndex: 2,
    explanation: 'Langkah 1: T paling pertama (urutan 1), R tepat setelah T (urutan 2) → T - R.\nLangkah 2: Q sebelum P tetapi setelah S berarti urutan ketiganya adalah S - Q - P.\nLangkah 3: Gabungkan menjadi T (1) - R (2) - S (3) - Q (4) - P (5). Jadi urutan ketiga adalah Laporan S.'
  },
  {
    id: 'pot_v15',
    category: 'potensi',
    subtopic: 'verbal',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Pilih pasangan kata yang paling sepadan hubungannya: KREDIBILITAS : KEPERCAYAAN = LATIHAN : ...',
    options: [
      'Ruangan',
      'Kemahiran',
      'Buku',
      'Jam kerja'
    ],
    correctIndex: 1,
    explanation: 'Teknik Jembatan Kalimat: "Kredibilitas menumbuhkan/menghasilkan Kepercayaan", maka "Latihan menumbuhkan/menghasilkan Kemahiran".'
  },

  // =========================================================================
  // 2. TES POTENSI — NUMERIK & MATEMATIKA PRAKTIS (20 Soal)
  // =========================================================================
  {
    id: 'pot_n1',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret: 4, 7, 12, 19, 28, ...',
    options: ['37', '39', '41', '42'],
    correctIndex: 1,
    explanation: 'Selisih antar-suku bertambah +2 secara berturut-turut: +3, +5, +7, +9. Maka langkah berikutnya +11: 28 + 11 = 39.'
  },
  {
    id: 'pot_n2',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret: 5, 20, 10, 18, 15, 16, 20, ...',
    options: ['12', '14', '22', '25'],
    correctIndex: 1,
    explanation: 'Ini deret loncat 1 angka. Pola ganjil: 5, 10, 15, 20 (+5). Pola genap: 20, 18, 16 (-2). Maka angka berikutnya adalah 16 - 2 = 14.'
  },
  {
    id: 'pot_n3',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret: 2, 6, 12, 20, 30, ...',
    options: ['40', '42', '44', '46'],
    correctIndex: 1,
    explanation: 'Selisih antar-angka adalah bilangan genap berurutan: +4, +6, +8, +10. Langkah selanjutnya +12: 30 + 12 = 42.'
  },
  {
    id: 'pot_n4',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret: 3, 6, 18, 36, 108, ...',
    options: ['144', '216', '324', '180'],
    correctIndex: 1,
    explanation: 'Polanya bergantian ×2 lalu ×3: 3×2=6, 6×3=18, 18×2=36, 36×3=108. Langkah berikutnya adalah ×2: 108 × 2 = 216.'
  },
  {
    id: 'pot_n5',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Pagu anggaran kegiatan seksi sebesar Rp240.000.000. Hingga triwulan III realisasi mencapai 75%. Berapa sisa anggaran yang belum terserap?',
    options: ['Rp40.000.000', 'Rp50.000.000', 'Rp60.000.000', 'Rp80.000.000'],
    correctIndex: 2,
    explanation: 'Sisa anggaran = 100% - 75% = 25%. Nilai 25% (seperempat) dari Rp240.000.000 = Rp60.000.000.'
  },
  {
    id: 'pot_n6',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Sebanyak 6 staf dapat menyelesaikan verifikasi 360 berkas dalam 4 hari. Jika pimpinan meminta seluruh 360 berkas selesai dalam 3 hari dengan kecepatan kerja sama, berapa TOTAL staf yang dibutuhkan?',
    options: ['7 orang', '8 orang', '9 orang', '10 orang'],
    correctIndex: 1,
    explanation: 'Total beban kerja = 6 orang × 4 hari = 24 orang-hari. Untuk selesai dalam 3 hari, dibutuhkan 24 ÷ 3 = 8 staf.'
  },
  {
    id: 'pot_n7',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Rapat koordinasi dimulai pukul 08.30 WIB dan berlangsung 1 jam 45 menit, lalu langsung disambung paparan program selama 50 menit tanpa jeda. Pukul berapa seluruh kegiatan selesai?',
    options: ['10.55 WIB', '11.05 WIB', '11.15 WIB', '11.25 WIB'],
    correctIndex: 1,
    explanation: '08.30 + 1 jam 45 menit = 10.15 WIB. Lalu 10.15 + 50 menit = 11.05 WIB.'
  },
  {
    id: 'pot_n8',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Rata-rata waktu penyelesaian satu layanan izin sebelumnya 80 menit. Setelah menerapkan sistem digital, waktu layanan berkurang 35%. Berapa menit rata-rata waktu layanan sekarang?',
    options: ['48 menit', '52 menit', '56 menit', '60 menit'],
    correctIndex: 1,
    explanation: 'Pengurangan 35% × 80 menit = 28 menit. Maka waktu layanan baru = 80 - 28 = 52 menit.'
  },
  {
    id: 'pot_n9',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Anggaran Rp150.000.000 dialokasikan untuk pelatihan (40%), pengadaan alat kerja (35%), dan sisanya untuk operasional monitoring. Berapa rupiah dana operasional monitoring?',
    options: ['Rp30.000.000', 'Rp35.000.000', 'Rp37.500.000', 'Rp42.500.000'],
    correctIndex: 2,
    explanation: 'Sisa persentase = 100% - (40% + 35%) = 25%. Nilai 25% × Rp150.000.000 = Rp37.500.000.'
  },
  {
    id: 'pot_n10',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dari 4 kali evaluasi triwulan, rata-rata nilai capaian kinerja tim adalah 86. Tiga triwulan pertama memperoleh nilai 82, 85, dan 89. Berapa nilai triwulan keempat?',
    options: ['86', '87', '88', '90'],
    correctIndex: 2,
    explanation: 'Langkah 1: Total nilai 4 triwulan = 4 × 86 = 344.\nLangkah 2: Jumlah tiga triwulan pertama = 82 + 85 + 89 = 256.\nLangkah 3: Nilai triwulan keempat = 344 - 256 = 88.'
  },
  {
    id: 'pot_n11',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret Fibonacci berikut: 3, 5, 8, 13, 21, ...',
    options: ['29', '32', '34', '36'],
    correctIndex: 2,
    explanation: 'Langkah 1: Cek pola penjumlahan dua angka sebelumnya: 3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21.\nLangkah 2: Angka berikutnya = 13 + 21 = 34.'
  },
  {
    id: 'pot_n12',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret loncat berikut: 100, 10, 90, 20, 80, 30, ...',
    options: ['40', '60', '70', '90'],
    correctIndex: 2,
    explanation: 'Langkah 1: Angka naik-turun menandakan deret loncat 1 suku.\nLangkah 2: Posisi ganjil (1, 3, 5, 7): 100, 90, 80, ... (selalu -10).\nLangkah 3: Posisi genap (2, 4, 6): 10, 20, 30 (+10).\nLangkah 4: Titik tanya di posisi ke-7 (ganjil) = 80 - 10 = 70.'
  },
  {
    id: 'pot_n13',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Tentukan angka berikutnya pada deret: 2, 5, 10, 17, 26, ...',
    options: ['35', '36', '37', '39'],
    correctIndex: 2,
    explanation: 'Cara 1 (Selisih ganjil): +3, +5, +7, +9, berikutnya +11 → 26 + 11 = 37.\nCara 2 (Kuadrat + 1): 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26, maka 6²+1 = 36+1 = 37.'
  },
  {
    id: 'pot_n14',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Pagu dana pemeliharaan perangkat kantor sebesar Rp320.000.000. Sebesar 12,5% dialokasikan untuk servis komputer dan jaringan. Berapa rupiah biaya servis tersebut?',
    options: ['Rp32.000.000', 'Rp40.000.000', 'Rp45.000.000', 'Rp48.000.000'],
    correctIndex: 1,
    explanation: 'Langkah 1: Hafalan pecahan istimewa: 12,5% sama persis dengan 1/8 (karena 25% = 1/4, dan 12,5% adalah setengahnya 25%).\nLangkah 2: Hitung 320.000.000 ÷ 8 = Rp40.000.000.'
  },
  {
    id: 'pot_n15',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Sebelum digitalisasi, tim memproses rata-rata 120 berkas per hari. Setelah memakai sistem baru, kapasitas proses naik 25%. Berapa berkas yang diproses per hari sekarang?',
    options: ['140 berkas', '145 berkas', '150 berkas', '155 berkas'],
    correctIndex: 2,
    explanation: 'Langkah 1: Ubah 25% menjadi pecahan 1/4.\nLangkah 2: Kenaikan = 1/4 × 120 = 30 berkas.\nLangkah 3: Kapasitas baru = 120 + 30 = 150 berkas per hari.'
  },
  {
    id: 'pot_n16',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Sebanyak 12 staf dapat merampungkan pendataan arsip dalam waktu 5 hari. Jika 2 staf ditugaskan ke lokasi lain sehingga tersisa 10 staf (kecepatan kerja sama), berapa hari pendataan arsip itu selesai?',
    options: ['4 hari', '5,5 hari', '6 hari', '7 hari'],
    correctIndex: 2,
    explanation: 'Langkah 1: Staf berkurang maka waktu selesai makin lama (Perbandingan Berbalik Nilai).\nLangkah 2: Hitung total beban = 12 orang × 5 hari = 60 orang-hari.\nLangkah 3: Dikerjakan 10 staf = 60 ÷ 10 = 6 hari.'
  },
  {
    id: 'pot_n17',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dalam 5 jam kerja, sebuah mesin pemindai memproses 75 dokumen arsip dengan kecepatan stabil. Berapa dokumen yang selesai dipindai dalam 8 jam kerja?',
    options: ['105 dokumen', '115 dokumen', '120 dokumen', '135 dokumen'],
    correctIndex: 2,
    explanation: 'Langkah 1: Makin lama waktu, makin banyak dokumen (Perbandingan Senilai).\nLangkah 2: Cari kecepatan per jam = 75 ÷ 5 = 15 dokumen per jam.\nLangkah 3: Dalam 8 jam = 8 × 15 = 120 dokumen.'
  },
  {
    id: 'pot_n18',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Bapak berangkat tugas luar pukul 07.15 WIB menempuh jarak 180 km dengan kecepatan rata-rata mobil 60 km/jam tanpa berhenti. Pukul berapa Bapak tiba di lokasi?',
    options: ['09.45 WIB', '10.00 WIB', '10.15 WIB', '10.30 WIB'],
    correctIndex: 2,
    explanation: 'Langkah 1: Hitung waktu tempuh = Jarak ÷ Kecepatan = 180 ÷ 60 = 3 jam.\nLangkah 2: Tambahkan ke jam berangkat = 07.15 + 3 jam = 10.15 WIB.'
  },
  {
    id: 'pot_n19',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Nilai rata-rata evaluasi kinerja 4 orang staf adalah 80. Kemudian bergabung 1 staf baru dengan nilai 90. Berapa rata-rata nilai kelima staf tersebut sekarang?',
    options: ['81', '82', '84', '85'],
    correctIndex: 1,
    explanation: 'Langkah 1: Total nilai 4 staf awal = 4 × 80 = 320.\nLangkah 2: Tambah 1 staf baru = 320 + 90 = 410.\nLangkah 3: Bagi dengan jumlah staf sekarang (5 orang) = 410 ÷ 5 = 82.'
  },
  {
    id: 'pot_n20',
    category: 'potensi',
    subtopic: 'numerik',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dana operasional Rp250.000.000 dibagi untuk Subbagian Perencanaan dan Subbagian Layanan dengan perbandingan 2 : 3. Berapa rupiah dana yang diterima Subbagian Layanan?',
    options: ['Rp100.000.000', 'Rp125.000.000', 'Rp150.000.000', 'Rp175.000.000'],
    correctIndex: 2,
    explanation: 'Langkah 1: Jumlahkan angka perbandingannya = 2 + 3 = 5 bagian.\nLangkah 2: Nilai 1 bagian = Rp250.000.000 ÷ 5 = Rp50.000.000.\nLangkah 3: Subbagian Layanan mendapat 3 bagian = 3 × Rp50.000.000 = Rp150.000.000.'
  },

  // =========================================================================
  // 3. TES POTENSI — FIGURAL SVG (5 Soal)
  // =========================================================================
  {
    id: 'pot_f1',
    category: 'potensi',
    subtopic: 'figural',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Perhatikan urutan rotasi panah pada gambar 1, 2, dan 3. Gambar manakah yang tepat untuk mengisi kotak tanda tanya (?)?',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="Pola rotasi panah: kotak 1 panah ke atas, kotak 2 panah ke kanan, kotak 3 panah ke bawah, kotak 4 tanda tanya">
      <rect x="6" y="14" width="76" height="76" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="14" y="29" font-size="11" font-weight="bold" fill="#475569">1</text>
      <path d="M44 72 V34 M44 34 L34 44 M44 34 L54 44" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

      <rect x="96" y="14" width="76" height="76" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="104" y="29" font-size="11" font-weight="bold" fill="#475569">2</text>
      <path d="M115 52 H153 M153 52 L143 42 M153 52 L143 62" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

      <rect x="186" y="14" width="76" height="76" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="194" y="29" font-size="11" font-weight="bold" fill="#475569">3</text>
      <path d="M224 34 V72 M224 72 L214 62 M224 72 L234 62" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

      <rect x="276" y="14" width="76" height="76" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="314" y="61" text-anchor="middle" font-size="26" font-weight="bold" fill="#1d4ed8">?</text>
    </svg>`,
    options: [
      'Panah menunjuk ke ATAS (jam 12)',
      'Panah menunjuk ke KANAN (jam 3)',
      'Panah menunjuk ke KIRI (jam 9)',
      'Panah menunjuk ke BAWAH (jam 6)'
    ],
    correctIndex: 2,
    explanation: 'Panah berputar 90° searah jarum jam setiap langkah: Atas → Kanan → Bawah → berikutnya pasti menunjuk ke Kiri (arah jam 9).'
  },
  {
    id: 'pot_f2',
    category: 'potensi',
    subtopic: 'figural',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Amati perubahan jumlah sisi bangun datar dan jumlah titik biru di dalamnya. Gambar manakah yang tepat untuk kotak (?)?',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="Pola bangun datar dan titik: segitiga dengan 1 titik, persegi dengan 2 titik, segilima dengan 3 titik, kotak 4 tanda tanya">
      <rect x="6" y="14" width="76" height="76" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="44,24 68,74 20,74" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="44" cy="58" r="4.5" fill="#1d4ed8"/>

      <rect x="96" y="14" width="76" height="76" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="110" y="28" width="48" height="48" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="126" cy="52" r="4.5" fill="#1d4ed8"/>
      <circle cx="142" cy="52" r="4.5" fill="#1d4ed8"/>

      <rect x="186" y="14" width="76" height="76" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="224,24 250,43 240,74 208,74 198,43" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="212" cy="54" r="4" fill="#1d4ed8"/>
      <circle cx="224" cy="54" r="4" fill="#1d4ed8"/>
      <circle cx="236" cy="54" r="4" fill="#1d4ed8"/>

      <rect x="276" y="14" width="76" height="76" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="314" y="61" text-anchor="middle" font-size="26" font-weight="bold" fill="#1d4ed8">?</text>
    </svg>`,
    options: [
      'Segienam (6 sisi) dengan 4 titik biru di dalam',
      'Segilima (5 sisi) dengan 4 titik biru di dalam',
      'Segienam (6 sisi) dengan 3 titik biru di dalam',
      'Lingkaran dengan 4 titik biru di dalam'
    ],
    correctIndex: 0,
    explanation: 'Jumlah sisi bertambah 1 tiap langkah (3 → 4 → 5 → 6 sisi) dan jumlah titik di dalam juga bertambah 1 (1 → 2 → 3 → 4 titik).'
  },
  {
    id: 'pot_f3',
    category: 'potensi',
    subtopic: 'figural',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Perhatikan perpindahan kotak kecil berwarna biru di dalam grid 2×2. Di posisi mana kotak biru berada pada gambar (?)?',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="Grid 2x2: kotak 1 biru di kiri atas, kotak 2 biru di kanan atas, kotak 3 biru di kanan bawah, kotak 4 tanda tanya">
      <g transform="translate(14,20)">
        <rect x="0" y="0" width="30" height="30" fill="#1d4ed8" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="0" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="0" y="30" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="30" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <g transform="translate(104,20)">
        <rect x="0" y="0" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="0" width="30" height="30" fill="#1d4ed8" stroke="#0f172a" stroke-width="2"/>
        <rect x="0" y="30" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="30" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <g transform="translate(194,20)">
        <rect x="0" y="0" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="0" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="0" y="30" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="30" width="30" height="30" fill="#1d4ed8" stroke="#0f172a" stroke-width="2"/>
      </g>
      <rect x="284" y="20" width="60" height="60" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="314" y="58" text-anchor="middle" font-size="24" font-weight="bold" fill="#1d4ed8">?</text>
    </svg>`,
    options: [
      'Kotak biru di KIRI ATAS',
      'Kotak biru di KANAN ATAS',
      'Kotak biru di KIRI BAWAH',
      'Kotak biru di KANAN BAWAH'
    ],
    correctIndex: 2,
    explanation: 'Kotak biru bergeser satu petak searah jarum jam: Kiri Atas → Kanan Atas → Kanan Bawah → selanjutnya berada di Kiri Bawah.'
  },
  {
    id: 'pot_f4',
    category: 'potensi',
    subtopic: 'figural',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Perhatikan arah hadap segitiga dan perubahan warna isinya (putih / oranye) secara berurutan. Gambar (?) seharusnya...',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="Segitiga 1 menghadap atas putih, segitiga 2 menghadap kanan oranye, segitiga 3 menghadap bawah putih, kotak 4 tanda tanya">
      <rect x="6" y="14" width="76" height="76" rx="10" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="44,28 64,68 24,68" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>

      <rect x="96" y="14" width="76" height="76" rx="10" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="154,52 114,32 114,72" fill="#d97706" stroke="#0f172a" stroke-width="2.5"/>

      <rect x="186" y="14" width="76" height="76" rx="10" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <polygon points="224,72 204,32 244,32" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>

      <rect x="276" y="14" width="76" height="76" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="314" y="61" text-anchor="middle" font-size="26" font-weight="bold" fill="#1d4ed8">?</text>
    </svg>`,
    options: [
      'Segitiga menghadap KIRI berwarna PUTIH',
      'Segitiga menghadap KIRI berwarna ORANYE',
      'Segitiga menghadap KANAN berwarna ORANYE',
      'Segitiga menghadap ATAS berwarna PUTIH'
    ],
    correctIndex: 1,
    explanation: 'Ada dua aturan berjalan bersamaan: (1) arah puncak segitiga berputar 90° searah jarum jam: Atas → Kanan → Bawah → Kiri; (2) warna bergantian: Putih → Oranye → Putih → Oranye.'
  },
  {
    id: 'pot_f5',
    category: 'potensi',
    subtopic: 'figural',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Amati jumlah balok di bawah dan kemiringan garis di atas pada kotak 1, 2, dan 3. Isi kotak (?) yang tepat adalah...',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="Kotak 1 garis tegak dengan 1 balok, kotak 2 garis miring ke kanan dengan 2 balok, kotak 3 garis mendatar dengan 3 balok, kotak 4 tanda tanya">
      <rect x="6" y="12" width="76" height="78" rx="10" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="44" y1="22" x2="44" y2="54" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="20" y="68" width="10" height="12" fill="#1d4ed8"/>

      <rect x="96" y="12" width="76" height="78" rx="10" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="122" y1="50" x2="146" y2="26" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="110" y="68" width="10" height="12" fill="#1d4ed8"/>
      <rect x="124" y="68" width="10" height="12" fill="#1d4ed8"/>

      <rect x="186" y="12" width="76" height="78" rx="10" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="206" y1="38" x2="242" y2="38" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="198" y="68" width="10" height="12" fill="#1d4ed8"/>
      <rect x="212" y="68" width="10" height="12" fill="#1d4ed8"/>
      <rect x="226" y="68" width="10" height="12" fill="#1d4ed8"/>

      <rect x="276" y="12" width="76" height="78" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="314" y="58" text-anchor="middle" font-size="26" font-weight="bold" fill="#1d4ed8">?</text>
    </svg>`,
    options: [
      '4 balok biru dan garis tegak lurus (|)',
      '4 balok biru dan garis miring kiri atas ke kanan bawah (\\)',
      '3 balok biru dan garis mendatar (—)',
      '4 balok biru dan garis miring kanan atas ke kiri bawah (/)'
    ],
    correctIndex: 1,
    explanation: 'Jumlah balok bertambah satu (1 → 2 → 3 → 4 balok), sementara garis di atas berputar 45° searah jarum jam: tegak (|) → miring kanan (/) → mendatar (—) → miring kiri atas ke kanan bawah (\\).'
  },

  // =========================================================================
  // 4. TES POTENSI — KEPRIBADIAN & KONSISTENSI KERJA (5 Soal)
  // =========================================================================
  {
    id: 'pot_k1',
    category: 'potensi',
    subtopic: 'kepribadian',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Saat menerima dua tugas mendesak dengan tenggat hampir bersamaan di hari kerja yang padat, sikap kerja yang paling efektif adalah...',
    options: [
      'Mengerjakan tugas yang paling mudah lebih dulu tanpa mengecek batas waktunya',
      'Memetakan urgensi dan tenggat kedua tugas, membuat daftar prioritas, lalu berkoordinasi jika perlu dukungan tim',
      'Menolak salah satu tugas secara sepihak agar tidak terbebani',
      'Menunda keduanya sampai kondisi kantor lebih tenang'
    ],
    correctIndex: 1,
    explanation: 'Dalam inventori kepribadian kerja ASN, ketenangan dalam menyusun prioritas berbasis tenggat dan koordinasi terbuka mencerminkan kematangan emosi dan manajemen kerja yang konsisten.'
  },
  {
    id: 'pot_k2',
    category: 'potensi',
    subtopic: 'kepribadian',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Apabila hasil kerja yang sudah Bapak susun berhari-hari mendapat kritik korektif dari pimpinan atau tim penilai, respons yang paling sehat adalah...',
    options: [
      'Merasa tersinggung lalu membela diri bahwa pekerjaan tersebut sudah paling benar',
      'Mencatat poin perbaikannya secara objektif, menanyakan bagian yang perlu disempurnakan, dan segera merevisi',
      'Menyerahkan pekerjaan tersebut kepada rekan lain agar tidak perlu dikritik lagi',
      'Mengabaikan catatan koreksi karena merasa sudah bekerja keras'
    ],
    correctIndex: 1,
    explanation: 'Penerimaan terhadap umpan balik (coachability) dan orientasi perbaikan menunjukkan ketangguhan psikologis dan sikap profesional.'
  },
  {
    id: 'pot_k3',
    category: 'potensi',
    subtopic: 'kepribadian',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Ketika menyadari ada kekeliruan angka dalam laporan yang hampir dikirim ke pimpinan, namun belum ada orang lain yang menyadarinya, tindakan yang tepat adalah...',
    options: [
      'Tetap mengirimkannya karena kemungkinan kecil pimpinan memeriksa sampai angka detail',
      'Segera menunda pengiriman sebentar, memperbaiki angka yang keliru secara akurat, dan melaporkan pembaruan jika perlu',
      'Menyalahkan staf yang menginput data mentah jika nanti ketahuan',
      'Menghapus bagian angka tersebut supaya laporan cepat beres'
    ],
    correctIndex: 1,
    explanation: 'Ketelitian dan kejujuran pribadi saat tidak diawasi merupakan inti integritas dan konsistensi diri dalam tes kepribadian.'
  },
  {
    id: 'pot_k4',
    category: 'potensi',
    subtopic: 'kepribadian',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dalam sebuah rapat, usulan rekan kerja yang lebih muda ternyata lebih efisien daripada usulan Bapak. Sikap yang mencerminkan kedewasaan pribadi adalah...',
    options: [
      'Tetap mempertahankan usulan sendiri demi menjaga wibawa senioritas',
      'Mendukung usulan rekan tersebut secara terbuka dan ikut membantu mematangkan pelaksanaannya',
      'Diam saja tanpa berkomentar agar usulan tersebut tidak berjalan',
      'Mencari-cari kekurangan kecil dari usulan rekan agar terlihat kurang matang'
    ],
    correctIndex: 1,
    explanation: 'Keterbukaan pikiran (open-mindedness) dan fokus pada solusi terbaik bagi organisasi lebih diutamakan daripada ego pribadi atau senioritas.'
  },
  {
    id: 'pot_k5',
    category: 'potensi',
    subtopic: 'kepribadian',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Menjelang akhir jam kerja dengan jadwal tes atau kegiatan penting keesokan harinya, bagaimana pola kerja yang paling bijak?',
    options: [
      'Memaksakan lembur hingga larut malam untuk hal yang tidak mendesak',
      'Menyelesaikan pekerjaan prioritas hari ini dengan rapi, menyiapkan keperluan esok lebih awal, dan beristirahat cukup',
      'Meninggalkan pekerjaan yang masih mendesak tanpa catatan serah terima',
      'Menghabiskan waktu dengan cemas memikirkan risiko besok'
    ],
    correctIndex: 1,
    explanation: 'Manajemen energi, ketertiban kerja, dan kendali emosi yang tenang membantu kinerja tetap stabil dan konsisten.'
  },

  // =========================================================================
  // 5. MANSOSKUL LEVEL 2-3 (PENGAWAS / JF MUDA) — 15 Soal SJT (Skor 1-4)
  // =========================================================================
  {
    id: 'ms23_1',
    category: 'mansoskul_lv23',
    subtopic: 'integritas',
    competency: 'Integritas',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Sebagai Kepala Subbagian, Bapak mendapati seorang staf senior sering meminjam kendaraan dinas untuk kepentingan keluarga di akhir pekan tanpa izin resmi, namun ia adalah staf yang rajin. Sikap Bapak yang paling tepat adalah...',
    options: [
      'Memakluminya selama bensin diisi sendiri dan tidak mengganggu hari kerja',
      'Memanggilnya secara pribadi, menjelaskan ketentuan penggunaan aset dinas sesuai aturan, dan memastikan tidak terulang',
      'Menegurnya keras di grup WhatsApp kantor agar memberi efek jera bagi staf lain',
      'Menyindirnya di rapat pagi tanpa menyebut nama dan berharap ia sadar sendiri'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Pembinaan empat mata yang tegas sesuai aturan menjaga integritas sekaligus martabat pegawai (PermenPANRB 38/2017 Integritas Level 2–3). Memaklumi pelanggaran (skor 1) merusak budaya disiplin.'
  },
  {
    id: 'ms23_2',
    category: 'mansoskul_lv23',
    subtopic: 'integritas',
    competency: 'Integritas',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Seorang rekanan pengadaan mengirimkan parsel hari raya bernilai cukup mahal ke ruang kerja Bapak setelah proses pengadaan selesai dan dibayarkan. Tindakan terbaik Bapak adalah...',
    options: [
      'Menerima lalu membagikannya ke semua staf agar tidak dianggap menikmati sendiri',
      'Menolak dengan santun sesuai ketentuan pencegahan gratifikasi, atau jika terlanjur diterima segera melaporkannya ke UPG/KPK sesuai prosedur',
      'Menerimanya diam-diam karena proses pengadaan sudah selesai dan sah',
      'Mengembalikannya dengan marah-marah agar rekanan takut'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Menolak gratifikasi secara sopan atau melaporkan melalui mekanisme UPG sesuai aturan adalah wujud nyata integritas ASN. Membagikannya ke staf tetap melanggar aturan gratifikasi.'
  },
  {
    id: 'ms23_3',
    category: 'mansoskul_lv23',
    subtopic: 'kerja_sama',
    competency: 'Kerja Sama',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Dua staf di seksi yang Bapak pimpin terlibat selisih paham mengenai pembagian data laporan sehingga pekerjaan tim terhambat selama dua hari. Sebagai pengawas langsung, langkah paling tepat adalah...',
    options: [
      'Membiarkan mereka menyelesaikannya sendiri karena sudah sama-sama dewasa',
      'Mengambil alih seluruh laporan agar cepat selesai tanpa perlu melibatkan mereka lagi',
      'Mempertemukan keduanya untuk mendengar duduk perkara, membagi ulang peran secara jelas dan adil, lalu memantau progres bersama',
      'Melaporkan keduanya langsung ke atasan untuk diberi sanksi sebelum mendengarkan penjelasan mereka'
    ],
    scores: [1, 2, 4, 3],
    explanation: 'Skor 4: Pengawas pada Level 2–3 dituntut membina keutuhan tim, memediasi secara objektif, dan memperjelas pembagian tugas agar kerja sama tim pulih.'
  },
  {
    id: 'ms23_4',
    category: 'mansoskul_lv23',
    subtopic: 'kerja_sama',
    competency: 'Kerja Sama',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Seksi lain di instansi Bapak sedang kewalahan mengejar tenggat verifikasi bantuan masyarakat karena dua stafnya sakit, sementara tugas rutin seksi Bapak relatif normal. Tindakan Bapak adalah...',
    options: [
      'Fokus pada seksi sendiri saja karena bukan tanggung jawab tugas pokok seksi Bapak',
      'Menawarkan dukungan bantuan personel secara terkoordinasi setelah memastikan tugas rutin seksi sendiri tetap aman',
      'Menunggu sampai kepala bidang memerintahkan secara tertulis barulah mau membantu',
      'Menyuruh mereka lembur sendiri karena setiap seksi punya beban masing-masing'
    ],
    scores: [1, 4, 3, 2],
    explanation: 'Skor 4: Kolaborasi proaktif antarseksi tanpa mengabaikan tugas inti merupakan ciri Kerja Sama Level 2–3.'
  },
  {
    id: 'ms23_5',
    category: 'mansoskul_lv23',
    subtopic: 'komunikasi',
    competency: 'Komunikasi',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Saat Bapak memberikan arahan teknis baru dalam rapat seksi, beberapa staf tampak bingung tetapi tidak ada yang berani bertanya. Cara Bapak memastikan pesan benar-benar dipahami adalah...',
    options: [
      'Langsung menutup rapat karena menganggap diam berarti sudah paham semua',
      'Meminta satu-dua staf merangkum ulang langkah utama dengan bahasa mereka sendiri, lalu membuka ruang tanya jawab yang aman dan mengirim ringkasan tertulis',
      'Mengulangi penjelasan yang sama dengan suara lebih keras',
      'Membiarkan staf membaca sendiri surat edarannya nanti di meja masing-masing'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Komunikasi efektif memastikan pemahaman dua arah (feedback loop) dan memberi panduan tertulis yang mudah dirujuk kembali.'
  },
  {
    id: 'ms23_6',
    category: 'mansoskul_lv23',
    subtopic: 'orientasi_hasil',
    competency: 'Orientasi pada Hasil',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Lima hari sebelum batas akhir pengumpulan laporan kinerja bulanan, sistem aplikasi input pusat mengalami gangguan akses di siang hari. Apa tindakan Bapak agar target tetap tercapai?',
    options: [
      'Menunggu sistem pulih tanpa melakukan persiapan apa pun hingga batas waktu terlewati',
      'Menyiapkan rekap data secara luring di spreadsheet terverifikasi sejak sekarang, lalu mengatur jadwal unggah saat trafik sistem lengang dan menginformasikan kendala ke admin',
      'Mengirim laporan seadanya hanya berisi angka perkiraan agar tidak telat',
      'Mengajukan penundaan batas akhir tanpa mencoba mencari alternatif penyelesaian'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Berorientasi pada hasil berarti proaktif menyiapkan langkah alternatif sambil tetap menjaga ketepatan data dan tenggat waktu.'
  },
  {
    id: 'ms23_7',
    category: 'mansoskul_lv23',
    subtopic: 'orientasi_hasil',
    competency: 'Orientasi pada Hasil',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Target verifikasi harian staf Bapak rata-rata baru tercapai 75% karena banyak berkas pemohon datang dengan format tidak seragam. Langkah perbaikan operasional yang paling tepat adalah...',
    options: [
      'Memarahi staf setiap sore karena target tidak pernah 100%',
      'Menganalisis titik hambatnya, lalu membuat daftar cek (checklist) singkat dan template panduan pengisian bagi pemohon agar verifikasi lebih cepat dan akurat',
      'Menurunkan standar pemeriksaan asal jumlah berkas yang ditandatangani terlihat banyak',
      'Menambah jam lembur staf setiap hari tanpa memperbaiki alur kerjanya'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Mencari akar hambatan dan memperbaiki metode kerja (checklist/template) jauh lebih efektif meningkatkan kinerja daripada sekadar menambah lembur.'
  },
  {
    id: 'ms23_8',
    category: 'mansoskul_lv23',
    subtopic: 'pelayanan_publik',
    competency: 'Pelayanan Publik',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Seorang warga lanjut usia datang mengurus dokumen tetapi berkas persyaratannya kurang satu lembar fotokopi, padahal beliau datang dari desa jauh. Sebagai pengawas loket pelayanan, sikap Bapak adalah...',
    options: [
      'Menyuruh beliau pulang dulu tanpa penjelasan rinci karena aturan harus kaku',
      'Menyapa dengan ramah, menjelaskan kekurangan berkas secara sederhana, membantu mengarahkan solusi terdekat (atau fasilitas bantu sesuai SOP layanan ramah lansia), dan memproses secepatnya begitu lengkap',
      'Meloloskan berkas tanpa syarat apa adanya supaya tidak repot',
      'Menyerahkan sepenuhnya ke petugas satpam agar antrean tidak tertahan'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Pelayanan publik yang bermutu menggabungkan kepatuhan SOP dengan empati, kejelasan informasi, serta kemudahan akses bagi kelompok rentan/lansia.'
  },
  {
    id: 'ms23_9',
    category: 'mansoskul_lv23',
    subtopic: 'pelayanan_publik',
    competency: 'Pelayanan Publik',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Seorang kenalan dekat meminta berkas izinnya didahulukan dari antrean resmi yang sudah cukup panjang. Sikap Bapak yang paling tepat adalah...',
    options: [
      'Mendahulukan berkas kenalan tersebut diam-diam di jam istirahat',
      'Menolak dengan sopan, menjelaskan bahwa sistem antrean berlaku adil bagi seluruh warga, dan tetap melayani berkasnya sesuai urutan resmi',
      'Meminta staf loket membantu tanpa menyebut nama Bapak',
      'Menolak dengan nada tinggi sambil mempermalukan kenalan tersebut di depan umum'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Pelayanan publik wajib adil dan non-diskriminatif dengan menjaga etika komunikasi yang santun.'
  },
  {
    id: 'ms23_10',
    category: 'mansoskul_lv23',
    subtopic: 'pengembangan',
    competency: 'Pengembangan Diri & Orang Lain',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Seorang staf baru di bawah binaan Bapak sering membuat kesalahan format surat dinas. Padahal minggu depan ada agenda pengiriman surat massal. Tindakan Bapak yang terbaik adalah...',
    options: [
      'Mengambil alih semua pengetikan surat agar tidak ada kesalahan lagi',
      'Meluangkan waktu 30 menit untuk membimbing langsung (coaching), menunjukkan contoh format baku dan letak kesalahannya, lalu mengecek hasil latihannya secara bertahap',
      'Memindahkannya ke bagian lain karena dianggap lambat belajar',
      'Hanya mencoret-coret kesalahannya dengan tinta merah lalu dikembalikan tanpa penjelasan'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Pengembangan Orang Lain Level 2–3 menekankan pendampingan aktif (coaching), contoh nyata, dan umpan balik spesifik agar staf berkembang.'
  },
  {
    id: 'ms23_11',
    category: 'mansoskul_lv23',
    subtopic: 'pengembangan',
    competency: 'Pengembangan Diri & Orang Lain',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Instansi mewajibkan seluruh pegawai mengikuti pembelajaran mandiri daring tentang regulasi kepegawaian terbaru, sementara beban tugas sedang cukup tinggi. Sikap Bapak adalah...',
    options: [
      'Menyuruh staf menyelesaikan materi Bapak atau sekadar memutar videonya tanpa menyimak',
      'Mengatur jadwal belajar pribadi 20–30 menit per hari dan mengajak staf berdiskusi singkat menerapkan materi barunya pada pekerjaan seksi',
      'Menunda pelatihan sampai ditegur oleh bagian kepegawaian',
      'Menganggap pengalaman kerja selama puluhan tahun sudah cukup tanpa perlu belajar aturan baru'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Terus belajar (continuous learning) dan berbagi pemahaman kepada tim merupakan indikator Pengembangan Diri & Orang Lain.'
  },
  {
    id: 'ms23_12',
    category: 'mansoskul_lv23',
    subtopic: 'mengelola_perubahan',
    competency: 'Mengelola Perubahan',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Mulai bulan ini, tanda tangan surat keluar beralih dari tanda tangan basah ke Tanda Tangan Elektronik (TTE). Beberapa staf senior mengeluh karena merasa cara lama lebih cepat. Langkah Bapak adalah...',
    options: [
      'Tetap mencetak dan menandatangani manual karena kasihan dengan staf senior',
      'Mempelajari alur TTE lebih dulu, lalu mengadakan praktik pendampingan santai langkah demi langkah bersama staf dan membuatkan panduan bergambar ringkas',
      'Memaksa staf langsung bisa dalam sehari dan memberi teguran bagi yang salah',
      'Menunggu unit lain sukses lebih dulu baru ikut memakai TTE'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Mengelola Perubahan pada jenjang Pengawas diwujudkan lewat keteladanan langsung, pendampingan praktis, dan mempermudah masa transisi.'
  },
  {
    id: 'ms23_13',
    category: 'mansoskul_lv23',
    subtopic: 'pengambilan_keputusan',
    competency: 'Pengambilan Keputusan',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Dua hari menjelang kegiatan sosialisasi ke kecamatan, gedung pertemuan yang sudah dipesan mengalami gangguan listrik berat dan tidak bisa dipakai. Pimpinan sedang dinas luar sulit dihubungi. Tindakan Bapak sebagai penanggung jawab teknis adalah...',
    options: [
      'Membatalkan acara sepihak tanpa menyiapkan opsi apa pun',
      'Mengumpulkan data lokasi alternatif terdekat yang memadai beserta perkiraan biayanya, memilih opsi terbaik sesuai aturan, lalu segera melapor dan meminta persetujuan pimpinan',
      'Menunggu pimpinan kembali baru bertindak meski acara sudah mepet',
      'Tetap memaksakan acara di gedung gelap tanpa pendingin maupun mikrofon'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Keputusan yang baik disusun berbasis fakta dan alternatif solusi yang matang serta tetap menghormati jalur pelaporan ke pimpinan.'
  },
  {
    id: 'ms23_14',
    category: 'mansoskul_lv23',
    subtopic: 'perekat_bangsa',
    competency: 'Sosial Kultural (Perekat Bangsa)',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Di ruang kerja bersama terdengar beberapa staf melontarkan candaan yang menyinggung logat daerah salah satu staf lain sehingga suasana menjadi canggung. Sikap Bapak adalah...',
    options: [
      'Ikut tertawa kecil supaya suasana tidak terlalu kaku',
      'Mengalihkan dan menenangkan suasana secara bijak, lalu mengingatkan secara sopan agar semua menghormati keberagaman latar belakang rekan kerja',
      'Pura-pura tidak mendengar agar tidak dianggap terlalu serius',
      'Menegur staf yang tersinggung agar tidak mudah terbawa perasaan'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Kompetensi Sosial Kultural (Perekat Bangsa) menuntut kepekaan menjaga keharmonisan dan mencegah perundungan atau stereotip berbasis SARA di lingkungan kerja.'
  },
  {
    id: 'ms23_15',
    category: 'mansoskul_lv23',
    subtopic: 'perekat_bangsa',
    competency: 'Sosial Kultural (Perekat Bangsa)',
    type: 'sjt',
    levelTag: 'Level 2–3 (Pengawas / JF Muda)',
    question: 'Menjelang Pilkada/Pemilu, salah satu warga pemohon layanan mengajak Bapak berdiskusi dan meminta pendapat tentang calon tertentu di meja pelayanan. Sikap Bapak yang paling tepat adalah...',
    options: [
      'Menjawab santai dengan menyebutkan pilihan pribadi asal tidak keras suaranya',
      'Menjaga netralitas ASN dengan tersenyum ramah, menyatakan posisi netral sebagai pelayan publik, dan mengarahkan percakapan kembali pada urusan pelayanan dokumen warga tersebut',
      'Menghentikan pelayanan terhadap warga tersebut karena membahas politik',
      'Mengiyakan saja pandangan warga tersebut agar beliau cepat pulang'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Menjaga netralitas secara santun tanpa mengurangi kualitas pelayanan kepada warga adalah perilaku teladan Perekat Bangsa.'
  },

  // =========================================================================
  // 6. MANSOSKUL LEVEL 3-4 (ADMINISTRATOR / JF MADYA) — 15 Soal SJT (Skor 1-4)
  // =========================================================================
  {
    id: 'ms34_1',
    category: 'mansoskul_lv34',
    subtopic: 'integritas',
    competency: 'Integritas',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Sebagai Kepala Bidang/Administrator, Bapak menemukan pola laporan perjalanan dinas dari dua seksi yang nominalnya selalu seragam dan rawan temuan BPK. Langkah strategis yang paling tepat adalah...',
    options: [
      'Menutup mata asalkan semua tanda tangan kwitansi sudah lengkap secara administratif',
      'Memanggil kepala seksi untuk evaluasi menyeluruh, memperketat mekanisme verifikasi bukti riil (e-audit internal), dan memastikan perbaikan sebelum pemeriksaan berlangsung',
      'Memotong anggaran perjalanan dinas seluruh staf secara sepihak tanpa klarifikasi',
      'Menunggu hasil temuan inspektorat lebih dulu baru melakukan perbaikan'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Pada Level 3–4, pemimpin tidak hanya patuh aturan secara pribadi, tetapi membangun sistem pengendalian internal yang mencegah penyimpangan sejak awal.'
  },
  {
    id: 'ms34_2',
    category: 'mansoskul_lv34',
    subtopic: 'integritas',
    competency: 'Integritas',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Seorang tokoh berpengaruh menghubungi Bapak agar meloloskan keluarganya dalam penempatan jabatan/proyek di bidang Bapak dengan imbalan dukungan terhadap program bidang Bapak. Sikap Bapak adalah...',
    options: [
      'Mempertimbangkannya karena dukungan tokoh tersebut penting bagi kelancaran program',
      'Menolak permintaan tersebut secara halus namun tegas, menjelaskan bahwa seluruh proses berjalan objektif berbasis sistem merit dan aturan baku, serta mendokumentasikan koordinasi secara resmi',
      'Melempar keputusan kepada bawahan agar Bapak tidak berhadapan langsung dengan tokoh tersebut',
      'Menolak dengan nada ketus lalu memutus seluruh komunikasi kerja sama dengan pihak luar'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Keteguhan memegang sistem merit dan transparansi di tengah tekanan eksternal dengan tetap menjaga komunikasi profesional mencerminkan Integritas Level 3–4.'
  },
  {
    id: 'ms34_3',
    category: 'mansoskul_lv34',
    subtopic: 'kerja_sama',
    competency: 'Kerja Sama',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Program prioritas daerah terhambat karena Bidang Perencanaan dan Bidang Keuangan berbeda penafsiran mengenai nomenklatur kegiatan dan masing-masing bertahan dengan argumennya. Sebagai pimpinan bidang terkait, langkah terbaik Bapak adalah...',
    options: [
      'Mengirim surat keberatan resmi dan menunda program sampai ada instruksi kepala daerah',
      'Menginisiasi rapat sinkronisasi lintas bidang bersama pihak keuangan/perencanaan dengan membawa regulasi pembanding dan menyepakati berita acara solusi teknis bersama',
      'Menjalankan kegiatan sesuai versi bidang sendiri tanpa memedulikan bidang keuangan',
      'Membiarkan kepala seksi masing-masing berdebat di grup koordinasi'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Level 3–4 menuntut kemampuan membangun sinergi lintas unit dan menjembatani perbedaan penafsiran melalui forum sinkronisasi berbasis regulasi.'
  },
  {
    id: 'ms34_4',
    category: 'mansoskul_lv34',
    subtopic: 'kerja_sama',
    competency: 'Kerja Sama',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Instansi Bapak diminta berkolaborasi dengan dinas lain dan komunitas masyarakat untuk percepatan layanan terpadu satu pintu, namun ego sektoral antarunit masih tinggi. Upaya efektif Bapak adalah...',
    options: [
      'Membentuk tim kerja ad-hoc yang beranggotakan perwakilan tiap pihak, menyusun pembagian peran dan indikator keberhasilan bersama sejak awal, serta menggelar evaluasi rutin',
      'Meminta bidang Bapak mengambil semua peran utama agar tidak bergantung pada dinas lain',
      'Hanya menyerahkan nama perwakilan tanpa memantau jalannya kolaborasi',
      'Menolak kerja sama lintas dinas karena alur birokrasinya terlalu rumit'
    ],
    scores: [4, 2, 3, 1],
    explanation: 'Skor 4: Membangun tata kelola kolaborasi (pembagian peran, KPI bersama, dan forum evaluasi rutin) adalah kunci Kerja Sama lintas instansi Level 3–4.'
  },
  {
    id: 'ms34_5',
    category: 'mansoskul_lv34',
    subtopic: 'komunikasi',
    competency: 'Komunikasi',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Kebijakan baru bidang Bapak memicu keluhan publik di media sosial karena beredar kabar keliru bahwa tarif layanan naik. Sebagai Kepala Bidang yang ditugaskan memberi penjelasan, strategi komunikasi terbaik adalah...',
    options: [
      'Menghapus komentar warga di akun resmi agar tidak ramai diperbincangkan',
      'Menyiapkan siaran pers dan infografis ringkas berisi fakta data resmi yang jernih, mengklarifikasi kesalahpahaman dengan empati, dan membuka kanal pengaduan respons cepat',
      'Menyalahkan masyarakat yang dianggap malas membaca peraturan lengkap',
      'Diam saja sampai isu mereda dengan sendirinya'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Komunikasi publik Level 3–4 memerlukan respons cepat, transparan, berbasis data yang mudah dipahami awam, dan empatik tanpa menyalahkan masyarakat.'
  },
  {
    id: 'ms34_6',
    category: 'mansoskul_lv34',
    subtopic: 'komunikasi',
    competency: 'Komunikasi',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Dalam paparan kepada pimpinan puncak untuk mengusulkan anggaran program strategis, waktu yang tersedia hanya 10 menit sementara bahan analisis tebal sekali. Pendekatan Bapak adalah...',
    options: [
      'Membacakan seluruh halaman laporan dari awal sampai akhir dengan tempo cepat',
      'Menyajikan ringkasan eksekutif (masalah inti, opsi solusi, dampak terukur, dan kebutuhan anggaran) dalam 4–5 poin tajam, serta menyiapkan data detail sebagai lampiran jika ditanya',
      'Langsung meminta persetujuan dana tanpa memaparkan alasan urgensinya',
      'Menyerahkan seluruh presentasi kepada staf pelaksana pada hari-H tanpa briefing'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Komunikasi persuasif kepada pengambil keputusan menuntut kemampuan menyarikan isu kompleks menjadi rekomendasi terstruktur dan berbasis dampak.'
  },
  {
    id: 'ms34_7',
    category: 'mansoskul_lv34',
    subtopic: 'orientasi_hasil',
    competency: 'Orientasi pada Hasil',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Pada pertengahan tahun, penyerapan program dan capaian Indikator Kinerja Utama (IKU) di bidang Bapak baru mencapai 32%, jauh di bawah target 50%. Tindakan manajerial paling tepat adalah...',
    options: [
      'Menunggu triwulan keempat karena biasanya penyerapan menumpuk di akhir tahun',
      'Melakukan audit kendala per subkegiatan bersama para pengawas, memangkas proses birokrasi internal yang berulang, dan menyusun peta rencana percepatan bulanan dengan target mingguan',
      'Mengusulkan penurunan target IKU agar laporan akhir tahun tampak hijau',
      'Menegur seluruh staf secara umum tanpa membedah kendala spesifik tiap kegiatan'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Orientasi pada Hasil Level 3–4 berfokus pada perbaikan sistemik, efisiensi alur kerja, dan pemantauan target terukur hingga tujuan tercapai.'
  },
  {
    id: 'ms34_8',
    category: 'mansoskul_lv34',
    subtopic: 'pelayanan_publik',
    competency: 'Pelayanan Publik',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Survei kepuasan masyarakat menunjukkan waktu tunggu pengurusan dokumen di unit Bapak rata-rata 5 hari akibat pemohon harus bolak-balik antara tiga meja berbeda. Inovasi kebijakan yang paling tepat di level Bapak adalah...',
    options: [
      'Memasang papan pengumuman agar pemohon lebih sabar menunggu antrean',
      'Merancang penyederhanaan SOP menjadi loket terintegrasi (satu pintu/digitalisasi alur), memangkas syarat duplikatif, dan menetapkan standar SLA waktu maksimal yang dipantau harian',
      'Menambah kursi tunggu dan pendingin ruangan tanpa mengubah alur layanan',
      'Membatasi jumlah pemohon harian agar petugas tidak terlalu sibuk'
    ],
    scores: [2, 4, 3, 1],
    explanation: 'Skor 4: Administrator dituntut memperbaiki desain sistem/SOP pelayanan secara struktural untuk memangkas birokrasi berbelit.'
  },
  {
    id: 'ms34_9',
    category: 'mansoskul_lv34',
    subtopic: 'pengembangan',
    competency: 'Pengembangan Diri & Orang Lain',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Di bidang Bapak terdapat ketergantungan tinggi pada satu-dua pejabat fungsional senior; jika mereka pensiun atau cuti, pekerjaan strategis langsung tersendat. Langkah jangka menengah terbaik Bapak adalah...',
    options: [
      'Mengusulkan perpanjangan terus-menerus bagi pegawai senior tanpa menyiapkan pengganti',
      'Membuat program transfer pengetahuan (knowledge sharing), menyusun SOP terdokumentasi, dan menugaskan staf/JF muda sebagai pendamping proyek agar kaderisasi berjalan sistematis',
      'Membagi pekerjaan secara acak kepada siapa saja ketika senior berhalangan',
      'Meminta tambahan CPNS baru dulu baru memikirkan pembinaan'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Pengembangan Orang Lain Level 3–4 meliputi pembangunan sistem kaderisasi, dokumentasi pengetahuan, dan pendelegasian terarah untuk keberlanjutan organisasi.'
  },
  {
    id: 'ms34_10',
    category: 'mansoskul_lv34',
    subtopic: 'mengelola_perubahan',
    competency: 'Mengelola Perubahan',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Instansi mengintegrasikan seluruh data layanan ke sistem berbasis cloud (SIASN/SPBE), tetapi para kepala seksi khawatir perubahan ini mengganggu rutinitas layanan dan takut gagal. Langkah Bapak sebagai pemimpin perubahan adalah...',
    options: [
      'Menjalankan uji coba terbatas (pilot project) lebih dulu di satu layanan, melibatkan para kepala seksi merumuskan mitigasi risikonya, memberi pelatihan intensif, lalu memperluas implementasi',
      'Menunda penerapan sistem baru hingga batas waktu paling akhir sebelum kena teguran',
      'Menerapkan langsung 100% dalam semalam tanpa uji coba dan menutup sistem lama seketika',
      'Menyerahkan seluruh proses perubahan kepada tim IT tanpa keterlibatan pejabat struktural'
    ],
    scores: [4, 2, 1, 3],
    explanation: 'Skor 4: Mengelola Perubahan Level 3–4 dilakukan secara terencana melalui pelibatan pemangku kepentingan, uji coba terkendali (piloting), manajemen risiko, dan pendampingan.'
  },
  {
    id: 'ms34_11',
    category: 'mansoskul_lv34',
    subtopic: 'mengelola_perubahan',
    competency: 'Mengelola Perubahan',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Sebulan setelah sistem digital baru diterapkan, keluhan masih muncul karena staf kerap kembali mencatat manual di buku tulis. Sebagai Administrator, tindak lanjut Bapak adalah...',
    options: [
      'Menyita seluruh buku tulis manual agar staf terpaksa memakai sistem digital',
      'Mengevaluasi celah kesulitan pengguna (user pain points), meminta penyesuaian alur/fitur yang masih berbelit bersama tim IT, serta menugaskan agen perubahan (change champion) di tiap seksi',
      'Membiarkan pencatatan ganda berjalan seterusnya agar kedua pihak senang',
      'Menghentikan penggunaan sistem digital dan kembali ke manual sepenuhnya'
    ],
    scores: [2, 4, 3, 1],
    explanation: 'Skor 4: Perubahan yang berkelanjutan membutuhkan evaluasi pasca-implementasi, perbaikan hambatan nyata, dan penguatan agen perubahan.'
  },
  {
    id: 'ms34_12',
    category: 'mansoskul_lv34',
    subtopic: 'pengambilan_keputusan',
    competency: 'Pengambilan Keputusan',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Ada dua pilihan lokasi pembangunan/penempatan layanan keliling: Lokasi A sangat ramai namun rawan kemacetan dan minim lahan parkir; Lokasi B agak masuk ke dalam namun mudah diakses transportasi umum dan mencakup 3 kecamatan tertinggal. Keputusan Bapak sebaiknya didasarkan pada...',
    options: [
      'Memilih lokasi yang paling dekat dari rumah pejabat agar mudah dipantau',
      'Menimbang data sebaran pemohon, analisis dampak jangka panjang terhadap pemerataan akses warga, ketersediaan fasilitas, dan kajian risiko lalu lintas sebelum menetapkan pilihan serta melapor ke pimpinan',
      'Memilih secara acak dengan undian agar tidak ada pihak yang protes',
      'Menunda penetapan lokasi hingga tahun anggaran berikutnya'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Pengambilan Keputusan strategis memadukan data kebutuhan publik, analisis biaya-manfaat jangka panjang, dan mitigasi risiko.'
  },
  {
    id: 'ms34_13',
    category: 'mansoskul_lv34',
    subtopic: 'pengambilan_keputusan',
    competency: 'Pengambilan Keputusan',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Saat terjadi keadaan darurat bencana lokal, dana rutin mendadak perlu dialihkan segera untuk posko pelayanan publik, sementara aturan pengadaan biasa memakan waktu lama. Langkah yang paling tepat adalah...',
    options: [
      'Tetap memakai prosedur normal meski warga terdampak harus menunggu berminggu-minggu',
      'Mengkaji payung hukum darurat (peraturan pergeseran anggaran/belanja tak terduga), berkoordinasi cepat dengan bagian keuangan & inspektorat untuk kepatuhan administrasi, lalu mengeksekusi bantuan segera',
      'Menggunakan dana pribadi pegawai seluruhnya agar tidak perlu mengurus administrasi',
      'Menunggu instruksi tertulis tanpa melakukan persiapan inventarisasi kebutuhan di lapangan'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Pemimpin strategis bergerak cepat dalam kondisi krisis tanpa melanggar koridor hukum — menggunakan klausul darurat resmi dan berkoordinasi dengan pengawas internal.'
  },
  {
    id: 'ms34_14',
    category: 'mansoskul_lv34',
    subtopic: 'perekat_bangsa',
    competency: 'Sosial Kultural (Perekat Bangsa)',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Rencana penataan ulang jam layanan dan lokasi pos pelayanan memicu penolakan dari dua kelompok masyarakat dengan latar belakang sosial budaya berbeda yang saling curiga. Sebagai Kepala Bidang, peran Bapak adalah...',
    options: [
      'Menghindari pertemuan langsung dan meminta pengamanan aparat untuk membubarkan protes',
      'Menjadi mediator yang netral dengan mengundang perwakilan kedua kelompok dalam dialog terbuka, memaparkan data keadilan manfaat untuk semua warga, dan merumuskan solusi penyesuaian yang inklusif',
      'Memihak kelompok yang jumlah massanya lebih besar supaya cepat aman',
      'Membatalkan seluruh program penataan meski layanan saat ini tidak efektif'
    ],
    scores: [1, 4, 2, 3],
    explanation: 'Skor 4: Perekat Bangsa Level 3–4 mampu berperan sebagai mediator netral di tengah ketegangan sosial dan membangun solusi inklusif berbasis keadilan bagi semua golongan.'
  },
  {
    id: 'ms34_15',
    category: 'mansoskul_lv34',
    subtopic: 'perekat_bangsa',
    competency: 'Sosial Kultural (Perekat Bangsa)',
    type: 'sjt',
    levelTag: 'Level 3–4 (Administrator / JF Madya)',
    question: 'Dalam menyusun tim kerja lintas seksi untuk proyek strategis di wilayah majemuk, terdapat usulan agar seluruh anggota tim diambil dari satu latar belakang wilayah saja agar mudah akrab. Sikap Bapak adalah...',
    options: [
      'Menyetujui usulan tersebut supaya koordinasi internal tidak banyak perbedaan',
      'Menolak pendekatan eksklusif tersebut dan menyusun komposisi tim secara objektif berdasarkan kompetensi serta memperhatikan keterwakilan yang inklusif untuk memahami kebutuhan beragam masyarakat',
      'Memilih anggota tim berdasarkan kedekatan pribadi dengan Bapak saja',
      'Menyerahkan komposisi tim kepada satu kelompok dominan di kantor'
    ],
    scores: [2, 4, 1, 3],
    explanation: 'Skor 4: Inklusivitas, anti-diskriminasi, dan profesionalisme berbasis kompetensi merupakan prinsip utama Perekat Bangsa dalam birokrasi modern.'
  },

  // =========================================================================
  // 7. LITERASI DIGITAL ASN (25 Soal: 7 Cakap, 7 Aman, 5 Budaya, 6 Etika)
  // =========================================================================
  {
    id: 'ld_c1',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Ketika Bapak mengirim surat keputusan resmi yang sudah final dan ditandatangani kepada pihak eksternal agar tata letak, huruf, dan isinya tidak berubah saat dibuka di HP maupun komputer penerima, format berkas yang paling tepat adalah...',
    options: ['.DOCX', '.PDF', '.XLSX', '.TXT'],
    correctIndex: 1,
    explanation: 'PDF (Portable Document Format) menjaga tampilan, tata letak, dan tanda tangan elektronik tetap konsisten di berbagai perangkat serta tidak mudah terubah secara tidak sengaja.'
  },
  {
    id: 'ld_c2',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dalam aplikasi pengolah angka (Excel / Google Sheets), rumus yang digunakan untuk menghitung rata-rata capaian nilai kinerja pada sel B2 sampai B15 adalah...',
    options: ['=SUM(B2:B15)', '=COUNT(B2:B15)', '=AVERAGE(B2:B15)', '=MAX(B2:B15)'],
    correctIndex: 2,
    explanation: 'AVERAGE menghitung nilai rata-rata, SUM menjumlahkan total, COUNT menghitung banyaknya sel berisi angka, dan MAX mencari nilai tertinggi.'
  },
  {
    id: 'ld_c3',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Aplikasi layanan kepegawaian BKN yang digunakan ASN untuk memantau profil pegawai, riwayat pangkat, jabatan, hingga unduh dokumen kepegawaian secara terintegrasi adalah...',
    options: ['MyASN / SIASN', 'e-Tilang', 'SIPP Pengadilan', 'OSS RBA'],
    correctIndex: 0,
    explanation: 'SIASN dan portal pegawai MyASN merupakan platform resmi BKN untuk layanan kepegawaian terintegrasi ASN (termasuk integrasi hasil ProASN).'
  },
  {
    id: 'ld_c4',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Apa keunggulan utama penggunaan Tanda Tangan Elektronik (TTE) tersertifikasi (misalnya melalui BSrE BSSN) dibanding tanda tangan gambar hasil scan biasa?',
    options: [
      'Memiliki kekuatan hukum yang sah karena terenkripsi dengan sertifikat elektronik dan menjamin keaslian penanda tangan serta keutuhan isi dokumen',
      'Hanya supaya file dokumen terlihat berwarna lebih cerah',
      'Bisa ditempelkan oleh siapa saja tanpa perlu akun pribadi',
      'Menghilangkan kebutuhan pengarsipan dokumen'
    ],
    correctIndex: 0,
    explanation: 'TTE tersertifikasi menjamin autentikasi identitas penanda tangan, integritas dokumen (tidak diubah setelah ditandatangani), dan diakui sah secara hukum, berbeda dengan gambar tanda tangan tempelan.'
  },
  {
    id: 'ld_c5',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Saat tim perlu menyusun laporan bersama secara waktu nyata (real-time) dari lokasi berbeda tanpa masalah file "Revisi_Final_Banget_v7", cara kerja digital yang paling efisien adalah...',
    options: [
      'Mengirim file bolak-balik lewat email satu per satu secara bergantian',
      'Menggunakan dokumen kolaboratif berbasis cloud dengan pembagian hak akses (lihat/komentar/edit) dan riwayat versi',
      'Memfoto layar laptop lalu mengirimkannya ke grup WhatsApp',
      'Mengetik ulang di komputer masing-masing lalu digabung manual pada hari terakhir'
    ],
    correctIndex: 1,
    explanation: 'Kolaborasi berbasis cloud mencegah duplikasi versi yang membingungkan dan mencatat riwayat perubahan tiap kontributor dengan rapi.'
  },
  {
    id: 'ld_c6',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Fungsi fitur "VLOOKUP" atau "XLOOKUP" dalam pengolahan data kepegawaian di spreadsheet bermanfaat untuk...',
    options: [
      'Mengubah ukuran huruf tabel secara otomatis',
      'Mencari dan menarik data terkait (misal Nama/Golongan berdasarkan NIP) dari tabel referensi lain secara otomatis',
      'Menghapus seluruh baris yang berwarna merah',
      'Mengirim email otomatis ke seluruh pegawai'
    ],
    correctIndex: 1,
    explanation: 'VLOOKUP/XLOOKUP sangat membantu ASN mencocokkan atau menarik atribut pegawai dari tabel master berdasarkan kunci unik seperti NIP tanpa menyalin manual.'
  },
  {
    id: 'ld_c7',
    category: 'literasi_digital',
    subtopic: 'cakap',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Jika ingin mencari dokumen resmi peraturan pemerintah khusus dari situs resmi berakhiran .go.id lewat mesin pencari, perintah pencarian paling tepat adalah...',
    options: [
      'aturan asn #go.id',
      'site:go.id peraturan manajemen talenta ASN',
      'link=go.id manajemen talenta',
      '@go.id aturan asn'
    ],
    correctIndex: 1,
    explanation: 'Operator pencarian "site:go.id" membatasi hasil mesin pencari hanya pada domain resmi instansi pemerintah Indonesia.'
  },
  {
    id: 'ld_a1',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Bapak menerima pesan WhatsApp dari nomor tak dikenal mengatasnamakan Admin BKN yang mengirim berkas berformat ".APK" berjudul "Undangan_ProASN_Revisi.apk" dan meminta dibuka. Tindakan yang paling aman adalah...',
    options: [
      'Segera mengunduh dan memasangnya agar tidak ketinggalan informasi ujian',
      'Mengabaikan, TIDAK mengunduh/memasang file .apk, memblokir nomor tersebut, dan memverifikasi info resmi lewat kanal BKPSDM/BKN resmi',
      'Meneruskannya ke grup kantor untuk menanyakan keasliannya dengan file terlampir',
      'Membuka file sebentar lalu langsung menghapusnya'
    ],
    correctIndex: 1,
    explanation: 'File .apk dari pesan pribadi adalah modus malware/pencurian data (smishing) yang bisa mencuri OTP perbankan dan meretas akun HP. Jangan pernah instal aplikasi di luar Play Store/sumber resmi.'
  },
  {
    id: 'ld_a2',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Mengapa pengaktifan Autentikasi Dua Faktor (2FA / MFA) sangat disarankan pada akun MyASN dan email dinas?',
    options: [
      'Agar komputer tidak perlu memakai koneksi internet',
      'Memberikan lapisan keamanan tambahan berupa verifikasi kedua (misal kode OTP/aplikasi autentikator) meski kata sandi bocor',
      'Membuat kata sandi tidak perlu diganti seumur hidup',
      'Mempercepat proses cetak PDF di printer kantor'
    ],
    correctIndex: 1,
    explanation: 'Dengan 2FA/MFA, peretas tetap tidak bisa masuk ke akun Bapak meskipun mengetahui kata sandi, karena butuh verifikasi perangkat kedua.'
  },
  {
    id: 'ld_a3',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Ciri-ciri utama tautan (link) PHISHING yang menyamar menjadi situs resmi pemerintah adalah...',
    options: [
      'Alamat situs menggunakan domain resmi .bkn.go.id dengan ikon gembok HTTPS',
      'Nama domain aneh/plesetan (misal bkn-proasn-gratis.xyz), bernada mendesak/panik, dan meminta input password atau OTP',
      'Ditampilkan melalui pengumuman resmi di papan informasi kantor',
      'Memerlukan login memakai NIP pada alamat portal instansi yang terverifikasi'
    ],
    correctIndex: 1,
    explanation: 'Phishing sering memakai domain tiruan/plesetan (.xyz, .com, .id palsu), memicu kepanikan ("akun diblokir hari ini!"), dan memancing korban mengisi sandi atau OTP.'
  },
  {
    id: 'ld_a4',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Berdasarkan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), tindakan ASN yang paling aman saat mengelola daftar warga penerima bantuan berisi NIK, alamat, dan nomor HP adalah...',
    options: [
      'Mengunggah seluruh file Excel mentah ke grup WhatsApp komunitas agar warga mengecek sendiri',
      'Membatasi akses file hanya kepada petugas berwenang, menyamarkan (masking) data sensitif saat dipublikasikan, dan tidak mengunggah data pribadi warga ke layanan AI publik',
      'Menyimpan file di folder komputer umum lobi agar siapa saja mudah membuka',
      'Mengirim salinan KTP warga lewat pesan berantai agar cepat dibantu'
    ],
    correctIndex: 1,
    explanation: 'NIK, alamat lengkap, dan nomor HP adalah data pribadi yang wajib dilindungi. Memublikasikan atau memasukkannya ke platform terbuka tanpa pengamanan melanggar UU PDP.'
  },
  {
    id: 'ld_a5',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Manakah contoh kata sandi (password) yang PALING KUAT untuk akun kedinasan?',
    options: [
      '12345678',
      'NamaLengkap1970',
      'P4gi!Kop1_Kantor#84',
      'adminkantor'
    ],
    correctIndex: 2,
    explanation: 'Kata sandi kuat memadukan panjang minimal 12 karakter dengan huruf besar, huruf kecil, angka, dan simbol, serta tidak memakai tanggal lahir atau kata tebakan mudah.'
  },
  {
    id: 'ld_a6',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Saat bekerja menggunakan Wi-Fi publik di bandara atau kafe sambil mengakses dokumen internal instansi, langkah keamanan terpenting adalah...',
    options: [
      'Mengakses layanan penting tanpa pengamanan karena merasa sebentar saja',
      'Menghindari transaksi/akses data rahasia, atau menggunakan VPN resmi instansi/hotspot pribadi serta memastikan situs memakai HTTPS dan keluar (logout) setelah selesai',
      'Menyimpan otomatis password di browser perangkat umum',
      'Mematikan antivirus agar koneksi lebih cepat'
    ],
    correctIndex: 1,
    explanation: 'Wi-Fi publik rawan penyadapan lalu lintas data. Gunakan tethering/hotspot pribadi atau VPN resmi, pastikan HTTPS, dan jangan simpan kata sandi di perangkat bersama.'
  },
  {
    id: 'ld_a7',
    category: 'literasi_digital',
    subtopic: 'aman',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Untuk mencegah kehilangan data penting kantor akibat serangan ransomware atau kerusakan hardisk mendadak, kebiasaan cadangan data (backup) terbaik yang disarankan adalah...',
    options: [
      'Menyimpan seluruh file hanya di desktop komputer kerja tanpa salinan',
      'Prinsip 3-2-1: memiliki minimal 3 salinan data di 2 jenis media berbeda (misal komputer + hardisk eksternal), dengan 1 salinan terpisah di cloud/lokasi aman',
      'Mencetak semua dokumen ke kertas saja lalu menghapus file digitalnya',
      'Menaruh file cadangan di flashdisk yang selalu tertancap di komputer yang sama'
    ],
    correctIndex: 1,
    explanation: 'Strategi backup 3-2-1 melindungi data kantor baik dari kerusakan perangkat maupun serangan ransomware yang mengunci disk yang terhubung langsung.'
  },
  {
    id: 'ld_b1',
    category: 'literasi_digital',
    subtopic: 'budaya',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Unit pelayanan ingin menghadirkan sistem pendaftaran daring berbasis aplikasi. Agar mencerminkan budaya digital yang inklusif bagi warga lansia atau yang belum mahir gadget, kebijakan paling tepat adalah...',
    options: [
      'Menutup total loket tatap muka dan mewajibkan semua warga memakai aplikasi secara mandiri',
      'Menyediakan antarmuka aplikasi yang sederhana/berhuruf jelas sekaligus tetap menyediakan meja pendampingan/pojok digital di kantor untuk warga yang membutuhkan bantuan',
      'Menghapus seluruh rencana digitalisasi karena tidak semua warga punya ponsel pintar',
      'Menyuruh warga lansia mencari jasa calo di luar kantor'
    ],
    correctIndex: 1,
    explanation: 'Budaya digital dalam birokrasi harus inklusif: mendorong kemudahan digital tanpa meninggalkan warga rentan melalui pendampingan terpadu.'
  },
  {
    id: 'ld_b2',
    category: 'literasi_digital',
    subtopic: 'budaya',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Saat Bapak menyusun bahan paparan resmi instansi dan mengambil grafik statistik dari laporan kementerian lain di internet, perilaku budaya digital yang bertanggung jawab adalah...',
    options: [
      'Menghapus logo kementerian sumbernya agar terlihat seperti buatan tim sendiri',
      'Mencantumkan sumber kutipan resmi dan tahun data secara jelas pada slide paparan',
      'Mengubah angka grafik sedikit tanpa catatan agar selaras dengan paparan',
      'Memakai foto berhak cipta bertanda air (watermark) langsung di publikasi resmi'
    ],
    correctIndex: 1,
    explanation: 'Menghargai hak cipta dan mencantumkan sumber rujukan asli mencerminkan budaya digital yang jujur dan kredibel.'
  },
  {
    id: 'ld_b3',
    category: 'literasi_digital',
    subtopic: 'budaya',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Mengapa pemahaman tentang "jejak digital" (digital footprint) sangat penting bagi seorang ASN?',
    options: [
      'Karena komentar, unggahan, dan interaksi daring tersimpan lama dan dapat memengaruhi citra pribadi maupun wibawa institusi pemerintah',
      'Karena jejak digital otomatis terhapus setelah 24 jam oleh penyedia internet',
      'Karena hanya unggahan yang memakai nama lengkap saja yang bisa dilacak',
      'Karena jejak digital hanya berlaku bagi pegawai bidang humas'
    ],
    correctIndex: 0,
    explanation: 'Segala aktivitas di ruang digital meninggalkan jejak permanen yang dapat ditelusuri kembali dan berdampak pada reputasi ASN serta lembaga.'
  },
  {
    id: 'ld_b4',
    category: 'literasi_digital',
    subtopic: 'budaya',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dalam transformasi menuju arsip elektronik (SPBE/Srikandi), penamaan berkas digital yang baik di folder bersama kantor adalah...',
    options: [
      'Dokumen Baru (1) final revisi',
      '2026-11-28_Laporan-Kinerja-TW3_Bidang-Pelayanan_v1',
      'asdfghjkl',
      'Surat Penting Banget Jangan Dihapus'
    ],
    correctIndex: 1,
    explanation: 'Penamaan berkas yang konsisten (tanggal-topik-unit-versi) memudahkan seluruh anggota tim menemukan dokumen dalam hitungan detik.'
  },
  {
    id: 'ld_b5',
    category: 'literasi_digital',
    subtopic: 'budaya',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Rekan kerja meminta izin menginstal perangkat lunak desain versi bajakan (crack) di komputer kantor karena lisensi resminya belum dianggarkan. Sikap yang selaras dengan budaya digital ASN adalah...',
    options: [
      'Mengizinkan saja agar pekerjaan cepat selesai',
      'Menolak penggunaan perangkat lunak bajakan karena melanggar hukum hak cipta serta berisiko membawa virus/malware ke jaringan kantor, lalu menyarankan alternatif resmi atau open-source legal',
      'Memasang secara sembunyi-sembunyi di luar jam kerja',
      'Menyuruh seluruh komputer kantor memakai versi bajakan yang sama'
    ],
    correctIndex: 1,
    explanation: 'Perangkat lunak bajakan melanggar hak kekayaan intelektual dan sangat sering disusupi malware yang membahayakan jaringan instansi; gunakan perangkat lunak berlisensi atau open-source legal.'
  },
  {
    id: 'ld_e1',
    category: 'literasi_digital',
    subtopic: 'etika',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Menjelang tahun politik/Pilkada, tindakan ASN di media sosial pribadi manakah yang MELANGGAR asas netralitas ASN?',
    options: [
      'Membagikan pengumuman resmi KPU tentang tanggal pelaksanaan pemungutan suara dan ajakan menggunakan hak pilih tanpa memihak',
      'Memberikan tanda suka (like), komentar dukungan, atau membagikan ulang unggahan kampanye salah satu pasangan calon',
      'Membagikan informasi layanan publik instansi di akun pribadi',
      'Mengingatkan keluarga untuk menjaga kerukunan selama masa pemilu'
    ],
    correctIndex: 1,
    explanation: 'Sesuai aturan netralitas ASN, aktivitas di ruang digital seperti memberi like, komentar mendukung, atau repost kampanye paslon termasuk pelanggaran netralitas.'
  },
  {
    id: 'ld_e2',
    category: 'literasi_digital',
    subtopic: 'etika',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Bapak menerima pesan berantai di grup WhatsApp alumni berisi kabar pencairan tunjangan khusus ASN dengan tulisan "SEBARKAN SEGERA SEBELUM DIHAPUS!" dan tanpa sumber surat resmi. Langkah beretika yang tepat adalah...',
    options: [
      'Langsung meneruskannya ke grup kantor agar teman-teman cepat tahu lebih dulu',
      'Tidak meneruskan pesan tersebut, melakukan cek silang (verifikasi) di situs resmi BKN/KemenPANRB/BKPSDM, dan mengingatkan pengirim dengan santun jika ternyata hoaks',
      'Mengubah sedikit kalimatnya lalu menyebarkan ke grup keluarga',
      'Mempercayainya karena yang mengirim adalah teman lama'
    ],
    correctIndex: 1,
    explanation: 'Etika digital menekankan prinsip "saring sebelum sharing": periksa keabsahan sumber resmi sebelum meneruskan informasi.'
  },
  {
    id: 'ld_e3',
    category: 'literasi_digital',
    subtopic: 'etika',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Dalam rapat koordinasi daring (Zoom/Google Meet) lintas instansi, etika digital (netiket) yang paling tepat diterapkan peserta adalah...',
    options: [
      'Membiarkan mikrofon terus menyala meski suasana sekitar bising',
      'Memasukkan nama lengkap dan asal unit kerja, mematikan mikrofon (mute) saat tidak berbicara, menyalakan kamera bila memungkinkan, dan memakai fitur angkat tangan (raise hand) sebelum menyela',
      'Mengetik keluhan pribadi di kolom chat umum saat narasumber sedang berbicara',
      'Meninggalkan perangkat menyala tanpa menyimak sepanjang rapat hingga selesai'
    ],
    correctIndex: 1,
    explanation: 'Identitas jelas, manajemen mikrofon (mute saat mendengar), dan penggunaan fitur raise hand menjaga kelancaran serta kesantunan rapat daring.'
  },
  {
    id: 'ld_e4',
    category: 'literasi_digital',
    subtopic: 'etika',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Salah seorang staf mengambil tangkapan layar (screenshot) percakapan grup WhatsApp internal yang membahas kendala teknis kantor lalu mengunggahnya ke status media sosial pribadi disertai sindiran. Hal ini bermasalah karena...',
    options: [
      'Gambar tangkapan layar ukurannya terlalu besar untuk status WhatsApp',
      'Melanggar etika kerahasiaan informasi internal instansi, berpotensi memicu kesalahpahaman publik, dan merusak suasana kerja tim',
      'Hanya boleh dilakukan jika menggunakan komputer kantor',
      'Tidak masalah selama nama rekan kerjanya tidak ditulis'
    ],
    correctIndex: 1,
    explanation: 'Dokumen atau percakapan internal kedinasan wajib dijaga kerahasiaannya dan tidak pantas dijadikan bahan sindiran di ruang publik.'
  },
  {
    id: 'ld_e5',
    category: 'literasi_digital',
    subtopic: 'etika',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Ketika menyampaikan arahan atau koreksi pekerjaan kepada staf melalui WhatsApp di luar jam kerja (kecuali kondisi darurat mendesak), etika komunikasi digital yang bijak bagi atasan adalah...',
    options: [
      'Mengirim pesan dengan huruf kapital semua dan banyak tanda seru agar langsung dikerjakan tengah malam',
      'Menghormati batas waktu istirahat pegawai; menjadwalkan pesan rutin untuk esok pagi, atau bila mendesak menyampaikan permohonan maaf karena menghubungi di luar jam kerja dengan bahasa santun dan jelas',
      'Menelpon berkali-kali untuk hal administratif rutin yang baru dibutuhkan minggu depan',
      'Menegur staf di grup umum karena tidak membalas pesan pada pukul 22.30 WIB'
    ],
    correctIndex: 1,
    explanation: 'Etika kepemimpinan digital menghargai keseimbangan kerja-hidup (work-life balance) serta menjaga kesopanan dalam berkomunikasi lewat pesan singkat.'
  },
  {
    id: 'ld_e6',
    category: 'literasi_digital',
    subtopic: 'etika',
    type: 'mcq',
    levelTag: 'Umum (Semua Jenjang)',
    question: 'Jika instansi memanfaatkan asisten AI untuk membantu merangkum draf surat atau laporan agar lebih cepat, prinsip etika dan tanggung jawab ASN yang wajib diingat adalah...',
    options: [
      'Langsung menandatangani dan mengirim hasil AI tanpa membacanya ulang',
      'Memeriksa ulang kebenaran fakta, aturan hukum, dan tata bahasa hasil AI secara manusiawi, serta TIDAK pernah memasukkan data rahasia negara atau data pribadi warga ke AI publik',
      'Menyalahkan aplikasi AI sepenuhnya apabila terdapat pasal peraturan yang salah',
      'Mengganti seluruh penilaian kinerja pegawai sepenuhnya dengan satu klik AI tanpa verifikasi'
    ],
    correctIndex: 1,
    explanation: 'AI hanyalah alat bantu; ASN tetap memegang tanggung jawab penuh atas verifikasi kebenaran isi (human-in-the-loop) dan kerahasiaan data instansi.'
  }
];

// =========================================================================
// 8. KUESIONER TRIPATHA KARIER & TALENT DNA (15 Butir — Tanpa Benar/Salah)
// =========================================================================
export const CAREER_QUESTIONNAIRE = [
  {
    id: 'kar_1',
    instrument: 'Tripatha Karier',
    pairId: 'pair_lead',
    format: 'choice',
    prompt: 'Saat mendapat proyek baru di kantor, peran mana yang lebih memberi Bapak energi?',
    options: [
      { label: 'Menggerakkan tim, membagi peran lintas bagian, dan memastikan semua bergerak selaras', trait: 'pemimpin' },
      { label: 'Menganalisis data teknis secara mendalam hingga menemukan pola dan solusi yang presisi', trait: 'analis' }
    ]
  },
  {
    id: 'kar_2',
    instrument: 'Tripatha Karier',
    pairId: 'pair_service',
    format: 'choice',
    prompt: 'Manakah kegiatan kerja yang lebih membuat Bapak merasa puas di akhir hari?',
    options: [
      { label: 'Mendengar langsung kebutuhan masyarakat dan memastikan pelayanan kepada warga tuntas terbantu', trait: 'pelayanan' },
      { label: 'Merancang ide pembaruan sistem/SOP agar cara kerja kantor jadi jauh lebih ringkas dan modern', trait: 'inovator' }
    ]
  },
  {
    id: 'kar_3',
    instrument: 'Tripatha Karier',
    pairId: 'pair_lead',
    format: 'choice',
    prompt: 'Dalam situasi rapat penentuan kebijakan bidang, mana yang lebih menggambarkan diri Bapak?',
    options: [
      { label: 'Mengambil peran memimpin diskusi, menyatukan perbedaan pendapat, dan mendorong keputusan tim', trait: 'pemimpin' },
      { label: 'Menyiapkan data pembanding, meneliti aturan secara cermat, lalu memberi masukan berbasis angka', trait: 'analis' }
    ]
  },
  {
    id: 'kar_4',
    instrument: 'Tripatha Karier',
    pairId: 'pair_service',
    format: 'choice',
    prompt: 'Jika diberikan dua pilihan penugasan selama satu tahun ke depan, mana yang lebih Bapak minati?',
    options: [
      { label: 'Memimpin unit pelayanan publik yang berinteraksi langsung dengan masyarakat dan pemangku kepentingan', trait: 'pelayanan' },
      { label: 'Memimpin tim transformasi/pengembangan inovasi layanan dan tata kelola digital instansi', trait: 'inovator' }
    ]
  },
  {
    id: 'kar_5',
    instrument: 'Tripatha Karier',
    pairId: 'pair_dir',
    format: 'choice',
    prompt: 'Untuk rencana pengembangan karier 3–5 tahun ke depan, jalur mana yang paling mendekati aspirasi Bapak?',
    options: [
      { label: 'Jalur Manajerial / Struktural (mengelola organisasi, anggaran, dan membina tim lebih luas)', trait: 'pemimpin' },
      { label: 'Jalur Keahlian Fungsional / Spesialis (mendalami keahlian teknis tertentu hingga tingkat ahli/madya)', trait: 'analis' }
    ]
  },
  {
    id: 'kar_6',
    instrument: 'Tripatha Karier',
    pairId: 'pair_dir',
    format: 'choice',
    prompt: 'Ketika menghadapi aturan kerja baru yang belum pernah ada petunjuk teknis detailnya, kebiasaan alami Bapak adalah...',
    options: [
      { label: 'Segera berkoordinasi dengan berbagai unit terkait dan membentuk langkah kerja tim yang jelas', trait: 'pemimpin' },
      { label: 'Membedah naskah regulasi secara mandiri terlebih dahulu untuk memetakan celah dan detail teknisnya', trait: 'analis' }
    ]
  },
  {
    id: 'kar_7',
    instrument: 'Tripatha Karier',
    pairId: 'pair_care_innov',
    format: 'choice',
    prompt: 'Dalam mengevaluasi keberhasilan suatu program dinas, hal apa yang paling menjadi tolok ukur kepuasan pribadi Bapak?',
    options: [
      { label: 'Tingkat kepuasan, rasa terbantu, dan kepercayaan masyarakat yang dilayani', trait: 'pelayanan' },
      { label: 'Lahirnya terobosan metode kerja baru yang memangkas waktu dan biaya secara signifikan', trait: 'inovator' }
    ]
  },
  {
    id: 'kar_8',
    instrument: 'Talent DNA',
    pairId: 'pair_dna1',
    format: 'choice',
    prompt: 'Saat rekan kerja mengalami kesulitan menyelesaikan tugasnya, reaksi spontan yang lebih sering Bapak lakukan adalah...',
    options: [
      { label: 'Mendampingi langsung, mendengar hambatannya, dan membantu menyemangati hingga ia mampu mandiri', trait: 'pelayanan' },
      { label: 'Membantunya menyusun langkah terstruktur atau alat bantu/template agar ke depan lebih cepat selesai', trait: 'inovator' }
    ]
  },
  {
    id: 'kar_9',
    instrument: 'Talent DNA',
    pairId: 'pair_dna2',
    format: 'choice',
    prompt: 'Mana pernyataan yang paling jujur menggambarkan gaya berpikir Bapak saat melihat masalah kompleks?',
    options: [
      { label: 'Saya langsung membayangkan siapa saja yang perlu diajak bicara dan bagaimana membagi tugas tim', trait: 'pemimpin' },
      { label: 'Saya langsung memeriksa data historis, akar sebab, dan rincian angka di balik masalah tersebut', trait: 'analis' }
    ]
  },
  {
    id: 'kar_10',
    instrument: 'Talent DNA',
    pairId: 'pair_dna1',
    format: 'choice',
    prompt: 'Di lingkungan kerja, Bapak paling dikenal oleh atasan dan rekan sejawat sebagai sosok yang...',
    options: [
      { label: 'Ramah, sabar mendengar, dan mudah diandalkan dalam menjaga keharmonisan serta pelayanan', trait: 'pelayanan' },
      { label: 'Kaya gagasan perbaikan, gemar mencoba cara baru yang lebih praktis, dan cepat beradaptasi', trait: 'inovator' }
    ]
  },
  {
    id: 'kar_11',
    instrument: 'Talent DNA',
    pairId: 'pair_dna2',
    format: 'choice',
    prompt: 'Jika diberi kebebasan memilih tugas utama minggu ini, mana yang akan Bapak pilih terlebih dahulu?',
    options: [
      { label: 'Memimpin rapat koordinasi lintas bidang untuk menyepakati target strategis triwulan', trait: 'pemimpin' },
      { label: 'Menelaah laporan evaluasi kinerja dan menyusun rekomendasi perbaikan berbasis data', trait: 'analis' }
    ]
  },
  {
    id: 'kar_12',
    instrument: 'Talent DNA',
    pairId: null,
    format: 'likert',
    prompt: '"Saya merasa tertantang ketika dipercaya memimpin dan membimbing sekelompok orang untuk mencapai target bersama."',
    trait: 'pemimpin',
    options: [
      { label: 'Sangat Sesuai', weight: 4 },
      { label: 'Sesuai', weight: 3 },
      { label: 'Kurang Sesuai', weight: 2 },
      { label: 'Tidak Sesuai', weight: 1 }
    ]
  },
  {
    id: 'kar_13',
    instrument: 'Talent DNA',
    pairId: null,
    format: 'likert',
    prompt: '"Saya lebih nyaman menelaah detail dokumen, regulasi, dan data secara teliti sebelum mengambil kesimpulan."',
    trait: 'analis',
    options: [
      { label: 'Sangat Sesuai', weight: 4 },
      { label: 'Sesuai', weight: 3 },
      { label: 'Kurang Sesuai', weight: 2 },
      { label: 'Tidak Sesuai', weight: 1 }
    ]
  },
  {
    id: 'kar_14',
    instrument: 'Talent DNA',
    pairId: null,
    format: 'likert',
    prompt: '"Menolong warga atau rekan yang sedang kebingungan sampai masalahnya tuntas memberi kepuasan tersendiri bagi saya."',
    trait: 'pelayanan',
    options: [
      { label: 'Sangat Sesuai', weight: 4 },
      { label: 'Sesuai', weight: 3 },
      { label: 'Kurang Sesuai', weight: 2 },
      { label: 'Tidak Sesuai', weight: 1 }
    ]
  },
  {
    id: 'kar_15',
    instrument: 'Talent DNA',
    pairId: null,
    format: 'likert',
    prompt: '"Saya sering mencari cara kerja baru atau pemanfaatan teknologi agar proses birokrasi yang lambat menjadi lebih sederhana."',
    trait: 'inovator',
    options: [
      { label: 'Sangat Sesuai', weight: 4 },
      { label: 'Sesuai', weight: 3 },
      { label: 'Kurang Sesuai', weight: 2 },
      { label: 'Tidak Sesuai', weight: 1 }
    ]
  }
];

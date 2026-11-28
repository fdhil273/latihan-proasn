/**
 * Materi Ringkas & Panduan Ujian ProASN BKN 2026
 * Mengacu pada SE Kepala BKN Nomor 6 Tahun 2026 dan PermenPANRB Nomor 38 Tahun 2017.
 */

export const PROASN_OVERVIEW = {
  title: 'Mengenal Ujian ProASN BKN 2026',
  regulation: 'SE Kepala BKN Nomor 6 Tahun 2026 (1 Juli 2026) & Peraturan BKN No. 4 Tahun 2024',
  summary:
    'Profiling ASN (ProASN) bukan tes lulus/gugur dan tidak memakai nilai ambang batas (passing grade). Ujian ini adalah pemetaan menyeluruh potensi, kompetensi manajerial-sosial kultural, literasi digital, dan preferensi karier untuk menyusun Manajemen Talenta (9-Box Matrix) di SIASN/SIMATA.',
  facts: [
    { label: 'Total Skema 2026', value: '5 Aspek • 16 Subtes • 621 Soal' },
    { label: 'Alokasi Waktu', value: 'Maksimal 180 Menit (Efektif ±2,5–3 Jam)' },
    { label: 'Sistem Ujian', value: 'CAT / CACT BKN di proasn.bkn.go.id' },
    { label: 'Masa Berlaku Hasil', value: '3 Tahun (Terintegrasi ke SIASN & ASN Digital)' },
    { label: 'Sistem Penilaian', value: 'Pemetaan Profil & 9-Box Talent Pool (Gratis / Tanpa Passing Grade)' }
  ],
  aspects: [
    {
      name: '1. Tes Potensi',
      subtests: '5 Subtes • ±270 Soal',
      detail: 'Mengukur kecerdasan kognitif (logika verbal, hitungan/numerik, pola gambar/figural), kepribadian kerja, dan konsistensi diri.'
    },
    {
      name: '2. Kompetensi Manajerial & Sosial Kultural (Mansoskul)',
      subtests: '2 Subtes • ±45 Soal',
      detail: 'Studi kasus situasional (Situational Judgment Test) mencakup 8 kompetensi manajerial dan 1 sosial kultural (Perekat Bangsa) sesuai jenjang jabatan.'
    },
    {
      name: '3. Literasi Digital',
      subtests: '4 Subtes • ±48 Soal',
      detail: 'Mengukur kesiapan digital ASN dalam 4 pilar: Cakap Digital, Aman Digital, Budaya Digital, dan Etika Digital.'
    },
    {
      name: '4. Preferensi Karier: Tripatha Karier',
      subtests: '4 Subtes • ±168 Soal',
      detail: 'Kuesioner minat, nilai kerja, aspirasi, dan kecenderungan jalur pengembangan karier. Tidak ada jawaban benar/salah.'
    },
    {
      name: '5. Preferensi Karier: Talent DNA',
      subtests: '1 Subtes • ±90 Soal',
      detail: 'Instrumen terbaru 2026 untuk memotret karakter dan bakat alami pegawai secara jujur dan konsisten.'
    }
  ],
  examRules: [
    'Semua subtes dikerjakan berurutan dengan batas waktu masing-masing. Jika ada subtes yang tidak diselesaikan, laporan hasil tidak akan diterbitkan.',
    'Panel navigasi nomor soal di layar proasn.bkn.go.id: warna MERAH berarti belum dijawab, warna HIJAU berarti sudah dijawab.',
    'Jika layar macet (freeze) atau koneksi putus: tetap tenang, tekan tombol F5 (Refresh). Jika masih terkendala, langsung angkat tangan memanggil petugas pengawas BKN.',
    'Setelah seluruh subtes selesai, klik tombol SELESAI lalu konfirmasi YA, kemudian WAJIB mengisi kuesioner evaluasi / survei kepuasan layanan sebelum keluar ruangan.'
  ]
};

export const MANSOSKUL_GUIDE = {
  title: '8 Kompetensi Manajerial + 1 Sosial Kultural (PermenPANRB 38/2017)',
  intro:
    'Pada soal Mansoskul berbentuk studi kasus (SJT), semua pilihan sekilas tampak baik, tetapi memiliki bobot nilai bertingkat (Skor 4, 3, 2, 1). Untuk jenjang Pengawas (Level 2–3) fokusnya adalah menggerakkan tim kerja, memberi contoh nyata, dan menyelesaikan kendala operasional. Untuk jenjang Administrator (Level 3–4) fokusnya meluas ke koordinasi lintas unit/instansi, kebijakan taktis, dan pengelolaan perubahan organisasi.',
  competencies: [
    {
      name: '1. Integritas',
      lv23: 'Level 2–3: Berani mengingatkan rekan/bawahan yang melanggar aturan dan menolak gratifikasi secara tegas namun sopan.',
      lv34: 'Level 3–4: Membangun sistem pengawasan/pengendalian internal di unit agar celah pelanggaran tertutup, serta tetap teguh meski ditekan pihak berkepentingan.',
      keywords4: 'Mengikuti aturan baku, transparan, menolak suap/titipan secara tegas, menegakkan kode etik lewat mekanisme resmi.',
      trap1: 'Memaklumi pelanggaran kecil demi kekeluargaan, diam saja agar suasana nyaman, atau menyelesaikan pelanggaran di bawah meja.'
    },
    {
      name: '2. Kerja Sama',
      lv23: 'Level 2–3: Membagi peran secara adil di tim, aktif membantu rekan lintas seksi, dan merangkul anggota tim yang tertinggal.',
      lv34: 'Level 3–4: Membangun jejaring kerja sinergis antarbidang/antarinstansi dan menyelesaikan konflik kepentingan lintas unit demi target bersama.',
      keywords4: 'Musyawarah, kolaborasi lintas bidang, menyamakan persepsi tanpa menyalahkan, mengutamakan kepentingan organisasi.',
      trap1: 'Bekerja sendiri-sendiri (ego sektoral), melempar kesalahan ke unit lain, atau menutup diri dari masukan tim.'
    },
    {
      name: '3. Komunikasi',
      lv23: 'Level 2–3: Menyampaikan arahan teknis secara jelas, mendengarkan keluhan staf/masyarakat dengan empati, dan merangkum kesepakatan.',
      lv34: 'Level 3–4: Mengelola komunikasi persuasif kepada pimpinan/publik dan meredam polemik sensitif dengan bahasa yang terukur dan berbasis data.',
      keywords4: 'Mendengar aktif, bahasa lugas dan santun, klarifikasi dua arah berbasis data, konfirmasi pemahaman penerima pesan.',
      trap1: 'Memarahi di depan umum, membalas kritik dengan emosional, atau mengirim instruksi ambigu tanpa memastikan dipahami.'
    },
    {
      name: '4. Orientasi pada Hasil',
      lv23: 'Level 2–3: Memastikan target kerja seksi tercapai tepat waktu dan melampaui standar mutu dengan evaluasi berkala.',
      lv34: 'Level 3–4: Menetapkan target kinerja menantang bagi seluruh bidang, mengoptimalkan efisiensi anggaran/SDM, dan memantau capaian lewat indikator terukur.',
      keywords4: 'Terukur (KPI/IKU), evaluasi berkala, mencari solusi efisien saat ada hambatan, tuntas dan akurat.',
      trap1: 'Bekerja sekadar menggugurkan kewajiban asal selesai, menunda pekerjaan hingga tenggat lewat, atau menyerah saat aturan/alat terbatas.'
    },
    {
      name: '5. Pelayanan Publik',
      lv23: 'Level 2–3: Merespons keluhan masyarakat secara cepat sesuai SOP, ramah, adil tanpa diskriminasi, dan memantau tindak lanjutnya.',
      lv34: 'Level 3–4: Memperbaiki alur pelayanan publik lintas unit agar lebih cepat, transparan, mudah diakses kelompok rentan, dan bebas pungli.',
      keywords4: 'Ramah, adil/non-diskriminatif, sesuai SOP & transparan, aktif menindaklanjuti pengaduan hingga tuntas.',
      trap1: 'Mendahulukan kenalan/pejabat, melempar pemohon ke loket lain tanpa kejelasan, atau bersikap ketus saat antrean padat.'
    },
    {
      name: '6. Pengembangan Diri & Orang Lain',
      lv23: 'Level 2–3: Membimbing bawahan langsung (coaching/mentoring) dan memberi umpan balik membangun agar mereka mandiri.',
      lv34: 'Level 3–4: Merancang program peningkatan kapasitas unit, memetakan kebutuhan diklat tim, dan menyiapkan kader penerus secara sistematis.',
      keywords4: 'Coaching/pendampingan, berbagi pengetahuan, memberi kesempatan belajar, umpan balik spesifik dan konstruktif.',
      trap1: 'Mengambil alih semua tugas bawahan karena tidak sabar, atau membiarkan staf salah terus tanpa pembinaan.'
    },
    {
      name: '7. Mengelola Perubahan',
      lv23: 'Level 2–3: Cepat beradaptasi dengan sistem/aplikasi baru dan mendampingi tim yang masih gagap saat transisi berlangsung.',
      lv34: 'Level 3–4: Memimpin transformasi sistem kerja di bidangnya, mengantisipasi penolakan (resistensi) dengan sosialisasi, dan mengevaluasi dampak perubahan.',
      keywords4: 'Proaktif beradaptasi, sosialisasi bertahap, memberi pendampingan nyata, terbuka pada perbaikan sistem.',
      trap1: 'Menolak sistem digital baru dengan alasan kebiasaan lama lebih nyaman, atau memaksa bawahan berubah tanpa pendampingan.'
    },
    {
      name: '8. Pengambilan Keputusan',
      lv23: 'Level 2–3: Mengambil keputusan operasional berdasarkan data, aturan, dan analisis risiko sebelum melapor/mengeksekusi.',
      lv34: 'Level 3–4: Mengambil keputusan strategis/taktis pada situasi mendesak lintas unit dengan mempertimbangkan dampak jangka panjang dan mitigasi risiko.',
      keywords4: 'Berbasis data & fakta, kaji aturan & risiko, konsultasi terukur saat wewenang terlampaui, siap bertanggung jawab.',
      trap1: 'Mengambil keputusan gegabah berdasarkan asumsi/perasaan, atau menunda-nunda keputusan darurat demi menghindari risiko.'
    },
    {
      name: '9. Sosial Kultural (Perekat Bangsa)',
      lv23: 'Level 2–3: Menghargai keragaman suku/agama/budaya rekan dan warga, menjaga netralitas ASN, serta mencegah gesekan di lingkungan kerja.',
      lv34: 'Level 3–4: Menjadi mediator netral saat terjadi konflik sosial/nilai di instansi maupun pelayanan masyarakat, serta membangun inklusivitas.',
      keywords4: 'Netral, adil bagi semua golongan, mengedepankan dialog damai, menjaga persatuan & toleransi aktif.',
      trap1: 'Memihak kelompok tertentu, menyebarkan stereotip SARA, atau mengomentari isu politik praktis di jam kerja/medsos.'
    }
  ]
};

export const DIGITAL_LITERACY_GUIDE = {
  title: '4 Pilar Literasi Digital & Ekosistem Digital ASN',
  intro:
    'Subtes Literasi Digital ProASN menguji kemampuan ASN bekerja secara modern, aman, beretika, dan sesuai regulasi pemerintahan digital (SPBE, UU PDP, dan Netralitas ASN).',
  pillars: [
    {
      name: '1. Cakap Digital (Digital Skills)',
      points: [
        'Terampil memakai aplikasi perkantoran (pengolah kata, spreadsheet rumus dasar seperti SUM/AVERAGE/IF, VLOOKUP), penyimpanan awan (cloud), serta rapat daring.',
        'Memahami ekosistem layanan kepegawaian dan kerja ASN: SIASN, MyASN, e-Kinerja, Srikandi/tata naskah dinas elektronik, dan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE/BSSN.',
        'Membedakan format berkas aman (PDF untuk dokumen resmi final agar tata letak tidak berubah vs DOCX/XLSX untuk penyuntingan kolaboratif).'
      ]
    },
    {
      name: '2. Aman Digital (Digital Safety)',
      points: [
        'Waspada phishing & social engineering: jangan pernah mengeklik tautan mencurigakan mengatasnamakan BKN/bank atau membagikan kode OTP/PIN/kata sandi kepada siapa pun, termasuk yang mengaku admin.',
        'Aktifkan Autentikasi Dua Faktor (2FA / MFA) pada akun MyASN, email dinas, dan layanan penting; gunakan kata sandi kuat dan unik untuk tiap akun.',
        'Perlindungan Data Pribadi (UU No. 27 Tahun 2022 tentang PDP): NIK, nomor HP, alamat, riwayat kesehatan, dan berkas kepegawaian warga/ASN wajib dijaga kerahasiaannya — dilarang mengunggah data mentah ke grup publik atau AI publik.'
      ]
    },
    {
      name: '3. Budaya Digital (Digital Culture)',
      points: [
        'Mengutamakan layanan publik berbasis digital yang inklusif, transparan, dan mudah diakses oleh masyarakat luas termasuk penyandang disabilitas maupun lansia.',
        'Menghargai hak cipta dan kekayaan intelektual (mencantumkan sumber rujukan resmi, tidak memakai perangkat lunak bajakan di perangkat dinas).',
        'Memahami bahwa jejak digital (postingan, komentar, suka/like) bersifat permanen dan mencerminkan marwah institusi pemerintah.'
      ]
    },
    {
      name: '4. Etika Digital (Digital Ethics)',
      points: [
        'Menjaga netralitas ASN di media sosial: tidak memberi tanda suka (like), komentar mendukung, membagikan ulang (repost), atau berfoto simbol partai/paslon.',
        'Saring sebelum sharing: lakukan verifikasi sumber resmi pemerintah/fakta sebelum meneruskan informasi di grup WhatsApp instansi maupun keluarga.',
        'Menerapkan netiket saat rapat daring dan korespondensi dinas (sapaan sopan, tidak menyebarkan tangkapan layar percakapan internal secara sembarangan).'
      ]
    }
  ]
};

export const POTENSI_AND_CAREER_GUIDE = {
  title: 'Strategi Cepat Tes Potensi, Tripatha Karier & Talent DNA',
  potensiTips: [
    {
      subtest: 'Verbal (Sinonim, Antonim, Analogi & Silogisme)',
      tip: 'Pada analogi, buat kalimat penghubung yang persis antara pasangan kata pertama. Pada silogisme ("Semua ASN...", "Sebagian pegawai..."), jangan pakai asumsi luar — cukup ikuti pernyataan yang tertulis.'
    },
    {
      subtest: 'Numerik (Deret Angka & Soal Cerita)',
      tip: 'Untuk deret angka, cek selisih antar-angka berurutan dulu, lalu cek pola loncat 1 angka (suku ganjil dan genap terpisah). Untuk persentase anggaran atau kinerja, bulatkan dulu guna mengeliminasi opsi yang jauh.'
    },
    {
      subtest: 'Figural (Pola Gambar & Rotasi)',
      tip: 'Jangan memandang seluruh gambar sekaligus; fokus pada SATU elemen dulu (misalnya perubahan posisi titik hitam atau arah jarum searah/berlawanan jarum jam), baru cek elemen kedua.'
    },
    {
      subtest: 'Kepribadian & Konsistensi',
      tip: 'Soal serupa sering muncul berulang dengan kalimat berbeda untuk menguji konsistensi. Pilih jawaban yang konsisten mencerminkan integritas, ketelitian, ketenangan menghadapi masalah, dan semangat kerja tim.'
    }
  ],
  careerTips: [
    'Tripatha Karier (168 soal) dan Talent DNA (90 soal) TIDAK memiliki jawaban benar atau salah.',
    'Jawablah dengan jujur dan konsisten sesuai cara kerja dan minat Bapak sehari-hari, bukan menebak jawaban "terlihat keren". Sistem mengecek konsistensi antar-pertanyaan yang serupa.',
    'Jika ditanya memilih dua pernyataan yang sama-sama baik (forced-choice), pilih yang paling menggambarkan energi dan kebiasaan kerja Bapak saat menghadapi tugas nyata.',
    'Jangan terlalu lama berpikir di satu nomor kuesioner — ikuti intuisi pertama yang jujur agar waktu 180 menit cukup hingga subtes terakhir.'
  ]
};

export const EXAM_CHECKLIST = [
  {
    id: 'chk_docs',
    title: 'Siapkan KTP/Karpeg asli & Kartu Peserta ProASN (sudah dicetak)',
    detail: 'Masukkan ke map khusus malam ini agar besok pagi tidak tertinggal.'
  },
  {
    id: 'chk_dress',
    title: 'Cek pakaian sesuai surat pemanggilan instansi',
    detail: 'Umumnya kemeja putih lengan panjang (atau batik daerah) + celana/rok panjang hitam (+ jilbab hitam bagi yang berhijab) dan sepatu formal.'
  },
  {
    id: 'chk_early',
    title: 'Berangkat agar tiba 30–60 menit sebelum sesi dimulai',
    detail: 'Antisipasi kemacetan, registrasi kehadiran, dan penitipan barang di loker.'
  },
  {
    id: 'chk_locker',
    title: 'Titipkan HP, smartwatch, kalkulator & catatan di loker',
    detail: 'Hanya bawa KTP, kartu peserta, kacamata, dan obat pribadi bila diperlukan ke dalam ruang tes.'
  },
  {
    id: 'chk_colors',
    title: 'Ingat arti warna panel nomor CAT: MERAH = Belum, HIJAU = Sudah',
    detail: 'Pastikan sebelum pindah subtes atau klik SELESAI, kotak nomor sudah berwarna hijau.'
  },
  {
    id: 'chk_pacing',
    title: 'Strategi waktu: lewati soal hitungan/gambar yang menyita waktu',
    detail: 'Kerjakan yang pasti bisa lebih dulu, lalu kembali ke kotak warna merah sebelum timer subtes habis.'
  },
  {
    id: 'chk_freeze',
    title: 'Jika layar macet/freeze: tekan F5 (Refresh) atau panggil pengawas',
    detail: 'Jangan panik atau mematikan komputer sendiri — angkat tangan agar tim teknis BKN langsung membantu.'
  },
  {
    id: 'chk_finish',
    title: 'Wajib klik SELESAI → YA dan isi Kuesioner Survei Kepuasan',
    detail: 'Hasil ProASN hanya diterbitkan jika seluruh subtes dan kuesioner evaluasi penutup selesai diisi.'
  },
  {
    id: 'chk_rest',
    title: 'Tidur cukup malam ini & sarapan secukupnya besok pagi',
    detail: 'Durasi tes hingga 3 jam butuh konsentrasi stabil — istirahat yang cukup jauh lebih membantu daripada begadang.'
  }
];

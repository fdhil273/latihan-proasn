/**
 * Buku Modul Belajar Mendalam Ujian ProASN BKN 2026
 * Mengacu pada SE Kepala BKN Nomor 6 Tahun 2026 & PermenPANRB Nomor 38 Tahun 2017.
 * Disusun sebagai materi ajar sungguhan lengkap dengan rumus, aturan kunci,
 * bedah contoh soal langkah demi langkah, dan jebakan umum yang perlu dihindari.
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
  ]
};

export const STUDY_CHAPTERS = [
  {
    id: 'bab_logika',
    order: 1,
    badge: 'Bab 1 • Prioritas Utama',
    title: 'Logika Verbal, Silogisme & Penalaran Analitis',
    readTime: '±6 menit baca',
    practiceFilter: { topic: 'potensi', subtopic: 'verbal' },
    intro:
      'Soal logika di Tes Potensi sering menjebak bukan karena bahasanya sulit, melainkan karena kita memakai "perasaan/asumsi luar". Kuncinya: anggap pernyataan di soal adalah satu-satunya fakta yang berlaku, lalu terapkan 3 aturan baku di bawah ini.',
    lessons: [
      {
        heading: '1A. Aturan Emas Silogisme ("Semua", "Sebagian", "Tidak Ada")',
        concept:
          'Dalam logika CAT BKN, kata "Semua" berarti 100% berlaku tanpa pengecualian. Kata "Sebagian" / "Sementara" / "Ada" berarti minimal 1 anggota (bukan berarti semuanya). Aturan terpenting: pernyataan "Semua A adalah B" TIDAK BOLEH dibalik menjadi "Semua B adalah A".',
        formulas: [
          'Semua A → B  +  Semua B → C   ⇒   Semua A → C',
          'Semua A → B  +  Sebagian C adalah A   ⇒   Sebagian C → B',
          'Semua A → B  +  Sebagian A adalah C   ⇒   Sebagian C → B (bukan Semua C → B)',
          'Aturan Pembalikan: "Semua ASN ikut tes" TIDAK berarti "Semua yang ikut tes adalah ASN"'
        ],
        workedExample: {
          problem:
            'Premis 1: Sebagian pegawai Bidang Pelayanan mahir aplikasi e-Kinerja. Premis 2: Semua orang yang mahir e-Kinerja telah lulus bimbingan teknis. Apa kesimpulannya?',
          steps: [
            'Kenali kata kunci jumlahnya: Premis 1 memakai kata "Sebagian" (bukan semua), Premis 2 memakai kata "Semua".',
            'Gabungkan kedua kalimat: jika salah satu premis hanya "Sebagian", maka kesimpulan maksimalnya PASTI "Sebagian" (tidak boleh menyimpulkan "Semua").',
            'Pegawai Pelayanan yang mahir e-Kinerja otomatis termasuk yang lulus bimbingan teknis.'
          ],
          answer: 'Sebagian pegawai Bidang Pelayanan telah lulus bimbingan teknis.',
          commonTrap:
            'Jangan memilih opsi "Semua pegawai Bidang Pelayanan lulus bimbingan teknis" atau "Semua peserta bimbingan teknis berasal dari Bidang Pelayanan" — keduanya melebihi fakta soal.'
        }
      },
      {
        heading: '1B. Logika Sebab-Akibat (Jika–Maka) & Ingkaran (Negasi)',
        concept:
          'Bentuk "Jika P, maka Q" (P → Q) memiliki aturan cermin yang sah disebut Modus Tollens: jika akibatnya Q TIDAK terjadi, maka sebabnya P pasti TIDAK terjadi. Namun hati-hati: jika P tidak terjadi, kita tidak boleh menebak Q pasti batal!',
        formulas: [
          'Modus Ponens (SAH): Jika P → Q, dan P terjadi  ⇒  Maka Q pasti terjadi.',
          'Modus Tollens (SAH): Jika P → Q, dan TIDAK Q  ⇒  Maka TIDAK P.',
          'JEBAKAN: Jika P → Q, dan TIDAK P  ⇒  TIDAK BISA DISIMPULKAN (mungkin ada sebab lain).',
          'Negasi / Ingkaran "Semua A adalah B"  =  "Ada / Sebagian A yang BUKAN B" (BUKAN "Semua A bukan B").'
        ],
        workedExample: {
          problem:
            'Diketahui: "Jika jaringan internet kantor pulih, maka layanan verifikasi berkas kembali normal." Kenyataan di lapangan: layanan verifikasi berkas belum berjalan normal. Apa simpulan sahnya?',
          steps: [
            'Tandai P = jaringan internet pulih, Q = layanan verifikasi normal. Aturan soal: Jika P → Q.',
            'Lihat fakta lapangan: layanan belum normal, artinya "TIDAK Q".',
            'Pakai rumus Modus Tollens: Jika P → Q dan TIDAK Q, maka kesimpulan sahnya adalah TIDAK P.'
          ],
          answer: 'Jaringan internet kantor belum pulih.',
          commonTrap:
            'Jangan menjawab "Semua berkas hilang" atau "Pegawai sedang libur". Cukup balikkan bagian sebabnya saja (belum pulih).'
        }
      },
      {
        heading: '1C. Analogi Kata & Urutan Posisi (Logika Analitis)',
        concept:
          'Untuk Analogi Kata ("A : B = C : ..."), buatlah satu kalimat pendek penghubung A dan B, lalu pindahkan persis kalimat itu ke C. Untuk Logika Analitis urutan/jadwal, jangan dibayangkan di kepala — langsung coret di kertas buram memakai simbol panah "→".',
        formulas: [
          'Analogi: Buat kalimat tepat! Misal "Anggaran diperiksa lewat Audit" → "Kinerja diperiksa lewat Evaluasi".',
          'Urutan Posisi: Gunakan tanda "<" atau "→" untuk "lebih dulu / lebih tinggi" (Contoh: B → A → C → D).'
        ],
        workedExample: {
          problem:
            'Dalam rapat paparan: Bidang A tampil lebih dulu dari Bidang C. Bidang B tampil tepat sebelum Bidang A. Bidang D tampil paling akhir. Siapa urutan kedua?',
          steps: [
            'Tulis syarat paling ketat dulu: "B tepat sebelum A", tulis B → A.',
            'Tambahkan "A lebih dulu dari C", sehingga menjadi B → A → C.',
            'Tambahkan "D paling akhir", menjadi urutan lengkap: B → A → C → D.'
          ],
          answer: 'Urutan lengkap B - A - C - D, jadi urutan kedua adalah Bidang A.',
          commonTrap:
            'Selalu cek ulang apakah pertanyaan menanyakan "urutan lengkap", "urutan kedua", atau "paling akhir".'
        }
      }
    ]
  },
  {
    id: 'bab_matematika',
    order: 2,
    badge: 'Bab 2 • Prioritas Utama',
    title: 'Matematika Praktis, Deret Angka & Hitung Cepat',
    readTime: '±8 menit baca',
    practiceFilter: { topic: 'potensi', subtopic: 'numerik' },
    intro:
      'Di ruang CAT ProASN, peserta dilarang membawa kalkulator. Rahasia mengerjakan soal matematika cepat dan tenang adalah mengenali pola deret dalam 10 detik, hafal pecahan istimewa, dan tahu kapan harus mengali lurus vs mengali silang.',
    lessons: [
      {
        heading: '2A. 5 Pola Deret Angka yang Paling Sering Keluar',
        concept:
          'Saat melihat deret angka, jangan menatap deretnya saja. Selalu tulis selisih (loncatan +/-) di antara angka yang bersebelahan. Jika lompatannya tidak beraturan atau naik-turun, langsung cek pola loncat 1 angka (suku ganjil sendiri, suku genap sendiri).',
        formulas: [
          'Pola 1 (Selisih Bertingkat): 4, 7, 12, 19, 28 → selisih +3, +5, +7, +9 → berikutnya +11 = 39.',
          'Pola 2 (Perkalian Bergantian): 3, 6, 18, 36, 108 → aturan ×2, ×3, ×2, ×3 → berikutnya ×2 = 216.',
          'Pola 3 (Loncat 1 Suku): 5, 20, 10, 18, 15, 16, 20, ... → Ganjil (+5): 5,10,15,20; Genap (-2): 20,18,16,14.',
          'Pola 4 (Fibonacci): tiap angka adalah jumlah 2 angka sebelumnya → 3, 5, 8, 13, 21 → 13+21 = 34.',
          'Pola 5 (Kuadrat + c): 2, 5, 10, 17, 26 → (1²+1), (2²+1), (3²+1), (4²+1), (5²+1) → 6²+1 = 37.'
        ],
        workedExample: {
          problem: 'Tentukan angka berikutnya pada deret: 100, 10, 90, 20, 80, 30, ...',
          steps: [
            'Perhatikan angkanya naik-turun tajam (100 turun ke 10, naik ke 90, turun ke 20). Ini ciri khas DERET LONCAT 1 ANGKA.',
            'Pisahkan urutan ganjil (posisi 1, 3, 5, 7): 100, 90, 80, ... → polanya selalu berkurang 10.',
            'Pisahkan urutan genap (posisi 2, 4, 6): 10, 20, 30 → polanya selalu bertambah 10.',
            'Titik tanya berada di posisi ke-7 (urutan ganjil setelah 80): 80 - 10 = 70.'
          ],
          answer: '70',
          commonTrap:
            'Jangan terkecoh mencari selisih 100 ke 10 (-90) lalu 10 ke 90 (+80) — kalau angka naik-turun bolak-balik, 90% adalah deret loncat 1 atau 2 angka!'
        }
      },
      {
        heading: '2B. Persentase Anggaran & Pecahan Istimewa (Tanpa Kalkulator)',
        concept:
          'Menghitung 25%, 75%, 12,5%, atau 35% di kepala jauh lebih cepat bila diubah menjadi pecahan sederhana atau dipecah memakai patokan mudah 10% (geser koma 1 langkah / buang 1 angka nol) dan 5% (setengahnya 10%).',
        formulas: [
          '50% = 1/2 (bagi 2)   •   25% = 1/4 (bagi 4)   •   75% = 3/4 (bagi 4 lalu kali 3)',
          '20% = 1/5 (bagi 5)   •   10% = 1/10 (buang satu nol)   •   12,5% = 1/8 (bagi 8)',
          'Trik 35% = 30% + 5%  (cari 10% dulu, kali 3, lalu tambah setengah dari 10%)'
        ],
        workedExample: {
          problem:
            'Rata-rata waktu layanan sebelumnya 80 menit. Setelah memakai sistem digital, waktu berkurang 35%. Berapa menit waktu layanan sekarang?',
          steps: [
            'Cari patokan 10% dari 80 menit = 8 menit (buang satu nol).',
            'Hitung 30% = 3 × 8 menit = 24 menit.',
            'Hitung 5% = setengah dari 10% = setengah dari 8 = 4 menit.',
            'Total pengurangan 35% = 24 + 4 = 28 menit. Jadi waktu sekarang = 80 - 28 = 52 menit.'
          ],
          answer: '52 menit',
          commonTrap:
            'Perhatikan kata tanya: apakah yang ditanya "besar potongannya" (28 menit) atau "waktu setelah berkurang" (52 menit)!'
        }
      },
      {
        heading: '2C. Perbandingan Senilai vs Berbalik Nilai (Beban Kerja Staf)',
        concept:
          'Bedakan dua cerita ini sebelum menghitung: (1) Jika satu naik yang lain ikut NAIK (misal: jam kerja lebih lama → berkas selesai lebih banyak), itu SENILAI. (2) Jika staf ditambah justru hari selesai makin SEDIKIT/CEPAT, itu BERBALIK NILAI.',
        formulas: [
          'SENILAI (sama arah):  Hasil₂ = (Waktu₂ ÷ Waktu₁) × Hasil₁',
          'BERBALIK NILAI (berlawanan arah — staf vs waktu):  Orang₁ × Hari₁ = Orang₂ × Hari₂',
          'Selalu hitung dulu TOTAL BEBAN KERJA = Orang₁ × Hari₁ (dalam satuan orang-hari).'
        ],
        workedExample: {
          problem:
            'Sebanyak 6 staf dapat memverifikasi 360 berkas dalam 4 hari. Jika pimpinan meminta seluruh 360 berkas selesai dalam 3 hari, berapa TOTAL staf yang dibutuhkan?',
          steps: [
            'Cek logikanya: hari dipercepat dari 4 hari menjadi 3 hari, maka jumlah staf harus BERTAMBAH (berbalik nilai).',
            'Hitung total beban kerja tetapnya: 6 orang × 4 hari = 24 orang-hari.',
            'Bagi total beban kerja dengan target 3 hari: 24 ÷ 3 = 8 staf.'
          ],
          answer: '8 orang staf total (atau tambahan 2 orang staf baru jika yang ditanya tambahannya).',
          commonTrap:
            'Selalu baca ulang kalimat terakhir soal: apakah menanyakan "TOTAL staf" (8) atau "TAMBAHAN staf" (8 - 6 = 2)!'
        }
      },
      {
        heading: '2D. Rata-Rata & Hitung Waktu / Jarak Perjalanan Dinas',
        concept:
          'Untuk mencari satu nilai yang hilang jika rata-ratanya diketahui, ubah selalu rata-rata menjadi TOTAL NILAI lebih dulu. Untuk hitungan jam/menit, ingat 1 jam = 60 menit (bukan 100).',
        formulas: [
          'Total Nilai = Rata-rata × Banyaknya Data',
          'Rata-rata Baru = (Total Lama + Nilai Baru) ÷ (Banyak Data Lama + 1)',
          'Waktu Tempuh = Jarak ÷ Kecepatan   |   1 jam = 60 menit'
        ],
        workedExample: {
          problem:
            'Dari 4 kali evaluasi triwulan, rata-rata nilai tim adalah 86. Tiga triwulan pertama bernilai 82, 85, dan 89. Berapa nilai triwulan keempat?',
          steps: [
            'Ubah rata-rata menjadi total keseluruhan 4 triwulan: 4 × 86 = 344.',
            'Jumlahkan 3 nilai yang sudah ada: 82 + 85 + 89 = 256.',
            'Nilai triwulan keempat = Total 4 triwulan - Total 3 triwulan = 344 - 256 = 88.'
          ],
          answer: '88',
          commonTrap:
            'Trik cek cepat tanpa hitung besar: bandingkan selisih ke rata-rata 86 → 82 (-4), 85 (-1), 89 (+3). Total selisih sementara = -4 - 1 + 3 = -2. Agar seimbang jadi 0, triwulan ke-4 harus +2 dari 86, yaitu 88!'
        }
      }
    ]
  },
  {
    id: 'bab_figural',
    order: 3,
    badge: 'Bab 3 • Tes Potensi Gambar',
    title: 'Logika Gambar / Penalaran Figural',
    readTime: '±3 menit baca',
    practiceFilter: { topic: 'potensi', subtopic: 'figural' },
    intro:
      'Banyak peserta pusing melihat soal figural karena mencoba membandingkan seluruh gambar sekaligus. Cara tercepat: pecah menjadi 1 unsur per 1 unsur (fokus arah panah dulu, baru warna, baru jumlah titik).',
    lessons: [
      {
        heading: '3A. Teknik "1 Elemen per 1 Elemen" & 4 Perubahan Paling Umum',
        concept:
          'Hampir semua soal gambar CAT BKN hanya memutar atau menggeser maksimal 2 unsur secara konsisten. Ikuti urutan cek 5 detik ini di setiap kotak gambar:',
        formulas: [
          '1. Cek ROTASI (arah jarum/panah berputar 90° atau 45° searah / berlawanan jarum jam).',
          '2. Cek JUMLAH (jumlah sisi bangun: 3→4→5→6, atau jumlah titik/balok +1 tiap kotak).',
          '3. Cek WARNA / ARSIRAN (bergantian Putih → Berwarna → Putih → Berwarna).',
          '4. Cek POSISI GRID (objek melompat searah jarum jam di kotak 2×2: Kiri Atas → Kanan Atas → Kanan Bawah → Kiri Bawah).'
        ],
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 120" width="100%" role="img" aria-label="Ilustrasi contoh figural: panah berputar 90 derajat searah jarum jam dan warna bergantian putih ke oranye">
          <rect x="4" y="8" width="372" height="104" rx="12" fill="#f4f5ee" stroke="#bdd3cd" stroke-width="1.5"/>
          <text x="16" y="26" font-size="11" font-weight="bold" fill="#16302b">Contoh: 2 Aturan Berjalan Bersamaan (Putar 90° Searah Jarum Jam + Warna Bergantian)</text>

          <rect x="16" y="36" width="66" height="64" rx="8" fill="#ffffff" stroke="#16302b" stroke-width="2"/>
          <polygon points="49,46 65,86 33,86" fill="#ffffff" stroke="#16302b" stroke-width="2"/>
          <text x="22" y="50" font-size="10" font-weight="bold" fill="#5a7671">1</text>

          <text x="90" y="72" font-size="16" font-weight="bold" fill="#e8635a">→</text>

          <rect x="108" y="36" width="66" height="64" rx="8" fill="#ffffff" stroke="#16302b" stroke-width="2"/>
          <polygon points="160,68 122,50 122,86" fill="#e8635a" stroke="#16302b" stroke-width="2"/>
          <text x="114" y="50" font-size="10" font-weight="bold" fill="#5a7671">2</text>

          <text x="182" y="72" font-size="16" font-weight="bold" fill="#e8635a">→</text>

          <rect x="200" y="36" width="66" height="64" rx="8" fill="#ffffff" stroke="#16302b" stroke-width="2"/>
          <polygon points="233,88 217,48 249,48" fill="#ffffff" stroke="#16302b" stroke-width="2"/>
          <text x="206" y="50" font-size="10" font-weight="bold" fill="#5a7671">3</text>

          <text x="274" y="72" font-size="16" font-weight="bold" fill="#e8635a">→</text>

          <rect x="292" y="36" width="72" height="64" rx="8" fill="#eaf3f0" stroke="#2e7d5b" stroke-width="2" stroke-dasharray="5 3"/>
          <polygon points="310,68 348,50 348,86" fill="#e8635a" stroke="#16302b" stroke-width="2"/>
          <text x="298" y="50" font-size="10" font-weight="bold" fill="#2e7d5b">4 (Jawab)</text>
        </svg>`,
        workedExample: {
          problem:
            'Pada gambar di atas: Kotak 1 segitiga menghadap ATAS (putih), Kotak 2 menghadap KANAN (berwarna), Kotak 3 menghadap BAWAH (putih). Bagaimana bentuk Kotak 4?',
          steps: [
            'Cek Elemen 1 (Arah puncak): Atas → Kanan → Bawah. Ini putaran 90° searah jarum jam, jadi langkah ke-4 pasti menghadap KIRI.',
            'Cek Elemen 2 (Warna): Putih → Berwarna → Putih. Maka langkah ke-4 pasti BERWARNA.',
            'Gabungkan keduanya: Segitiga menghadap KIRI dan BERWARNA.'
          ],
          answer: 'Segitiga menghadap KIRI dengan isi berwarna.',
          commonTrap:
            'Jangan lupa cek warna/titik kecilnya! Sering ada dua opsi yang arah panahnya sama-sama ke kiri, tetapi satu putih dan satu berwarna.'
        }
      }
    ]
  },
  {
    id: 'bab_mansoskul',
    order: 4,
    badge: 'Bab 4 • Studi Kasus SJT',
    title: 'Kompetensi Manajerial & Sosial Kultural (Lv 2–4)',
    readTime: '±7 menit baca',
    practiceFilter: { topic: 'mansoskul_lv23', subtopic: 'all' },
    intro:
      'Pada subtes Mansoskul (45 soal), soal berbentuk studi kasus lingkungan kerja (Situational Judgment Test). Semua pilihan A–D sering terdengar sopan, tetapi memiliki bobot nilai bertingkat 4, 3, 2, dan 1 mengacu pada PermenPANRB No. 38 Tahun 2017.',
    lessons: [
      {
        heading: '4A. Cara Membedakan Pilihan Skor 4 vs 3 vs 2 vs 1',
        concept:
          'Perbedaan antara Pengawas (Level 2–3) dan Administrator (Level 3–4): Pengawas fokus menggerakkan staf langsung, membina/coaching, dan menyelesaikan kendala operasional seksi. Administrator meluas ke koordinasi lintas bidang/dinas, perbaikan sistem/SOP, dan pengelolaan risiko kebijakan.',
        formulas: [
          'SKOR 4 (Terbaik): Proaktif menyelesaikan akar masalah + patuh aturan/SOP + kolaboratif/membina.',
          'SKOR 3 (Cukup Baik): Bertindak sesuai aturan namun pasif, menunggu atasan, atau kurang menyentuh akar masalah.',
          'SKOR 2 (Kurang Optimal): Mengambil alih sendiri tanpa membina, atau menghindari dialog.',
          'SKOR 1 (Terendah/Jebakan): Memaklumi pelanggaran demi enak hati, ego sektoral, marah di depan umum, atau memihak.'
        ],
        workedExample: {
          problem:
            'Dua staf terlibat selisih paham pembagian data sehingga laporan tim terhambat 2 hari. Mengapa setiap opsi diberi skor berbeda?',
          steps: [
            'Skor 4: Mempertemukan keduanya mendengar duduk perkara, membagi ulang peran secara adil, dan memantau progres → memulihkan kerja sama sekaligus menyelesaikan target.',
            'Skor 3: Melaporkan langsung ke atasan untuk sanksi tanpa mendengar penjelasan → patuh jalur, tetapi belum menyelesaikan konflik tim secara bijak.',
            'Skor 2: Mengambil alih seluruh laporan agar cepat beres → tugas selesai, tetapi staf tidak belajar kerja sama dan konflik dibiarkan.',
            'Skor 1: Membiarkan saja dengan alasan sudah sama-sama dewasa → lalai fungsi pengawasan dan target makin terhambat.'
          ],
          answer: 'Pilih tindakan mediasi adil dan pembagian peran jelas (Skor 4).',
          commonTrap:
            'Waspadai opsi "mengambil alih semua tugas bawahan agar cepat selesai" — itu terlihat rajin, padahal skornya rendah karena gagal membina tim!'
        }
      },
      {
        heading: '4B. Ringkasan 8 Kompetensi Manajerial + 1 Sosial Kultural (Perekat Bangsa)',
        concept:
          'Kenali kata kunci skor tertinggi untuk masing-masing dari 9 kompetensi berikut agar mudah memilih jawaban terbaik dengan cepat:',
        formulas: [
          '1. Integritas: Tegak pada aturan/SOP, tolak gratifikasi via UPG, bangun kontrol internal (Lv 3–4).',
          '2. Kerja Sama: Musyawarah lintas seksi/bidang, bagi peran adil, hilangkan ego sektoral.',
          '3. Komunikasi: Mendengar aktif, rangkum pemahaman dua arah, siaran pers berbasis data (Lv 3–4).',
          '4. Orientasi pada Hasil: Target terukur (KPI/IKU), cari solusi efisiensi alur kerja saat ada kendala.',
          '5. Pelayanan Publik: Ramah, adil tanpa diskriminasi/titipan, sederhanakan SOP/SLA (Lv 3–4).',
          '6. Pengembangan Diri & Orang Lain: Coaching langsung staf (Lv 2–3), sistem kaderisasi & SOP (Lv 3–4).',
          '7. Mengelola Perubahan: Contohkan lebih dulu, sosialisasi bertahap, pilot project & agen perubahan.',
          '8. Pengambilan Keputusan: Kaji data, regulasi & risiko, konsultasi pimpinan, eksekusi terukur.',
          '9. Sosial Kultural (Perekat Bangsa): Netralitas ASN mutlak, hormati keragaman, mediator damai & inklusif.'
        ],
        workedExample: {
          problem:
            'Saat pimpinan meminta penerapan Tanda Tangan Elektronik (TTE), beberapa staf senior mengeluh karena terbiasa tanda tangan basah. Apa sikap Level 2–4 terbaik?',
          steps: [
            'Hindari sikap mengalah dengan tetap memakai tanda tangan basah (Skor 1 — menolak perubahan).',
            'Hindari langsung memberi sanksi dalam sehari tanpa pelatihan (Skor 2 — kaku tanpa pendampingan).',
            'Terapkan Mengelola Perubahan + Pengembangan Orang Lain: pelajari alur TTE lebih dulu, adakan pendampingan santai langkah demi langkah, dan buatkan panduan ringkas.'
          ],
          answer: 'Menjadi teladan dengan belajar duluan lalu mendampingi staf secara bertahap dengan panduan sederhana.',
          commonTrap:
            'Jangan memilih opsi menunggu unit lain sukses dulu sebelum memulai perubahan.'
        }
      }
    ]
  },
  {
    id: 'bab_digital',
    order: 5,
    badge: 'Bab 5 • Literasi Digital',
    title: '4 Pilar Literasi Digital & Ekosistem Digital ASN',
    readTime: '±5 menit baca',
    practiceFilter: { topic: 'literasi_digital', subtopic: 'all' },
    intro:
      'Subtes Literasi Digital (48 soal) menguji pemahaman ASN terhadap 4 pilar transformasi digital pemerintah: Cakap Digital, Aman Digital, Budaya Digital, dan Etika Digital.',
    lessons: [
      {
        heading: '5A. Cakap Digital: Perkantoran, Spreadsheet & Layanan ASN',
        concept:
          'Pilar Cakap Digital mengukur keterampilan teknis memakai aplikasi perkantoran dan sistem pemerintahan berbasis elektronik (SPBE).',
        formulas: [
          'Spreadsheet: =SUM() jumlahkan | =AVERAGE() rata-rata | =COUNT() cacah angka | VLOOKUP/XLOOKUP cocokkan NIP.',
          'Format Berkas: PDF untuk surat resmi final agar tata letak tidak berubah; Cloud Docs untuk kerja tim bersama.',
          'Layanan ASN: SIASN / MyASN (profil kepegawaian), e-Kinerja, Srikandi (surat elektronik), TTE tersertifikasi BSrE BSSN.',
          'Pencarian Akurat: Ketik "site:go.id kata kunci" di mesin pencari untuk hasil khusus situs resmi pemerintah.'
        ],
        workedExample: {
          problem:
            'Mengapa Tanda Tangan Elektronik (TTE) tersertifikasi BSrE sah secara hukum dibanding foto/scan tanda tangan tempelan?',
          steps: [
            'Foto tanda tangan tempelan mudah disalin orang lain tanpa izin dan tidak menjamin isi surat belum diubah.',
            'TTE tersertifikasi memakai enkripsi sertifikat elektronik yang mengunci identitas penanda tangan dan keutuhan isi dokumen.'
          ],
          answer: 'TTE menjamin keaslian penanda tangan, integritas dokumen, dan berkekuatan hukum sah.',
          commonTrap:
            'Jangan tertukar antara "scan gambar tanda tangan" dengan TTE tersertifikasi elektronik.'
        }
      },
      {
        heading: '5B. Aman Digital: Anti-Phishing, 2FA, UU PDP & Backup 3-2-1',
        concept:
          'Pilar Aman Digital melindungi akun ASN, perangkat kantor, serta data pribadi masyarakat sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).',
        formulas: [
          'Waspada Smishing/Malware: JANGAN PERNAH buka file ".APK" kiriman WhatsApp tak dikenal.',
          'Ciri Link Phishing: Domain plesetan (.xyz/.com palsu), nada panik mendesak, meminta password atau OTP.',
          '2FA / MFA: Lapisan kode verifikasi kedua agar akun MyASN/email tetap aman meski sandi bocor.',
          'UU PDP: NIK, alamat, nomor HP warga dilarang diunggah mentah ke grup publik atau AI publik.',
          'Backup 3-2-1: 3 salinan data, di 2 media berbeda, minimal 1 salinan tersimpan terpisah di cloud/offsite.'
        ],
        workedExample: {
          problem:
            'Ada pesan WA mengaku admin BKN mengirim file "Undangan_ProASN_Revisi.apk". Apa tindakan paling aman?',
          steps: [
            'Kenali jenis file: ".apk" adalah file pemasang aplikasi Android (bukan dokumen surat PDF).',
            'Pesan berisi file .apk dari nomor tak dikenal hampir pasti jebakan pencuri OTP/peretas HP.',
            'Jangan klik atau pasang file tersebut; blokir nomor dan cek pengumuman hanya lewat kanal resmi BKN/BKPSDM.'
          ],
          answer: 'Abaikan, jangan unduh/pasang .apk, blokir pengirim, dan verifikasi ke saluran resmi instansi.',
          commonTrap:
            'Jangan meneruskan file .apk tersebut ke grup kantor karena rekan lain bisa ikut menjadi korban.'
        }
      },
      {
        heading: '5C. Budaya & Etika Digital: Netralitas Medsos, Hoaks & AI',
        concept:
          'Pilar Budaya & Etika memastikan ASN menjaga wibawa birokrasi di ruang digital: inklusif bagi warga, menghargai hak cipta, netral dalam pemilu, dan bertanggung jawab saat memakai teknologi AI.',
        formulas: [
          'Netralitas ASN Medsos: DILARANG memberi Like, Komentar dukung, atau Repost unggahan kampanye/paslon.',
          'Saring Sebelum Sharing: Verifikasi berita ke situs resmi sebelum diteruskan ke grup WA.',
          'Jejak Digital: Komentar/tangkapan layar internal kantor yang disebar ke medsos merusak wibawa instansi.',
          'Pakai AI dengan Etis: Wajib cek fakta/aturan secara manusiawi dan dilarang memasukkan data rahasia/NIK warga.'
        ],
        workedExample: {
          problem:
            'Saat memakai bantuan AI untuk merangkum draf surat dinas, apa kewajiban utama seorang ASN?',
          steps: [
            'AI bisa keliru menuliskan pasal peraturan atau angka.',
            'ASN tetap memegang tanggung jawab penuh atas isi surat resmi.',
            'Maka wajib memeriksa ulang fakta/regulasi secara manual dan tidak memasukkan data pribadi/rahasia negara ke AI publik.'
          ],
          answer: 'Verifikasi manual seluruh isi sebelum ditandatangani dan jaga kerahasiaan data pribadi/negara.',
          commonTrap:
            'Jangan pernah menganggap hasil AI pasti benar tanpa dicek ulang oleh pegawai.'
        }
      }
    ]
  },
  {
    id: 'bab_teknis',
    order: 6,
    badge: 'Bab 6 • Bekal Hari-H',
    title: 'Aturan Ujian ProASN 2026 & Strategi Kuesioner Karier',
    readTime: '±4 menit baca',
    practiceFilter: { topic: 'all', subtopic: 'all' },
    intro:
      'Memahami mekanisme teknis ruang tes membuat Bapak jauh lebih tenang. Ingat: ProASN bukan tes gugur, melainkan pemetaan profil untuk 3 tahun ke depan.',
    lessons: [
      {
        heading: '6A. Peta Ujian ProASN 2026 (SE Kepala BKN No. 6 Tahun 2026)',
        concept:
          'Total terdapat 5 aspek (16 subtes, 621 butir soal) dengan waktu pengerjaan maksimal 180 menit (3 jam). Seluruh subtes wajib diselesaikan berurutan agar laporan hasil terbit di SIASN.',
        formulas: [
          '1. Tes Potensi: 5 subtes (±270 soal) — logika verbal, numerik, figural, kepribadian.',
          '2. Mansoskul: 2 subtes (±45 soal) — studi kasus SJT sesuai jenjang jabatan.',
          '3. Literasi Digital: 4 subtes (±48 soal) — Cakap, Aman, Budaya, Etika.',
          '4. Tripatha Karier: 4 subtes (±168 soal) + 5. Talent DNA: 1 subtes (±90 soal).',
          'Aturan Layar CAT: MERAH = Belum Dijawab  |  HIJAU = Sudah Dijawab  |  Freeze = Tekan F5 / Angkat Tangan.',
          'Penutupan Wajib: Klik SELESAI → YA → WAJIB isi Survei Kepuasan Layanan sebelum keluar!'
        ],
        workedExample: {
          problem:
            'Di tengah subtes Tes Potensi, muncul 1 soal deret angka atau gambar yang terasa rumit dan menyita waktu 1 menit lebih. Apa langkah terbaik di layar CAT?',
          steps: [
            'Jangan terpaku di satu soal karena waktu setiap subtes berjalan terus.',
            'Biarkan nomor tersebut berwarna MERAH dan klik Berikutnya untuk memanen soal-soal yang lebih mudah dulu.',
            'Setelah seluruh soal mudah berubah menjadi HIJAU, klik kembali nomor-nomor MERAH yang tersisa sebelum timer habis.'
          ],
          answer: 'Lewati dulu soal sulit, amankan semua soal mudah, lalu kembali ke kotak MERAH di sisa waktu.',
          commonTrap:
            'Jangan meninggalkan subtes dengan kotak masih kosong jika waktu masih tersisa, dan jangan lupa mengisi kuesioner survei di paling akhir!'
        }
      },
      {
        heading: '6B. Strategi Mengisi 258 Soal Tripatha Karier & Talent DNA',
        concept:
          'Berbeda dengan Potensi/Digital yang ada benar-salahnya, Tripatha Karier (168 soal) dan Talent DNA (90 soal) TIDAK memiliki nilai benar atau salah. Sistem hanya memotret arah minat dan mengecek KONSISTENSI jawaban Bapak.',
        formulas: [
          '1. Jawab jujur sesuai kebiasaan kerja Bapak sehari-hari (bukan menebak jawaban yang terdengar paling "wah").',
          '2. Pertanyaan mirip akan muncul berulang dengan kalimat berbeda — jawaban yang jujur otomatis konsisten!',
          '3. Jangan berlama-lama di satu nomor; ikuti intuisi pertama yang paling menggambarkan diri Bapak.'
        ],
        workedExample: {
          problem:
            'Bapak diminta memilih antara A ("Menggerakkan tim dan memimpin diskusi") atau B ("Menelaah data teknis mendalam seorang diri"). Mana yang benar?',
          steps: [
            'Keduanya bernilai setara — pilihlah yang benar-benar memberi Bapak semangat saat bekerja nyata.',
            'Jika di nomor ini memilih peran pemimpin penggerak, pastikan di soal serupa nanti jawaban Bapak selaras.'
          ],
          answer: 'Pilih yang paling jujur menggambarkan diri Bapak dan tetap konsisten pada pilihan tersebut.',
          commonTrap:
            'Mengubah-ubah pilihan karena mencoba menebak maunya penguji justru menurunkan skor konsistensi profil.'
        }
      }
    ]
  }
];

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

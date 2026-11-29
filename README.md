# Latihan & Simulasi Ujian ProASN BKN 2026

Aplikasi web statis ramah layar HP dan orang tua untuk membantu persiapan **Ujian Profiling ASN (ProASN) BKN 2026** (khusus jenjang **Pengawas / JF Muda Level 2–3** dan **Administrator / JF Madya Level 3–4**).

## Fitur Utama

- **Ringkasan & Materi Resmi SE Kepala BKN No. 6 Tahun 2026**: Cakupan 5 aspek / 16 subtes (621 soal, maksimal 180 menit), panduan 8 Kompetensi Manajerial + 1 Sosial Kultural (*PermenPANRB No. 38 Tahun 2017*), 4 Pilar Literasi Digital ASN, strategi Tes Potensi, Tripatha Karier & Talent DNA, serta Checklist Persiapan Besok Pagi.
- **Bank Soal 861 Butir**:
  - 100 soal terkurasi (Tes Potensi Verbal/Numerik/Figural/Kepribadian, Mansoskul SJT berskor 1–4, Literasi Digital, kuesioner Tripatha/Talent DNA)
  - 567 soal **hasil-generasi** (Numerik 412, Penalaran Logika 70, Figural SVG 63, Verbal HOTS 22) — kunci jawaban dihitung otomatis, bukan dikarang
  - 194 soal **contoh publik** (Tribunnews/Tirto) untuk Mansoskul, Kepribadian, dan Literasi Digital
- **Pembelajaran Adaptif (`localStorage`)**: Melacak kekuatan/kelemahan tiap subtopik secara otomatis, memprioritaskan soal yang pernah keliru atau nilainya rendah, serta menampilkan perkiraan kesiapan & posisi *9-Box Talent Matrix*.
- **Simulasi Mini CAT ProASN**: Timer hitung mundur, panel navigasi nomor soal otentik (**Merah** = belum dijawab, **Hijau** = sudah dijawab), konfirmasi selesai, survei kepuasan layanan mini, dan laporan pembahasan lengkap.
- **Tutor AI & Generator Soal Adaptif Bawaan**: Langsung siap pakai tanpa menu pengaturan tambahan, membantu menjelaskan soal yang membingungkan secara sederhana dan membuat soal adaptif baru sesuai kelemahan pengguna (dengan fallback offline otomatis bila koneksi internet terganggu).
- **Desain Ramah Orang Tua**: Pengatur ukuran huruf (`A-` / `A+`), tombol sentuh besar, kontras tinggi, dan jalur relatif untuk GitHub Pages.

## Menjalankan Secara Lokal

Karena menggunakan ES Modules (`type="module"`), jalankan melalui server HTTP lokal:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

## Catatan Penggunaan

Aplikasi berjalan sepenuhnya secara statis di browser tanpa memerlukan proses *build* maupun instalasi tambahan di perangkat seluler.

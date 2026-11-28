# Latihan & Simulasi Ujian ProASN BKN 2026

Aplikasi web statis ramah layar HP dan orang tua untuk membantu persiapan **Ujian Profiling ASN (ProASN) BKN 2026** (khusus jenjang **Pengawas / JF Muda Level 2–3** dan **Administrator / JF Madya Level 3–4**).

## Fitur Utama

- **Ringkasan & Materi Resmi SE Kepala BKN No. 6 Tahun 2026**: Cakupan 5 aspek / 16 subtes (621 soal, maksimal 180 menit), panduan 8 Kompetensi Manajerial + 1 Sosial Kultural (*PermenPANRB No. 38 Tahun 2017*), 4 Pilar Literasi Digital ASN, strategi Tes Potensi, Tripatha Karier & Talent DNA, serta Checklist Persiapan Besok Pagi.
- **Bank Soal 100 Butir**:
  - 30 soal **Tes Potensi** (Verbal, Numerik, Figural SVG kontras tinggi, Kepribadian)
  - 30 soal **Mansoskul SJT berskor berjenjang 1–4** (15 soal Level 2–3 Pengawas/JF Muda & 15 soal Level 3–4 Administrator/JF Madya)
  - 25 soal **Literasi Digital** (Cakap, Aman, Budaya, Etika Digital ASN)
  - 15 butir **Kuesioner Tripatha Karier & Talent DNA** dengan penghitung konsistensi jawaban
- **Pembelajaran Adaptif (`localStorage`)**: Melacak kekuatan/kelemahan tiap subtopik secara otomatis, memprioritaskan soal yang pernah keliru atau nilainya rendah, serta menampilkan perkiraan kesiapan & posisi *9-Box Talent Matrix*.
- **Simulasi Mini CAT ProASN**: Timer hitung mundur, panel navigasi nomor soal otentik (**Merah** = belum dijawab, **Hijau** = sudah dijawab), konfirmasi selesai, survei kepuasan layanan mini, dan laporan pembahasan lengkap.
- **Tutor AI & Generator Soal Adaptif (BYOK)**: Mendukung Gemini, OpenAI, maupun endpoint kompatibel OpenAI (Groq/OpenRouter) dengan API key tersimpan lokal di browser perangkat pengguna (`localStorage`), plus mode asisten offline otomatis jika API key belum diisi.
- **Desain Ramah Orang Tua**: Pengatur ukuran huruf (`A-` / `A+`), tombol sentuh besar, kontras tinggi, dan jalur relatif untuk GitHub Pages.

## Menjalankan Secara Lokal

Karena menggunakan ES Modules (`type="module"`), jalankan melalui server HTTP lokal:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

## Catatan Keamanan API Key

Aplikasi ini **tidak menyimpan API key apa pun di dalam kode sumber**. API key yang dimasukkan pada menu **Pengaturan AI** disimpan hanya di `localStorage` perangkat masing-masing pengguna.

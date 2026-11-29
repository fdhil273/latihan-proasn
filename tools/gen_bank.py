#!/usr/bin/env python
"""Generate js/data/gen-bank.js: computed-answer numerik + logika + curated verbal.

Every numeric/logic answer is COMPUTED here (single source of truth), so the
correctIndex can never drift from the key. Verbal items are hand-curated.
Output: export const GENERATED_BANK = [...]
"""
import random, json, re
from fractions import Fraction

r = random.Random(20261129)

out = []          # list of question dicts
seen_ids = set()


def add(subtopic, question, options, correct, explanation, level='Umum (Semua Jenjang)', id_prefix='g', svg=None):
    """options: list[str]; correct: the exact option string."""
    if correct not in options:
        raise ValueError(f"correct not in options: {correct!r} {options!r}")
    opts = options[:]
    r.shuffle(opts)
    i = opts.index(correct)
    # make sure 4 unique options
    assert len(set(opts)) == 4, f"dup options {opts}"
    qid = f"{id_prefix}_{len(out)+1}"
    while qid in seen_ids:
        qid = f"{id_prefix}_{len(out)+1}x"
    seen_ids.add(qid)
    item = {
        "id": qid,
        "category": "potensi",
        "subtopic": subtopic,
        "type": "mcq",
        "levelTag": level,
        "question": question,
        "options": opts,
        "correctIndex": i,
        "explanation": explanation,
    }
    if svg:
        item["svg"] = svg
    out.append(item)


def dist_nums(correct, extra=()):
    """numeric distractors near the correct value, all distinct ints/strings."""
    c = int(correct)
    cand = set()
    for d in range(1, 60):
        cand.add(c + d)
        cand.add(c - d)
    for m in (2, 3, 5):
        cand.add(c * m)
    for e in extra:
        try:
            cand.add(int(e))
        except Exception:
            cand.add(e)
    cand.discard(c)
    cand = [x for x in cand if x != c and x != int(correct)]
    r.shuffle(cand)
    picks = cand[:3]
    opts = [str(c)] + [str(x) for x in picks]
    return opts, str(c)


def dist_frac(correct_frac):
    """options as 'a/b' strings; correct is Fraction."""
    fr = correct_frac
    wrongs = {fr + 1, fr - 1, fr * 2, fr * 3, Fraction(fr.numerator, fr.denominator + 1),
              Fraction(fr.numerator + 1, fr.denominator), 1 - fr if fr < 1 else fr - 1}
    wrongs = {w for w in wrongs if w > 0 and w != fr}
    picks = r.sample(list(wrongs), 3)
    correct_s = f"{fr.numerator}/{fr.denominator}"
    return [correct_s] + [f"{w.numerator}/{w.denominator}" for w in picks], correct_s


# ---------------------------------------------------------------- NUMERIK ---
# deret aritmatika
for _ in range(22):
    a = r.randint(3, 60); d = r.choice([k for k in range(-9, 10) if k != 0])
    terms = [a + d * i for i in range(5)]
    nxt = a + d * 5
    opts, correct = dist_nums(nxt, extra=[terms[-1], terms[-1] + d, terms[-2] + d, a + d * 6])
    add("numerik", "Deret angka: " + ", ".join(map(str, terms)) + ", ... Bilangan berikutnya adalah ...",
        opts, correct, f"Selisih tiap suku tetap {d:+d}. Setelah {terms[-1]} ditambah {d:+d} menjadi {nxt}.")

# deret geometri
for _ in range(18):
    a = r.randint(2, 7); rr = r.choice([2, 3])
    terms = [a * rr ** i for i in range(5)]
    nxt = a * rr ** 5
    opts, correct = dist_nums(nxt, extra=[terms[-1], terms[-1] * rr * rr, terms[-2] * rr])
    add("numerik", "Deret angka: " + ", ".join(map(str, terms)) + ", ... Suku berikutnya adalah ...",
        opts, correct, f"Rasio tiap suku tetap ×{rr}. Suku berikutnya {terms[-1]} × {rr} = {nxt}.")

# deret selang-seling (dua baris aritmatika)
for _ in range(16):
    a0 = r.randint(2, 20); d0 = r.choice([2, 3, 4, -2, -3])
    a1 = r.randint(2, 20); d1 = r.choice([2, 3, 4, 5, -2])
    s0 = [a0 + d0 * i for i in range(4)]
    s1 = [a1 + d1 * i for i in range(4)]
    inter = []
    for k in range(3):
        inter += [s0[k], s1[k]]
    nxt = s0[3]
    opts, correct = dist_nums(nxt, extra=[s1[3], s0[2] + d1, s1[2] + d0, inter[-1] + d1])
    add("numerik", "Deret angka: " + ", ".join(map(str, inter)) + ", ... Bilangan berikutnya adalah ...",
        opts, correct, f"Deret ini selang-seling dua pola. Suku ganjil {s0[:3]} (+{d0:+d}), suku genap {s1[:3]} (+{d1:+d}). Berikutnya suku ganjil ke-4 = {nxt}.")

# fibonacci
for _ in range(12):
    a = r.randint(2, 6); b = r.randint(2, 8)
    t = [a, b]
    for i in range(4):
        t.append(t[-1] + t[-2])
    nxt = t[-1] + t[-2]
    opts, correct = dist_nums(nxt, extra=[t[-1], t[-2], t[-1] + t[-3]])
    add("numerik", "Deret angka: " + ", ".join(map(str, t)) + ", ... Bilangan berikutnya adalah ...",
        opts, correct, f"Pola Fibonacci: tiap suku = jumlah dua suku sebelumnya. {t[-2]} + {t[-1]} = {nxt}.")

# rekursi linier t_n = k*t_{n-1} + c
for _ in range(14):
    a = r.randint(2, 5); k = r.choice([2, 3]); c = r.choice([1, 2, 3])
    t = [a]
    for i in range(4):
        t.append(t[-1] * k + c)
    nxt = t[-1] * k + c
    opts, correct = dist_nums(nxt, extra=[t[-1], t[-1] + k, t[-1] * k])
    add("numerik", "Deret angka: " + ", ".join(map(str, t)) + ", ... Bilangan berikutnya adalah ...",
        opts, correct, f"Pola: kali {k} lalu tambah {c}. {t[-1]} × {k} + {c} = {nxt}.")

# deret kuadrat n^2 + c
for _ in range(12):
    c = r.randint(0, 6)
    terms = [n * n + c for n in range(1, 6)]
    nxt = 36 + c
    opts, correct = dist_nums(nxt, extra=[terms[-1], 36, 49 + c])
    add("numerik", "Deret angka: " + ", ".join(map(str, terms)) + ", ... Bilangan berikutnya adalah ...",
        opts, correct, f"Suku ke-n = n² + {c}. Suku ke-6 = 6² + {c} = {nxt}.")

# persen dasar
for _ in range(24):
    p = r.randint(5, 90); base = r.choice([80, 120, 150, 200, 250, 300, 360, 400, 500, 600])
    ans = base * p // 100
    opts, correct = dist_nums(ans, extra=[base, base - ans, ans + p])
    add("numerik", f"Berapakah {p}% dari {base}?", opts, correct,
        f"{p}% = {p}/100. {p}/100 × {base} = {ans}.", level="Dasar (Semua Jenjang)")

# persen naik lalu turun
for _ in range(14):
    start = r.choice([100, 200, 300, 400, 500, 600, 800])
    up = r.choice([10, 20, 25, 30])
    down = r.choice([10, 20, 25])
    mid = start * (100 + up) // 100
    fin = mid * (100 - down) // 100
    opts, correct = dist_nums(fin, extra=[start, mid, start * (100 + up - down) // 100])
    add("numerik", f"Harga barang Rp{start:,}. Naik {up}% lalu turun {down}%. Harga akhirnya adalah ...".replace(",", "."),
        opts, correct,
        f"Naik {up}%: {start} × {100 + up}/100 = {mid}. Turun {down}%: {mid} × {100 - down}/100 = {fin}.")

# diskon bertingkat
for _ in range(12):
    h = r.choice([200, 400, 500, 600, 800, 1000])
    d1 = r.choice([20, 25]); d2 = r.choice([10, 20])
    m1 = h * (100 - d1) // 100
    m2 = m1 * (100 - d2) // 100
    opts, correct = dist_nums(m2, extra=[h, m1, h * (100 - d1 - d2) // 100])
    add("numerik", f"Harga sepatu Rp{h:,}. Diskon {d1}% lalu tambahan {d2}%. Harga yang harus dibayar adalah ...".replace(",", "."),
        opts, correct,
        f"Diskon bertingkat tidak dijumlah. {h} → diskon {d1}% = {m1} → diskon {d2}% = {m2}.")

# untung/rugi
for _ in range(16):
    beli = r.randint(100, 500) * 10
    pct = r.choice([10, 15, 20, 25, 30, 40])
    jual = beli * (100 + pct) // 100
    opts, correct = dist_nums(jual, extra=[beli, beli + pct, beli * (100 - pct) // 100])
    add("numerik", f"Barang dibeli Rp{beli:,} lalu dijual dengan untung {pct}%. Harga jualnya adalah ...".replace(",", "."),
        opts, correct, f"Untung = {pct}% × {beli} = {beli * pct // 100}. Harga jual = {beli} + {beli * pct // 100} = {jual}.")

# bunga tunggal
for _ in range(12):
    modal = r.randint(10, 50) * 1000000
    rate = 12; bulan = r.choice([6, 12, 18])
    bunga = modal * rate // 100 * bulan // 12
    opts, correct = dist_nums(bunga, extra=[modal, modal * rate // 100, bunga * 2])
    add("numerik", f"Tabungan Rp{modal:,} disimpan dengan bunga tunggal {rate}% per tahun. Bunga setelah {bulan} bulan adalah ...".replace(",", "."),
        opts, correct, f"Bunga setahun = {rate}% × {modal} = {modal * rate // 100}. Selama {bulan} bulan = {modal * rate // 100} × {bulan}/12 = {bunga}.")

# perbandingan
for _ in range(16):
    p = r.randint(2, 5); q = r.randint(2, 5)
    if p == q:
        q += 1
    total = (p + q) * r.randint(10, 40)
    part = total * p // (p + q)
    opts, correct = dist_nums(part, extra=[total - part, total, total * q // (p + q)])
    add("numerik", f"Uang Rp{total:,} dibagi dengan perbandingan {p} : {q}. Bagian yang lebih kecil adalah ...".replace(",", "."),
        opts, correct, f"Jumlah bagian = {p} + {q} = {p + q}. Satu bagian = {total} ÷ {p + q} = {total // (p + q)}. Bagian {q} = {q} × {total // (p + q)} = {part}.")

# skala peta
for _ in range(12):
    cm = r.randint(4, 12); n = r.randint(1, 5) * 100000
    km = cm * n // 100000
    opts, correct = dist_nums(km, extra=[cm * n, cm, cm * n // 1000])
    add("numerik", f"Pada peta berskala 1 : {n:,}, jarak dua kota digambar {cm} cm. Jarak sebenarnya adalah ... km".replace(",", "."),
        opts, correct, f"Jarak sebenarnya = {cm} cm × {n} = {cm * n} cm = {cm * n // 100000} km.")

# kecepatan
for _ in range(14):
    jrk = r.randint(2, 9) * 60
    wkt = r.choice([2, 3, 4, 5, 6])
    if jrk % wkt:
        jrk *= wkt
    kec = jrk // wkt
    opts, correct = dist_nums(kec, extra=[jrk, jrk * wkt, jrk // (wkt + 1)])
    add("numerik", f"Kendaraan menempuh {jrk} km dalam {wkt} jam. Kecepatan rata-ratanya adalah ... km/jam",
        opts, correct, f"Kecepatan = jarak ÷ waktu = {jrk} ÷ {wkt} = {kec} km/jam.")

# pekerjaan bersama
int_pairs = []
for x in range(4, 21):
    for y in range(x, 21):
        if (x * y) % (x + y) == 0 and x * y // (x + y) >= 2:
            int_pairs.append((x, y, x * y // (x + y)))
for _ in range(14):
    x, y, d = r.choice(int_pairs)
    opts, correct = dist_nums(d, extra=[x, y, x + y, (x + y) // 2])
    add("numerik", f"Andi menyelesaikan pekerjaan dalam {x} hari, Budi dalam {y} hari. Jika dikerjakan bersama, selesai dalam ... hari",
        opts, correct, f"1/({x}) + 1/({y}) = {x + y}/{x * y}. Waktu bersama = {x * y}/{x + y} = {d} hari.")

# pecahan campuran
for _ in range(14):
    n1 = r.randint(1, 6); d1 = r.randint(2, 9)
    n2 = r.randint(1, 6); d2 = r.randint(2, 9)
    f = Fraction(n1, d1) + Fraction(n2, d2)
    if f.numerator >= f.denominator * 3 or f <= 0:
        continue
    opts, correct = dist_frac(f)
    add("numerik", f"Hitung: {n1}/{d1} + {n2}/{d2} = ...",
        opts, correct, f"Samakan penyebut: {n1}/{d1} + {n2}/{d2} = {f.numerator}/{f.denominator}.")

# akar/pangkat
for _ in range(12):
    a = r.choice([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144])
    b = r.choice([9, 16, 25, 36, 49])
    ans = int(a ** 0.5) + int(b ** 0.5)
    opts, correct = dist_nums(ans, extra=[a + b, a - b, int(a ** 0.5) * int(b ** 0.5)])
    add("numerik", f"√{a} + √{b} = ...", opts, correct,
        f"√{a} = {int(a ** 0.5)}, √{b} = {int(b ** 0.5)}. Jumlah = {ans}.")

# aljabar linear
for _ in range(16):
    x = r.randint(2, 20); a = r.randint(2, 6); b = r.randint(1, 30)
    c = a * x + b
    opts, correct = dist_nums(x, extra=[c, a * x, c - a])
    add("numerik", f"Jika {a}x + {b} = {c}, maka nilai x = ...", opts, correct,
        f"{a}x = {c} − {b} = {c - b}. x = {c - b} ÷ {a} = {x}.")

# sistem 2 variabel
for _ in range(14):
    x = r.randint(1, 15); y = r.randint(1, 15)
    a = r.randint(1, 4); b = r.randint(1, 4); e1 = a * x + b * y
    c2 = r.randint(1, 4); d2 = r.randint(1, 4); e2 = c2 * x + d2 * y
    ans = x + y
    opts, correct = dist_nums(ans, extra=[x, y, x * y])
    add("numerik", f"Diketahui {a}x + {b}y = {e1} dan {c2}x + {d2}y = {e2}. Nilai x + y = ...",
        opts, correct, f"Dari kedua persamaan diperoleh x = {x} dan y = {y}, sehingga x + y = {ans}.", level="Menantang (HOTS)")

# rata-rata
for _ in range(14):
    n = r.randint(3, 6); vals = [r.randint(40, 95) for _ in range(n)]
    s = sum(vals); avg = s // n
    if s % n == 0:
        pass
    # ensure int avg
    vals = [v - (s % n) for v in vals]; vals[0] += 0
    s = sum(vals); avg = s // n
    newv = r.randint(40, 95); ns = s + newv; navg = ns // (n + 1)
    while ns % (n + 1) != 0:
        newv += 1; ns = s + newv
    navg = ns // (n + 1)
    opts, correct = dist_nums(navg, extra=[avg, newv, (s) // n])
    add("numerik", f"Rata-rata nilai {n} siswa adalah {avg}. Jika ditambah 1 siswa dengan nilai {newv}, rata-rata barunya adalah ...",
        opts, correct, f"Jumlah awal = {n} × {avg} = {s}. Total baru = {s} + {newv} = {ns}. Rata-rata baru = {ns} ÷ {n + 1} = {navg}.")

# median
for _ in range(12):
    data = sorted(r.sample(range(10, 99), 7))
    med = data[3]
    shown = data[:]
    r.shuffle(shown)
    opts, correct = dist_nums(med, extra=data)
    add("numerik", "Median dari data: " + ", ".join(map(str, shown)) + " adalah ...",
        opts, correct, f"Urutkan data, nilai tengah (data ke-4 dari 7) adalah {med}.")

# peluang dadu
for _ in range(12):
    ev = r.choice(["muncul angka genap", "muncul angka ganjil", "muncul angka prima", "muncul angka lebih dari 4", "muncul angka kurang dari 3"])
    favor = {"muncul angka genap": 3, "muncul angka ganjil": 3, "muncul angka prima": 3,
             "muncul angka lebih dari 4": 2, "muncul angka kurang dari 3": 2}[ev]
    fr = Fraction(favor, 6)
    correct = f"{fr.numerator}/{fr.denominator}"
    wrongs = ["1/6", "2/6", "4/6", "1/2", "1/3"]
    pool = [w for w in wrongs if w != correct]
    opts = [correct] + r.sample(pool, 3)
    add("numerik", f"Sebuah dadu dilempar sekali. Peluang {ev} adalah ...", opts, correct,
        f"Angka yang memenuhi ada {favor} dari 6 sisi, jadi peluangnya {correct}.")

# umur
for _ in range(12):
    now = r.randint(20, 40); child = now - r.randint(22, 30)
    years = r.randint(5, 15)
    ans = now + years + child + years
    opts, correct = dist_nums(ans, extra=[now + child, now + child + years, now + child + 2 * years + 5])
    add("numerik", f"Ayah berusia {now} tahun dan anaknya {child} tahun. Jumlah umur mereka {years} tahun lagi adalah ...",
        opts, correct, f"Sekarang jumlahnya {now + child}. {years} tahun lagi tiap orang bertambah {years}, total +{2 * years} → {ans}.")

# satuan waktu
for _ in range(12):
    jam = r.randint(1, 4); menit = r.randint(15, 45)
    tot = jam * 60 + menit
    opts, correct = dist_nums(tot, extra=[jam * 100 + menit, jam * 60, tot + 60])
    add("numerik", f"{jam} jam {menit} menit = ... menit", opts, correct,
        f"{jam} jam = {jam * 60} menit, ditambah {menit} = {tot} menit.")


# ---------------------------------------------------------------- LOGIKA ---
# Silogisme: struktur premis deterministik, kesimpulan valid.
BARBARA = [
    ("ASN", "wajib menjunjung tinggi nilai BerAKHLAK", ["Pak Budi, seorang aparatur sipil negara", "Ibu Sari, seorang pegawai negeri"]),
    ("PNS yang menduduki jabatan manajerial", "harus memiliki kompetensi kepemimpinan", ["Pak Rudi, kepala bidang yang baru dilantik"]),
    ("dokumen keuangan negara", "wajib diaudit secara berkala", ["Laporan keuangan Dinas X tahun ini"]),
    ("layanan publik yang baik", "mengutamakan kepuasan masyarakat", ["Pelayanan perizinan satu pintu yang ramah"]),
    ("pegawai yang berprestasi", "berhak mendapat penghargaan", ["Ibu Lina, peraih penghargaan pelayanan terbaik"]),
    ("keputusan kepala instansi", "harus dapat dipertanggungjawabkan", ["SK pengangkatan pejabat yang baru ditandatangani"]),
    ("data kependudukan", "harus dijaga kerahasiaannya", ["Data Nomor Induk Kependudukan warga"]),
    ("proyek yang didanai APBD", "harus dilaporkan secara transparan", ["Proyek pembangunan gedung tahun ini"]),
]
CELARENT = [
    ("ASN", "diperkenankan menerima gratifikasi", ["Pak Dani, seorang pegawai negeri"]),
    ("pejabat negara", "boleh memakai jabatan untuk kepentingan pribadi", ["Kepala dinas yang baru dilantik"]),
    ("dokumen rahasia negara", "boleh disebarluaskan di media sosial", ["Surat keputusan yang bersifat rahasia"]),
    ("data pribadi warga", "boleh dijual kepada pihak lain", ["Data KTP pemohon layanan"]),
    ("keputusan yang melanggar aturan", "boleh dipertahankan begitu saja", ["Kebijakan yang bertentangan dengan peraturan"]),
]
IMPLIKASI = [
    ("anggaran kegiatan disahkan", "kegiatan itu dapat dilaksanakan", "anggaran kegiatan tidak disahkan", "kegiatan itu tidak dapat dilaksanakan"),
    ("seorang ASN lulus uji kompetensi", "ia masuk ke dalam talent pool instansi", "seorang ASN tidak lulus uji kompetensi", "ia tidak masuk ke dalam talent pool instansi"),
    ("laporan keuangan selesai diaudit", "laporan itu layak dipublikasikan", "laporan keuangan belum selesai diaudit", "laporan itu belum layak dipublikasikan"),
    ("sistem layanan daring berfungsi normal", "masyarakat dapat mengakses layanan secara online", "sistem layanan daring tidak berfungsi", "masyarakat tidak dapat mengakses layanan secara online"),
    ("seorang pegawai mengikuti diklat", "kompetensinya meningkat", "seorang pegawai tidak mengikuti diklat", "kompetensinya tidak meningkat"),
    ("seluruh berkas persyaratan lengkap", "permohonan dapat diproses", "berkas persyaratan belum lengkap", "permohonan belum dapat diproses"),
    ("anggaran tersedia", "program pelatihan dapat dijalankan", "anggaran tidak tersedia", "program pelatihan tidak dapat dijalankan"),
    ("evaluasi kinerja dilaksanakan dengan objektif", "penempatan pegawai menjadi lebih tepat", "evaluasi kinerja tidak objektif", "penempatan pegawai menjadi tidak tepat"),
]

# Barbara: Semua A adalah B. S adalah A. → S adalah B.
for A, B, subs in BARBARA:
    for S in subs:
        correct = f"{S} {B}"
        wrongs = [
            f"{S} tidak {B}",
            f"Semua {A} tidak {B}",
            f"Semua {B} adalah {A}",
            f"{S} bukan {A}",
        ]
        opts = [correct] + r.sample(wrongs, 3)
        add("logika", f"Premis: (1) Semua {A} {B}. (2) {S} adalah {A}. Kesimpulan yang tepat adalah ...",
            opts, correct,
            f"Silogisme sahih: karena {S} termasuk {A}, dan semua {A} {B}, maka {S} {B}.")

# Celarent: Tidak ada A yang B. S adalah A. → S tidak B.
for A, B, subs in CELARENT:
    for S in subs:
        correct = f"{S} tidak {B}"
        wrongs = [
            f"{S} {B}",
            f"Beberapa {A} {B}",
            f"{S} tidak termasuk {A}",
            f"Semua {A} {B}",
        ]
        opts = [correct] + r.sample(wrongs, 3)
        add("logika", f"Premis: (1) Tidak ada {A} yang {B}. (2) {S} adalah {A}. Kesimpulan yang tepat adalah ...",
            opts, correct,
            f"Karena {S} termasuk {A} dan tidak ada {A} yang {B}, maka {S} tidak {B}.")

# Modus Ponens: Jika P maka Q. P. → Q.
for P, Q, Pn, Qn in IMPLIKASI:
    correct = Q
    wrongs = [Qn, Pn, P, f"Belum tentu {Q}"]
    opts = [correct] + r.sample(wrongs, 3)
    add("logika", f"Jika {P}, maka {Q}. Diketahui {P} benar. Kesimpulan yang sahih adalah ...",
        opts, correct, f"Modus ponens: premis 'jika P maka Q' dan 'P terjadi' menghasilkan kesimpulan Q: {Q}.")

# Modus Tollens: Jika P maka Q. bukan Q. → bukan P.
for P, Q, Pn, Qn in IMPLIKASI:
    correct = Pn
    wrongs = [P, Q, Qn, f"Belum tentu {Pn}"]
    opts = [correct] + r.sample(wrongs, 3)
    add("logika", f"Jika {P}, maka {Q}. Diketahui {Qn} (Q tidak terjadi). Kesimpulan yang sahih adalah ...",
        opts, correct, f"Modus tollens: jika Q tidak terjadi, maka P tidak terjadi: {Pn}.")

# Urutan / ranking (deterministik)
NAMA = ["Andi", "Budi", "Citra", "Dewi", "Eko", "Fajar", "Gita"]
for _ in range(40):
    names = r.sample(NAMA, 5)
    heights = sorted(r.sample(range(150, 181), 5), reverse=True)  # descending
    order = list(zip(names, heights))  # already tallest->shortest
    prop = r.choice(["lebih tinggi", "lebih tua", "nilainya lebih tinggi"])
    noun = {"lebih tinggi": "tinggi badan", "lebih tua": "usia", "nilainya lebih tinggi": "nilai ujian"}[prop]
    # clues: full chain pairwise (determines complete order)
    clues = [f"{order[i][0]} {prop} daripada {order[i + 1][0]}" for i in range(4)]
    r.shuffle(clues)
    ask_pos = r.randint(0, 4)
    ask = order[ask_pos][0]
    opts_names = [n for n, h in order]
    correct = ask
    wrongs = [n for n in opts_names if n != ask]
    opts = [correct] + r.sample(wrongs, 3)
    label = ["paling " + ("tinggi" if prop == "lebih tinggi" else "tua" if prop == "lebih tua" else "tinggi"),
             "urutan kedua dari atas", "urutan tengah", "urutan kedua dari bawah", "paling " + ("rendah" if prop == "lebih tinggi" else "muda" if prop == "lebih tua" else "rendah")][ask_pos]
    add("logika", f"Lima pegawai dibandingkan berdasarkan {noun}. Diketahui: {'; '.join(clues)}. Siapa yang {label}?",
        opts, correct,
        f"Dari petunjuk diperoleh urutan: {', '.join(n for n, h in order)}. Yang {label} adalah {ask}.")


# ---------------------------------------------------------------- VERBAL ---
VERBAL = [
    ("sinonim", "Sinonim kata AKREDITASI adalah ...", ["Pengakuan resmi", "Penolakan", "Pengurangan", "Penundaan"], "Pengakuan resmi",
     "Akreditasi berarti pengakuan resmi terhadap suatu lembaga/standar."),
    ("sinonim", "Sinonim kata REKONSILIASI adalah ...", ["Pemaduan/perdamaian kembali", "Perpisahan", "Pertikaian", "Pembubaran"], "Pemaduan/perdamaian kembali",
     "Rekonsiliasi = pemulihan hubungan/perdamaian kembali."),
    ("sinonim", "Sinonim kata OTOKRITIK adalah ...", ["Kritik terhadap diri sendiri", "Kritik terhadap orang lain", "Pujian diri", "Sindiran halus"], "Kritik terhadap diri sendiri",
     "Otokritik = kritik kepada diri sendiri (auto = diri)."),
    ("sinonim", "Sinonim kata LELANG adalah ...", ["Penjualan terbuka dengan penawaran tertinggi", "Penjualan tertutup", "Pembelian borongan", "Penukaran barang"], "Penjualan terbuka dengan penawaran tertinggi",
     "Lelang = penjualan di depan umum, pemenangnya penawar tertinggi."),
    ("sinonim", "Sinonim kata KOHESI adalah ...", ["Keterikatan/kesatuan", "Perpecahan", "Kelonggaran", "Kepastian"], "Keterikatan/kesatuan",
     "Kohesi = perekatan, keterpaduan antar bagian."),
    ("sinonim", "Sinonim kata DEDUKSI adalah ...", ["Penarikan kesimpulan dari hal umum ke khusus", "Penarikan kesimpulan dari khusus ke umum", "Pengumpulan data", "Perbandingan"], "Penarikan kesimpulan dari hal umum ke khusus",
     "Deduksi = penalaran dari umum ke khusus (lawan induksi)."),
    ("antonim", "Antonim (lawan kata) kata VIRTUAL adalah ...", ["Nyata", "Maya", "Modern", "Digital"], "Nyata",
     "Virtual = maya/tidak nyata, lawannya nyata/aktual."),
    ("antonim", "Antonim kata DEFISIT adalah ...", ["Surplus", "Kekurangan", "Utang", "Banjir"], "Surplus",
     "Defisit = kekurangan (pengeluaran > pemasukan), lawannya surplus."),
    ("antonim", "Antonim kata EGALITER adalah ...", ["Otoriter/bertingkat", "Setara", "Merata", "Adil"], "Otoriter/bertingkat",
     "Egaliter = paham kesetaraan, lawannya otoriter/hierarkis."),
    ("antonim", "Antonim kata KONVERGEN adalah ...", ["Divergen", "Bertemu", "Terpusat", "Sejajar"], "Divergen",
     "Konvergen = memusat/menuju satu titik, lawannya divergen (menyebar)."),
    ("antonim", "Antonim kata PROGNOSIS (untuk kasus hukum/keuangan: prediksi) adalah ...", ["Retrospeksi/kejadian nyata", "Ramalan", "Perkiraan", "Analisis"], "Retrospeksi/kejadian nyata",
     "Prognosis = perkiraan ke depan, lawannya melihat ke belakang/kejadian aktual."),
    ("analogi", "Analogi: ANGGARAN : AUDIT = KINERJA : ...", ["Evaluasi", "Rapat", "Target", "Laporan"], "Evaluasi",
     "Anggaran diperiksa lewat audit; kinerja dinilai lewat evaluasi."),
    ("analogi", "Analogi: DOKTER : PASIEN = PELAYAN PUBLIK : ...", ["Masyarakat", "Atasan", "Rekan kerja", "Peraturan"], "Masyarakat",
     "Dokter melayani pasien; pelayan publik melayani masyarakat."),
    ("analogi", "Analogi: REGULASI : KEPATUHAN = PETA : ...", ["Arah", "Jalan", "Kota", "Pelancong"], "Arah",
     "Regulasi memberi pedoman kepatuhan; peta memberi petunjuk arah."),
    ("analogi", "Analogi: MAHASISWA : WISUDA = ASN : ...", ["Pelantikan", "Pensiun", "Gaji", "Diklat"], "Pelantikan",
     "Mahasiswa diakhiri wisuda; ASN (masa awal) ditandai pelantikan."),
    ("verbal", "Manakah kalimat yang paling efektif (hemat kata dan baku)?", ["Rapat itu dihadiri oleh para kepala dinas.", "Rapat itu dihadiri oleh para kepala-kepala dinas.", "Rapat itu dihadiri para kepala-kepala dinas.", "Rapat itu dihadiri oleh kepala-kepala dinas yang para."], "Rapat itu dihadiri oleh para kepala dinas.",
     "'Para' sudah jamak, tidak perlu 'kepala-kepala'. Pilihan lain boros/tidak baku."),
    ("verbal", "Kalimat yang menggunakan kata baku dengan tepat adalah ...", ["Instansi itu mengesahkan peraturan baru.", "Instansi itu mensahkan peraturan baru.", "Instansi itu mengesahkan peraturan baruu.", "Instansi itu meng-SAH-kan peraturan baru."], "Instansi itu mengesahkan peraturan baru.",
     "Bentuk baku dari 'sah + me-kan' adalah mengesahkan."),
    ("verbal", "Padanan kata yang tepat: 'berpikir sistemik' artinya ...", ["Memandang masalah sebagai bagian dari sistem yang saling terkait", "Berpikir satu per satu tanpa melihat kaitan", "Mengambil keputusan cepat tanpa data", "Berfokus hanya pada hasil akhir"], "Memandang masalah sebagai bagian dari sistem yang saling terkait",
     "Sistemik = melihat keterkaitan antar unsur dalam satu sistem."),
    ("verbal", "Makna kata 'akuntabilitas' dalam pemerintahan adalah ...", ["Kewajiban mempertanggungjawabkan hasil dan proses kerja", "Kebebasan tanpa pelaporan", "Kerja sendiri tanpa pengawasan", "Kewenangan penuh tanpa batas"], "Kewajiban mempertanggungjawabkan hasil dan proses kerja",
     "Akuntabilitas = dapat dipertanggungjawabkan (tanggung gugat)."),
    ("verbal", "Pasangan antonim yang BENAR adalah ...", ["Abstrak : Konkret", "Abstrak : Nyata", "Abstrak : Jelas", "Abstrak : Umum"], "Abstrak : Konkret",
     "Abstrak (tidak berwujud) berlawanan dengan konkret (berwujud/nyata)."),
    ("verbal", "Pasangan sinonim yang BENAR adalah ...", ["Efisien : Hemat", "Efisien : Boros", "Efisien : Lambat", "Efisien : Rumit"], "Efisien : Hemat",
     "Efisien = tepat guna/tidak boros, sinonim hemat."),
    ("verbal", "Kalimat yang tidak rancu adalah ...", ["Mahasiswa perguruan tinggi yang terkenal itu menerima penghargaan.", "Yang terkenal itu menerima penghargaan mahasiswa perguruan tinggi.", "Menerima penghargaan itu mahasiswa yang terkenal perguruan tinggi.", "Penghargaan mahasiswa perguruan tinggi terkenal itu menerima."], "Mahasiswa perguruan tinggi yang terkenal itu menerima penghargaan.",
     "Hanya pilihan pertama yang runtut subjek-predikat-objeknya."),
]
for vt, q, opts4, correct, expl in VERBAL:
    add("verbal", q, opts4, correct, expl, level="Menantang (HOTS)")


# ------------------------------------------------------------- FIGURAL ----
# Soal pola gambar: SVG dibangun dari kode, jawaban = deskripsi teks.

DIR8 = ["Utara", "Timur Laut", "Timur", "Tenggara", "Selatan", "Barat Daya", "Barat", "Barat Laut"]
CELLW = 78
X0 = 8


def cell_cx(i):
    return X0 + i * CELLW + 35


def box(x, fill="#ffffff", stroke="#1e293b", dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<rect x="{x}" y="16" width="70" height="70" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="2.5"{d}/>'


def arrow_cell(cx, cy, ang_deg, label=None):
    lbl = f'<text x="{cx}" y="{cy - 24}" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">{label}</text>' if label else ''
    return (f'<g transform="rotate({ang_deg} {cx} {cy})">'
            f'<path d="M{cx} {cy + 26} V{cy - 26} M{cx} {cy - 26} L{cx - 9} {cy - 15} M{cx} {cy - 26} L{cx + 9} {cy - 15}" '
            f'stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>{lbl}')


def seq_svg(fragments):
    """fragments: 3 svg fragmen (koordinat absolut). Tambah kotak '?' ke-4."""
    parts = []
    for i, frag in enumerate(fragments):
        parts.append(box(X0 + i * CELLW))
        parts.append(frag)
    x = X0 + len(fragments) * CELLW
    parts.append(box(x, fill="#eff6ff", stroke="#1d4ed8", dash="6 4"))
    parts.append(f'<text x="{x + 35}" y="63" text-anchor="middle" font-size="26" font-weight="bold" fill="#1d4ed8">?</text>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="pola gambar">'
            + "".join(parts) + '</svg>')


def dot_cell(k, cx, cy):
    import math
    pts = []
    if k == 1:
        pts = [(cx, cy)]
    else:
        cols = min(k, 3)
        rows = math.ceil(k / cols)
        for i in range(k):
            c = i % cols
            rr = i // cols
            pts.append((cx + (c - (cols - 1) / 2) * 20, cy + (rr - (rows - 1) / 2) * 20))
    return "".join(f'<circle cx="{px:.0f}" cy="{py:.0f}" r="6" fill="#1d4ed8"/>' for px, py in pts)


def shape_cell(kind, cx, cy):
    if kind == "lingkaran":
        return f'<circle cx="{cx}" cy="{cy}" r="22" fill="#1d4ed8"/>'
    if kind == "segitiga":
        return f'<path d="M{cx} {cy - 22} L{cx - 22} {cy + 18} L{cx + 22} {cy + 18} Z" fill="#1d4ed8"/>'
    return f'<rect x="{cx - 20}" y="{cy - 20}" width="40" height="40" fill="#1d4ed8"/>'


def ngon(n, cx, cy):
    import math
    pts = []
    for i in range(n):
        ang = -math.pi / 2 + 2 * math.pi * i / n
        pts.append((cx + 22 * math.cos(ang), cy + 22 * math.sin(ang)))
    return f'<path d="M ' + " L ".join(f"{px:.1f} {py:.1f}" for px, py in pts) + ' Z" fill="#1d4ed8"/>'


# Figural tipe 1: rotasi jarum 45°-langkah
for _ in range(16):
    a = r.randint(0, 7); s = r.choice([1, 2, 3])
    cells = [arrow_cell(cell_cx(k), 51, (a + s * k) * 45, label=str(k + 1)) for k in range(3)]
    nxt = (a + 3 * s) % 8
    correct = DIR8[nxt]
    opts = [correct] + [w for w in [DIR8[(a + 2 * s) % 8], DIR8[(a + 4 * s) % 8], DIR8[(a + 3 * s + 1) % 8]] if w != correct]
    opts = list(dict.fromkeys(opts))
    while len(opts) < 4:
        opts.append(DIR8[(nxt + 4) % 8])
    opts = opts[:4]
    add("figural", "Arah jarum berputar dengan pola tetap. Ke mana arah jarum pada kotak tanda tanya (?) berikutnya?",
        opts, correct,
        f"Jarum berputar {s * 45}° searah jarum jam tiap langkah. Setelah {DIR8[(a + 2 * s) % 8]}, berikutnya {correct}.",
        svg=seq_svg(cells))

# Figural tipe 2: jumlah titik bertambah
for _ in range(14):
    start = r.randint(1, 3); step = r.randint(1, 3)
    cells = [dot_cell(start + step * k, cell_cx(k), 51) for k in range(3)]
    nxt = start + step * 3
    correct = f"{nxt} titik"
    cand = [correct, f"{nxt + 1} titik", f"{nxt - step} titik", f"{nxt + step} titik", f"{nxt - 1} titik", f"{nxt + 2} titik"]
    opts = list(dict.fromkeys(cand))[:4]
    add("figural", "Jumlah titik pada tiap kotak bertambah dengan pola tetap. Berapa banyak titik pada kotak tanda tanya (?) berikutnya?",
        opts, correct,
        f"Titik bertambah {step} setiap kotak: {start}, {start + step}, {start + 2 * step}, maka berikutnya {nxt} titik.",
        svg=seq_svg(cells))

# Figural tipe 3: bentuk berselang (lingkaran/segitiga/persegi)
SHAPES = [("lingkaran", "Lingkaran"), ("segitiga", "Segitiga"), ("persegi", "Persegi")]
for _ in range(12):
    a = r.randint(0, 2)
    cells = [shape_cell(SHAPES[(a + k) % 3][0], cell_cx(k), 51) for k in range(3)]
    correct = SHAPES[(a + 3) % 3][1]
    opts = [correct] + [SHAPES[i][1] for i in range(3) if SHAPES[i][1] != correct] + ["Bintang"]
    opts = list(dict.fromkeys(opts))[:4]
    add("figural", "Bentuk pada tiap kotak berganti mengikuti siklus tetap. Bentuk apakah yang mengisi kotak tanda tanya (?) berikutnya?",
        opts, correct,
        f"Siklus bentuk: lingkaran → segitiga → persegi → kembali. Setelah {SHAPES[(a + 2) % 3][1]}, berikutnya {correct}.",
        svg=seq_svg(cells))

# Figural tipe 4: ganjil-satu (odd one out)
def odd_svg(three_frag, one_frag, pos):
    frags = [three_frag, three_frag, three_frag, three_frag]
    frags[pos] = one_frag
    parts = []
    for i, frag in enumerate(frags):
        x = X0 + i * 82
        parts.append(box(x))
        parts.append(f'<text x="{x + 35}" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">{i + 1}</text>')
        parts.append(f'<g transform="translate({x + 35}, {51})">' + frag + '</g>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100" width="100%" role="img" aria-label="cari yang berbeda">'
            + "".join(parts) + '</svg>')
odd_sets = [
    (shape_cell("lingkaran", 0, 0), shape_cell("persegi", 0, 0), "Tiga lingkaran, satu persegi"),
    (shape_cell("segitiga", 0, 0), shape_cell("persegi", 0, 0), "Tiga segitiga, satu persegi"),
    ('<circle cx="0" cy="0" r="22" fill="#1d4ed8"/>', '<circle cx="0" cy="0" r="22" fill="none" stroke="#1d4ed8" stroke-width="5"/>', "Tiga lingkaran terisi, satu lingkaran kosong"),
    (shape_cell("persegi", 0, 0), shape_cell("lingkaran", 0, 0), "Tiga persegi, satu lingkaran"),
]
for three_frag, one_frag, expl in odd_sets:
    for _ in range(3):
        pos = r.randint(0, 3)
        svg = odd_svg(three_frag, one_frag, pos)
        correct = f"Gambar {pos + 1}"
        opts = [f"Gambar {i}" for i in range(1, 5)]
        add("figural", "Perhatikan empat gambar berikut. Manakah yang berbeda dari yang lain?",
            opts, correct, f"{expl}. Jawaban: gambar nomor {pos + 1}.",
            svg=svg, level="Menantang (HOTS)")

# Figural tipe 5: banyak sisi bertambah
for _ in range(9):
    a = r.randint(3, 5)
    cells = [ngon(a + k, cell_cx(k), 51) for k in range(3)]
    correct = f"Segi-{a + 3}"
    opts = list(dict.fromkeys([correct, f"Segi-{a + 2}", f"Segi-{a + 4}", f"Segi-{a + 5}"]))[:4]
    add("figural", "Banyak sisi bangun pada tiap kotak bertambah dengan pola tetap. Bangun apakah yang mengisi kotak tanda tanya (?) berikutnya?",
        opts, correct,
        f"Jumlah sisi bertambah 1: segi-{a} → segi-{a + 1} → segi-{a + 2}, maka berikutnya segi-{a + 3}.",
        svg=seq_svg(cells))


# ------------------------------------------------- NUMERIK LANJUTAN -------
# deret dua operasi berselang: kali lalu tambah, bergantian
for _ in range(14):
    a = r.randint(2, 6); k = r.choice([2, 3]); c1 = r.choice([1, 2, 3]); c2 = r.choice([1, 2, 3, 4])
    t = [a]
    for i in range(4):
        c = c1 if i % 2 == 0 else c2
        t.append(t[-1] * k + c)
    nxt = t[-1] * k + (c1 if 4 % 2 == 0 else c2)
    opts, correct = dist_nums(nxt, extra=[t[-1], t[-1] + k, t[-1] * k])
    add("numerik", "Deret angka: " + ", ".join(map(str, t)) + ", ... Bilangan berikutnya adalah ...",
        opts, correct, f"Pola: kali {k} lalu tambah {c1} dan {c2} secara bergantian. {t[-1]} × {k} + {c1} = {nxt}.",
        level="Menantang (HOTS)")

# kecepatan menyusul
for _ in range(12):
    v1 = r.randint(30, 60); v2 = v1 + r.randint(10, 30)
    head = r.randint(10, 50)
    while (v1 * head) % (v2 - v1):
        head += 1
    t = v1 * head // (v2 - v1)
    opts, correct = dist_nums(t, extra=[head, v2 - v1, t + 1])
    add("numerik", f"Kendaraan A berangkat dengan kecepatan {v1} km/jam. {head} menit kemudian kendaraan B menyusul dengan kecepatan {v2} km/jam. B menyusul A setelah ... menit (dihitung dari B berangkat)",
        opts, correct, f"Jarak yang sudah ditempuh A saat B berangkat = {v1} × {head}/60 = {v1 * head / 60:g} km. Selisih kecepatan {v2} − {v1} = {v2 - v1} km/jam. Waktu menyusul = {v1 * head / 60:g} ÷ {v2 - v1} jam = {t} menit.",
        level="Menantang (HOTS)")

# perbandingan tiga bagian
for _ in range(12):
    a = r.randint(2, 5); b = r.randint(2, 5); c = r.randint(2, 5)
    if len({a, b, c}) < 3:
        c += 1
    total = (a + b + c) * r.randint(5, 20)
    p1 = total * a // (a + b + c); p2 = total * b // (a + b + c); p3 = total * c // (a + b + c)
    biggest = max(p1, p2, p3)
    opts, correct = dist_nums(biggest, extra=[p1, p2, p3, total])
    add("numerik", f"Uang Rp{total:,} dibagi tiga orang dengan perbandingan {a} : {b} : {c}. Bagian terbesar adalah ...".replace(",", "."),
        opts, correct, f"Jumlah bagian = {a + b + c}. Satu bagian = {total} ÷ {a + b + c} = {total // (a + b + c)}. Bagian terbesar = {max(a, b, c)} × {total // (a + b + c)} = {biggest}.")

# pekerjaan bertahap
for _ in range(10):
    x = r.randint(6, 15); y = r.randint(6, 15)
    # A kerja 3 hari, sisanya bersama B
    if x * y % (x + y):
        continue
    done3 = 3 / x
    sisa = 1 - done3
    # sisa dikerjakan bersama: sisa / (1/x + 1/y) hari
    rate = Fraction(1, x) + Fraction(1, y)
    hari = Fraction(sisa) / rate
    hari_f = float(hari)
    correct = f"{hari.numerator}/{hari.denominator}" if hari.denominator > 1 else f"{hari.numerator}"
    # opsi berupa pecahan
    wrongs = {Fraction(x * y, x + y), Fraction(x * y, x + y) + 1, Fraction(x * y, x + y) - 1, hari + 1}
    wrongs = {w for w in wrongs if w > 0 and w != hari}
    picks = list(wrongs)[:3]
    opts = [correct] + [f"{w.numerator}/{w.denominator}" if w.denominator > 1 else f"{w.numerator}" for w in picks]
    add("numerik", f"A menyelesaikan pekerjaan dalam {x} hari, B dalam {y} hari. A bekerja sendiri 3 hari, lalu sisanya dikerjakan bersama B. Waktu tambahan yang dibutuhkan untuk menyelesaikan sisa pekerjaan adalah ... hari",
        opts, correct, f"Sisa setelah 3 hari = 1 − 3/{x} = {sisa:.2f}. Kecepatan bersama = 1/{x} + 1/{y}. Waktu tambahan = {sisa:.2f} ÷ ({x + y}/{x * y}) = {correct} hari.",
        level="Menantang (HOTS)")

# persamaan kuadrat akar bulat
for _ in range(12):
    p = r.randint(-9, 9); q = r.randint(-9, 9)
    if p == 0 or q == 0:
        continue
    b = -(p + q); c = p * q
    opts, correct = dist_nums(p, extra=[q, -p, b, c])
    sign_b = f"+ {b}" if b >= 0 else f"− {abs(b)}"
    sign_c = f"+ {c}" if c >= 0 else f"− {abs(c)}"
    add("numerik", f"Salah satu akar persamaan x² {sign_b}x {sign_c} = 0 adalah ...",
        opts, correct, f"Persamaan memfaktorkan menjadi (x − {p})(x − {q}) = 0, sehingga akarnya {p} dan {q}.",
        level="Menantang (HOTS)")

# debit / volume
for _ in range(10):
    debit = r.randint(2, 10); menit = r.randint(5, 40)
    vol = debit * menit
    opts, correct = dist_nums(vol, extra=[debit, menit, debit + menit])
    add("numerik", f"Sebuah keran mengalirkan air dengan debit {debit} liter/menit. Volume air setelah {menit} menit adalah ... liter",
        opts, correct, f"Volume = debit × waktu = {debit} × {menit} = {vol} liter.")

# kombinasi sederhana (memilih dari total)
for _ in range(10):
    n = r.randint(5, 9); k = r.randint(2, 3)
    import math
    comb = math.comb(n, k)
    opts, correct = dist_nums(comb, extra=[n * k, n ** k, math.factorial(n) // math.factorial(k)])
    add("numerik", f"Dari {n} orang calon, akan dipilih {k} orang tanpa memperhatikan urutan. Banyak cara memilihnya adalah ...",
        opts, correct, f"Kombinasi C({n},{k}) = {n}!/({k}!(n−k)!) = {comb}.",
        level="Menantang (HOTS)")


# ---------------------------------------------------------------- OUTPUT ---
js = "// AUTO-GENERATED — do not hand-edit. Rebuild: python tools/gen_bank.py\n"
js += "export const GENERATED_BANK = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n"

with open("js/data/gen-bank.js", "w", encoding="utf-8") as f:
    f.write(js)

from collections import Counter
c = Counter(q["subtopic"] for q in out)
print("total", len(out))
for k, v in sorted(c.items()):
    print(f"  {k}: {v}")

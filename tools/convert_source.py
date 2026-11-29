#!/usr/bin/env python
"""Convert sourced public example soal (Tribunnews/Tirto extraction) into
js/data/src-bank.js as SOURCED_BANK, matching questions.js schema."""
import json, re
from collections import Counter

raw = json.load(open("tools/bank_raw.json", encoding="utf-8"))
extra = json.load(open("tools/extra.json", encoding="utf-8"))

MANSO = {
    "integritas": r"integritas|gratifik|korupsi|jujur|menandatangani|verifikas|pelanggaran|melaporkan",
    "kerja_sama": r"kerja ?sama|kerjasama|\btim\b|rekan|anggota",
    "komunikasi": r"komunikasi|menyampaikan|mendengarkan|berbicara",
    "orientasi_hasil": r"hasil|target|deadline|prioritas|efektif|efisien",
    "pelayanan_publik": r"pelayanan|layanan|masyarakat|warga|konsumen",
    "pengambilan_keputusan": r"keputusan|memilih|anggaran|alternatif",
    "perekat_bangsa": r"suku|agama|keberagaman|etnis|budaya|pluralistik|sara",
    "pengembangan": r"belajar|pengembangan|kompetensi|diklat|pelatihan",
    "mengelola_perubahan": r"perubahan|inovasi|teknologi|baru",
}
LIT = {
    "cakap": r"aplikasi|perangkat|software|hardware|sistem|digital|internet|komputer|data|file",
    "aman": r"password|keamanan|aman|phishing|virus|privasi|enkripsi|palsu|hoaks|hoax",
    "budaya": r"medsos|media sosial|budaya|pancasila|bijak",
    "etika": r"etika|etis|sopan|ucapan|komentar|hak cipta|plagiat",
}


def classify_manso(q):
    for k, pat in MANSO.items():
        if re.search(pat, q, re.I):
            return k
    return "orientasi_hasil"


def classify_lit(q):
    for k, pat in LIT.items():
        if re.search(pat, q, re.I):
            return k
    return "cakap"


def classify_potensi(q):
    if re.search(r"\d|angka|deret|bilangan|hitung|persen|%|menit|jam|km|rugi|untung", q):
        return "numerik"
    if re.search(r"sinonim|antonim|analogi|kata|lawan|padanan", q, re.I):
        return "verbal"
    return "kepribadian"


LETTER = "ABCD"
out = []
seen = set()


def norm(q):
    return re.sub(r"\W+", "", q.lower())[:60]


def push(category, subtopic, q, opts4, ans_letter, lvl="Umum (Semua Jenjang)"):
    k = norm(q)
    if k in seen:
        return
    seen.add(k)
    ai = LETTER.index(ans_letter)
    out.append({
        "id": f"src_{len(out)+1}",
        "category": category,
        "subtopic": subtopic,
        "type": "mcq",
        "levelTag": lvl,
        "question": re.sub(r"\s+", " ", q).strip(),
        "options": [re.sub(r"\s+", " ", opts4[L]).strip() for L in "ABCD"],
        "correctIndex": ai,
        "explanation": "Soal contoh bersumber dari pemberitaan publik (Tribunnews/Tirto).",
    })


for x in raw:
    c = x["cat"]
    if c == "Preferensi Karier":
        continue
    if c == "Mansoskul":
        push("mansoskul_lv23", classify_manso(x["q"]), x["q"], x["o"], x["a"])
    elif c == "Potensi":
        push("potensi", classify_potensi(x["q"]), x["q"], x["o"], x["a"])
    elif c == "Literasi Digital":
        push("literasi_digital", classify_lit(x["q"]), x["q"], x["o"], x["a"])

LIT_RE = re.compile(r"\b(digital|informasi|data|internet|teknologi|media|komputer|aplikasi|siber)\b", re.I)
for x in extra:
    if LIT_RE.search(x["q"]):
        push("literasi_digital", classify_lit(x["q"]), x["q"], x["o"], x["a"])
    else:
        push("mansoskul_lv23", classify_manso(x["q"]), x["q"], x["o"], x["a"])

js = "// SOURCED from public example soal (Tribunnews 200-soal page, Tirto). Rebuild: python tools/convert_source.py\n"
js += "export const SOURCED_BANK = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n"
open("js/data/src-bank.js", "w", encoding="utf-8").write(js)

print("total", len(out))
print(Counter(x["category"] for x in out))
print(Counter(x["subtopic"] for x in out))

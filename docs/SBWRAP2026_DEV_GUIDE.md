# `#SBWrap2026` — Developer & Design Guide
**Soekabahasa Editions | Wrap '26 — *"The Polyglot Renaissance"***

Dokumen ini adalah blueprint teknis dan kreatif siap eksekusi untuk membangun microsite/landing page **`#SBWrap2026`** menggunakan repo GitHub dan deploy ke **Vercel**, berdasarkan:
- Referensi visual & *editorial pacing*: **Shopify Editions Winter '26** (*The Renaissance Edition*)
- Konsep Hero: **Sticky `#SBWrap2026` Typography di belakang Parallax Photo Collage** kegiatan Soekabahasa
- Data sumber bersih: **`Database_Soekabahasa`** (477 peserta unik, 1.115 pendaftaran, 39 acara, periode Agu 2023 – Nov 2026)

---

## 1. Tech Stack yang Direkomendasikan (Ringan, Cepat, Gratis di Vercel)

| Layer | Rekomendasi | Alasan |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15 (App Router)** atau **Vite + React** | Native di Vercel, *zero-config deploy*, optimasi gambar otomatis via `next/image`. |
| **Styling** | **Tailwind CSS** | Cepat untuk *bento grid*, *sticky nav*, dan layout responsif *mobile-first*. |
| **Animasi & Parallax** | **Framer Motion** (`useScroll` + `useTransform`) | Ringan, deklaratif untuk *sticky text behind scrolling photos* tanpa library berat. |
| **Export Story Card** | **`html-to-image`** (atau HTML5 `<canvas>`) | Mengubah kartu hasil *"Cek Wrap Kamu"* (9:16) menjadi PNG siap upload ke IG Story. |
| **Data Layer** | **Static JSON ter-anonymize** (`src/data/`) | Tidak butuh database eksternal; *loading* instan; aman dipublish ke repo publik/privat. |
| **Hosting** | **Vercel (Hobby/Free Tier)** | Auto-deploy setiap `git push` ke branch `main`. |

---

## 2. Arsitektur Visual & Konsep Hero Parallax

### 2.1 Konsep Hero: `#SBWrap2026` di Belakang Foto Kegiatan
Kebayang banget konsepnya! Efek ini menggunakan **2 layer `z-index`** di dalam container scroll tinggi (misal `h-[220vh]` atau `h-[250vh]`):

1. **Layer Belakang (`z-10`, `position: sticky`, `top: 0`, `h-screen`):**
   - Teks raksasa di tengah layar: **`#SBWrap2026`** + subjudul *"Soekabahasa Editions · The Polyglot Renaissance"*.
   - Teks ini **diam (*pinned*)** di tengah layar selama user men-scroll area Hero.
   - Opsional: beri sedikit efek `scale` (1 → 0.92) atau `opacity` redup halus saat mendekati akhir Hero.
2. **Layer Depan (`z-20`, `position: relative`):**
   - **6–10 foto dokumentasi Soekabahasa** (suasana meja bahasa, candid ketawa, foto bareng akhir sesi, Padel, Bukber) disebar asimetris (kiri-kanan, ukuran bervariasi, rasio 4:5 dan 3:2, sedikit rotasi `-3deg` s.d. `+3deg`, `rounded-2xl`, `shadow-2xl`).
   - Saat user scroll ke bawah, foto-foto ini **mengalir melintas di depan tulisan `#SBWrap2026`** dengan kecepatan *parallax* berbeda (foto depan lebih cepat, foto kecil sedikit lebih lambat).
   - **Tip UX Mobile:** Di layar HP (`< 640px`), buat ukuran foto lebih ringkas (`w-36` s.d. `w-48`) dan posisikan di tepi kiri/kanan agar tulisan `#SBWrap2026` di tengah tetap terbaca jelas di sela-sela foto.

#### Contoh Implementasi React + Framer Motion (Siap Pakai)
```tsx
// components/HeroParallax.tsx
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const PHOTOS = [
  { src: "/photos/meetup-1.jpg", top: "12%", left: "6%", w: "w-44 md:w-72", speed: -80, rot: "-3deg" },
  { src: "/photos/meetup-2.jpg", top: "24%", right: "8%", w: "w-40 md:w-64", speed: -140, rot: "4deg" },
  { src: "/photos/padel.jpg",    top: "52%", left: "10%", w: "w-48 md:w-80", speed: -110, rot: "2deg" },
  { src: "/photos/bukber.jpg",   top: "68%", right: "6%", w: "w-44 md:w-72", speed: -180, rot: "-2deg" },
  { src: "/photos/nov26.jpg",    top: "95%", left: "22%", w: "w-52 md:w-80", speed: -130, rot: "1deg" },
  // Tambahkan 3-5 foto lagi untuk density yang pas
];

export default function HeroParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  return (
    <section ref={containerRef} className="relative h-[230vh] bg-[#0B1622] text-[#F8FAFC] overflow-x-clip">
      {/* LAYER BELAKANG: Sticky #SBWrap2026 */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center z-10 px-6 text-center pointer-events-none">
        <span className="text-xs md:text-sm uppercase tracking-[0.28em] text-sky-400 font-semibold mb-3">
          Soekabahasa Editions · 2023–2026
        </span>
        <h1 className="font-serif text-6xl sm:text-8xl md:text-[10rem] font-bold tracking-tight leading-none select-none">
          #SBWrap2026
        </h1>
        <p className="mt-4 max-w-md text-sm md:text-base text-slate-300">
          The Polyglot Renaissance — 477 jiwa, 1.115 cerita, 39 pertemuan.
        </p>
      </div>

      {/* LAYER DEPAN: Foto-foto yang ikut ter-scroll melintasi teks */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {PHOTOS.map((p, i) => {
          const y = useTransform(scrollYProgress, [0, 1], [0, p.speed * 3]);
          return (
            <motion.div
              key={i}
              style={{ top: p.top, left: p.left, right: p.right, y, rotate: p.rot }}
              className={`absolute ${p.w} aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10`}
            >
              <Image src={p.src} alt={`Soekabahasa moment ${i + 1}`} fill className="object-cover" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
```

### 2.2 Sistem Desain (Gaya Shopify Editions)
- **Palet Warna (Editorial Contrast):**
  - *Hero & Highlight Dark:* Deep Navy `#0B1622` / `#1E3A5F` + Teks `#F8FAFC`
  - *Body Editorial Light:* Warm Off-White `#F8FAFC` / `#FBFBF9` + Teks `#0F172A`
  - *Aksen Komunitas:* Sky Blue `#0284C7` (Utama), Coral Pink `#EC4899` (Energi/Baru), Emerald `#10B981` (Loyal/Streak), Warm Gold `#F59E0B` (Awarding)
- **Tipografi:**
  - *Display / Headline:* **Instrument Serif** atau **Playfair Display** (memberi rasa *"The Renaissance Edition"*).
  - *UI / Body / Angka:* **Plus Jakarta Sans** atau **Inter** (bersih, modern, tajam di layar HP).
- **Sticky Chapter Navigation (Di bawah Hero):**
  - Pill bar lengket di atas (`backdrop-blur-md bg-white/80`) berisi 6 bab:
    `01 Kilas Balik` · `02 Bahasa` · `03 Momen` · `04 Awarding '26` · `05 Cek Wrap Kamu` · `06 2027`

---

## 3. Struktur Halaman (6 Bab Editorial + Modul Interaktif)

### Bab 01 — Kilas Balik (2023–2026)
- **Headline:** *"Rumah yang Selalu Didatangi Pulang."*
- **4 Bento Stat Cards (Counter animasi):**
  - **1.115** Total Pendaftaran *(1.045 Inti · 70 Sampingan)*
  - **477** Peserta Unik *(48 Loyal 5x+ · 131 Repeat 2–4x · 298 Baru 1x)*
  - **39** Total Acara *(35 Inti · 4 Sampingan)*
  - **63,7%** Pendaftar Lama di 2026 *(naik terus: 25,4% → 53,8% → 60,2% → 63,7%)*
- **Ringkasan Tahunan untuk Chart / Timeline:**
  - `2023` (Agu–Okt): 3 acara · 71 pendaftar (avg 23,7) · 53 unik · Cohort retention **54,7%**
  - `2024` (Jan–Des): 12 acara · 312 pendaftar (avg 26,0) · 163 unik · Cohort retention **47,9%**
  - `2025` (Jan–Des): 12 acara · **399** pendaftar (avg **34,9**) · **214** unik · Peak `2025-08` (**49**)
  - `2026` (Jan–Nov): 12 acara (9 Inti, 3 Samp) · 333 pendaftar (avg Inti 30,9) · 174 unik

### Bab 02 — Peta Bahasa & Akuisisi 2026
- **Headline:** *"The Polyglot Renaissance."*
- **Sorotan Utama:**
  - Pangsa **Non-English melonjak dari 24,8% (2025) → 38,8% (2026)**.
  - **Top 5 Grup 2026:** `English Intermediate (71)`, `English Beginner (54)`, `English Advanced (42)`, `Japanese (31)`, `Mandarin (26)` & `German (26)`.
  - **Breakout 2026:** **German** debut langsung menyamai Mandarin (**26 pendaftar**, bahkan menjadi grup terbanyak di `2026-08`), **Korean** comeback (**12**), dan **Esperanto** debut (**4**).
  - **Pergeseran Kanal Akuisisi:** Di 2026, **Instagram (#1: 49)** menyalip `Teman/Kenalan (40)`, dan **Threads** naik >2x lipat (`6 → 13`).

### Bab 03 — Momen Puncak & Di Luar Meja
- **Headline:** *"Lebih dari Sekadar Meja Bahasa."*
- **Highlight `2026-11` (29 Nov 2026):** **47 pendaftar** (#2 terbesar sepanjang masa) dengan **34 hadir langsung (72,3%)** — bukti antusiasme akhir tahun.
- **3 Acara Sampingan 2026:** `Bukber Ramadan (13)`, `Soeka Olahraga: Padel (17)`, `EPLC English Trial Class (25)` — **85,7%** pesertanya adalah wajah lama!

### Bab 04 — Hall of Fame: Awarding 2026 (9 Kategori Final Bersih)
Gunakan grid kartu trofi interaktif (data sudah diverifikasi pasca-deduplikasi `Database_Soekabahasa`):

| Kategori | Pemenang / Kandidat Teratas | Catatan Data Bersih |
| :--- | :--- | :--- |
| **🏆 Soeka Legend** | **Muhammad Rafli (30x)** · Frida Najihan Sabila (25x) · Khoerul Anwar (23x) · Yani Wulandari (22x) | Frida naik ke #2 pasca-dedup 3 ID. |
| **⭐ MVP 2026** | **Muhammad Rafli (9x)** & **Vivin Yulita Kurniasari (9x)** *(Co-Winners)* | Diikuti anhal, Syifa Nur Rizki, Alka Fadilla (8x). |
| **🔥 Unstoppable Streak** | **Inti:** **Muhammad Rafli (12x)**, Nabilah Zulfaa (10x)<br>**Semua Acara:** **Frida Najihan (20x)**, Pajar (14x) | Pilih 1 definisi resmi atau tampilkan keduanya. |
| **🌱 Rookie of the Year** | **Syifa Nur Rizki (8x)** *(Cohort 2026)* | Diikuti Tommy Suherman & femina Dumiyanti (5x). |
| **🌏 Polyglot Explorer** | **2026 (3 Bahasa):** **Alka Fadilla Syarief** & **Sajid Dhiyaurrahman**<br>**All-Time (3 Bahasa):** + anhal & Ravi | Alka (EN/JP/KR), Sajid (FR/JP/ZH). |
| **📈 Level Up** | **+2 Level:** **Imanda** (`Beg → Int → Adv`), **Dwirachmat** (`Beg → Adv`)<br>**+1 Level:** 23 peserta | Termasuk Rafli, Nabilah Zulfaa, Dini, Della. |
| **🔄 The Comeback** | **Gap Terpanjang:** **Syadiah Fadillah (33)**, **Alicia Cahyani (29)**, **Rai Nayatri (27)**<br>**Comeback Tersubur:** **Vivin Yulita** (absen 21 → balik 9x) | — |
| **⚡ Early Bird** | **Avg Rank Tercepat:** **anhal (5,4)**, **Aisyah Andini (6,1)**, **Muhammad Amin (6,4)**<br>**Frekuensi Top 3:** Rafli & Anwar (12x) | — |
| **🎉 Soeka Socialite** | **Frida Najihan**, **Della Deviana**, **Alifia Bintang**, **Sulthan Falah** *(masing-masing 3 acara Sampingan)* | Quadruple tie pasca-dedup! |

### Bab 05 — Modul Personal: *"Cek #SBWrap2026 Kamu"* (Kunci Viralitas)
Alur interaksi user:
1. User mengetik **No. HP** (misal `0895...`) di input field (dengan catatan privasi: *"Nomor hanya dicocokkan secara lokal di browser, tidak disimpan"*).
2. Aplikasi mem-hash input dengan **SHA-256** (atau mencocokkan `last4 + first_name` jika ingin super gampang) terhadap `participants.json`.
3. Muncul **Personal Wrapped Card (rasio 9:16)** berisi:
   - Nama Panggilan
   - Total Kehadiran/Pendaftaran All-Time & di 2026 + Persentil (*misal: "Top 5% paling aktif!"*)
   - Grup Bahasa Favorit & Tahun Pertama Gabung
   - **Persona Badge Otomatis:**
     - `Soeka Legend` (≥20x)
     - `2026 MVP / Loyal` (≥5x di 2026 atau 5x+ all-time)
     - `Polyglot Explorer` (≥3 bahasa)
     - `Rising Star` (Cohort 2026 & ≥3x)
     - `Comeback Kid` (kembali di 2026 setelah jeda ≥1 tahun)
     - `Curious Traveler` (1–2x daftar — dengan CTA ajakan balik di Jan 2027)
4. Tombol **"Download Kartu (PNG 9:16)"** menggunakan `html-to-image` (`toPng`) agar langsung bisa diposting ke IG Story / Threads dengan tagar `#SBWrap2026`.

### Bab 06 — Menuju 2027 (CTA Footer)
- Ajakan bergabung di **Meetup Januari 2027** + link ke **WhatsApp Community** & **Instagram `@soekabahasa`**.

---

## 4. Keamanan & Privasi Data (`participants.json`)

> [!CAUTION]
> **JANGAN PERNAH** memasukkan kolom `No. HP`, `Email`, atau `Nama Lengkap` mentah ke dalam file JSON yang di-bundle di frontend / di-push ke GitHub!

Gunakan skrip Python kecil untuk mengekspor sheet `Peserta` + `Pendaftaran` dari `Database_Soekabahasa` menjadi `src/data/participants.json` dengan skema ter-anonymize:

```json
[
  {
    "idHash": "8f4e2a9c1b...",
    "displayName": "Muhammad Rafli",
    "cohortYear": 2023,
    "totalAll": 30,
    "total2026": 9,
    "topGroup": "English Intermediate",
    "languages": ["English"],
    "persona": "Soeka Legend",
    "award": "Soeka Legend & MVP 2026",
    "percentile": "Top 1%"
  }
]
```
- `idHash`: SHA-256 dari nomor HP yang sudah dinormalisasi (`08...`).
- Saat user mengetik nomor HP di browser, JavaScript menghitung `crypto.subtle.digest('SHA-256', ...)` lalu mencari `idHash` yang cocok. Tidak ada data sensitif yang bisa di-scrape dari *source code*.

---

## 5. Checklist Struktur Repo & Deploy ke Vercel

```text
soekabahasa-wrap-2026/
├── public/
│   └── photos/              # 8-12 foto kegiatan (kompres WebP/JPG < 300KB per foto)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Load Google Fonts (Instrument Serif + Plus Jakarta Sans)
│   │   └── page.tsx         # Gabungan HeroParallax + 6 Bab + Footer
│   ├── components/
│   │   ├── HeroParallax.tsx # Sticky #SBWrap2026 + scrolling photo collage
│   │   ├── ChapterNav.tsx   # Sticky pill nav ala Shopify Editions
│   │   ├── StatsBento.tsx   # Bab 01 & 02 (KPI + Language shifts)
│   │   ├── AwardsGrid.tsx   # Bab 04 (9 kategori Awarding 2026)
│   │   └── PersonalWrap.tsx # Bab 05 (Lookup SHA-256 + Download PNG 9:16)
│   └── data/
│       ├── summary.json     # Angka agregat 2023-2026 & daftar pemenang
│       └── participants.json# 477 peserta ter-anonymize (hasil export script)
├── package.json
└── tailwind.config.ts
```

### Langkah Setup & Deploy:
1. Buat project baru (misal `npx create-next-app@latest soekabahasa-wrap-2026 --tailwind --ts`).
2. Install dependensi: `npm install framer-motion html-to-image lucide-react`.
3. Kumpulkan **8–12 foto terbaik** Soekabahasa ke `public/photos/` (kompres dulu via Squoosh/TinyPNG agar cepat di HP).
4. Export data bersih dari `Database_Soekabahasa` ke `participants.json` (pakai SHA-256 hash).
5. Push ke **GitHub repository** → Hubungkan repo ke **Vercel** → Klik **Deploy** (otomatis dapat URL `*.vercel.app` atau sambungkan ke custom domain).

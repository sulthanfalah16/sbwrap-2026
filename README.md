# `#SBWrap2026` — Soekabahasa Editions | The Polyglot Renaissance

Microsite & interactive year-end wrap untuk komunitas **Soekabahasa** (periode Agustus 2023 – November 2026: **477 peserta unik**, **1.115 pendaftaran**, **39 acara**).

## Fitur Utama
- **Hero Parallax Gallery**: Tipografi `#SBWrap2026` *sticky* di tengah layar dengan kolase 8 foto dokumentasi Soekabahasa yang mengalir saat scroll.
- **Sticky Chapter Navigation**: Navigasi pill per bab (*Kilas Balik*, *Bahasa*, *Momen*, *Awarding '26*, *Cek Wrap Kamu*, *2027*).
- **Bab 01 & 02 — Kilas Balik & Peta Bahasa**: Counter animasi, eksplorasi statistik tahunan 2023–2026, toggle distribusi bahasa 2026 vs All-Time, serta pergeseran kanal akuisisi.
- **Bab 03 — Momen Puncak & Galeri**: Highlight penutup `2026-11`, acara sampingan (`Bukber`, `Padel`, `EPLC`), dan galeri lightbox interaktif.
- **Bab 04 — Hall of Fame (Awarding 2026)**: 9 kategori penghargaan komunitas dengan filter dan daftar kandidat.
- **Bab 05 — Cek `#SBWrap2026` Kamu**: Pencocokan nomor HP/WhatsApp secara lokal di browser via `SHA-256` terhadap `src/data/participants.json` + export kartu PNG rasio `9:16` (`html-to-image`).

## Struktur Folder
```text
├── docs/
│   └── SBWRAP2026_DEV_GUIDE.md
├── public/
│   └── photos/              # 8 foto dokumentasi teroptimasi (meetup-1.jpg .. meetup-8.jpg)
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── AwardsGrid.tsx
    │   ├── ChapterNav.tsx
    │   ├── Footer2027.tsx
    │   ├── HeroParallax.tsx
    │   ├── MomentsGallery.tsx
    │   ├── PersonalWrap.tsx
    │   └── StatsBento.tsx
    ├── data/
    │   ├── participants.json
    │   └── summary.json
    ├── lib/
    │   └── phone-hash.ts
    └── types/
        └── wrap.ts
```

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Deploy ke Vercel
Hubungkan repo `sulthanfalah16/sbwrap-2026` ke Vercel — *zero-config deploy* langsung berjalan dengan `next build`.
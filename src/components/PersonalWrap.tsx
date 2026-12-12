"use client";

import { useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Lock,
} from "lucide-react";
import { hashPhoneNumber } from "@/lib/phone-hash";
import type { Participant } from "@/types/wrap";

const PERSONA_MOTTO: Record<string, string> = {
  "Soeka Legend": "Penjaga nyala Soekabahasa lintas tahun",
  "Loyal Regular": "Selalu bikin meja diskusi terasa hangat",
  "Rising Star": "Debut di 2026, langsung melesat aktif",
  "Repeat Explorer": "Kembali untuk cerita dan bahasa baru",
  "Comeback Kid": "Sempat jeda panjang, pulang lagi di 2026",
  "Curious Traveler": "Langkah pertama, kursi 2027 menunggumu",
};

function cleanNoDash(value: string): string {
  return value.replace(/[–—]/g, "-").replace(/→/g, "ke");
}

function formatEventShort(code: string): string {
  if (!code) return "-";
  const months: Record<string, string> = {
    "01": "Jan",
    "02": "Feb",
    "03": "Mar",
    "04": "Apr",
    "05": "Mei",
    "06": "Jun",
    "07": "Jul",
    "08": "Agu",
    "09": "Sep",
    "10": "Okt",
    "11": "Nov",
    "12": "Des",
  };
  const p = code.split("-");
  return p.length >= 2 && months[p[1]]
    ? `${months[p[1]]} '${p[0].slice(2)}`
    : code;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  const words = text.split(" ");
  let line = "";
  let y = startY;
  let lineCount = 0;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      lineCount += 1;
      if (lineCount >= maxLines) return y;
      line = word;
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, y);
  }
  return y;
}

async function ensureCanvasFontsLoaded(): Promise<string> {
  let serifFamily = '"Times New Roman", Georgia, serif';
  if (typeof window !== "undefined" && "FontFace" in window) {
    try {
      const termes = new FontFace(
        "TeXGyreTermesCanvas",
        "url(/fonts/texgyretermes-regular.otf)"
      );
      const loaded = await termes.load();
      document.fonts.add(loaded);
      serifFamily = '"TeXGyreTermesCanvas", "Times New Roman", Georgia, serif';
    } catch {
      // Fallback gracefully
    }
  }
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  return serifFamily;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function exportStoryCardCanvas(user: Participant): Promise<string> {
  const serifFamily = await ensureCanvasFontsLoaded();
  const sansFamily = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  // Base fill
  ctx.fillStyle = "#19223a";
  ctx.fillRect(0, 0, 1080, 1920);

  const [bgImg, logoImg] = await Promise.all([
    loadImage("/new-assets/chapter-4/bg-ig-story.jpg"),
    loadImage("/new-assets/chapter-4/soekabahasa-logo.png"),
  ]);

  if (bgImg) {
    ctx.drawImage(bgImg, 0, 0, 1080, 1920);
  }

  // Subtle top/bottom contrast veil so white typography stays razor sharp
  const topGrad = ctx.createLinearGradient(0, 0, 0, 1920);
  topGrad.addColorStop(0, "rgba(0, 0, 0, 0.20)");
  topGrad.addColorStop(0.35, "rgba(0, 0, 0, 0.12)");
  topGrad.addColorStop(0.75, "rgba(0, 0, 0, 0.16)");
  topGrad.addColorStop(1, "rgba(0, 0, 0, 0.30)");
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-1.5px";
  }

  // Header Row: SOEKABAHASA | #SBWRAP2026
  const padX = 78;
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 34px ${sansFamily}`;
  ctx.textAlign = "left";
  ctx.fillText("SOEKABAHASA", padX, 138);
  ctx.textAlign = "right";
  ctx.fillText("#SBWRAP2026", 1080 - padX, 138);
  ctx.textAlign = "left";

  // Row 2: Persona White Pill (left) & Percentile White Pill (right)
  const pillY = 216;
  const pillH = 68;
  const personaText = user.persona.toUpperCase();
  ctx.font = `700 29px ${sansFamily}`;
  const personaW = Math.ceil(ctx.measureText(personaText).width) + 64;

  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(padX, pillY, personaW, pillH, 34);
  ctx.fill();

  ctx.fillStyle = "#000000";
  ctx.fillText(personaText, padX + 32, pillY + 45);

  const pctText = user.percentile;
  const pctW = Math.ceil(ctx.measureText(pctText).width) + 60;
  const pctX = 1080 - padX - pctW;
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(pctX, pillY, pctW, pillH, 34);
  ctx.fill();

  ctx.fillStyle = "#000000";
  ctx.fillText(pctText, pctX + 30, pillY + 45);

  // Member Display Name (Inter Bold -50 tracking)
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-4px";
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 90px ${sansFamily}`;
  const lastNameY = drawWrappedText(
    ctx,
    user.displayName,
    padX,
    410,
    924,
    96,
    2
  );

  // Poetic Archetype Motto (TeX Gyre Termes)
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0px";
  }
  const motto =
    PERSONA_MOTTO[user.persona] ?? PERSONA_MOTTO["Curious Traveler"];
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  ctx.font = `400 40px ${serifFamily}`;
  ctx.fillText(motto, padX, lastNameY + 64);

  // Middle Bento Grid: 2 Top Stat Cards + Meja Bahasa Favorit + Hall of Fame Awarding Box
  const cardTop = 735;
  const gap = 28;
  const halfW = (1080 - padX * 2 - gap) / 2; // 448
  const topCardH = 300;

  const drawBlackCard = (x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 42);
    ctx.fill();
    ctx.stroke();
  };

  drawBlackCard(padX, cardTop, halfW, topCardH);
  drawBlackCard(padX + halfW + gap, cardTop, halfW, topCardH);

  // Card 1 Content: TOTAL PERTEMUAN
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0.5px";
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.font = `600 24px ${sansFamily}`;
  ctx.fillText("TOTAL PERTEMUAN", padX + 42, cardTop + 68);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-3px";
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 104px ${sansFamily}`;
  ctx.fillText(`${user.totalAll}x`, padX + 42, cardTop + 190);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0px";
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  ctx.font = `500 25px ${sansFamily}`;
  ctx.fillText(
    `${user.totalInti} Main · ${user.totalSamp} Sub-activity`,
    padX + 42,
    cardTop + 250
  );

  // Card 2 Content: SEPANJANG 2026
  const rightCardX = padX + halfW + gap;
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0.5px";
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.font = `600 24px ${sansFamily}`;
  ctx.fillText("SEPANJANG 2026", rightCardX + 42, cardTop + 68);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-3px";
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 104px ${sansFamily}`;
  ctx.fillText(`${user.total2026}x`, rightCardX + 42, cardTop + 190);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0px";
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  ctx.font = `500 25px ${sansFamily}`;
  ctx.fillText(`Cohort ${user.cohortYear}`, rightCardX + 42, cardTop + 250);

  // Card 3 Content: MEJA BAHASA FAVORIT
  const wideY = cardTop + topCardH + gap;
  const wideW = 1080 - padX * 2;
  const wideH = 250;
  drawBlackCard(padX, wideY, wideW, wideH);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0.5px";
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.font = `600 24px ${sansFamily}`;
  ctx.fillText("MEJA BAHASA FAVORIT", padX + 44, wideY + 66);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
  ctx.font = `500 22px ${sansFamily}`;
  ctx.fillText(
    `${formatEventShort(user.firstEvent)} - ${formatEventShort(user.lastEvent)}`,
    padX + wideW - 44,
    wideY + 66
  );
  ctx.textAlign = "left";

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-2px";
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 54px ${sansFamily}`;
  ctx.fillText(user.topGroup, padX + 44, wideY + 144);

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "0px";
  }
  ctx.fillStyle = "#FCD34D";
  ctx.font = `500 28px ${sansFamily}`;
  const langLine =
    user.languages.length > 0
      ? user.languages.join("  ·  ")
      : "Komunitas Soekabahasa";
  ctx.fillText(langLine, padX + 44, wideY + 202);

  // Card 4 Content: Dedicated ★ HALL OF FAME · AWARDING 2026 Box (when participant has awards)
  if (user.awards.length > 0) {
    const awY = wideY + wideH + gap;
    const awH = user.awards[1] ? 245 : 210;

    ctx.fillStyle = "rgba(217, 155, 38, 0.24)";
    ctx.strokeStyle = "rgba(252, 211, 77, 0.65)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(padX, awY, wideW, awH, 42);
    ctx.fill();
    ctx.stroke();

    if ("letterSpacing" in ctx) {
      (
        ctx as CanvasRenderingContext2D & { letterSpacing: string }
      ).letterSpacing = "0.5px";
    }
    ctx.fillStyle = "#FCD34D";
    ctx.font = `700 24px ${sansFamily}`;
    ctx.fillText("★ HALL OF FAME · AWARDING 2026", padX + 44, awY + 64);

    if ("letterSpacing" in ctx) {
      (
        ctx as CanvasRenderingContext2D & { letterSpacing: string }
      ).letterSpacing = "-0.5px";
    }
    ctx.fillStyle = "#FEF3C7";
    ctx.font = `700 34px ${sansFamily}`;
    drawWrappedText(
      ctx,
      cleanNoDash(user.awards[0]),
      padX + 44,
      awY + 124,
      wideW - 88,
      44,
      2
    );

    if (user.awards[1]) {
      ctx.fillStyle = "rgba(254, 243, 199, 0.9)";
      ctx.font = `500 26px ${sansFamily}`;
      ctx.fillText(`+ ${cleanNoDash(user.awards[1])}`, padX + 44, awY + 198);
    }
  }

  // Bottom Footer: Official Soekabahasa Oval Logo (left) + instagram.com/soekabahasa (right)
  const footerY = 1765;
  const logoPillW = 186;
  const logoPillH = 92;
  ctx.fillStyle = "#04096b";
  ctx.beginPath();
  ctx.roundRect(padX, footerY, logoPillW, logoPillH, 46);
  ctx.fill();

  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(padX, footerY, logoPillW, logoPillH, 46);
    ctx.clip();
    ctx.drawImage(logoImg, padX + 10, footerY + 4, logoPillW - 20, logoPillH - 8);
    ctx.restore();
  }

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-1.2px";
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 32px ${sansFamily}`;
  ctx.textAlign = "right";
  ctx.fillText("instagram.com/soekabahasa", 1080 - padX, footerY + 58);
  ctx.textAlign = "left";

  return canvas.toDataURL("image/png");
}

export default function PersonalWrap({
  participants,
}: {
  participants: Participant[];
}) {
  const [phoneInput, setPhoneInput] = useState("");
  const [unlockedUser, setUnlockedUser] = useState<Participant | null>(null);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [viewingSample, setViewingSample] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const hashLookup = useMemo(() => {
    const map = new Map<string, Participant>();
    for (const p of participants) map.set(p.idHash, p);
    return map;
  }, [participants]);

  const demoPresets = useMemo(() => {
    const pick = (name: string) =>
      participants.find((p) => p.displayName === name);
    const curated = [
      pick("Muhammad Rafli"),
      pick("Syifa Nur Rizki"),
      pick("Alka Fadilla Syarief"),
      pick("Vivin Yulita Kurniasari"),
      pick("Frida Najihan Sabila"),
      pick("Sulthan Falah"),
    ].filter((x): x is Participant => Boolean(x));
    return curated.length > 0 ? curated : participants.slice(0, 5);
  }, [participants]);

  const activeUser =
    !viewingSample && unlockedUser
      ? unlockedUser
      : demoPresets[sampleIdx % demoPresets.length] ?? participants[0];

  const scrollToCardStage = () => {
    document
      .getElementById("kartu-story")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setNotFound(false);

    if (!phoneInput.trim()) {
      setStatusMsg("Ketik nomor WhatsApp saat daftar meetup Soekabahasa.");
      return;
    }

    setIsSearching(true);
    try {
      const { normalized, hash } = await hashPhoneNumber(phoneInput);
      if (!hash || normalized.length < 8) {
        setStatusMsg("Masukkan minimal 8 digit nomor WhatsApp (contoh: 0812...).");
        return;
      }
      const found = hashLookup.get(hash);
      if (found) {
        setUnlockedUser(found);
        setViewingSample(false);
        setNotFound(false);
        setStatusMsg(`Kartu #SBWrap2026 milik ${found.displayName} berhasil dibuka!`);
        scrollToCardStage();
      } else {
        setNotFound(true);
        setStatusMsg(
          "Nomor belum ditemukan di data 2023 - 2026. Coba nomor WA lain yang pernah kamu gunakan saat mendaftar."
        );
        scrollToCardStage();
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handlePrevCard = () => {
    setViewingSample(true);
    setSampleIdx((prev) => (prev - 1 + demoPresets.length) % demoPresets.length);
  };

  const handleNextCard = () => {
    setViewingSample(true);
    setSampleIdx((prev) => (prev + 1) % demoPresets.length);
  };

  const handleShowExamples = () => {
    setViewingSample(true);
    setSampleIdx((prev) => (prev + 1) % demoPresets.length);
    scrollToCardStage();
  };

  const handleDownloadPng = async () => {
    setIsDownloading(true);
    try {
      const dataUrl = await exportStoryCardCanvas(activeUser);
      const link = document.createElement("a");
      const safeName = activeUser.displayName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      link.download = `SBWrap2026-${safeName || "story"}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setStatusMsg(
        "Screenshot kartu 9:16 di layar untuk langsung dibagikan ke IG Story."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyCaption = async () => {
    const caption = `Perjalananku di @soekabahasa: ${activeUser.totalAll}x pertemuan (${activeUser.percentile}) sebagai ${activeUser.persona}! Meja favoritku: ${activeUser.topGroup}. Cek milikmu di #SBWrap2026!`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2000);
    }
  };

  const motto =
    PERSONA_MOTTO[activeUser.persona] ?? PERSONA_MOTTO["Curious Traveler"];

  return (
    <section id="cek-wrap" className="relative bg-[#f6f2e9]">
      {/* ===================================================================
          PART A: BIRTH OF VENUS ANIMATED BANNER WITH TORN CREAM PAPER BAND
         =================================================================== */}
      <div className="relative w-full overflow-hidden bg-[#2b372e]">
        <video
          src="/new-assets/chapter-4/venus.mp4"
          poster="/new-assets/chapter-4/venus-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Upper Venus Window + Top-Left Chapter Badge */}
        <div className="relative z-10 h-28 w-full bg-gradient-to-b from-black/35 to-transparent sm:h-40 md:h-48">
          <div className="mx-auto max-w-7xl px-5 pt-5 sm:px-10 sm:pt-9">
            <p className="font-secondary text-xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-3xl md:text-[34px]">
              CHAPTER V
            </p>
            <p className="font-primary mt-0.5 text-xs text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-base">
              [CEK WRAP KAMU]
            </p>
          </div>
        </div>

        {/* Torn Cream Paper Top Edge */}
        <img
          src="/new-assets/chapter-4/venus-torn-top.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-10 -mb-px block h-auto w-full select-none"
        />

        {/* Central Cream Lookup Band */}
        <div className="relative z-20 bg-[#f6f2e9] px-4 py-4 text-center sm:px-8 sm:py-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-primary text-3xl leading-[0.98] text-[#3d0c0f] sm:text-5xl md:text-[4.2rem]">
              Cek #SBWrap2026 Kamu
            </h2>
            <p className="font-secondary mx-auto mt-3 max-w-3xl text-base leading-snug text-[#3d0c0f] sm:text-xl md:text-[23px]">
              Ketik nomor WhatsApp pendaftaranmu untuk membuka kartu edisi
              Renaissance (rasio 9:16) siap bagikan ke IG Story.
            </p>

            <form
              onSubmit={handleLookup}
              className="mx-auto mt-5 flex max-w-2xl flex-col items-center gap-3 sm:mt-7 sm:flex-row"
            >
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-label="Nomor WhatsApp Pendaftaran"
                placeholder="+62 81234567890 atau 0812xxxx"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="font-primary w-full flex-1 rounded-full bg-white px-6 py-3.5 text-center text-sm text-[#000000] shadow-xs placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3d0c0f]/30 sm:text-base"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="btn-black w-full shrink-0 px-8 py-3.5 text-sm disabled:opacity-60 sm:w-auto sm:text-base"
              >
                {isSearching ? "Mencari..." : "Buka Kartu"}
              </button>
            </form>
          </div>
        </div>

        {/* Torn Cream Paper Bottom Edge */}
        <img
          src="/new-assets/chapter-4/venus-torn-bottom.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-10 -mt-px block h-auto w-full select-none"
        />

        {/* Lower Venus Shell Window + Centered "Lihat Contoh Kartu" Pill Button */}
        <div className="relative z-10 flex h-28 w-full items-center justify-center px-4 sm:h-40 md:h-44">
          <button
            type="button"
            onClick={handleShowExamples}
            className="btn-black px-9 py-3.5 text-sm shadow-[0_18px_40px_-10px_rgba(0,0,0,0.65)] sm:px-16 sm:py-4 sm:text-lg"
          >
            Lihat Contoh Kartu
          </button>
        </div>
      </div>

      {/* ===================================================================
          PART B: 2-COLUMN 9:16 IG STORY CARD SHOWCASE & DOWNLOAD STAGE
         =================================================================== */}
      <div
        id="kartu-story"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-22"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Carousel Arrows + 9:16 Collectible Story Card */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="mb-3 flex items-center gap-2 text-xs text-[#3d0c0f]/80">
              {viewingSample ? (
                <span className="font-secondary italic text-sm">
                  Contoh Kartu ({(sampleIdx % demoPresets.length) + 1} /{" "}
                  {demoPresets.length})
                </span>
              ) : (
                <span className="font-primary rounded-full bg-[#3d0c0f] px-3.5 py-1 text-xs text-white">
                  Kartu Personal Kamu
                </span>
              )}
              {unlockedUser && viewingSample && (
                <button
                  type="button"
                  onClick={() => setViewingSample(false)}
                  className="font-primary underline underline-offset-2 hover:text-[#000000]"
                >
                  Kembali ke kartuku
                </button>
              )}
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-4">
              {/* Left Arrow */}
              <button
                type="button"
                onClick={handlePrevCard}
                aria-label="Contoh kartu sebelumnya"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#000000] transition hover:bg-black/10 active:scale-95 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-8 w-8 stroke-[2.5] sm:h-10 sm:w-10" />
              </button>

              {/* 9:16 IG Story Card */}
              <div className="relative flex aspect-[9/16] w-[294px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#19223a] p-5 text-white shadow-[0_30px_75px_-18px_rgba(0,0,0,0.5)] sm:w-[354px] sm:p-6">
                <img
                  src="/new-assets/chapter-4/bg-ig-story.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/28" />

                {/* Top Header, Badges & Name */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="font-primary uppercase text-white drop-shadow-xs">
                      SOEKABAHASA
                    </span>
                    <span className="font-primary uppercase text-white drop-shadow-xs">
                      #SBWRAP2026
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 sm:mt-4">
                    <span className="font-primary rounded-full bg-white px-3 py-1 text-[10px] uppercase text-[#000000] shadow-xs sm:text-[11px]">
                      {activeUser.persona}
                    </span>
                    <span className="font-primary rounded-full bg-white px-3 py-1 text-[10px] text-[#000000] shadow-xs sm:text-[11px]">
                      {activeUser.percentile}
                    </span>
                  </div>

                  <h3 className="font-primary mt-3.5 text-[1.65rem] leading-[1.03] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)] sm:mt-4 sm:text-[2.05rem]">
                    {activeUser.displayName}
                  </h3>
                  <p className="font-secondary mt-1 text-xs leading-snug text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)] sm:text-[14px]">
                    {motto}
                  </p>
                </div>

                {/* Middle Bento Boxes matching previous 4-box layout & Hall of Fame block */}
                <div className="relative z-10 my-auto space-y-2 pt-2.5 sm:space-y-2.5">
                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                    <div className="flex flex-col justify-between rounded-[16px] border border-white/75 bg-black/78 p-2.5 backdrop-blur-xs sm:rounded-[18px] sm:p-3.5">
                      <p className="text-[9px] font-semibold tracking-wider text-white/75 uppercase sm:text-[10px]">
                        Total Pertemuan
                      </p>
                      <p className="font-primary mt-1 text-3xl leading-none text-white tabular-nums sm:text-4xl">
                        {activeUser.totalAll}x
                      </p>
                      <p className="mt-1.5 text-[10px] leading-snug text-white/85 tabular-nums sm:text-[11px]">
                        {activeUser.totalInti} Main · {activeUser.totalSamp}{" "}
                        Sub-activity
                      </p>
                    </div>

                    <div className="flex flex-col justify-between rounded-[16px] border border-white/75 bg-black/78 p-2.5 backdrop-blur-xs sm:rounded-[18px] sm:p-3.5">
                      <p className="text-[9px] font-semibold tracking-wider text-white/75 uppercase sm:text-[10px]">
                        Sepanjang 2026
                      </p>
                      <p className="font-primary mt-1 text-3xl leading-none text-white tabular-nums sm:text-4xl">
                        {activeUser.total2026}x
                      </p>
                      <p className="mt-1.5 text-[10px] leading-snug text-white/85 tabular-nums sm:text-[11px]">
                        Cohort {activeUser.cohortYear}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[16px] border border-white/75 bg-black/78 p-3 backdrop-blur-xs sm:rounded-[18px] sm:p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[9px] font-semibold tracking-wider text-white/75 uppercase sm:text-[10px]">
                        Meja Bahasa Favorit
                      </p>
                      <span className="text-[9px] text-white/65 tabular-nums sm:text-[10px]">
                        {formatEventShort(activeUser.firstEvent)} -{" "}
                        {formatEventShort(activeUser.lastEvent)}
                      </span>
                    </div>
                    <p className="font-primary mt-1 text-base leading-tight text-white sm:text-lg">
                      {activeUser.topGroup}
                    </p>
                    <p className="mt-1 text-[10px] font-medium leading-snug text-[#FCD34D] sm:text-[11px]">
                      {activeUser.languages.length > 0
                        ? activeUser.languages.join(" · ")
                        : "Komunitas Soekabahasa"}
                    </p>
                  </div>

                  {activeUser.awards.length > 0 && (
                    <div className="rounded-[16px] border border-[#FCD34D]/65 bg-[#d99b26]/24 p-3 backdrop-blur-xs sm:rounded-[18px] sm:p-3.5">
                      <p className="text-[9px] font-bold tracking-wider text-[#FCD34D] uppercase sm:text-[10px]">
                        ★ Hall of Fame · Awarding 2026
                      </p>
                      <p className="font-primary mt-1 text-xs leading-snug text-[#FEF3C7] sm:text-[13px]">
                        {cleanNoDash(activeUser.awards[0])}
                      </p>
                      {activeUser.awards[1] && (
                        <p className="mt-0.5 text-[10px] text-[#FEF3C7]/90 sm:text-[11px]">
                          + {cleanNoDash(activeUser.awards[1])}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Footer: Soekabahasa Oval Logo + Instagram URL */}
                <div className="relative z-10 flex items-center justify-between pt-2.5">
                  <div className="flex h-7 w-14 items-center justify-center overflow-hidden rounded-full bg-[#04096b] px-1 shadow-xs sm:h-8 sm:w-16">
                    <img
                      src="/new-assets/chapter-4/soekabahasa-logo.png"
                      alt="Soekabahasa"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                  <span className="font-primary text-[11px] text-white drop-shadow-xs sm:text-xs">
                    instagram.com/soekabahasa
                  </span>
                </div>
              </div>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={handleNextCard}
                aria-label="Contoh kartu berikutnya"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#000000] transition hover:bg-black/10 active:scale-95 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-8 w-8 stroke-[2.5] sm:h-10 sm:w-10" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Secondary Lookup + Download Story CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-6">
            <p className="font-secondary max-w-lg text-base leading-relaxed text-[#3d0c0f] sm:text-lg md:text-[21px]">
              Ketik nomor WhatsApp pendaftaranmu untuk membuka kartu edisi
              Renaissance (rasio 9:16) siap bagikan ke IG Story.
            </p>

            <form
              onSubmit={handleLookup}
              className="mt-5 flex w-full max-w-xl flex-col items-center gap-3 sm:flex-row"
            >
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-label="Nomor WhatsApp Pendaftaran"
                placeholder="+62 81234567890 atau 0812xxxx"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="font-primary w-full flex-1 rounded-full border-[1.5px] border-[#000000] bg-white px-6 py-3 text-center text-sm text-[#000000] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3d0c0f]/25 sm:text-base"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="btn-black w-full shrink-0 px-7 py-3 text-sm disabled:opacity-60 sm:w-auto sm:text-base"
              >
                {isSearching ? "Mencari..." : "Buka Kartu"}
              </button>
            </form>

            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#3d0c0f]/75">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>
                100% privat: dicocokkan lokal via enkripsi SHA-256 di browser.
              </span>
            </p>

            {statusMsg && (
              <div
                role="status"
                className={`mt-4 w-full max-w-lg rounded-2xl border px-4 py-3 text-xs font-medium sm:text-sm ${
                  notFound
                    ? "border-[#3d0c0f]/30 bg-white text-[#3d0c0f]"
                    : "border-black/20 bg-black text-white"
                }`}
              >
                {statusMsg}
              </div>
            )}

            {/* Primary Download Story Pill Button */}
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isDownloading}
              className="btn-black mt-6 inline-flex w-full max-w-md items-center justify-center gap-2.5 border-2 border-white px-10 py-3.5 text-sm shadow-[0_16px_36px_-12px_rgba(0,0,0,0.45)] disabled:opacity-60 sm:py-4 sm:text-base"
            >
              <Download className="h-4 w-4" />
              <span>
                {isDownloading ? "Menyiapkan PNG..." : "Download Story"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyCaption}
              className="font-primary mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[#3d0c0f] transition hover:bg-black/5"
            >
              {copiedCaption ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Caption IG Story Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Caption IG Story</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

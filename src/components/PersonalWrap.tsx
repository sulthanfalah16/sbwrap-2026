"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Lock, Search, Sparkles } from "lucide-react";
import { hashPhoneNumber } from "@/lib/phone-hash";
import type { Participant } from "@/types/wrap";

const PERSONA_CREST: Record<
  string,
  { pill: string; accentHex: string; motto: string }
> = {
  "Soeka Legend": {
    pill: "border-amber-300/50 bg-amber-400/20 text-amber-200",
    accentHex: "#FCD34D",
    motto: "Penjaga nyala Soekabahasa lintas tahun.",
  },
  "Loyal Regular": {
    pill: "border-emerald-300/50 bg-emerald-400/20 text-emerald-200",
    accentHex: "#6EE7B7",
    motto: "Selalu bikin meja diskusi terasa hangat.",
  },
  "Rising Star": {
    pill: "border-pink-300/50 bg-pink-400/20 text-pink-200",
    accentHex: "#F9A8D4",
    motto: "Debut di 2026, langsung melesat aktif!",
  },
  "Repeat Explorer": {
    pill: "border-sky-300/50 bg-sky-400/20 text-sky-200",
    accentHex: "#7DD3FC",
    motto: "Kembali untuk cerita & bahasa baru.",
  },
  "Comeback Kid": {
    pill: "border-amber-200/50 bg-amber-300/20 text-amber-100",
    accentHex: "#FDE68A",
    motto: "Sempat jeda panjang, pulang lagi di '26.",
  },
  "Curious Traveler": {
    pill: "border-white/30 bg-white/15 text-slate-100",
    accentHex: "#E2E8F0",
    motto: "Langkah pertama — kursi 2027 menunggumu!",
  },
};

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
  return p.length >= 2 && months[p[1]] ? `${months[p[1]]} '${p[0].slice(2)}` : code;
}

/**
 * Renders a crisp 1080x1920 (9:16) IG Story PNG directly via HTML5 Canvas,
 * incorporating the Renaissance fresco sky image so it works 100% reliably
 * across iOS Safari, Android Chrome, Instagram/WhatsApp WebViews, and Desktop.
 */
async function exportStoryCardCanvas(user: Participant): Promise<string> {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  // 1. Base Midnight Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
  bgGrad.addColorStop(0, "#0A1728");
  bgGrad.addColorStop(0.5, "#07101C");
  bgGrad.addColorStop(1, "#091524");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  // 2. Load Renaissance Fresco Sky Backdrop
  await new Promise<void>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      ctx.save();
      ctx.globalAlpha = 0.62;
      ctx.drawImage(img, 0, 0, 1080, 1920);
      ctx.restore();
      resolve();
    };
    img.onerror = () => resolve();
    img.src = "/art/story-card-fresco.jpg";
  });

  // Radial dark center vignette for legibility
  const vig = ctx.createRadialGradient(540, 960, 220, 540, 960, 1050);
  vig.addColorStop(0, "rgba(8,17,29,0.72)");
  vig.addColorStop(1, "rgba(8,17,29,0.45)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1080, 1920);

  // 3. Golden Ratio Outer Frame & Celestial Circle
  ctx.strokeStyle = "rgba(252, 211, 77, 0.28)";
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, 968, 1808);

  ctx.beginPath();
  ctx.arc(540, 960, 410, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(252, 211, 77, 0.14)";
  ctx.stroke();

  // 4. Header
  ctx.fillStyle = "#FCD34D";
  ctx.font = "700 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("SOEKABAHASA EDITIONS", 104, 140);
  ctx.textAlign = "right";
  ctx.fillStyle = "#CBD5E1";
  ctx.fillText("#SBWRAP2026", 976, 140);
  ctx.textAlign = "left";

  // 5. Persona & Percentile
  const crest =
    PERSONA_CREST[user.persona] ?? PERSONA_CREST["Curious Traveler"];
  ctx.fillStyle = crest.accentHex;
  ctx.font = "700 32px system-ui, -apple-system, sans-serif";
  ctx.fillText(`${user.persona.toUpperCase()}  ·  ${user.percentile}`, 104, 290);

  // 6. Display Name (Wrap if long)
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "400 104px Georgia, serif";
  const words = user.displayName.split(" ");
  let line = "";
  let y = 415;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 870 && line) {
      ctx.fillText(line, 104, y);
      line = word;
      y += 108;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 104, y);

  ctx.fillStyle = "#CBD5E1";
  ctx.font = "italic 32px Georgia, serif";
  ctx.fillText(crest.motto, 104, y + 66);

  // 7. Stat Boxes
  const boxTop = 760;
  ctx.fillStyle = "rgba(8, 17, 29, 0.78)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 2;

  // Left stat
  ctx.beginPath();
  ctx.roundRect(104, boxTop, 420, 290, 32);
  ctx.fill();
  ctx.stroke();

  // Right stat
  ctx.beginPath();
  ctx.roundRect(556, boxTop, 420, 290, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#94A3B8";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.fillText("TOTAL PERTEMUAN", 144, boxTop + 64);
  ctx.fillText("SEPANJANG 2026", 596, boxTop + 64);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "400 118px Georgia, serif";
  ctx.fillText(`${user.totalAll}x`, 144, boxTop + 195);

  ctx.fillStyle = "#38BDF8";
  ctx.fillText(`${user.total2026}x`, 596, boxTop + 195);

  ctx.fillStyle = "#CBD5E1";
  ctx.font = "500 24px system-ui, sans-serif";
  ctx.fillText(`${user.totalInti} Inti · ${user.totalSamp} Sampingan`, 144, boxTop + 250);
  ctx.fillText(`Cohort ${user.cohortYear}`, 596, boxTop + 250);

  // 8. Favorite Language Box
  const langTop = 1090;
  ctx.fillStyle = "rgba(8, 17, 29, 0.78)";
  ctx.beginPath();
  ctx.roundRect(104, langTop, 872, 230, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#94A3B8";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.fillText("MEJA BAHASA FAVORIT", 144, langTop + 62);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 46px system-ui, sans-serif";
  ctx.fillText(user.topGroup, 144, langTop + 132);
  ctx.fillStyle = "#FCD34D";
  ctx.font = "500 26px system-ui, sans-serif";
  ctx.fillText(
    user.languages.length > 0 ? user.languages.join("  ·  ") : "Komunitas Soekabahasa",
    144,
    langTop + 188
  );

  // 9. Award Box (if any)
  if (user.awards.length > 0) {
    const awTop = 1360;
    ctx.fillStyle = "rgba(217, 155, 38, 0.18)";
    ctx.strokeStyle = "rgba(252, 211, 77, 0.45)";
    ctx.beginPath();
    ctx.roundRect(104, awTop, 872, 210, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FCD34D";
    ctx.font = "700 24px system-ui, sans-serif";
    ctx.fillText("★ HALL OF FAME · AWARDING 2026", 144, awTop + 60);
    ctx.fillStyle = "#FEF3C7";
    ctx.font = "600 32px system-ui, sans-serif";
    ctx.fillText(user.awards[0], 144, awTop + 118);
    if (user.awards[1]) {
      ctx.font = "500 26px system-ui, sans-serif";
      ctx.fillText(`+ ${user.awards[1]}`, 144, awTop + 166);
    }
  }

  // 10. Footer
  ctx.fillStyle = "#CBD5E1";
  ctx.font = "italic 30px Georgia, serif";
  ctx.fillText("The Polyglot Renaissance", 104, 1805);
  ctx.textAlign = "right";
  ctx.fillStyle = "#FCD34D";
  ctx.font = "700 28px system-ui, sans-serif";
  ctx.fillText("@soekabahasa", 976, 1805);

  return canvas.toDataURL("image/png");
}

export default function PersonalWrap({
  participants,
}: {
  participants: Participant[];
}) {
  const [phoneInput, setPhoneInput] = useState("");
  const [matchedUser, setMatchedUser] = useState<Participant>(participants[0]);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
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
    return [
      pick("Muhammad Rafli"),
      pick("Syifa Nur Rizki"),
      pick("Alka Fadilla Syarief"),
      pick("Vivin Yulita Kurniasari"),
    ].filter((x): x is Participant => Boolean(x));
  }, [participants]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setNotFound(false);

    if (!phoneInput.trim()) {
      setStatusMsg("Ketik nomor WhatsApp saat daftar meetup.");
      return;
    }

    setIsSearching(true);
    try {
      const { normalized, hash } = await hashPhoneNumber(phoneInput);
      if (!hash || normalized.length < 8) {
        setStatusMsg("Masukkan minimal 8 digit nomor HP (contoh: 0812...).");
        return;
      }
      const found = hashLookup.get(hash);
      if (found) {
        setMatchedUser(found);
        setIsPreviewMode(false);
        setNotFound(false);
      } else {
        setNotFound(true);
        setStatusMsg(
          "Nomor belum ditemukan di data 2023–2026. Coba nomor WA lain yang pernah kamu pakai."
        );
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleDownloadPng = async () => {
    setIsDownloading(true);
    try {
      const dataUrl = await exportStoryCardCanvas(matchedUser);
      const link = document.createElement("a");
      const safeName = matchedUser.displayName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      link.download = `SBWrap2026-${safeName || "story"}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setStatusMsg("Screenshot kartu 9:16 di layar untuk langsung upload ke IG Story.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyCaption = async () => {
    const caption = `Perjalananku di @soekabahasa — ${matchedUser.totalAll}x pertemuan (${matchedUser.percentile}) sebagai ${matchedUser.persona}! Meja favoritku: ${matchedUser.topGroup}. Cek milikmu di #SBWrap2026!`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2000);
    }
  };

  const crest =
    PERSONA_CREST[matchedUser.persona] ?? PERSONA_CREST["Curious Traveler"];

  return (
    <section
      id="cek-wrap"
      className="renaissance-paper scroll-mt-16 py-16 text-slate-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Concise Interactive Lookup */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0284C7]">
              Chapter V · Collectible Story Card
            </p>
            <h2 className="mt-1.5 font-serif text-4xl leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">
              Cek #SBWrap2026 Kamu.
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Ketik nomor WhatsApp pendaftaranmu untuk membuka kartu edisi{" "}
              <em>Renaissance</em> (rasio 9:16) siap bagikan ke IG Story.
            </p>

            <form onSubmit={handleLookup} className="mt-6 space-y-2.5">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="phone-lookup"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="0812xxxx atau +62812xxxx"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3.5 text-sm font-medium text-slate-950 shadow-2xs placeholder:text-slate-400 focus:border-[#08111D] focus:outline-none focus:ring-2 focus:ring-[#08111D]/15"
                />
                <button
                  type="submit"
                  disabled={isSearching}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#08111D] px-6 py-3.5 text-sm font-bold text-amber-300 transition hover:bg-slate-900 disabled:opacity-60"
                >
                  <Search className="h-4 w-4" />
                  <span>{isSearching ? "Mencari..." : "Buka Kartu"}</span>
                </button>
              </div>

              <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>
                  100% privat: dicocokkan lokal via <code>SHA-256</code> di
                  browser, tanpa server.
                </span>
              </p>
            </form>

            {statusMsg && (
              <div
                role="status"
                className={`mt-4 rounded-2xl border px-4 py-3 text-xs font-medium sm:text-sm ${
                  notFound
                    ? "border-amber-400/50 bg-amber-50 text-amber-900"
                    : "border-sky-300 bg-sky-50 text-sky-900"
                }`}
              >
                {statusMsg}
              </div>
            )}

            {/* Quick Sample Presets */}
            <div className="mt-7 rounded-2xl border border-stone-300/80 bg-white p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Lihat Contoh Kartu</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {demoPresets.map((preset) => {
                  const active =
                    isPreviewMode && matchedUser.idHash === preset.idHash;
                  return (
                    <button
                      key={preset.idHash}
                      type="button"
                      onClick={() => {
                        setMatchedUser(preset);
                        setIsPreviewMode(true);
                        setNotFound(false);
                        setStatusMsg(null);
                      }}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#08111D] text-amber-300"
                          : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                      }`}
                    >
                      {preset.displayName.split(" ").slice(0, 2).join(" ")}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Museum-Grade 9:16 Renaissance Story Card */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative flex aspect-[9/16] w-[320px] flex-col justify-between overflow-hidden rounded-[28px] border border-amber-300/35 bg-[#08111D] p-6 text-white shadow-[0_32px_80px_-18px_rgba(8,17,29,0.65)] sm:w-[350px] sm:p-7">
              {/* Painted Renaissance Fresco Backdrop */}
              <img
                src="/art/story-card-fresco.jpg"
                alt=""
                aria-hidden="true"
                loading="eager"
                className="pointer-events-none absolute inset-0 block h-full w-full object-cover opacity-65"
              />
              <div className="pointer-events-none absolute inset-0 bg-radial from-[#08111D]/75 via-[#08111D]/55 to-[#08111D]/45" />

              {/* Fine Golden Ratio Inner Hairline Frame */}
              <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-amber-200/20" />

              {/* Header */}
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/15 pb-2.5 font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span className="font-bold text-amber-300">Soekabahasa</span>
                  <span className="text-slate-300">#SBWrap2026</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${crest.pill}`}
                  >
                    {matchedUser.persona}
                  </span>
                  <span className="rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs">
                    {matchedUser.percentile}
                  </span>
                </div>

                <h3 className="mt-3.5 font-serif text-[2.2rem] leading-[1.02] tracking-tight text-white drop-shadow-sm">
                  {matchedUser.displayName}
                </h3>
                <p className="mt-1 font-serif italic text-sm text-slate-200">
                  {crest.motto}
                </p>
              </div>

              {/* Middle Sculptural Stats */}
              <div className="relative z-10 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl border border-white/15 bg-[#08111D]/75 p-3 backdrop-blur-md">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      Pertemuan
                    </p>
                    <p className="mt-0.5 font-serif text-4xl leading-none text-white tabular-nums">
                      {matchedUser.totalAll}x
                    </p>
                    <p className="mt-1 text-[10px] text-slate-300 tabular-nums">
                      {matchedUser.totalInti} Inti · {matchedUser.totalSamp} Samp
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-[#08111D]/75 p-3 backdrop-blur-md">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      Tahun 2026
                    </p>
                    <p className="mt-0.5 font-serif text-4xl leading-none text-sky-300 tabular-nums">
                      {matchedUser.total2026}x
                    </p>
                    <p className="mt-1 text-[10px] text-slate-300 tabular-nums">
                      Cohort {matchedUser.cohortYear}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-[#08111D]/75 p-3 backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase text-slate-400">
                    <span>Meja Favorit</span>
                    <span>
                      {formatEventShort(matchedUser.firstEvent)} →{" "}
                      {formatEventShort(matchedUser.lastEvent)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-white">
                    {matchedUser.topGroup}
                  </p>
                  {matchedUser.languages.length > 0 && (
                    <p className="mt-1 text-[11px] text-amber-200">
                      {matchedUser.languages.join(" · ")}
                    </p>
                  )}
                </div>

                {matchedUser.awards.length > 0 && (
                  <div className="rounded-2xl border border-amber-300/40 bg-amber-400/15 p-2.5 backdrop-blur-md">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-200">
                      ★ Awarding 2026
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-semibold text-white">
                      {matchedUser.awards[0]}
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-2.5 text-[10px]">
                <span className="font-serif italic text-slate-200">
                  The Polyglot Renaissance
                </span>
                <span className="font-mono font-bold text-amber-300">
                  @soekabahasa
                </span>
              </div>
            </div>

            {/* Export Controls */}
            <div className="mt-4 flex w-[320px] gap-2 sm:w-[350px]">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isDownloading}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#08111D] px-4 py-3 text-xs font-bold text-amber-300 transition hover:bg-slate-900 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>
                  {isDownloading ? "Membuat PNG..." : "Download Story (PNG)"}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-3 text-xs font-semibold text-slate-800 transition hover:bg-stone-100"
              >
                {copiedCaption ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Caption</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

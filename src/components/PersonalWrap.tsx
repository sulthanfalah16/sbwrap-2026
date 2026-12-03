"use client";

import { useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  Check,
  Copy,
  Download,
  Lock,
  Search,
  Sparkles,
} from "lucide-react";
import { hashPhoneNumber } from "@/lib/phone-hash";
import type { Participant } from "@/types/wrap";

const PERSONA_STYLES: Record<
  string,
  { bg: string; border: string; text: string; tagline: string }
> = {
  "Soeka Legend": {
    bg: "bg-amber-400/15",
    border: "border-amber-300/40",
    text: "text-amber-300",
    tagline: "Penjaga nyala Soekabahasa lintas tahun.",
  },
  "Loyal Regular": {
    bg: "bg-emerald-400/15",
    border: "border-emerald-300/40",
    text: "text-emerald-300",
    tagline: "Wajah akrab yang selalu bikin meja terasa hangat.",
  },
  "Rising Star": {
    bg: "bg-pink-400/15",
    border: "border-pink-300/40",
    text: "text-pink-300",
    tagline: "Baru bergabung di 2026, langsung melesat aktif!",
  },
  "Repeat Explorer": {
    bg: "bg-sky-400/15",
    border: "border-sky-300/40",
    text: "text-sky-300",
    tagline: "Selalu kembali untuk cerita dan bahasa baru.",
  },
  "Comeback Kid": {
    bg: "bg-amber-300/15",
    border: "border-amber-200/40",
    text: "text-amber-200",
    tagline: "Sempat jeda panjang, lalu pulang lagi di 2026.",
  },
  "Curious Traveler": {
    bg: "bg-white/10",
    border: "border-white/25",
    text: "text-slate-200",
    tagline: "Langkah pertama yang berharga—meja 2027 menunggumu!",
  },
};

function formatEventCode(code: string): string {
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
  const parts = code.split("-");
  if (parts.length >= 2 && months[parts[1]]) {
    const suffix = parts.slice(2).join(" ");
    return `${months[parts[1]]} ${parts[0]}${suffix ? ` (${suffix})` : ""}`;
  }
  return code;
}

export default function PersonalWrap({
  participants,
}: {
  participants: Participant[];
}) {
  const [phoneInput, setPhoneInput] = useState("");
  const [matchedUser, setMatchedUser] = useState<Participant | null>(
    participants[0] ?? null
  );
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const hashLookup = useMemo(() => {
    const map = new Map<string, Participant>();
    for (const p of participants) {
      map.set(p.idHash, p);
    }
    return map;
  }, [participants]);

  const demoPresets = useMemo(() => {
    const pick = (name: string) =>
      participants.find((p) => p.displayName === name);
    return [
      pick("Muhammad Rafli"),
      pick("Syifa Nur Rizki"),
      pick("Alka Fadilla Syarief"),
    ].filter((x): x is Participant => Boolean(x));
  }, [participants]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setNotFound(false);

    if (!phoneInput.trim()) {
      setStatusMsg("Masukkan nomor HP / WhatsApp yang kamu pakai saat mendaftar.");
      return;
    }

    setIsSearching(true);
    try {
      const { normalized, hash } = await hashPhoneNumber(phoneInput);
      if (!hash || normalized.length < 8) {
        setStatusMsg("Format nomor HP kurang panjang. Contoh: 081234567890.");
        setIsSearching(false);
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
          "Nomor ini belum ditemukan di data 2023–2026. Coba cek nomor WhatsApp lain yang pernah kamu daftarkan."
        );
      }
    } catch {
      setStatusMsg("Browser tidak mendukung Web Crypto SHA-256.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleDownloadPng = async () => {
    if (!cardRef.current || !matchedUser) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#0B1622",
      });
      const link = document.createElement("a");
      const safeName = matchedUser.displayName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      link.download = `SBWrap2026-${safeName || "card"}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setStatusMsg(
        "Gagal mengunduh PNG otomatis. Kamu bisa screenshot kartu 9:16 di samping untuk dibagikan."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyCaption = async () => {
    if (!matchedUser) return;
    const caption = `Perjalananku di @soekabahasa — ${matchedUser.totalAll}x pertemuan (${matchedUser.percentile}) sebagai ${matchedUser.persona}! Favoritku di meja ${matchedUser.topGroup}. Cek milikmu di #SBWrap2026!`;
    try {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      setStatusMsg("Tidak bisa menyalin otomatis ke clipboard.");
    }
  };

  const activeStyle =
    PERSONA_STYLES[matchedUser?.persona ?? "Curious Traveler"] ??
    PERSONA_STYLES["Curious Traveler"];

  return (
    <section
      id="cek-wrap"
      className="bg-[#0B1622] py-20 text-[#F8FAFC] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Lookup Form & Controls */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
              Bab 05 · Personal Wrap Card (9:16)
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-white sm:text-6xl">
              Cek #SBWrap2026 Kamu.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Masukkan nomor WhatsApp yang kamu gunakan saat mendaftar meetup
              Soekabahasa (2023–2026) untuk membuka kartu statistik personal
              siap unggah ke Instagram Story atau Threads.
            </p>

            {/* Lookup Form */}
            <form onSubmit={handleLookup} className="mt-8 space-y-3">
              <label
                htmlFor="phone-lookup"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Nomor HP / WhatsApp Pendaftaran
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <input
                    id="phone-lookup"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Contoh: 081234567890 atau +62812..."
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#122133] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
                >
                  <Search className="h-4 w-4" />
                  <span>{isSearching ? "Mencari..." : "Lihat Wrap Saya"}</span>
                </button>
              </div>

              <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>
                  Privasi terjaga: nomor HP di-hash lokal di browser dengan{" "}
                  <code className="text-slate-300">SHA-256</code> dan
                  dicocokkan terhadap 477 data ter-anonymize. Tidak dikirim ke
                  server mana pun.
                </span>
              </p>
            </form>

            {statusMsg && (
              <div
                role="status"
                className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
                  notFound
                    ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
                    : "border-sky-400/30 bg-sky-400/10 text-sky-200"
                }`}
              >
                {statusMsg}
              </div>
            )}

            {/* Demo Preview Switcher */}
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#122133]/80 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>Contoh Kartu (Preview Publik)</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Ingin lihat tampilan kartu dulu? Klik salah satu profil penerima
                award di bawah ini:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {demoPresets.map((preset) => {
                  const active =
                    isPreviewMode && matchedUser?.idHash === preset.idHash;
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
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        active
                          ? "bg-white text-slate-950"
                          : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {preset.displayName} ({preset.persona})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: 9:16 Story Card & Export Actions */}
          <div className="flex flex-col items-center lg:col-span-6">
            {matchedUser && (
              <>
                <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isPreviewMode ? "bg-amber-400" : "bg-emerald-400"
                    }`}
                  />
                  <span>
                    {isPreviewMode
                      ? `Mode Preview · ${matchedUser.displayName}`
                      : `Kartu Kamu Ditemukan · ${matchedUser.displayName}`}
                  </span>
                </div>

                {/* 9:16 Story Card Canvas */}
                <div
                  ref={cardRef}
                  id="wrap-story-card"
                  className="relative flex aspect-[9/16] w-[330px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-b from-[#0E1D2F] via-[#0B1622] to-[#081019] p-6 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] sm:w-[360px] sm:p-7"
                >
                  {/* Top Ambient Accent (subtle radial highlight, not heavy clutter) */}
                  <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />

                  {/* Card Header */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-sky-400">
                        Soekabahasa
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-widest text-slate-400">
                        #SBWrap2026
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold ${activeStyle.bg} ${activeStyle.border} ${activeStyle.text}`}
                      >
                        {matchedUser.persona}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                        {matchedUser.percentile}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-white">
                      {matchedUser.displayName}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {activeStyle.tagline}
                    </p>
                  </div>

                  {/* Card Main Stats */}
                  <div className="relative z-10 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          Total Pertemuan
                        </p>
                        <p className="mt-1 font-serif text-4xl text-white tabular-nums">
                          {matchedUser.totalAll}x
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                          {matchedUser.totalInti} Inti · {matchedUser.totalSamp} Samp
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          Sepanjang 2026
                        </p>
                        <p className="mt-1 font-serif text-4xl text-sky-400 tabular-nums">
                          {matchedUser.total2026}x
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                          Cohort {matchedUser.cohortYear}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          Meja Bahasa Favorit
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {formatEventCode(matchedUser.firstEvent)} →{" "}
                          {formatEventCode(matchedUser.lastEvent)}
                        </p>
                      </div>
                      <p className="mt-1 text-base font-bold text-white">
                        {matchedUser.topGroup}
                      </p>
                      {matchedUser.languages.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {matchedUser.languages.map((lang) => (
                            <span
                              key={lang}
                              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-200"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {matchedUser.awards.length > 0 && (
                      <div className="rounded-2xl border border-amber-300/25 bg-amber-400/10 p-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                          Awarding 2026
                        </p>
                        <ul className="mt-1 space-y-0.5 text-[11px] font-medium text-amber-100">
                          {matchedUser.awards.slice(0, 3).map((aw) => (
                            <li key={aw} className="truncate">
                              ★ {aw}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-slate-400">
                    <span>The Polyglot Renaissance</span>
                    <span className="font-semibold text-slate-200">
                      @soekabahasa
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex w-full max-w-[360px] flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    disabled={isDownloading}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-slate-950 transition hover:bg-slate-200 disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {isDownloading ? "Menyiapkan PNG..." : "Download PNG (9:16)"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCaption}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    {copiedCaption ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Salin Caption</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

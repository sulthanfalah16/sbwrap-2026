import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "#SBWrap2026 · Soekabahasa Editions | The Polyglot Renaissance",
  description:
    "Kilas balik perjalanan komunitas Soekabahasa 2023-2026: 477 peserta unik, 1.115 pendaftaran, 39 pertemuan, Awarding 2026, dan cek kartu #SBWrap2026 personalmu.",
  openGraph: {
    title: "#SBWrap2026 · Soekabahasa Editions | The Polyglot Renaissance",
    description:
      "477 jiwa, 1.115 cerita, 39 pertemuan. Cek kartu #SBWrap2026 kamu sekarang!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F9F7F2] text-[#0F172A] selection:bg-[#0284C7] selection:text-white">
        {children}
      </body>
    </html>
  );
}

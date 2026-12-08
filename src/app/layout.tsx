import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const texGyreTermes = localFont({
  src: [
    {
      path: "../fonts/texgyretermes-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/texgyretermes-italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/texgyretermes-bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/texgyretermes-bolditalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-termes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "#SBWrap2026 · Soekabahasa | The Polyglot Renaissance",
  description:
    "Kilas balik perjalanan komunitas Soekabahasa 2023-2026: 477 peserta unik, 1.115 pendaftaran, 39 pertemuan, Hall of Fame 2026, dan cek kartu #SBWrap2026 personalmu.",
  openGraph: {
    title: "#SBWrap2026 · Soekabahasa | The Polyglot Renaissance",
    description:
      "477 penutur, 1.115 pendaftaran, 39 pertemuan. Buka kartu #SBWrap2026 kamu sekarang!",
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
      className={`${inter.variable} ${texGyreTermes.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#f6f2e9] text-[#3d0c0f] selection:bg-[#3d0c0f] selection:text-[#f6f2e9]">
        {children}
      </body>
    </html>
  );
}

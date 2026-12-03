"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "kilas-balik", roman: "I", label: "Kilas Balik" },
  { id: "bahasa", roman: "II", label: "Polyglot" },
  { id: "momen", roman: "III", label: "Momen" },
  { id: "awarding", roman: "IV", label: "Awarding" },
  { id: "cek-wrap", roman: "V", label: "Cek Wrap" },
  { id: "menuju-2027", roman: "VI", label: "2027" },
];

export default function ChapterNav() {
  const [activeId, setActiveId] = useState<string>("kilas-balik");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <nav
      aria-label="Navigasi Bab #SBWrap2026"
      className="sticky top-3 z-40 mx-auto flex max-w-6xl justify-center px-3 sm:px-6"
    >
      <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-stone-300/80 bg-[#08111D]/90 p-1.5 text-white shadow-[0_14px_40px_-10px_rgba(8,17,29,0.5)] backdrop-blur-xl no-scrollbar">
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 sm:px-4 ${
                isActive
                  ? "bg-amber-300 text-slate-950 shadow-xs"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                className={`mr-1.5 font-serif italic ${
                  isActive ? "text-slate-900" : "text-amber-300/80"
                }`}
              >
                {chapter.roman}.
              </span>
              {chapter.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

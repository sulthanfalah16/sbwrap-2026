"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "kilas-balik", num: "01", label: "Kilas Balik" },
  { id: "bahasa", num: "02", label: "Bahasa" },
  { id: "momen", num: "03", label: "Momen" },
  { id: "awarding", num: "04", label: "Awarding '26" },
  { id: "cek-wrap", num: "05", label: "Cek Wrap Kamu" },
  { id: "menuju-2027", num: "06", label: "2027" },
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
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -50% 0px",
          threshold: 0.01,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <nav
      aria-label="Navigasi Bab #SBWrap2026"
      className="sticky top-3 z-40 mx-auto flex max-w-6xl justify-center px-3 sm:px-6"
    >
      <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-slate-200/90 bg-white/90 p-1.5 shadow-[0_10px_35px_-12px_rgba(15,23,42,0.16)] backdrop-blur-md no-scrollbar">
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 sm:text-[13px] ${
                isActive
                  ? "bg-[#0B1622] text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span
                className={`mr-1.5 font-mono text-[10px] ${
                  isActive ? "text-sky-400" : "text-slate-400"
                }`}
              >
                {chapter.num}
              </span>
              {chapter.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

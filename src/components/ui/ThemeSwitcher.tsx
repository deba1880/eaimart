"use client";

import { useState, useRef, useEffect } from "react";
import { Palette, Check } from "lucide-react";
import { useTheme, themes, type ThemeId } from "@/contexts/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        title="Change theme"
        className={`p-2 rounded-lg transition-all ${
          open
            ? "text-white bg-white/10"
            : "text-white/50 hover:text-white hover:bg-white/5"
        }`}
      >
        <Palette size={18} />
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-52 glass rounded-2xl border border-white/10 shadow-2xl p-3 z-50">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-2.5 px-1">
            Choose Theme
          </p>

          <div className="grid grid-cols-2 gap-2">
            {(Object.entries(themes) as [ThemeId, (typeof themes)[ThemeId]][]).map(
              ([id, t]) => (
                <button
                  key={id}
                  onClick={() => { setTheme(id); setOpen(false); }}
                  className={`relative flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                    theme === id
                      ? "bg-white/10 border border-white/20"
                      : "hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {/* Swatch */}
                  <div
                    className="w-10 h-10 rounded-full shadow-lg flex-shrink-0"
                    style={{ background: t.gradient }}
                  />
                  <div className="text-center">
                    <p className="text-white text-xs font-semibold leading-tight">{t.name}</p>
                    <p className="text-white/30 text-[9px] mt-0.5">{t.desc}</p>
                  </div>
                  {theme === id && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                      <Check size={9} className="text-white" />
                    </span>
                  )}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

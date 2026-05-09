"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type ThemeId = "cosmic" | "aurora" | "ember" | "ocean";

export const themes: Record<ThemeId, { name: string; desc: string; gradient: string; bg: string }> = {
  cosmic: {
    name: "Cosmic",
    desc: "Indigo · Violet",
    gradient: "linear-gradient(135deg, #6366f1, #a855f7)",
    bg: "#0a0a0f",
  },
  aurora: {
    name: "Aurora",
    desc: "Teal · Emerald",
    gradient: "linear-gradient(135deg, #14b8a6, #10b981)",
    bg: "#020c0a",
  },
  ember: {
    name: "Ember",
    desc: "Orange · Rose",
    gradient: "linear-gradient(135deg, #f97316, #e11d48)",
    bg: "#0f0600",
  },
  ocean: {
    name: "Ocean",
    desc: "Sky · Cyan",
    gradient: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
    bg: "#02070f",
  },
};

const ThemeCtx = createContext<{
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
}>({ theme: "cosmic", setTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("cosmic");

  useEffect(() => {
    const stored = localStorage.getItem("eai-theme") as ThemeId | null;
    if (stored && stored in themes) {
      applyTheme(stored);
      setThemeState(stored);
    }
  }, []);

  const setTheme = (t: ThemeId) => {
    setThemeState(t);
    localStorage.setItem("eai-theme", t);
    applyTheme(t);
  };

  return <ThemeCtx.Provider value={{ theme, setTheme }}>{children}</ThemeCtx.Provider>;
}

function applyTheme(t: ThemeId) {
  const root = document.documentElement;
  if (t === "cosmic") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", t);
  }
}

export const useTheme = () => useContext(ThemeCtx);

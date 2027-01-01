"use client";
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { isTheme } from "@/lib/themes";
import type { ThemeId } from "@/types";

const STORAGE_KEY = "earth616-theme";
const listeners = new Set<() => void>();
let current: ThemeId | null = null;

const read = (): ThemeId => {
  if (current) return current;
  if (typeof window !== "undefined") {
    const domTheme = document.documentElement.dataset.theme;
    if (isTheme(domTheme)) return (current = domTheme);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isTheme(saved)) return (current = saved);
    } catch {}
  }
  return "616";
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

const setTheme = (t: ThemeId) => {
  current = t;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = t;
  }
  try {
    localStorage.setItem(STORAGE_KEY, t);
  } catch {}
  listeners.forEach((l) => l());
};

const Context = createContext<{ theme: ThemeId; setTheme: (t: ThemeId) => void }>({
  theme: "616",
  setTheme,
});

export const useTheme = () => useContext(Context);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, read, () => "616" as const);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return <Context.Provider value={{ theme, setTheme }}>{children}</Context.Provider>;
}

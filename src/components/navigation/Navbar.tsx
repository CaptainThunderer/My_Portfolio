"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { themeList, themes } from "@/lib/themes";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { ScrambleText } from "@/components/shared/ScrambleText";
import { useTheme } from "@/providers/ThemeProvider";

const NAV_LINKS = [
  { href: "/#origin", label: "Origin" },
  { href: "/#powers", label: "Skills" },
  { href: "/#missions", label: "Missions" },
  { href: "/#experience", label: "Experience" },
  { href: "/#achievements", label: "Leadership" },
  { href: "/#resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
  { href: "/arcade", label: "Arcade" },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setThemeOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const activeMeta = themeList.find((t) => t.id === theme) ?? themeList[0];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-(--accent) bg-(--header-bg) backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-offset-4"
        >
          <span
            aria-hidden
            className="grid h-8 min-w-8 place-items-center border-2 border-(--border-strong) bg-(--accent) px-1 font-display text-xs text-white shadow-[2px_2px_0_var(--accent-2)] transition-transform group-hover:-rotate-6"
          >
            {theme}
          </span>
          <span className="font-display text-2xl tracking-wider text-(--fg) glitch-hover">
            <ScrambleText text={themes[theme]} />
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`font-heading px-3 py-1.5 text-sm font-medium transition-colors ${
                  item.href === "/arcade"
                    ? "border border-(--accent) bg-(--accent-soft) text-(--fg) hover:bg-(--accent) hover:text-white"
                    : "text-(--fg-muted) hover:bg-(--accent-soft) hover:text-(--fg)"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Multiverse Theme Switcher */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setThemeOpen((o) => !o)}
              aria-expanded={themeOpen}
              aria-haspopup="listbox"
              aria-label="Switch multiverse theme"
              className="flex items-center gap-2 border-2 border-(--border) bg-(--bg-elevated) px-2.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-(--fg) transition-colors hover:border-(--accent)"
            >
              <span className="flex items-center -space-x-1" aria-hidden>
                <span
                  className="h-3 w-3 rounded-full border border-white/40"
                  style={{ background: activeMeta.swatchA }}
                />
                <span
                  className="h-3 w-3 rounded-full border border-white/40"
                  style={{ background: activeMeta.swatchB }}
                />
              </span>
              <span className="hidden sm:inline">{activeMeta.label}</span>
              <ChevronDown size={14} className={`transition-transform ${themeOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {themeOpen && (
                <motion.ul
                  role="listbox"
                  aria-label="Multiverse themes"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="comic-panel absolute right-0 mt-2 w-60 p-1.5"
                >
                  {themeList.map((t) => {
                    const active = t.id === theme;
                    return (
                      <li key={t.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onClick={() => {
                            setTheme(t.id);
                            setThemeOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${
                            active
                              ? "bg-(--accent-soft) text-(--fg)"
                              : "text-(--fg-muted) hover:bg-(--bg-soft) hover:text-(--fg)"
                          }`}
                        >
                          <span className="flex shrink-0 items-center -space-x-1" aria-hidden>
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white/40"
                              style={{ background: t.swatchA }}
                            />
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white/40"
                              style={{ background: t.swatchB }}
                            />
                          </span>
                          <span className="flex flex-col">
                            <span className="font-heading text-xs font-bold tracking-wider">
                              {t.label}
                            </span>
                            <span className="text-[11px] text-(--fg-muted)">
                              {t.subtitle}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center border-2 border-(--border) bg-(--bg-elevated) text-(--fg) transition-colors hover:border-(--accent) lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-(--border) bg-(--bg-elevated) lg:hidden"
          >
            <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border-l-2 border-transparent px-3 py-2 font-heading text-sm font-semibold text-(--fg-muted) transition-colors hover:border-(--accent) hover:bg-(--accent-soft) hover:text-(--fg)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgress />
    </header>
  );
}

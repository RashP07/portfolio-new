import React, { useRef, useState, useEffect } from "react";
import { Sun, Moon, Palette } from "@phosphor-icons/react";
import { themes } from "../App";

const navLinks = [
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
];

const Header = ({ mode, theme, setTheme, cycleTheme }) => {
  const btnRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close picker on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    if (pickerOpen) document.addEventListener("pointerdown", onClick);
    return () => document.removeEventListener("pointerdown", onClick);
  }, [pickerOpen]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const selectTheme = (id) => {
    setTheme(id);
    setPickerOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-bg/85 backdrop-blur-md border-b transition-[border-color] duration-300 ${scrolled ? "border-line" : "border-transparent"}`}
    >
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <nav aria-label="Main navigation" className="hidden sm:flex items-center gap-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.target)}
                className="text-[13px] text-tertiary hover:text-accent-text transition-colors duration-200 cursor-pointer bg-transparent border-none p-0"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme color picker */}
          <div className="relative" ref={pickerRef}>
            <button
              onClick={() => setPickerOpen(!pickerOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full cursor-pointer border-none bg-accent-soft text-accent-text hover:bg-accent/20 transition-colors duration-200"
              aria-label="Change theme color"
            >
              <Palette size={16} weight="duotone" />
            </button>

            {pickerOpen && (
              <div className="absolute right-0 top-12 bg-surface border border-line rounded-xl p-3 shadow-lg shadow-primary/5 min-w-[160px]">
                <p className="text-[11px] font-mono text-tertiary uppercase tracking-wider mb-2.5">
                  Theme
                </p>
                <div className="flex flex-col gap-1">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => selectTheme(t.id)}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] cursor-pointer border-none transition-colors duration-150 w-full text-left ${
                        theme === t.id
                          ? "bg-accent-soft text-accent-text"
                          : "bg-transparent text-secondary hover:bg-surface hover:text-primary"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-line"
                        style={{ backgroundColor: t.swatch }}
                      />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Light/Dark toggle */}
          <button
            ref={btnRef}
            onClick={() => cycleTheme(btnRef.current)}
            className="w-10 h-10 flex items-center justify-center rounded-full cursor-pointer border-none bg-accent-soft text-accent-text hover:bg-accent/20 transition-colors duration-200"
            aria-label="Toggle light and dark mode"
          >
            {mode === "dark" ? (
              <Sun size={16} weight="duotone" />
            ) : (
              <Moon size={16} weight="duotone" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

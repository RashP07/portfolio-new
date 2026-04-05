import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ClickSpark from "./components/ClickSpark";
import DoodleLayer from "./components/DoodleLayer";
import MobileNav from "./components/MobileNav";

export const themes = [
  { id: "rose", label: "Rose Gold", swatch: "#c27068" },
  { id: "mint", label: "Mint", swatch: "#3d9b7a" },
  { id: "ocean", label: "Ocean", swatch: "#4a7fd4" },
  { id: "lavender", label: "Lavender", swatch: "#9462d4" },
  { id: "amber", label: "Amber", swatch: "#c4942a" },
  { id: "cyan", label: "Cyan", swatch: "#2a9aaa" },
  { id: "forest", label: "Forest", swatch: "#5a9a52" },
];

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "rose";
    }
    return "rose";
  });

  const [mode, setMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("mode");
      if (saved) return saved;
      return "dark";
    }
    return "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    // Remove all theme classes
    root.className = root.className
      .split(" ")
      .filter((c) => !c.startsWith("theme-"))
      .join(" ");
    // Apply new theme class
    root.classList.add(`theme-${theme}-${mode}`);
    localStorage.setItem("theme", theme);
    localStorage.setItem("mode", mode);
  }, [theme, mode]);

  const cycleTheme = (btnEl) => {
    if (!btnEl) return;
    const rect = btnEl.getBoundingClientRect();
    const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
    document.documentElement.style.setProperty("--reveal-x", `${x}%`);
    document.documentElement.style.setProperty("--reveal-y", `${y}%`);

    const apply = () => setMode((m) => (m === "light" ? "dark" : "light"));
    if (document.startViewTransition) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
    <ClickSpark sparkSize={12} sparkRadius={20} sparkCount={8} duration={500}>
      <div className="relative min-h-screen bg-bg text-primary">
        <Header
          mode={mode}
          theme={theme}
          setTheme={setTheme}
          cycleTheme={cycleTheme}
        />
        <DoodleLayer />
        <main className="relative z-10 max-w-3xl mx-auto px-6 pb-8">
          <div id="home"><Hero /></div>
          <div id="about"><About /></div>
          <div id="experience"><Experience /></div>
          <div id="skills"><Skills /></div>
          <div id="projects"><Projects /></div>
          <div id="contact"><Contact /></div>
        </main>
        <Footer />
        <MobileNav />
      </div>
    </ClickSpark>
  );
}

export default App;

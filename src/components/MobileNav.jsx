import React, { useState, useEffect } from "react";
import {
  User,
  Briefcase,
  Wrench,
  Folder,
  EnvelopeSimple,
} from "@phosphor-icons/react";

const navItems = [
  { id: "about", icon: User, label: "About" },
  { id: "experience", icon: Briefcase, label: "Work" },
  { id: "skills", icon: Wrench, label: "Skills" },
  { id: "projects", icon: Folder, label: "Projects" },
  { id: "contact", icon: EnvelopeSimple, label: "Contact" },
];

const MobileNav = () => {
  const [active, setActive] = useState("");

  // Scroll-spy: track which section is in view
  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 sm:hidden"
    >
      <div className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-surface/80 backdrop-blur-xl border border-line shadow-lg shadow-primary/5">
        {navItems.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full border-none cursor-pointer transition-all duration-300 ${
                isActive
                  ? "bg-accent-soft text-accent-text"
                  : "bg-transparent text-tertiary"
              }`}
              aria-label={item.label}
              aria-current={isActive ? "true" : undefined}
            >
              <Icon size={18} weight={isActive ? "fill" : "duotone"} />
              <span
                className={`text-[9px] font-medium leading-none transition-all duration-300 ${
                  isActive
                    ? "opacity-100 max-h-4"
                    : "opacity-0 max-h-0 overflow-hidden"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;

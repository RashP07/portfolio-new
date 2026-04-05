import React from "react";
import {
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
  Code,
} from "@phosphor-icons/react";

const socials = [
  { icon: <GithubLogo size={18} weight="duotone" />, href: "https://github.com/RashP07", label: "GitHub" },
  { icon: <LinkedinLogo size={18} weight="duotone" />, href: "https://www.linkedin.com/in/rashmita-parmanik-7b3346221/", label: "LinkedIn" },
  { icon: <Code size={18} weight="duotone" />, href: "https://leetcode.com/rashmita_20/", label: "LeetCode" },
  { icon: <EnvelopeSimple size={18} weight="duotone" />, href: "mailto:rashmitaparmanik9876@gmail.com", label: "Email" },
];

const Hero = () => {
  return (
    <section className="pt-20 pb-6">
      {/* Status pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium mb-6 bg-accent-soft text-accent-text border border-accent/15">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-40 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        Open to opportunities
      </div>

      <h1 className="text-5xl sm:text-6xl leading-[1.1] text-primary mb-4 font-display">
        Rashmita Parmanik
      </h1>

      <p className="text-lg text-secondary mb-3 font-medium flex items-center gap-2 flex-wrap">
        <span>Software Engineer</span>
        <span className="text-accent opacity-50">///</span>
        <span className="text-tertiary text-base font-normal">React, Node.js, Java, Automation, AI</span>
      </p>

      <p className="text-[15px] leading-[1.7] max-w-lg text-tertiary mb-8">
       I build full-stack web apps and AI-powered tools with React, Node.js, 
      and LLMs. Currently at{" "}
        <span className="text-primary font-medium">Coforge </span>- always shipping, always exploring 
       what's next in AI and web.
      </p>

      <div className="flex items-center gap-2 flex-wrap">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-full text-tertiary hover:text-accent-text hover:bg-accent-soft border border-transparent hover:border-accent/20 transition-all duration-200"
          >
            {s.icon}
            <span>{s.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Hero;

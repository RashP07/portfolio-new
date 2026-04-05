import React, { useState } from "react";
import {
  PaperPlaneTilt,
  LinkedinLogo,
  GithubLogo,
  Code,
  Copy,
  Check,
  ArrowUpRight,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import SectionLabel from "./SectionLabel";
import Divider from "./Divider";

const EMAIL = "rashmitaparmanik9876@gmail.com";

const links = [
  { icon: <LinkedinLogo size={16} weight="duotone" />, href: "https://www.linkedin.com/in/rashmita-parmanik-7b3346221/", label: "LinkedIn" },
  { icon: <GithubLogo size={16} weight="duotone" />, href: "https://github.com/RashP07", label: "GitHub" },
  { icon: <Code size={16} weight="duotone" />, href: "https://leetcode.com/rashmita_20/", label: "LeetCode" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Divider />
      <section className="py-6">
        <SectionLabel icon={PaperPlaneTilt}>Get in touch</SectionLabel>
        <p className="text-[15px] leading-[1.7] text-secondary mb-6">
          I'm always interested in hearing about new opportunities, collaborations,
          or just a friendly chat about tech. Feel free to reach out.
        </p>

        {/* Email card */}
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surface border border-line mb-6 group hover:border-accent/20 transition-colors duration-200">
          <div className="w-9 h-9 rounded-lg bg-accent-soft flex items-center justify-center shrink-0">
            <EnvelopeSimple size={18} weight="duotone" className="text-accent" />
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="text-[14px] font-medium text-primary hover:text-accent transition-colors duration-200 truncate flex-1"
          >
            {EMAIL}
          </a>
          <button
            onClick={copyEmail}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-bg border border-line hover:border-accent hover:text-accent-text text-tertiary transition-all duration-200 cursor-pointer shrink-0"
            aria-label="Copy email"
          >
            {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
          </button>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium px-3.5 py-2 rounded-lg bg-surface border border-line text-secondary hover:border-accent/30 hover:text-accent-text hover:bg-accent-soft hover:-translate-y-0.5 transition-all duration-200"
            >
              {link.icon}
              {link.label}
              <ArrowUpRight size={12} className="opacity-40" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
};

export default Contact;

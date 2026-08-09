import React from "react";
import { Heart } from "@phosphor-icons/react";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex flex-col items-center gap-2 text-[12px] text-tertiary">
          <div className="flex items-center gap-1.5">
            <span>Designed & built with</span>
            <Heart size={13} weight="fill" className="text-accent" />
            <span>by Rashmita Parmanik</span>
          </div>
          <a
            href="https://rashmitaparmanik.com"
            className="font-mono text-[11px] hover:text-accent-text transition-colors duration-200"
          >
            rashmitaparmanik.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

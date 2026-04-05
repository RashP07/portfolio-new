import React from "react";
import { Heart } from "@phosphor-icons/react";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center justify-center gap-1.5 text-[12px] text-tertiary">
          <span>Designed & built with</span>
          <Heart size={13} weight="fill" className="text-accent" />
          <span>by Rashmita Parmanik</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

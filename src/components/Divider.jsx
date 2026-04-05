import React from "react";

const Divider = () => (
  <div className="relative py-6 flex items-center justify-center">
    <svg width="100%" height="24" viewBox="0 0 600 24" fill="none" preserveAspectRatio="xMidYMid meet" className="max-w-md mx-auto">
      <path
        d="M0 12 Q 75 2, 150 12 T 300 12 T 450 12 T 600 12"
        stroke="var(--color-line)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
    <div className="absolute left-1/2 -translate-x-1/2 bg-bg px-2">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5 Z"
          fill="var(--color-accent)"
          opacity="0.5"
        />
      </svg>
    </div>
  </div>
);

export default Divider;

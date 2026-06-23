"use client";

import { useEffect, useRef, useState } from "react";

export default function YarnDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(scrollTop / docHeight);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hookX = Math.min(progress * 1000, 980);

  // Fewer, wider waves (8 instead of 20)
  const waves = 8;
  const waveWidth = 1000 / waves;

  return (
    <div ref={ref} className="relative w-full h-10 sm:h-12 overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={`M0,24 ${Array.from({ length: waves }, (_, i) => {
            const x = i * waveWidth;
            return `C${x + waveWidth * 0.25},${i % 2 === 0 ? 6 : 42} ${x + waveWidth * 0.75},${i % 2 === 0 ? 42 : 6} ${x + waveWidth},24`;
          }).join(" ")}`}
          stroke="#E8722A"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500}
        />
        <path
          d={`M0,24 ${Array.from({ length: waves }, (_, i) => {
            const x = i * waveWidth;
            return `C${x + waveWidth * 0.25},${i % 2 === 0 ? 36 : 12} ${x + waveWidth * 0.75},${i % 2 === 0 ? 12 : 36} ${x + waveWidth},24`;
          }).join(" ")}`}
          stroke="#e67f95"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500 + 150}
        />
        <g transform={`translate(${hookX + 15}, 24) scale(-1,1)`}>
          <line x1="-16" y1="0" x2="10" y2="0" stroke="#3D1F0B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M10,0 Q16,0 18,-4 Q19,-7 16,-8 Q13,-7 14,-4 Q15,0 10,0" stroke="#3D1F0B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

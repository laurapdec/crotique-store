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
  const waves = 8;
  const waveWidth = 1000 / waves;

  function wavePath(amplitude: number, phase: number) {
    return `M0,24 ${Array.from({ length: waves }, (_, i) => {
      const x = i * waveWidth;
      const flip = (i + phase) % 2 === 0;
      return `C${x + waveWidth * 0.25},${flip ? 24 - amplitude : 24 + amplitude} ${x + waveWidth * 0.75},${flip ? 24 + amplitude : 24 - amplitude} ${x + waveWidth},24`;
    }).join(" ")}`;
  }

  return (
    <div ref={ref} className="relative w-full h-10 sm:h-12 overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Green strand (top) */}
        <path
          d={wavePath(18, 0)}
          stroke="#008751"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500}
        />
        {/* White strand (middle) - outline for visibility */}
        <path
          d={wavePath(14, 1)}
          stroke="#3D1F0B"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500 + 80}
        />
        <path
          d={wavePath(14, 0.5)}
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500 + 80}
        />
        {/* Green strand (bottom, closer to edge) */}
        <path
          d={wavePath(10, 1)}
          stroke="#008751"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500 + 160}
        />
        {/* Crochet hook */}
        <g transform={`translate(${hookX + 15}, 24) scale(-1,1)`}>
          <line x1="-16" y1="0" x2="10" y2="0" stroke="#3D1F0B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M10,0 Q16,0 18,-4 Q19,-7 16,-8 Q13,-7 14,-4 Q15,0 10,0" stroke="#3D1F0B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

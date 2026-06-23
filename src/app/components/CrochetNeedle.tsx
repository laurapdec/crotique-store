"use client";

import { useEffect, useRef, useState } from "react";

export default function YarnDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function handleScroll() {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = Math.min(
        Math.max((viewH - rect.top) / (viewH + rect.height), 0),
        1
      );
      setProgress(p);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Hook stays within 0-1000 viewBox, matching the yarn path
  const hookX = progress * 1000;

  return (
    <div ref={ref} className="relative w-full h-10 sm:h-12 overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Orange yarn wave */}
        <path
          d={`M0,24 ${Array.from({ length: 20 }, (_, i) => {
            const x = i * 50;
            return `C${x + 12},${i % 2 === 0 ? 8 : 40} ${x + 38},${i % 2 === 0 ? 40 : 8} ${x + 50},24`;
          }).join(" ")}`}
          stroke="#E8722A"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500}
        />
        {/* Pink yarn wave */}
        <path
          d={`M0,24 ${Array.from({ length: 20 }, (_, i) => {
            const x = i * 50;
            return `C${x + 12},${i % 2 === 0 ? 36 : 12} ${x + 38},${i % 2 === 0 ? 12 : 36} ${x + 50},24`;
          }).join(" ")}`}
          stroke="#e67f95"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500 + 150}
        />
        {/* Crochet hook */}
        <g transform={`translate(${hookX}, 24) scale(-1,1)`}>
          <rect x="-18" y="-3" width="12" height="6" rx="2" fill="#E8722A" />
          <line x1="-6" y1="0" x2="10" y2="0" stroke="#3D1F0B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M10,0 Q16,0 18,-4 Q19,-7 16,-8 Q13,-7 14,-4 Q15,0 10,0" stroke="#3D1F0B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hookX = progress * 100;

  return (
    <div ref={ref} className="relative w-full h-12 overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={`M0,24 ${Array.from({ length: 20 }, (_, i) => {
            const x = i * 50;
            const cp1x = x + 12;
            const cp2x = x + 38;
            const y1 = i % 2 === 0 ? 8 : 40;
            const y2 = i % 2 === 0 ? 40 : 8;
            return `C${cp1x},${y1} ${cp2x},${y2} ${x + 50},24`;
          }).join(" ")}`}
          stroke="#E8722A"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500}
          className="transition-[stroke-dashoffset] duration-100"
        />
        <path
          d={`M0,24 ${Array.from({ length: 20 }, (_, i) => {
            const x = i * 50;
            const cp1x = x + 12;
            const cp2x = x + 38;
            const y1 = i % 2 === 0 ? 36 : 12;
            const y2 = i % 2 === 0 ? 12 : 36;
            return `C${cp1x},${y1} ${cp2x},${y2} ${x + 50},24`;
          }).join(" ")}`}
          stroke="#F4B8C1"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
          strokeDasharray="2500"
          strokeDashoffset={2500 - progress * 2500 + 200}
          className="transition-[stroke-dashoffset] duration-100"
        />
        <g
          transform={`translate(${hookX * 10}, 24)`}
          className="transition-transform duration-100"
        >
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#3D1F0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M12,0 Q18,-6 16,-10 Q14,-12 10,-10 Q8,-8 12,0" stroke="#3D1F0B" strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="-12" y="-3" width="10" height="6" rx="2" fill="#E8722A" />
        </g>
      </svg>
    </div>
  );
}

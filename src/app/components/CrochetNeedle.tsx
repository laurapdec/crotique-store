"use client";

import { useEffect, useRef, useState } from "react";

export default function YarnDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const greenRef1 = useRef<SVGPathElement>(null);
  const whiteRef = useRef<SVGPathElement>(null);
  const greenRef2 = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(2500);

  useEffect(() => {
    if (whiteRef.current) {
      setPathLength(whiteRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    function handleScroll() {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = Math.min(Math.max((viewH - rect.top) / (viewH + rect.height), 0), 1);
      setProgress(p);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dashOffset = pathLength - progress * pathLength;
  const drawn = Math.min(progress * pathLength, pathLength);

  const pts = 200;
  const freq = Math.PI * 8;
  const amp = 14;

  function buildPath(yFn: (t: number) => number) {
    const segs: string[] = [];
    for (let i = 0; i <= pts; i++) {
      const t = i / pts;
      const x = t * 1000;
      const y = yFn(t);
      segs.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return segs.join(" ");
  }

  // Green top: sin(x)
  const green1Path = buildPath((t) => 24 + Math.sin(t * freq) * amp);
  // Green bottom: sin(-x) = -sin(x)
  const green2Path = buildPath((t) => 24 - Math.sin(t * freq) * amp);
  // White: sin(2x) / 4 — double frequency, quarter amplitude
  const whitePath = buildPath((t) => 24 + Math.sin(t * freq * 2) * (amp / 4));

  function getNeedleTransform(ref: React.RefObject<SVGPathElement | null>) {
    if (!ref.current || progress <= 0.01) return null;
    const pt = ref.current.getPointAtLength(drawn);
    const pt2 = ref.current.getPointAtLength(Math.max(drawn - 1, 0));
    const angle = Math.atan2(pt.y - pt2.y, pt.x - pt2.x) * (180 / Math.PI);
    return `translate(${pt.x}, ${pt.y}) rotate(${angle + 180})`;
  }

  const transforms = [
    getNeedleTransform(greenRef1),
    getNeedleTransform(whiteRef),
    getNeedleTransform(greenRef2),
  ];

  return (
    <div ref={containerRef} className="relative w-full h-12 sm:h-14 overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Green top: sin(x) */}
        <path
          ref={greenRef1}
          d={green1Path}
          stroke="#008751"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
        />
        {/* White: sin(2x)/4 */}
        <path
          ref={whiteRef}
          d={whitePath}
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
        />
        {/* Green bottom: -sin(x) */}
        <path
          ref={greenRef2}
          d={green2Path}
          stroke="#008751"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
        />
        {/* Three needles */}
        {transforms.map((t, idx) =>
          t && (
            <g key={idx} transform={t}>
              <line x1="-18" y1="0" x2="0" y2="0" stroke="#3D1F0B" strokeWidth="2" strokeLinecap="round" />
              <path d="M0,0 Q4,0 6,-3 Q7,-5 5,-6 Q3,-5 3.5,-3 Q4,0 0,0" stroke="#3D1F0B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </g>
          )
        )}
      </svg>
    </div>
  );
}

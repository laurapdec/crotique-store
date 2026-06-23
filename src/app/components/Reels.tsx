"use client";

import { useEffect, useRef, useState } from "react";

export default function Reels({ videos }: { videos: string[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-28 bg-peach/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-orange">
            See It in Motion
          </h2>
          <p className="mt-3 text-base sm:text-lg text-foreground/80">
            Watch how our pieces move, flow, and come to life
          </p>
        </div>

        {/* Mobile: horizontal scroll. Desktop: 3-col grid */}
        <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0">
          {videos.map((src, i) => (
            <div
              key={src}
              className={`flex-shrink-0 w-[45vw] sm:w-auto snap-center transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-deep/5 border-2 border-orange/15">
                <video
                  src={src}
                  className="w-full h-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";

export default function Carousel({
  images,
  title,
  description,
}: {
  images: string[];
  title: string;
  description: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  function scrollTo(index: number) {
    const el = scrollRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement;
    if (child) {
      child.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      setCurrent(index);
    }
  }

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    setCurrent(closest);
  }

  return (
    <section className="py-16 sm:py-20" style={{ backgroundColor: "#cd7a02" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {title}
          </h2>
          <p className="mt-2 text-base sm:text-lg text-white/80">
            {description}
          </p>
        </div>

        <div className="relative">
          {/* Left arrow */}
          {current > 0 && (
            <button
              type="button"
              onClick={() => scrollTo(current - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center text-xl transition-colors"
              aria-label="Previous"
            >
              ‹
            </button>
          )}

          {/* Right arrow */}
          {current < images.length - 1 && (
            <button
              type="button"
              onClick={() => scrollTo(current + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center text-xl transition-colors"
              aria-label="Next"
            >
              ›
            </button>
          )}

          {/* Scrollable carousel */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-40 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 px-4"
          >
            {images.map((src, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[80vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] snap-center"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${title} ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current
                    ? "bg-white scale-110"
                    : "bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

export default function Reels({ videos }: { videos: string[] }) {
  const [feedOpen, setFeedOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  function openFeed(i: number) {
    setStartIndex(i);
    setFeedOpen(true);
  }

  return (
    <section className="py-16 sm:py-28 bg-peach/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-orange">
            See It in Motion
          </h2>
          <p className="mt-3 text-base sm:text-lg text-foreground/80">
            Tap to watch
          </p>
        </div>

        {/* Thumbnail row */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
          {videos.map((src, i) => (
            <div
              key={src}
              onClick={() => openFeed(i)}
              style={{ cursor: "pointer" }}
              className="flex-shrink-0 w-[45vw] sm:w-[30vw] md:w-[22vw] lg:w-[18vw] snap-center"
            >
              <video
                src={src}
                className="w-full aspect-[9/16] object-cover rounded-2xl"
                style={{ background: "#3D1F0B" }}
                loop
                muted
                autoPlay
                playsInline
                controls={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen vertical reels feed */}
      {feedOpen && (
        <ReelsFeed
          videos={videos}
          startIndex={startIndex}
          onClose={() => setFeedOpen(false)}
        />
      )}
    </section>
  );
}

function ReelsFeed({
  videos,
  startIndex,
  onClose,
}: {
  videos: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    // Scroll to the starting video
    const el = containerRef.current;
    if (el) {
      const target = el.children[startIndex] as HTMLElement;
      if (target) target.scrollIntoView();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [startIndex]);

  return (
    <div className="fixed inset-0 z-[100] bg-black">
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center bg-white/20 rounded-full text-white text-2xl z-30"
      >
        ×
      </button>

      {/* Vertical snap scroll feed */}
      <div
        ref={containerRef}
        className="h-[100dvh] overflow-y-scroll snap-y snap-mandatory"
        style={{ scrollSnapType: "y mandatory" }}
      >
        {videos.map((src) => (
          <ReelItem key={src} src={src} />
        ))}
      </div>
    </div>
  );
}

function ReelItem({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Auto play/pause based on visibility
  useEffect(() => {
    const el = wrapperRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
          setPaused(false);
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  return (
    <div
      ref={wrapperRef}
      onClick={togglePlay}
      style={{ cursor: "pointer", height: "100dvh", scrollSnapAlign: "start", scrollSnapStop: "always" }}
      className="relative w-screen flex items-center justify-center bg-black"
    >
      <video
        ref={videoRef}
        src={src}
        className="h-full max-w-full object-contain sm:w-auto"
        loop
        playsInline
        muted
        controls={false}
      />

      {/* Pause indicator */}
      {paused && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-20 h-20 bg-black/40 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

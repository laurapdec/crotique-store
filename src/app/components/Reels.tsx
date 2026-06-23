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
                loop muted autoPlay playsInline controls={false}
              />
            </div>
          ))}
        </div>
      </div>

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
  const [muted, setMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const el = containerRef.current;
    if (el) {
      const target = el.children[startIndex] as HTMLElement;
      if (target) target.scrollIntoView();
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const el = containerRef.current;
        if (el) el.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const el = containerRef.current;
        if (el) el.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
      }
      if (e.key === " ") {
        e.preventDefault();
        const playing = videoRefs.current.find(
          (v) => v && !v.paused
        );
        if (playing) {
          playing.pause();
        } else {
          const visible = videoRefs.current.find((v) => {
            if (!v) return false;
            const rect = v.getBoundingClientRect();
            return rect.top >= 0 && rect.top < window.innerHeight * 0.5;
          });
          if (visible) visible.play().catch(() => {});
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [startIndex, onClose]);

  return (
    <div className="fixed inset-0 z-[100] bg-black">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center bg-white/20 rounded-full text-white text-2xl z-30"
      >
        ×
      </button>

      {/* Mute toggle - shared across all videos */}
      <button
        type="button"
        onClick={() => setMuted(!muted)}
        style={{
          position: "absolute", top: 16, left: 16,
          width: 44, height: 44, borderRadius: "50%", border: "none",
          background: "rgba(255,255,255,0.2)", color: "white",
          cursor: "pointer", zIndex: 30,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        {muted ? (
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707A1 1 0 0112 5.586v12.828a1 1 0 01-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        ) : (
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707A1 1 0 0112 5.586v12.828a1 1 0 01-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728" />
          </svg>
        )}
      </button>

      <div
        ref={containerRef}
        className="h-[100dvh] overflow-y-scroll snap-y snap-mandatory"
        style={{ scrollSnapType: "y mandatory" }}
      >
        {videos.map((src, i) => (
          <ReelItem
            key={src}
            src={src}
            muted={muted}
            ref={(el) => { videoRefs.current[i] = el; }}
          />
        ))}
      </div>
    </div>
  );
}

import { forwardRef } from "react";

const ReelItem = forwardRef<HTMLVideoElement, { src: string; muted: boolean }>(
  function ReelItem({ src, muted }, ref) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);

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

    // Merge refs
    function setRefs(el: HTMLVideoElement | null) {
      videoRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLVideoElement | null>).current = el;
    }

    return (
      <div
        ref={wrapperRef}
        onClick={togglePlay}
        style={{ cursor: "pointer", height: "100dvh", scrollSnapAlign: "start", scrollSnapStop: "always" }}
        className="relative w-screen flex items-center justify-center bg-black"
      >
        <video
          ref={setRefs}
          src={src}
          className="h-full max-w-full object-contain sm:w-auto"
          loop playsInline muted={muted} controls={false}
        />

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
);

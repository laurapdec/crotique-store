"use client";

import { useState } from "react";

export default function ProductImages({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [current, setCurrent] = useState(0);

  return (
    <div>
      {/* Main image */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cream">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[current]}
          alt={name}
          className="w-full h-full object-cover"
        />

        {images.length > 1 && (
          <>
            {current > 0 && (
              <button
                onClick={() => setCurrent(current - 1)}
                style={{
                  position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                  width: 40, height: 40, borderRadius: "50%", border: "none",
                  background: "rgba(0,0,0,0.4)", color: "white", fontSize: 20,
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                ‹
              </button>
            )}
            {current < images.length - 1 && (
              <button
                onClick={() => setCurrent(current + 1)}
                style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  width: 40, height: 40, borderRadius: "50%", border: "none",
                  background: "rgba(0,0,0,0.4)", color: "white", fontSize: 20,
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                ›
              </button>
            )}

            {/* Dots */}
            <div style={{
              position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)",
              display: "flex", gap: 6,
            }}>
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: i === current ? 24 : 8, height: 8,
                    borderRadius: 4, border: "none",
                    background: i === current ? "white" : "rgba(255,255,255,0.5)",
                    cursor: "pointer", transition: "all 0.2s",
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 mt-3">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`aspect-square rounded-lg overflow-hidden flex-1 ${
                i === current ? "ring-2 ring-orange" : "opacity-60"
              }`}
              style={{ border: "none", padding: 0, cursor: "pointer" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${name} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

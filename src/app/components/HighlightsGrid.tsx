"use client";

import { LightboxGrid } from "./Lightbox";

export default function HighlightsGrid({ images }: { images: string[] }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-1 sm:gap-2">
      <LightboxGrid images={images} alt="Crotique Store piece" />
    </div>
  );
}

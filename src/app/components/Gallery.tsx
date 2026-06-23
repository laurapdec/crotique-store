"use client";

import { LightboxGrid } from "./Lightbox";

type Collection = {
  title: string;
  description: string;
  images: string[];
};

export default function Gallery({
  collections,
}: {
  collections: Collection[];
}) {
  return (
    <section id="catalog" className="py-16 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-orange">
            All Collections
          </h2>
          <p className="mt-3 text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto">
            Each piece is handcrafted with care, blending traditional African
            patterns with modern crochet artistry.
          </p>
        </div>

        <div className="space-y-14">
          {collections.map((collection) => (
            <div key={collection.title}>
              <div className="mb-3">
                <h3 className="text-xl sm:text-2xl font-bold text-deep">
                  {collection.title}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-foreground/80">
                  {collection.description}
                </p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-1 sm:gap-2">
                <LightboxGrid
                  images={collection.images}
                  alt={collection.title}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://instagram.com/ibkcrotiquestoreng"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-deep text-cream px-8 py-4 rounded-full text-lg font-medium hover:bg-burnt transition-colors"
          >
            <span>See More on Instagram</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

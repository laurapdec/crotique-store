"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "../data/products";
import { formatPrice, WHATSAPP_NUMBER } from "../data/products";
import { useCurrency } from "./CurrencyToggle";

export default function ShopGrid({
  products,
  categories,
}: {
  products: Product[];
  categories: string[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const { currency } = useCurrency();

  const filtered = active
    ? products.filter((p) => p.category === active)
    : products;

  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-8">
          <button
            onClick={() => setActive(null)}
            style={{ cursor: "pointer" }}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all border ${
              active === null
                ? "bg-deep text-cream border-deep"
                : "bg-transparent text-foreground/70 border-foreground/20 hover:border-orange"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{ cursor: "pointer" }}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                active === cat
                  ? "bg-deep text-cream border-deep"
                  : "bg-transparent text-foreground/70 border-foreground/20 hover:border-orange"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => {
            const waMessage = encodeURIComponent(
              `Hi Crotique Store! I'd like to order the *${product.name}*`
            );
            const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;
            const igMessage = encodeURIComponent(
              `Hey, I'm interested in the ${product.name}`
            );
            const igLink = `https://ig.me/m/crotiqueng?text=${igMessage}`;

            return (
              <div key={product.slug}>
                <Link href={`/product/${product.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-cream">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-3">
                    <h3 className="font-medium text-deep group-hover:text-orange transition-colors text-sm sm:text-base">
                      {product.name}
                    </h3>
                    <p className="text-orange font-semibold text-sm mt-0.5">
                      {formatPrice(product.priceNGN, currency)}
                    </p>
                  </div>
                </Link>
                <div className="mt-2 flex rounded-full overflow-hidden">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#25D366] text-white px-3 py-2 text-xs font-medium hover:bg-[#1da851] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp
                  </a>
                  <a
                    href={igLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white px-3 py-2 text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63z" clipRule="evenodd" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

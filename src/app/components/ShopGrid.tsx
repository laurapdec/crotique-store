"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "../data/products";
import { formatPrice, WHATSAPP_NUMBER } from "../data/products";
import { useCurrency } from "./CurrencyToggle";
import InstagramShareModal from "./InstagramShareModal";

export default function ShopGrid({
  products,
  categories,
}: {
  products: Product[];
  categories: string[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const [sort, setSort] = useState<string>("latest");
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeInstagramModal, setActiveInstagramModal] = useState<string | null>(null);
  const { currency } = useCurrency();

  const filtered = active
    ? products.filter((p) => p.category === active)
    : products;

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "latest") return a.order - b.order;
    if (sort === "price-low") return a.priceNGN - b.priceNGN;
    if (sort === "price-high") return b.priceNGN - a.priceNGN;
    if (sort === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const selectedInstagramProduct = sorted.find(
    (item) => item.slug === activeInstagramModal
  );
  const instagramShareText = selectedInstagramProduct
    ? `Hi Crotique Store! I'd like to order the *${selectedInstagramProduct.name}*\nhttps://crotique-store.vercel.app/product/${selectedInstagramProduct.slug}`
    : "";
  const instagramShareLink = selectedInstagramProduct
    ? `https://ig.me/m/crotiqueng?text=${encodeURIComponent(instagramShareText)}`
    : "";

  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-foreground/60">
            {sorted.length} {sorted.length === 1 ? "product" : "products"}
          </p>
          <div className="relative">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              style={{ cursor: "pointer" }}
              className="inline-flex items-center gap-2 px-4 py-2 border border-foreground/20 rounded-lg text-sm font-medium text-foreground/80 hover:border-orange transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filter & Sort
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-background border border-foreground/10 rounded-xl shadow-xl z-50 p-4">
                {/* Sort */}
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">Sort by</p>
                <div className="flex flex-col gap-1 mb-4">
                  {[
                    { value: "latest", label: "Latest" },
                    { value: "price-low", label: "Price: Low to High" },
                    { value: "price-high", label: "Price: High to Low" },
                    { value: "name", label: "Name: A-Z" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setSort(opt.value); }}
                      style={{ cursor: "pointer" }}
                      className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        sort === opt.value
                          ? "bg-orange/10 text-orange font-medium"
                          : "text-foreground/70 hover:bg-foreground/5"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Category filter */}
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">Category</p>
                <div className="flex flex-col gap-1 mb-4">
                  <button
                    onClick={() => { setActive(null); }}
                    style={{ cursor: "pointer" }}
                    className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      active === null
                        ? "bg-orange/10 text-orange font-medium"
                        : "text-foreground/70 hover:bg-foreground/5"
                    }`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setActive(cat); }}
                      style={{ cursor: "pointer" }}
                      className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        active === cat
                          ? "bg-orange/10 text-orange font-medium"
                          : "text-foreground/70 hover:bg-foreground/5"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setFilterOpen(false)}
                  style={{ cursor: "pointer" }}
                  className="w-full bg-deep text-cream py-2 rounded-lg text-sm font-medium hover:bg-burnt transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {sorted.map((product) => {
            const productUrl = `https://crotique-store.vercel.app/product/${product.slug}`;
            const priceInUsd = formatPrice(product.priceNGN, "USD");
            const waMessage = encodeURIComponent(
            `Hi Crotique Store! I'd like to order the *${product.name}*\n${productUrl}`
            );
            const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;
            const igMessage = encodeURIComponent(
              `Hi Crotique Store! I'd like to order the ${product.name}\n${productUrl}`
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
                    <p className="text-naija font-semibold text-sm mt-0.5">
                      {formatPrice(product.priceNGN, currency)}
                    </p>
                  </div>
                </Link>

                {/* Order Now */}
                <div className="mt-3">
                  <p className="text-xs font-bold text-deep uppercase tracking-wider mb-1.5 text-center">Order Now</p>
                  <div className="flex rounded-full overflow-hidden h-9">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center bg-[#25D366] text-white hover:bg-[#1da851] transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </a>
                    <div className="w-0.5" style={{ background: "linear-gradient(to bottom, #25D366, #E1306C)" }} />
                    <button
                      type="button"
                      onClick={() => setActiveInstagramModal(product.slug)}
                      className="flex-1 inline-flex items-center justify-center bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white hover:opacity-90 transition-opacity"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeInstagramModal && (
        <InstagramShareModal
          open={Boolean(activeInstagramModal)}
          message={instagramShareText}
          instagramLink={instagramShareLink}
          onClose={() => setActiveInstagramModal(null)}
        />
      )}
    </section>
  );
}

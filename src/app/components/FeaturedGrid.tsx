"use client";

import Link from "next/link";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import { useCurrency } from "./CurrencyToggle";

export default function FeaturedGrid({ products }: { products: Product[] }) {
  const { currency } = useCurrency();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <Link
          key={product.slug}
          href={`/product/${product.slug}`}
          className="group"
        >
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
      ))}
    </div>
  );
}

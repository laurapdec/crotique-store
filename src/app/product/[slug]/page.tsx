import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import ProductImages from "../../components/ProductImages";
import ProductDetails from "../../components/ProductDetails";
import { PRODUCTS, formatPrice } from "../../data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product) return { title: "Product Not Found" };
    const imageUrl = `https://crotique-store.vercel.app${product.images[0]}`;
    const priceInUsd = formatPrice(product.priceNGN, "USD");
    const previewDescription = `Price in USD: ${priceInUsd}\n${product.description}`;

    return {
      title: `${product.name} | Crotique Store`,
      description: previewDescription,
      openGraph: {
        title: `${product.name} | Crotique Store`,
        description: previewDescription,
        images: [{ url: imageUrl, width: 800, height: 1000, alt: product.name }],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: product.name,
        description: previewDescription,
        images: [imageUrl],
      },
    };
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const idx = PRODUCTS.indexOf(product);
  const prevProduct = idx > 0 ? PRODUCTS[idx - 1] : null;
  const nextProduct = idx < PRODUCTS.length - 1 ? PRODUCTS[idx + 1] : null;

  return (
    <div className="flex flex-col flex-1">
      <Nav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-sm text-foreground/60 mb-6">
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/collections" className="hover:text-orange">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground/85">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <ProductImages images={product.images} name={product.name} />
          <ProductDetails product={product} />
        </div>

        <div className="flex justify-between items-center mt-16 pt-8 border-t border-foreground/10">
          {prevProduct ? (
            <Link
              href={`/product/${prevProduct.slug}`}
              className="text-sm text-foreground/60 hover:text-orange transition-colors"
            >
              ← {prevProduct.name}
            </Link>
          ) : <div />}
          {nextProduct ? (
            <Link
              href={`/product/${nextProduct.slug}`}
              className="text-sm text-foreground/60 hover:text-orange transition-colors"
            >
              {nextProduct.name} →
            </Link>
          ) : <div />}
        </div>
      </div>

      <Footer />
    </div>
  );
}

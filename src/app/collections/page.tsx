import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Reels from "../components/Reels";
import YarnDivider from "../components/CrochetNeedle";
import Carousel from "../components/Carousel";
import { HEY_LAUGH } from "../data/products";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ShopGrid from "../components/ShopGrid";

export const metadata = {
  title: "Shop | Crotique Store",
  description:
    "Browse all Crotique Store products. Handcrafted Afrocentric crochet wears, bags, and accessories.",
};

export default function CollectionsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Nav />

      {/* Page header */}
      <section className="bg-orange text-cream py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold">Shop</h1>
          <p className="mt-4 text-lg text-cream/70 max-w-2xl mx-auto">
            Every piece is handcrafted and made to order
          </p>
        </div>
      </section>

      <ShopGrid products={PRODUCTS} categories={CATEGORIES} />

      <YarnDivider />

      <Carousel
        images={HEY_LAUGH.images}
        title={HEY_LAUGH.title}
        description={HEY_LAUGH.description}
      />

      <YarnDivider />

      <Reels videos={[
        "/p_DQ3fdo3gEVP_(0).mp4",
        "/p_DQtTOVAgFdu_(0).mp4",
        "/p_DSE5snZCArf_(0).mp4",
        "/p_DZDF_SQIXyN_(0).mp4",
      ]} />

      {/* Nigerian flag stripe */}
      <div className="flex h-3">
        <div className="flex-1 bg-naija" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-naija" />
      </div>

      <Footer />
    </div>
  );
}

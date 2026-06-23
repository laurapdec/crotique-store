import Nav from "../components/Nav";
import Gallery from "../components/Gallery";
import Reels from "../components/Reels";
import YarnDivider from "../components/CrochetNeedle";
import Carousel from "../components/Carousel";
import Footer from "../components/Footer";
import { COLLECTIONS, HEY_LAUGH, VIDEOS } from "../data/collections";

export const metadata = {
  title: "Collections | Crotique Store",
  description:
    "Browse all Crotique Store collections. Handcrafted Afrocentric crochet wears, bags, and accessories.",
};

export default function CollectionsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Nav />

      {/* Page header */}
      <section className="bg-orange text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold">All Collections</h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Every piece we&apos;ve created. Browse by collection or see
            everything at once
          </p>
        </div>
      </section>

      <Carousel
        images={HEY_LAUGH.images}
        title={HEY_LAUGH.title}
        description={HEY_LAUGH.description}
      />

      <Gallery collections={COLLECTIONS} />

      <YarnDivider />

      <div id="reels">
        <Reels videos={VIDEOS} />
      </div>

      <Footer />
    </div>
  );
}


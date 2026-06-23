import Link from "next/link";
import Gallery from "../components/Gallery";
import Reels from "../components/Reels";
import YarnDivider from "../components/CrochetNeedle";
import Carousel from "../components/Carousel";
import { COLLECTIONS, HEY_LAUGH, VIDEOS } from "../data/collections";

export const metadata = {
  title: "Collections | Crotique Store",
  description:
    "Browse all Crotique Store collections. Handcrafted Afrocentric crochet wears, bags, and accessories.",
};

export default function CollectionsPage() {
  return (
    <div className="flex flex-col flex-1">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-orange/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🧶</span>
              <span className="text-xl font-bold text-orange tracking-tight">
                Crotique Store
              </span>
            </Link>
            <div className="hidden sm:flex items-center gap-8 text-sm font-medium text-foreground/85">
              <Link href="/" className="hover:text-orange transition-colors">
                Home
              </Link>
              <a href="#catalog" className="hover:text-orange transition-colors">
                Catalog
              </a>
              <a href="#reels" className="hover:text-orange transition-colors">
                Reels
              </a>
              <a
                href="https://www.instagram.com/crotiqueng/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange text-white px-4 py-2 rounded-full hover:bg-burnt transition-colors"
              >
                Shop Now
              </a>
            </div>
            <div className="flex sm:hidden items-center gap-3">
              <Link
                href="/"
                className="text-sm font-medium text-foreground/80"
              >
                Home
              </Link>
              <a
                href="https://www.instagram.com/crotiqueng/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-burnt transition-colors"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </nav>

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

      {/* Footer */}
      <footer className="bg-deep text-cream py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🧶</span>
              <span className="text-xl font-bold">Crotique Store</span>
            </Link>
            <div className="flex items-center gap-6 text-sm text-cream/60">
              <Link href="/" className="hover:text-orange transition-colors">
                Home
              </Link>
              <a href="#catalog" className="hover:text-orange transition-colors">
                Catalog
              </a>
              <a href="#reels" className="hover:text-orange transition-colors">
                Reels
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/ibkcrotiquestoreng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-orange transition-colors"
                aria-label="Instagram @ibkcrotiquestoreng"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.instagram.com/crotiqueng/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-orange transition-colors"
                aria-label="Shop @crotiqueng"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-cream/10 text-center text-sm text-cream/40">
            <p>
              &copy; {new Date().getFullYear()} Crotique Store. All rights
              reserved.
            </p>
            <p className="mt-1">Handcrafted with love in Nigeria 🇳🇬🧶</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

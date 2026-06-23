import Image from "next/image";
import Link from "next/link";
import YarnDivider from "./components/CrochetNeedle";
import Reels from "./components/Reels";
import HighlightsGrid from "./components/HighlightsGrid";
import Carousel from "./components/Carousel";
import { HIGHLIGHTS, HEY_LAUGH, VIDEOS } from "./data/collections";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-orange/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🧶</span>
              <span className="text-xl font-bold text-orange tracking-tight">
                Crotique Store
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-8 text-sm font-medium text-foreground/85">
              <Link
                href="/collections"
                className="hover:text-orange transition-colors"
              >
                Collections
              </Link>
              <a
                href="#how-it-works"
                className="hover:text-orange transition-colors"
              >
                How It Works
              </a>
              <a href="#about" className="hover:text-orange transition-colors">
                About
              </a>
              <a
                href="https://www.instagram.com/crotiqueng/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange text-deep px-4 py-2 rounded-full hover:bg-burnt hover:text-cream transition-colors"
              >
                Shop Now
              </a>
            </div>
            <div className="flex sm:hidden items-center gap-3">
              <Link
                href="/collections"
                className="text-sm font-medium text-foreground/80"
              >
                Collections
              </Link>
              <a
                href="https://www.instagram.com/crotiqueng/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange text-deep px-4 py-2 rounded-full text-sm font-medium hover:bg-burnt hover:text-cream transition-colors"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-pattern relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange/10 text-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <span>🇳🇬</span>
                <span>From Nigeria to the World</span>
                <span>🌍</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-deep leading-tight tracking-tight">
                Take the
                <br />
                <span className="text-orange">Art</span> Wherever
                <br />
                <span className="text-pink">You Go</span>
              </h1>
              <p className="mt-6 text-lg text-foreground/85 max-w-xl leading-relaxed">
                Handcrafted crochet wears, bags &amp; accessories celebrating
                African heritage. Every piece made uniquely for you, with love
                and intention.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium">
                <span className="bg-peach/60 text-orange px-3 py-1 rounded-full">
                  Crochet Wears
                </span>
                <span className="bg-pink/20 text-pink px-3 py-1 rounded-full">
                  Crochet Bags
                </span>
                <span className="bg-orange/15 text-orange px-3 py-1 rounded-full">
                  Custom Orders
                </span>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/collections"
                  className="inline-flex items-center justify-center bg-deep text-cream px-8 py-4 rounded-full text-lg font-medium hover:bg-burnt transition-colors"
                >
                  Browse Collections
                </Link>
                <a
                  href="https://www.instagram.com/crotiqueng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border-2 border-pink text-pink px-8 py-4 rounded-full text-lg font-medium hover:bg-pink hover:text-white transition-colors"
                >
                  DM to Order
                </a>
              </div>
            </div>
            {/* Hero image grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="/p_C7OOo6rt-7p_(0).jpg"
                    alt="Orange fringe crochet dress"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="/p_DDjjAOGuqjj(0).jpg"
                    alt="Color block crochet sweater"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="/p_DQmj8jAjKki(0).jpg"
                    alt="Brown crochet set with orange trim"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="/p_DAB9HcRRO9K(0).jpg"
                    alt="Sunset ombré crochet dress"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <YarnDivider />

      {/* Highlights Strip */}
      <section className="bg-deep text-cream py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl mb-1">✨</div>
              <div className="font-semibold">Made to Order</div>
              <div className="text-sm text-cream/70">Just for you</div>
            </div>
            <div>
              <div className="text-2xl mb-1">🕐</div>
              <div className="font-semibold">10-30 Days</div>
              <div className="text-sm text-cream/70">Creation time</div>
            </div>
            <div>
              <div className="text-2xl mb-1">🌍</div>
              <div className="font-semibold">Ships Worldwide</div>
              <div className="text-sm text-cream/70">Nigeria to the world</div>
            </div>
            <div>
              <div className="text-2xl mb-1">💬</div>
              <div className="font-semibold">Order via DM</div>
              <div className="text-sm text-cream/70">@crotiqueng</div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Highlights */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-orange">
              Highlights
            </h2>
            <p className="mt-3 text-base sm:text-lg text-foreground/80">
              A curated look at some of our favourite pieces
            </p>
          </div>
          <HighlightsGrid images={HIGHLIGHTS} />
          <div className="text-center mt-10">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-deep text-cream px-8 py-4 rounded-full text-lg font-medium hover:bg-burnt transition-colors"
            >
              <span>View All Collections</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Hey Laugh Carousel */}
      <Carousel
        images={HEY_LAUGH.images}
        title={HEY_LAUGH.title}
        description={HEY_LAUGH.description}
      />

      <YarnDivider />

      {/* Reels */}
      <Reels videos={VIDEOS} />

      <YarnDivider />

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-peach/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-orange">
              How to Order
            </h2>
            <p className="mt-4 text-lg text-foreground/80">
              Getting your custom piece is easy
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <StepCard
              step="1"
              title="Browse"
              description="Explore our catalog here or on Instagram @ibkcrotiquestoreng"
            />
            <StepCard
              step="2"
              title="Send a DM"
              description="Message the shop @crotiqueng with what you'd like"
            />
            <StepCard
              step="3"
              title="We Create"
              description="Your piece is handcrafted with love in 10-30 days"
            />
            <StepCard
              step="4"
              title="Delivered"
              description="Shipped from Nigeria to anywhere in the world"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-orange">
              About Crotique Store
            </h2>
            <p className="mt-6 text-lg text-foreground/85 leading-relaxed">
              Crotique Store is more than a brand. It&apos;s wearable art you
              can take wherever you go. We create handcrafted crochet wears,
              bags, and accessories that honor African heritage while embracing
              modern fashion.
            </p>
            <p className="mt-4 text-lg text-foreground/85 leading-relaxed">
              Based in Nigeria 🇳🇬 and shipping worldwide, every item is made
              with intention, care, and a deep love for the craft. Fashion
              should tell a story. Your story, our heritage, one stitch at a
              time.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="https://instagram.com/ibkcrotiquestoreng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-orange hover:text-burnt transition-colors text-lg font-medium"
              >
                <InstagramIcon />
                <span>ibkcrotiquestoreng</span>
              </a>
              <a
                href="https://www.instagram.com/crotiqueng/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-pink hover:text-warm transition-colors text-lg font-medium"
              >
                <InstagramIcon />
                <span>crotiqueng</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-deep text-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to Wear Something{" "}
            <span className="text-pink">Unique</span>?
          </h2>
          <p className="mt-4 text-lg text-cream/80 max-w-xl mx-auto">
            Every Crotique piece is wearable art made just for you. Send us a
            DM and let&apos;s create something beautiful together.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.instagram.com/crotiqueng/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-pink text-deep px-8 py-4 rounded-full text-lg font-medium hover:bg-pink/80 transition-colors"
            >
              Shop @crotiqueng
            </a>
            <a
              href="https://wa.me/?text=Hi%20Crotique%20Store!%20I%27d%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-cream/40 text-cream px-8 py-4 rounded-full text-lg font-medium hover:bg-cream/10 transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep text-cream py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🧶</span>
              <span className="text-xl font-bold">Crotique Store</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-cream/60">
              <Link
                href="/collections"
                className="hover:text-orange transition-colors"
              >
                Collections
              </Link>
              <a
                href="#how-it-works"
                className="hover:text-orange transition-colors"
              >
                How It Works
              </a>
              <a href="#about" className="hover:text-orange transition-colors">
                About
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

function StepCard({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-deep text-cream rounded-full flex items-center justify-center text-lg sm:text-xl font-bold mx-auto">
        {step}
      </div>
      <h3 className="mt-3 text-base sm:text-lg font-bold text-deep">
        {title}
      </h3>
      <p className="mt-1 text-sm sm:text-base text-foreground/80">
        {description}
      </p>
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

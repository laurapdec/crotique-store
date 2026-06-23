"use client";

import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-orange/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🧶</span>
            <span className="text-xl font-bold text-orange tracking-tight">
              Crotique Store
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-8 text-sm font-medium text-foreground/85">
            <Link href="/" className="hover:text-orange transition-colors">
              Home
            </Link>
            <Link
              href="/collections"
              className="hover:text-orange transition-colors"
            >
              Collections
            </Link>
            <a href="/#about" className="hover:text-orange transition-colors">
              About Us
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

          {/* Mobile: Shop Now + hamburger */}
          <div className="flex sm:hidden items-center gap-3">
            <a
              href="https://www.instagram.com/crotiqueng/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange text-deep px-4 py-2 rounded-full text-sm font-medium hover:bg-burnt hover:text-cream transition-colors"
            >
              Shop Now
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              aria-label="Menu"
            >
              <span
                className={`block w-5 h-0.5 bg-foreground transition-transform ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-foreground transition-opacity ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-foreground transition-transform ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden border-t border-orange/10 bg-background/95 backdrop-blur-md">
          <div className="flex flex-col px-4 py-4 gap-4 text-base font-medium text-foreground/85">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange transition-colors"
            >
              Home
            </Link>
            <Link
              href="/collections"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange transition-colors"
            >
              Collections
            </Link>
            <a
              href="/#about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange transition-colors"
            >
              About Us
            </a>
            <a
              href="https://instagram.com/ibkcrotiquestoreng"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange hover:text-burnt transition-colors"
            >
              @ibkcrotiquestoreng
            </a>
            <a
              href="https://www.instagram.com/crotiqueng/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink hover:text-warm transition-colors"
            >
              @crotiqueng
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

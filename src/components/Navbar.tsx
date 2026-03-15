"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/memory-log", label: "Memory Log" },
  { href: "/studio", label: "Aroma Studio" },
  { href: "/collections", label: "Discovery" },
  { href: "/library", label: "The Library" },
  { href: "/my-collection", label: "My Collection" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverDark = !scrolled;
  const brandColor = isOverDark ? "text-cream" : "text-forest";
  const navColor = isOverDark ? "text-cream/80 hover:text-cream" : "text-earth/60 hover:text-forest";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-sm shadow-sm"
          : "bg-black/40 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 pt-6 pb-4 lg:px-12">
        {/* Brand Name — centered on top */}
        <div className="flex items-center justify-between md:justify-center">
          <Link
            href="/"
            className={`font-serif text-3xl tracking-[0.25em] transition-colors md:text-4xl ${brandColor}`}
          >
            MNEMOSYNE
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden ${isOverDark ? "text-cream" : "text-earth"}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Tabs — centered below brand name */}
        <div className="mt-4 hidden items-center justify-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href === "/" && pathname === "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                  isActive
                    ? isOverDark
                      ? "text-cream font-medium underline decoration-cream/60 underline-offset-4"
                      : "text-forest font-medium underline decoration-forest/60 underline-offset-4"
                    : navColor
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-mist bg-cream px-6 py-8 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/" && pathname === "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm uppercase tracking-[0.18em] transition-colors ${
                    isActive ? "text-forest font-medium underline decoration-forest/60 underline-offset-4" : "text-earth/60 hover:text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

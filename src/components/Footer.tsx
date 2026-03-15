"use client";

import Link from "next/link";

const footerLinks = {
  Explore: [
    { href: "/memory-log", label: "Memory Log" },
    { href: "/studio", label: "Aroma Studio" },
    { href: "/collections", label: "Discovery" },
    { href: "/library", label: "The Library" },
    { href: "/my-collection", label: "My Collection" },
  ],
  "About MNEMOSYNE": [
    { href: "/about", label: "Who We Are" },
    { href: "/ritual", label: "The Ritual" },
    { href: "/about#sustainability", label: "Sustainability" },
    { href: "/about#craftsmanship", label: "Sourcing & Ethics" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-mist bg-pebble text-cream/80">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <h2 className="font-serif text-2xl tracking-[0.2em] text-cream">
              MNEMOSYNE
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Fragrance as a wellness tool, rooted in neuroscience and ancient
              wisdom. Every scent tells a story. Every ritual has a purpose.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-cream/40">
                {title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/60 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 border-t border-cream/10 pt-10">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-serif text-lg text-cream">
                Join the journey
              </h3>
              <p className="mt-1 text-sm text-cream/50">
                Be the first to experience new collections and wellness rituals.
              </p>
            </div>
            <form className="flex w-full max-w-sm gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 border-b border-cream/20 bg-transparent px-1 py-2 text-sm text-cream placeholder:text-cream/30 focus:border-cream/50 focus:outline-none"
              />
              <button
                type="submit"
                className="text-xs uppercase tracking-[0.15em] text-cream/60 transition-colors hover:text-cream"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 text-xs text-cream/30">
          &copy; {new Date().getFullYear()} Mnemosyne. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

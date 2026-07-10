"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur border-b border-white/10">
      <nav className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between" aria-label="Main navigation">
        <Link href="#home" className="flex items-center gap-3">
          <Image
            src="/assets/logo.png"
            alt={`${SITE.name} logo — black, red and silver crest`}
            width={44}
            height={44}
            className="rounded"
            priority
          />
          <span className="font-heading text-lg sm:text-xl font-semibold uppercase tracking-wider">
            Watchman <span className="text-blood">Protection</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-silver hover:text-white transition-colors font-medium tracking-wide"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#quote"
            className="bg-blood hover:bg-blood-dark transition-colors text-white font-heading uppercase tracking-wider text-sm px-5 py-2.5 rounded"
          >
            Get a Quote
          </a>
        </div>

        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
            {open ? (
              <path d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7l1.4-1.4 6.3 6.3 6.3-6.3z" />
            ) : (
              <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-ink px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-silver hover:text-white border-b border-white/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-4 block text-center bg-blood hover:bg-blood-dark text-white font-heading uppercase tracking-wider px-5 py-3 rounded"
          >
            Get a Quote
          </a>
        </div>
      )}
    </header>
  );
}

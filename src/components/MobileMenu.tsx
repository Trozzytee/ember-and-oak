
"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Reservations", href: "#reservations" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-[#c47c50] hover:text-[#d49468]"
      >
        {isOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute right-0 top-14 z-50 w-72 border border-white/10 bg-[#171512] p-6 shadow-2xl"
        >
          <div className="mb-6 text-[9px] uppercase tracking-[.25em] text-[#c47c50]">
            Explore Ember & Oak
          </div>

          <nav className="flex flex-col">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-5 font-editorial text-xl text-[#f2eadf] transition hover:text-[#d49468]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#c47c50]">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <a
            href="#reservations"
            onClick={() => setIsOpen(false)}
            className="copper-button mt-6 w-full"
          >
            Reserve a table <ArrowUpRight size={14} />
          </a>

          <p className="mt-5 text-[9px] tracking-[.15em] text-[#80776b]">
            CONTEMPORARY FIRE-LED DINING
          </p>
        </div>
      )}
    </div>
  );
}

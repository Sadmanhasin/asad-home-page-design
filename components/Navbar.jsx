"use client";

import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Sectors", href: "/#sectors" },
  { label: "Activities", href: "/activities" },
  { label: "Announcements", href: "/#announcements" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 w-full max-w-container-max mx-auto">
        <a href="/" className="flex items-center gap-3 shrink-0 hover:opacity-90 transition-opacity duration-200">
          <img src="/logo-asad.png" alt="ASAD logo" className="h-10 w-auto" />
          <span className="leading-none">
            <span className="block font-headline-md text-[15px] font-bold text-primary">Amar Somoy</span>
            <span className="block font-headline-md text-[15px] font-bold text-primary">Amar Desh</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-gutter font-label-caps text-label-caps">
          {links.map((link) => (
            <a
              key={link.label}
              className="text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-2 py-1 rounded-DEFAULT duration-200"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 md:gap-0">
          <button className="bg-primary text-on-primary font-label-caps text-[11px] md:text-label-caps px-3 py-2 md:px-6 md:py-3 rounded-DEFAULT hover:bg-primary-container transition-all duration-200 hover:scale-[1.02] shadow-sm">
            Become a Volunteer
          </button>
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 text-primary shrink-0"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-[26px]">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
      <div
        className="md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out"
        style={{ maxHeight: menuOpen ? "320px" : "0px", opacity: menuOpen ? 1 : 0 }}
      >
        <div className="flex flex-col gap-1 px-margin-mobile pb-4 pt-2 font-label-caps text-label-caps border-t border-outline-variant/20">
          {links.map((link) => (
            <a
              key={link.label}
              className="text-on-surface-variant hover:text-primary hover:bg-surface-container-low px-3 py-3 rounded-DEFAULT transition-colors duration-200"
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

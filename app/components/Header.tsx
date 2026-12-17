"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Parcours", href: "#experience" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Veille", href: "#veille" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1A0B2E]/90 backdrop-blur-md border-b border-purple-500/20 shadow-lg shadow-purple-950/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="#accueil"
          className="text-lg font-bold tracking-wide text-white group flex items-center gap-2"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-violet-700 text-sm font-extrabold shadow-md shadow-purple-600/40 group-hover:scale-105 transition-transform">
            E
          </span>
          <span>
            Ethan <span className="text-purple-400">MF</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-gray-300">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-purple-400 transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-purple-400 after:transition-all hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-200 hover:text-purple-400 p-2"
          aria-label="Ouvrir le menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#1A0B2E]/95 backdrop-blur-lg border-b border-purple-800/40 px-6 py-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-200 hover:text-purple-400 py-1 text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

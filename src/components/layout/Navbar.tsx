"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/for-advertisers", label: "Advertisers" },
    { href: "/for-owners", label: "Owners" },
    { href: "/billboards", label: "Billboards" },
    { href: "/about", label: "About" },
  ];

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;
  
  const headerClasses = isTransparent
    ? "bg-transparent text-ink"
    : "bg-white shadow-sm text-ink";

  const linkClasses = "text-ink hover:text-brand-orange transition-colors";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerClasses}`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center">
          <img src="/logo.jpeg" alt="ADSTAR GH" className="h-10 w-auto object-contain" />
        </Link>
        {/* Desktop */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClasses}>
              {link.label}
            </Link>
          ))}
          <Link
            href="/billboards"
            className="rounded-full bg-brand-orange px-4 py-2 text-white hover:bg-brand-orange-dark transition"
          >
            List Your Billboard
          </Link>
          <Link
            href="/contact"
            className={`rounded-full border border-brand-orange px-4 py-2 text-brand-orange hover:bg-brand-orange-light transition`}
          >
            Get Started
          </Link>
        </div>
        {/* Mobile */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {/* Mobile slide‑down menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 pb-4 text-ink">
          <div className="flex flex-col space-y-2 px-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-brand-orange py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/billboards"
              className="mt-2 rounded-full bg-brand-orange px-4 py-2 text-center text-white hover:bg-brand-orange-dark"
              onClick={() => setMobileMenuOpen(false)}
            >
              List Your Billboard
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-brand-orange px-4 py-2 text-center text-brand-orange hover:bg-brand-orange-light"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

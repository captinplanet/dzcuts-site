"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, MessageSquare, Mail } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Our Work", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-brand-forest/95 backdrop-blur-md border-b border-brand-secondary/30 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center gap-4">
        {/* BRAND LOGO */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-[4px]"
          aria-label="DZ Cuts Lawn Care Home"
        >
          <BrandLogo />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-subheading text-sm font-bold italic uppercase tracking-wider text-white/90 hover:text-brand-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* DESKTOP DIRECT PHONE + CTA */}
        <div className="flex items-center gap-4">
          <a
            href="tel:3214690131"
            className="hidden md:inline-flex items-center gap-2 font-body font-bold not-italic text-sm text-white hover:text-brand-primary transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-primary" aria-hidden="true" />
            <span>(321) 469-0131</span>
          </a>

          <a
            href="tel:3214690131"
            id="header-cta-call"
            className="hidden sm:inline-flex btn-primary py-2.5 px-5 text-xs sm:text-sm"
          >
            Call or Text
          </a>

          {/* MOBILE HAMBURGER */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="lg:hidden text-white hover:text-brand-primary p-2 rounded-[4px] border border-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU PANEL */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 z-40 bg-brand-midnight border-t border-brand-secondary/30 shadow-2xl animate-menu-enter">
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-5">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="py-3 border-b border-white/10 font-heading text-xl font-black italic uppercase tracking-wide text-white hover:text-brand-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href="tel:3214690131"
                onClick={closeMobileMenu}
                className="btn-primary w-full text-base"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
                <span className="font-body font-bold not-italic">
                  (321) 469-0131
                </span>
              </a>
              <a
                href="sms:3214690131"
                onClick={closeMobileMenu}
                className="btn-outline-light w-full text-base"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Text Us Now</span>
              </a>
              <a
                href="mailto:dzcuts407@gmail.com"
                onClick={closeMobileMenu}
                className="mt-1 inline-flex items-center justify-center gap-2 font-body font-bold not-italic text-sm text-brand-primary hover:underline py-2"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>dzcuts407@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import { formatPhoneHref } from "@/lib/utils";

const navLinks = [
  { href: "/#sluzby", label: "Služby" },
  { href: "/#jak-pracujeme", label: "Jak pracujeme" },
  { href: "/#reference", label: "Reference" },
  { href: "/#o-nas", label: "O nás" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-sand-50/95 backdrop-blur-md border-b border-sand-300/60 shadow-soft"
            : "bg-transparent",
        )}
        role="banner"
      >
        <div className="container-site flex h-16 items-center justify-between lg:h-[72px]">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-xl tracking-wide text-ink hover:opacity-80 transition-opacity"
            aria-label={`${siteConfig.name} — přejít na hlavní stránku`}
          >
            STAVIRA<span className="text-accent">.</span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Hlavní navigace" className="hidden lg:flex">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-ink-soft hover:text-accent transition-colors duration-150 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={formatPhoneHref(siteConfig.phone)}
              className="flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-accent transition-colors"
              aria-label={`Zavolat na ${siteConfig.phone}`}
            >
              <Phone size={15} />
              {siteConfig.phone}
            </a>
            <Link href="/#kontakt" className="btn-primary text-sm px-5 py-2.5">
              Poptávka
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="flex lg:hidden items-center justify-center w-10 h-10 rounded-xl text-ink hover:bg-sand-200 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Zavřít menu" : "Otevřít menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-72 bg-sand-50 shadow-2xl transition-transform duration-300 flex flex-col",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between p-5 border-b border-sand-300/60">
            <span className="font-serif text-lg">
              STAVIRA<span className="text-accent">.</span>
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-sand-200 transition-colors"
              aria-label="Zavřít menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex-1 p-5">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center px-3 py-3 rounded-xl text-sm font-medium text-ink-soft hover:bg-sand-200 hover:text-ink transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-5 space-y-3 border-t border-sand-300/60">
            <a
              href={formatPhoneHref(siteConfig.phone)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-[1.5px] border-sand-300 text-sm font-medium text-ink hover:bg-sand-200 transition-colors"
            >
              <Phone size={15} />
              {siteConfig.phone}
            </a>
            <Link
              href="/#kontakt"
              className="btn-primary w-full justify-center py-3"
              onClick={() => setMobileOpen(false)}
            >
              Nezávazná poptávka
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

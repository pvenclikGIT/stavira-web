import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { formatPhoneHref, formatEmailHref } from "@/lib/utils";
import { services } from "@/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white" role="contentinfo">
      {/* Main footer */}
      <div className="container-site py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-serif text-2xl text-white/90 hover:opacity-80 transition-opacity"
            >
              STAVIRA<span className="text-accent">.</span>
            </Link>
            <p className="mt-4 text-sm text-white/50 leading-relaxed max-w-xs">
              {siteConfig.tagline}. Česká stavební firma s 15letou tradicí v Praze a Středočeském kraji.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-accent transition-colors"
                aria-label="Facebook STAVIRA"
              >
                <Facebook size={16} />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-accent transition-colors"
                aria-label="Instagram STAVIRA"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/40 mb-4">
              Služby
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/sluzby/${service.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/40 mb-4">
              Navigace
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/#sluzby", label: "Naše služby" },
                { href: "/#jak-pracujeme", label: "Jak pracujeme" },
                { href: "/#reference", label: "Reference" },
                { href: "/#o-nas", label: "O nás" },
                { href: "/#faq", label: "Časté otázky" },
                { href: "/#kontakt", label: "Kontakt" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/40 mb-4">
              Kontakt
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={formatPhoneHref(siteConfig.phone)}
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone size={15} className="mt-0.5 shrink-0 text-accent" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={formatEmailHref(siteConfig.email)}
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/60">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-accent" />
                  {siteConfig.address.region}
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/60">
                  <Clock size={15} className="mt-0.5 shrink-0 text-accent" />
                  {siteConfig.openingHours}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {year} {siteConfig.name} — Všechna práva vyhrazena
          </p>
          <div className="flex gap-4">
            <Link
              href="/zasady-ochrany-soukromi"
              className="text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Ochrana soukromí
            </Link>
            <Link
              href="/obchodni-podminky"
              className="text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Obchodní podmínky
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

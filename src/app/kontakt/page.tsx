import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { formatPhoneHref, formatEmailHref } from "@/lib/utils";
import { ContactSection } from "@/components/sections/ContactSection";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildMetadata({
  title: "Kontakt a poptávka",
  description:
    "Kontaktujte STAVIRA s.r.o. — telefon, e-mail, poptávkový formulář. Odpovídáme do 24 hodin. Praha a Středočeský kraj.",
  path: "/kontakt",
});

export default function KontaktPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Domů", url: siteConfig.url },
    { name: "Kontakt", url: `${siteConfig.url}/kontakt` },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <div className="bg-sand-200 py-14 sm:py-18">
          <div className="container-site">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-ink-muted">
                <li><Link href="/" className="hover:text-accent transition-colors">Domů</Link></li>
                <li aria-hidden>/</li>
                <li className="text-ink font-medium">Kontakt</li>
              </ol>
            </nav>
            <p className="eyebrow mb-4">Pojďme se pobavit</p>
            <h1 className="font-serif text-display-xl text-ink">
              Kontakt <em className="text-accent not-italic">a poptávka</em>
            </h1>
            <p className="mt-4 text-ink-muted text-lg max-w-lg leading-relaxed">
              Ozvěte se — přijedeme na prohlídku zdarma a připravíme cenovou nabídku do 3 pracovních dnů.
            </p>

            {/* Quick contact cards */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
              {[
                { icon: Phone, label: "Telefon", value: siteConfig.phone, href: formatPhoneHref(siteConfig.phone) },
                { icon: Mail, label: "E-mail", value: siteConfig.email, href: formatEmailHref(siteConfig.email) },
                { icon: MapPin, label: "Oblast", value: siteConfig.address.region, href: null },
                { icon: Clock, label: "Hodiny", value: siteConfig.openingHours, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="bg-white rounded-xl p-4 border border-sand-300/60">
                  <Icon size={16} className="text-accent mb-2" />
                  <p className="text-xs text-ink-muted mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-xs font-semibold text-ink hover:text-accent transition-colors block truncate">{value}</a>
                  ) : (
                    <p className="text-xs font-semibold text-ink">{value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reuse the contact section (form) */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

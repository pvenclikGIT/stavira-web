import Link from "next/link";
import { ArrowRight, Home, Wrench, LayoutGrid, Paintbrush, Trees, Users } from "lucide-react";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { services } from "@/data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildMetadata({
  title: "Naše služby",
  description:
    "Kompletní přehled stavebních služeb STAVIRA — rekonstrukce bytů, klempířství, obklady, štuky, zahrady. Praha a Středočeský kraj.",
  path: "/sluzby",
});

const iconMap: Record<string, React.ElementType> = {
  home: Home, wrench: Wrench, grid: LayoutGrid,
  paintbrush: Paintbrush, trees: Trees, users: Users,
};

export default function SluzbyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Domů", url: siteConfig.url },
    { name: "Služby", url: `${siteConfig.url}/sluzby` },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Header />
      <main className="pt-24 pb-20">
        {/* Hero */}
        <div className="bg-sand-200 py-16 sm:py-20">
          <div className="container-site">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-ink-muted">
                <li><Link href="/" className="hover:text-accent transition-colors">Domů</Link></li>
                <li aria-hidden>/</li>
                <li className="text-ink font-medium">Služby</li>
              </ol>
            </nav>
            <p className="eyebrow mb-4">Co umíme</p>
            <h1 className="font-serif text-display-xl text-ink max-w-2xl">
              Kompletní <em className="text-accent not-italic">stavební práce</em>
            </h1>
            <p className="mt-4 text-ink-muted max-w-lg leading-relaxed text-lg">
              Vše pod jednou střechou — od hrubé stavby po finální detail. Koordinujeme celý projekt, vy se nemusíte o nic starat.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="container-site mt-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? Home;
              return (
                <Link
                  key={service.id}
                  href={`/sluzby/${service.slug}`}
                  className="group card-hover p-7 flex flex-col gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-sand-200 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-200">
                    <Icon size={22} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold text-lg text-ink mb-2">{service.name}</h2>
                    <p className="text-sm text-ink-muted leading-relaxed">{service.shortDesc}</p>
                    <ul className="mt-4 space-y-1.5">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-ink-soft">
                          <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
                    Zjistit více <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-ink p-10 sm:p-14 text-center">
            <h2 className="font-serif text-3xl text-white mb-3">Potřebujete kombinaci více prací?</h2>
            <p className="text-white/55 mb-7 max-w-md mx-auto">Rádi zkombinujeme více služeb do jednoho projektu. Jeden kontakt, jedna smlouva, jedna zodpovědnost.</p>
            <Link href="/kontakt" className="btn-primary-lg">
              Poptejte projekt <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { services } from "@/data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.name,
    description: service.description,
    path: `/sluzby/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const idx = services.indexOf(service);
  const prev = idx > 0 ? services[idx - 1] : null;
  const next = idx < services.length - 1 ? services[idx + 1] : null;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Domů", url: siteConfig.url },
    { name: "Služby", url: `${siteConfig.url}/sluzby` },
    { name: service.name, url: `${siteConfig.url}/sluzby/${service.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: "Praha a Středočeský kraj",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <Header />
      <main className="pt-24 pb-20">
        {/* Hero */}
        <div className="bg-sand-200 py-16 sm:py-20">
          <div className="container-site max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-ink-muted flex-wrap">
                <li><Link href="/" className="hover:text-accent transition-colors">Domů</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/sluzby" className="hover:text-accent transition-colors">Služby</Link></li>
                <li aria-hidden>/</li>
                <li className="text-ink font-medium">{service.name}</li>
              </ol>
            </nav>
            <p className="eyebrow mb-4">Naše služby</p>
            <h1 className="font-serif text-display-xl text-ink">{service.name}</h1>
            <p className="mt-5 text-ink-muted text-lg leading-relaxed max-w-2xl">{service.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kontakt" className="btn-primary-lg">
                Poptejte tuto službu <ArrowRight size={16} />
              </Link>
              <Link href="/sluzby" className="btn-outline py-4">
                Všechny služby
              </Link>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-site max-w-4xl mt-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-8">
              <div className="card p-8">
                <h2 className="font-serif text-2xl text-ink mb-5">Co zahrnuje tato služba</h2>
                <ul className="space-y-3">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                      <span className="text-ink-soft">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-8">
                <h2 className="font-serif text-2xl text-ink mb-4">Jak to probíhá</h2>
                <ol className="space-y-4">
                  {[
                    { n: "1", t: "Bezplatná konzultace", d: "Přijedeme se podívat, probereme vaše požadavky a nabídneme řešení." },
                    { n: "2", t: "Nacenění", d: "Do 3 dnů dostanete podrobnou nabídku s rozpisem prací a materiálu." },
                    { n: "3", t: "Realizace", d: "Pracujeme systematicky, udržujeme pořádek a informujeme vás o postupu." },
                    { n: "4", t: "Předání", d: "Společně projdeme výsledek a předáme písemnou záruku." },
                  ].map((step) => (
                    <li key={step.n} className="flex gap-4">
                      <span className="font-serif text-2xl italic text-sand-400 w-7 shrink-0 leading-tight">{step.n}</span>
                      <div>
                        <p className="font-semibold text-ink text-sm">{step.t}</p>
                        <p className="text-sm text-ink-muted mt-0.5">{step.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="rounded-2xl bg-ink p-6 text-white">
                <h3 className="font-semibold mb-3">Rychlá poptávka</h3>
                <p className="text-sm text-white/60 mb-5">Ozveme se do 24 hodin a domluvíme prohlídku zdarma.</p>
                <Link href="/kontakt" className="btn-primary w-full justify-center">
                  Odeslat poptávku
                </Link>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="mt-3 flex items-center justify-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </div>

              <div className="card p-5">
                <h3 className="font-semibold text-ink mb-3 text-sm">Proč STAVIRA</h3>
                {siteConfig.trustSignals.map((s) => (
                  <div key={s} className="flex items-start gap-2 py-2 border-b border-sand-200 last:border-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span className="text-xs text-ink-soft">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Prev/Next navigation */}
          <div className="mt-14 flex items-center justify-between gap-4 pt-8 border-t border-sand-300/60">
            {prev ? (
              <Link href={`/sluzby/${prev.slug}`} className="group flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent transition-colors">
                <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>{prev.name}</span>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/sluzby/${next.slug}`} className="group flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent transition-colors ml-auto">
                <span>{next.name}</span>
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

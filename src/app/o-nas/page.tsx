import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildMetadata({
  title: "O nás — STAVIRA s.r.o.",
  description:
    "Rodinná česká stavební firma od roku 2008. Poznáme Pavla Sýkoru a tým STAVIRA — 15+ let zkušeností, 400+ projektů v Praze a Středočeském kraji.",
  path: "/o-nas",
});

const timeline = [
  { year: "2008", text: "Založení firmy Pavlem Sýkorou. Začínali jsme s klempířskými pracemi v Praze 4." },
  { year: "2012", text: "Rozšíření o komplexní zednické a obkladačské práce. Přesun na větší rekonstrukce bytů." },
  { year: "2016", text: "Sto dokončených projektů. Rozšíření týmu na 8 stálých řemeslníků." },
  { year: "2020", text: "Spuštění koordinace subdodavatelů — kompletní projekty na klíč." },
  { year: "2024", text: "Přes 400 dokončených projektů. Hodnocení 4.9/5 z 87 recenzí." },
];

export default function ONasPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Domů", url: siteConfig.url },
    { name: "O nás", url: `${siteConfig.url}/o-nas` },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Header />
      <main className="pt-24 pb-20">
        {/* Hero */}
        <div className="bg-sand-200 py-16 sm:py-20">
          <div className="container-site max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-ink-muted">
                <li><Link href="/" className="hover:text-accent transition-colors">Domů</Link></li>
                <li aria-hidden>/</li>
                <li className="text-ink font-medium">O nás</li>
              </ol>
            </nav>
            <p className="eyebrow mb-4">Kdo jsme</p>
            <h1 className="font-serif text-display-xl text-ink">
              Česká firma, <em className="text-accent not-italic">české řemeslo</em>
            </h1>
            <p className="mt-5 text-ink-muted text-lg leading-relaxed max-w-2xl">
              STAVIRA s.r.o. je rodinná stavební firma se sídlem v Praze. Od roku 2008 provádíme stavební a klempířské práce s důrazem na kvalitu, pořádek a domluvené termíny.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container-site mt-14 max-w-5xl">
          {/* Two-col intro */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-serif text-3xl text-ink mb-5">Pavel Sýkora — zakladatel a vedoucí</h2>
              <p className="text-ink-muted leading-relaxed mb-4">
                Pavel Sýkora je vyučený stavební klempíř s praxí od roku 1998. Firmu STAVIRA s.r.o. založil v roce 2008 s jasným cílem — dělat stavební práce poctivě, čistě a v domluvených termínech.
              </p>
              <p className="text-ink-muted leading-relaxed mb-6">
                Osobně se účastní každé konzultace a dohlíží na průběh každé zakázky. Věříme, že osobní přístup je klíč k tomu, abychom mohli říct: <em>„Tohle je naše práce."</em>
              </p>
              <ul className="space-y-2.5">
                {siteConfig.trustSignals.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&q=80"
                alt="Pavel Sýkora, vedoucí STAVIRA s.r.o."
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4">
                  <p className="font-semibold text-ink text-sm">Pavel Sýkora</p>
                  <p className="text-xs text-ink-muted">Zakladatel & vedoucí STAVIRA s.r.o.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="card p-6 text-center">
                <p className="font-serif text-4xl text-ink leading-none">{stat.value}</p>
                <p className="mt-2 text-xs text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="mb-16">
            <h2 className="font-serif text-3xl text-ink mb-10">Historie firmy</h2>
            <div className="space-y-0">
              {timeline.map((item, i) => (
                <div key={item.year} className="flex gap-6 pb-8 relative">
                  {/* Line */}
                  {i < timeline.length - 1 && (
                    <div className="absolute left-[19px] top-8 bottom-0 w-0.5 bg-sand-300" />
                  )}
                  <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shrink-0 z-10 text-xs font-bold">
                    {item.year.slice(2)}
                  </div>
                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent mb-1">{item.year}</p>
                    <p className="text-sm text-ink-soft leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-3xl bg-ink text-white p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl">Chcete pracovat s námi?</h2>
              <p className="text-white/55 mt-2">Pojďme si popovídat o vašem projektu.</p>
            </div>
            <Link href="/kontakt" className="btn-primary-lg shrink-0">
              Kontaktujte nás <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

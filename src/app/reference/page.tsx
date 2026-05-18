import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Star, ArrowRight } from "lucide-react";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { reviews, projects } from "@/data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildMetadata({
  title: "Reference a realizované projekty",
  description:
    "Přes 400 dokončených projektů. Hodnocení klientů, fotogalerie realizací a reference od spokojených zákazníků. STAVIRA Praha.",
  path: "/reference",
});

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} z 5`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={12} className={i < rating ? "text-accent fill-accent" : "text-sand-300"} />
      ))}
    </div>
  );
}

export default function ReferencePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Domů", url: siteConfig.url },
    { name: "Reference", url: `${siteConfig.url}/reference` },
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
                <li className="text-ink font-medium">Reference</li>
              </ol>
            </nav>
            <p className="eyebrow mb-4">Co říkají klienti</p>
            <h1 className="font-serif text-display-xl text-ink">
              Skutečné <em className="text-accent not-italic">reference</em>
            </h1>
            <p className="mt-4 text-ink-muted max-w-lg text-lg leading-relaxed">
              Přes 400 dokončených projektů. Hodnotí naši práci přímo klienti — nepřikrášlujeme ani nevybíráme.
            </p>

            {/* Aggregate */}
            <div className="mt-8 inline-flex items-center gap-4 bg-white rounded-2xl px-5 py-3.5 border border-sand-300/60">
              <span className="font-serif text-4xl text-ink leading-none">4.9</span>
              <div>
                <StarRow rating={5} />
                <p className="mt-1 text-xs text-ink-muted">87 hodnocení • průměr 4.9/5</p>
              </div>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div className="container-site mt-14">
          <h2 className="font-serif text-2xl text-ink mb-8">Realizované projekty</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article key={project.id} className="card-hover overflow-hidden group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} — ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 bg-ink/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-ink">{project.title}</h3>
                  <p className="text-sm text-ink-muted mt-1 mb-3 leading-relaxed">{project.description}</p>
                  <div className="flex items-center gap-4 text-xs text-ink-subtle">
                    <span className="flex items-center gap-1.5"><MapPin size={12} />{project.location}</span>
                    <span className="flex items-center gap-1.5"><Clock size={12} />{project.duration}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="container-site mt-16">
          <h2 className="font-serif text-2xl text-ink mb-8">Hodnocení klientů</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review) => (
              <article key={review.id} className="card p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm shrink-0">
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{review.name}</p>
                      <p className="text-xs text-ink-muted">{review.project}</p>
                    </div>
                  </div>
                  <StarRow rating={review.rating} />
                </div>
                <blockquote>
                  <p className="text-sm text-ink-soft italic leading-relaxed">„{review.text}"</p>
                </blockquote>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="container-site mt-14">
          <div className="rounded-3xl bg-sand-200 p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl text-ink">Chcete být naším dalším spokojeným klientem?</h2>
              <p className="text-ink-muted mt-2">Ozvěte se — prohlídka a konzultace zdarma.</p>
            </div>
            <Link href="/kontakt" className="btn-primary-lg shrink-0">
              Nezávazná poptávka <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

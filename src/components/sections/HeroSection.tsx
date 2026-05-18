import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { formatPhoneHref } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  return (
    <section
      id="uvod"
      aria-label="Úvod"
      className="relative min-h-screen pt-16 lg:pt-[72px] grid lg:grid-cols-2 overflow-hidden"
    >
      {/* Left — content */}
      <div className="relative z-10 bg-sand-200 flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 xl:px-24">
        <Reveal>
          <p className="eyebrow mb-6">
            Česká stavební firma od roku 2008
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="font-serif text-display-2xl text-ink text-balance">
            Řemeslo,
            <br />
            na které se{" "}
            <em className="text-accent not-italic">spoléháte</em>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 text-lg text-ink-muted leading-relaxed max-w-md text-pretty">
            Kompletní rekonstrukce, klempířské práce, obklady a malby v Praze
            a okolí. Přes 15 let zkušeností, vždy v domluvených termínech.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#kontakt" className="btn-primary-lg group">
              Nezávazná poptávka
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
            <a href="/#reference" className="btn-outline py-4">
              Naše reference
            </a>
          </div>
        </Reveal>

        {/* Stats row */}
        <Reveal delay={320}>
          <div className="mt-12 pt-8 border-t border-ink/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-serif text-3xl text-ink leading-none">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-xs text-ink-muted leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Right — image */}
      <div className="relative min-h-[420px] lg:min-h-0">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=85"
          alt="Stavební práce STAVIRA — rekonstrukce interiéru"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />

        {/* Project badge */}
        <div className="absolute bottom-8 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-10">
          <div className="card bg-white/95 backdrop-blur-sm p-4 max-w-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Play size={16} className="text-accent fill-accent" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent">
                  Právě dokončeno
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  Rekonstrukce 3+kk, Praha 2
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Koupelna, kuchyně, podlahy — 6 týdnů
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

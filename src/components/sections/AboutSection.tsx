import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";

const values = [
  "Kvalita provedení na prvním místě",
  "Domluvené termíny jsou závazné",
  "Pořádek a čistota na pracovišti",
  "Otevřená a přímá komunikace",
  "Férová cena bez skrytých příplatků",
  "Záruční servis a dostupnost",
];

export function AboutSection() {
  return (
    <section
      id="o-nas"
      aria-labelledby="about-heading"
      className="bg-sand-100 section-py"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Images composition */}
          <Reveal direction="left">
            <div className="relative h-[420px] sm:h-[520px]">
              {/* Main image */}
              <div className="absolute top-0 left-0 w-[72%] h-[82%] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&q=80"
                  alt="Pavel Sýkora, vedoucí STAVIRA s.r.o."
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </div>

              {/* Accent image */}
              <div className="absolute bottom-0 right-0 w-[55%] h-[50%] rounded-2xl overflow-hidden ring-4 ring-sand-100">
                <Image
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80"
                  alt="Tým STAVIRA při práci"
                  fill
                  sizes="30vw"
                  className="object-cover"
                />
              </div>

              {/* Years badge */}
              <div className="absolute top-[42%] right-[8%] -translate-y-1/2 bg-accent text-white rounded-2xl px-5 py-4 text-center shadow-glow z-10">
                <span className="block font-serif text-3xl leading-none">
                  15+
                </span>
                <span className="block text-xs font-bold uppercase tracking-[0.08em] mt-1 text-white/80">
                  let na trhu
                </span>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <div>
            <Reveal>
              <p className="eyebrow mb-3">O nás</p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="about-heading"
                className="font-serif text-display-lg text-ink text-balance"
              >
                Česká firma,{" "}
                <em className="text-accent not-italic">české řemeslo</em>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-5 text-ink-muted leading-relaxed">
                STAVIRA s.r.o. je rodinná česká firma, která se od roku 2008
                specializuje na stavební a klempířské práce v Praze a okolí.
                Stavíme na osobním přístupu, poctivé práci a dlouhodobých
                vztazích s klienty.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-4 text-ink-muted leading-relaxed">
                Vedoucí týmu Pavel Sýkora osobně dohlíží na každou zakázku.
                Věříme, že kvalitní řemeslo a otevřená komunikace jsou základ
                důvěry — a ta se buduje pouze prací.
              </p>
            </Reveal>

            {/* Values */}
            <Reveal delay={200}>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {values.map((value) => (
                  <li key={value} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    {value}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={260}>
              <Link href="/#kontakt" className="btn-primary mt-8">
                Pojďme si popovídat
                <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

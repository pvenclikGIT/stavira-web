import Image from "next/image";
import { processSteps } from "@/data";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSection() {
  return (
    <section
      id="jak-pracujeme"
      aria-labelledby="process-heading"
      className="bg-white section-py"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-start">
          {/* Left — content */}
          <div>
            <Reveal>
              <p className="eyebrow mb-3">Jak to funguje</p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="process-heading"
                className="font-serif text-display-lg text-ink text-balance"
              >
                Žádná{" "}
                <em className="text-accent not-italic">překvapení</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-4 text-ink-muted leading-relaxed max-w-md">
                Víte přesně co dostanete, za kolik a kdy. Každý krok je
                domluvený předem a písemně potvrzený.
              </p>
            </Reveal>

            {/* Steps */}
            <div className="mt-10 divide-y divide-sand-300/60">
              {processSteps.map((step, i) => (
                <Reveal key={step.number} delay={i * 80}>
                  <div className="flex gap-5 py-6 group">
                    <div className="font-serif text-3xl italic text-sand-400 w-10 shrink-0 leading-none pt-1 group-hover:text-accent transition-colors">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <h3 className="font-semibold text-ink">{step.title}</h3>
                        <span className="text-xs font-medium text-accent bg-accent-light px-2.5 py-1 rounded-full shrink-0">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right — image with quote */}
          <Reveal delay={200} direction="right">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:sticky lg:top-24">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85"
                alt="Profesionální přístup týmu STAVIRA při rekonstrukci"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

              {/* Quote */}
              <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-9">
                <blockquote>
                  <p className="font-serif text-xl italic text-white leading-snug mb-4">
                    „Pracoval v časovém rámci a vždy po práci vyčistil nepořádek.
                    Doporučil bych je každému."
                  </p>
                  <footer className="text-xs text-white/55 uppercase tracking-[0.1em]">
                    — Daniel Š., Praha
                  </footer>
                </blockquote>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  Home, Wrench, LayoutGrid, Paintbrush, Trees, Users, ArrowRight,
} from "lucide-react";
import { services } from "@/data";
import { Reveal } from "@/components/ui/Reveal";

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  wrench: Wrench,
  grid: LayoutGrid,
  paintbrush: Paintbrush,
  trees: Trees,
  users: Users,
};

export function ServicesSection() {
  return (
    <section
      id="sluzby"
      aria-labelledby="services-heading"
      className="bg-sand-100 section-py"
    >
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-3">Co děláme</p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="services-heading"
                className="font-serif text-display-lg text-ink text-balance"
              >
                Kompletní{" "}
                <em className="text-accent not-italic">stavební práce</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="text-ink-muted max-w-sm leading-relaxed lg:text-right">
              Nepotřebujete koordinovat tucet firem. My zajistíme vše — od hrubé stavby po finální úpravy.
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-sand-300/60 rounded-3xl overflow-hidden border border-sand-300/60">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Home;
            return (
              <Reveal key={service.id} delay={i * 60}>
                <Link
                  href={`/sluzby/${service.slug}`}
                  className="group flex flex-col gap-4 bg-white p-7 hover:bg-accent-light/60 transition-colors duration-200 h-full min-h-[220px]"
                  aria-label={`${service.name} — přejít na detail`}
                >
                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl bg-sand-200 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-200 shrink-0">
                    <Icon size={20} className="text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-base text-ink mb-2">
                      {service.name}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="w-7 h-7 rounded-full border border-sand-300 flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-200 self-start">
                    <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <Reveal delay={200}>
          <div className="mt-10 text-center">
            <Link href="/#kontakt" className="btn-primary-lg">
              Poptejte konkrétní práci
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

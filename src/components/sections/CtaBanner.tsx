import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { formatPhoneHref } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBanner() {
  return (
    <section
      aria-label="Výzva k akci"
      className="bg-ink section-py-sm"
    >
      <div className="container-site">
        <div className="flex flex-col items-center text-center gap-6 sm:gap-8">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-accent">
              <span className="block h-0.5 w-6 bg-accent" />
              Připraveni začít
              <span className="block h-0.5 w-6 bg-accent" />
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="font-serif text-display-xl text-white text-balance max-w-2xl">
              Dejte nám vědět — {" "}
              <em className="text-accent not-italic">ozveme se do 24 hodin</em>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/#kontakt" className="btn-primary-lg">
                Odeslat poptávku
                <ArrowRight size={16} />
              </Link>
              <a
                href={formatPhoneHref(siteConfig.phone)}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-[1.5px] border-white/20 text-white text-base font-semibold hover:bg-white/10 transition-colors"
              >
                <Phone size={16} />
                {siteConfig.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <p className="text-sm text-white/40 max-w-md">
              Přijedeme na prohlídku zdarma, bez závazků.
              Praha a Středočeský kraj.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

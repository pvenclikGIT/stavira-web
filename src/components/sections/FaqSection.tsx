"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqItems } from "@/data";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className="border-b border-sand-300/60 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
        id={`faq-btn-${index}`}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="font-semibold text-ink group-hover:text-accent transition-colors text-sm sm:text-base">
          {question}
        </span>
        <span className="w-7 h-7 rounded-full border border-sand-300 flex items-center justify-center shrink-0 group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-200">
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-btn-${index}`}
        className={cn(
          "overflow-hidden transition-all duration-300",
          isOpen ? "max-h-96 pb-5" : "max-h-0",
        )}
      >
        <p className="text-sm text-ink-muted leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white section-py"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — header */}
          <div>
            <Reveal>
              <p className="eyebrow mb-3">Časté dotazy</p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="faq-heading"
                className="font-serif text-display-lg text-ink text-balance"
              >
                Máte{" "}
                <em className="text-accent not-italic">otázky?</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-ink-muted leading-relaxed max-w-sm">
                Odpovídáme na nejčastější dotazy. Nenašli jste odpověď?
                Napište nebo zavolejte — rádi vám vysvětlíme vše osobně.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 p-5 rounded-2xl bg-accent-light border border-accent/20">
                <p className="text-sm font-semibold text-accent-dark mb-1">
                  Nezávazná konzultace zdarma
                </p>
                <p className="text-sm text-ink-soft">
                  Přijedeme se podívat na vaši situaci a poradíme jak nejlépe
                  postupovat — bez závazků, bez skrytých poplatků.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — accordion */}
          <Reveal delay={120}>
            <div className="divide-y-0">
              {faqItems.map((item, i) => (
                <FaqItem
                  key={i}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                  index={i}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

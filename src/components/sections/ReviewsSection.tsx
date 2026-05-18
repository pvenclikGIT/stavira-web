import { Star } from "lucide-react";
import { reviews } from "@/data";
import { Reveal } from "@/components/ui/Reveal";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Hodnocení ${rating} z 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          className={i < rating ? "text-accent fill-accent" : "text-sand-400"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reference"
      aria-labelledby="reviews-heading"
      className="bg-white section-py"
    >
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <Reveal>
              <p className="eyebrow mb-3">Co říkají klienti</p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="reviews-heading"
                className="font-serif text-display-lg text-ink"
              >
                Skutečné{" "}
                <em className="text-accent not-italic">reference</em>
              </h2>
            </Reveal>
          </div>

          {/* Aggregate rating */}
          <Reveal delay={120}>
            <div
              className="inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-sand-100 border border-sand-300/60"
              itemScope
              itemType="https://schema.org/AggregateRating"
            >
              <div className="font-serif text-4xl text-ink leading-none" itemProp="ratingValue">
                4.9
              </div>
              <div>
                <StarRating rating={5} />
                <p className="mt-1 text-xs text-ink-muted">
                  <span itemProp="reviewCount">87</span> hodnocení
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Reviews grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          itemScope
          itemType="https://schema.org/LocalBusiness"
        >
          {reviews.map((review, i) => (
            <Reveal key={review.id} delay={i * 60}>
              <article
                className="card p-6 flex flex-col gap-4 h-full"
                itemScope
                itemType="https://schema.org/Review"
              >
                {/* Reviewer */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm shrink-0"
                      aria-hidden="true"
                    >
                      {review.initials}
                    </div>
                    <div itemScope itemType="https://schema.org/Person">
                      <p
                        className="text-sm font-semibold text-ink"
                        itemProp="name"
                      >
                        {review.name}
                      </p>
                      <p className="text-xs text-ink-muted">{review.project}</p>
                    </div>
                  </div>
                  <div itemScope itemType="https://schema.org/Rating">
                    <meta itemProp="ratingValue" content={String(review.rating)} />
                    <StarRating rating={review.rating} />
                  </div>
                </div>

                {/* Text */}
                <blockquote className="flex-1">
                  <p
                    className="text-sm text-ink-soft leading-relaxed italic"
                    itemProp="reviewBody"
                  >
                    „{review.text}"
                  </p>
                </blockquote>

                <meta itemProp="datePublished" content={review.date} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

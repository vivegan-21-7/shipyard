"use client";

import { useMemo, useState } from "react";
import Stars from "../../components/Stars";

interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  helpful: number;
}

const REVIEWS_BY_PRODUCT: Record<string, ReviewItem[]> = {
  "wave-runner": [
    {
      id: "wr-1",
      author: "Aarav M.",
      rating: 5,
      date: "2 weeks ago",
      title: "Light on my feet even at mile 10",
      body: "The knit upper breathes really well on warm mornings and the midsole bounce hasn't flattened after 80 km.",
      helpful: 14,
    },
    {
      id: "wr-2",
      author: "Elena K.",
      rating: 4,
      date: "1 month ago",
      title: "Great daily trainer, snug heel",
      body: "True to size with zero break-in time. Laces stay tied on tempo runs.",
      helpful: 7,
    },
    {
      id: "wr-3",
      author: "Devon R.",
      rating: 5,
      date: "1 month ago",
      title: "My go-to travel and running shoe",
      body: "Packs flat and handles both morning 5Ks and all-day walking.",
      helpful: 5,
    },
  ],
  "trail-blazer": [
    {
      id: "tb-1",
      author: "Samira P.",
      rating: 5,
      date: "1 week ago",
      title: "Locks onto wet granite",
      body: "Took these up a muddy switchback after rain and the 6mm lugs never slipped once.",
      helpful: 11,
    },
    {
      id: "tb-2",
      author: "Lucas T.",
      rating: 4,
      date: "3 weeks ago",
      title: "Solid rock plate protection",
      body: "Sharp gravel barely registers underfoot. A bit stiff on pavement, which is expected for trail lugs.",
      helpful: 6,
    },
  ],
  "pulse-buds": [
    {
      id: "pb-1",
      author: "Maya N.",
      rating: 5,
      date: "5 days ago",
      title: "ANC blocks out the train commute",
      body: "Crisp vocals and punchy low end without muddiness. Case slips easily into a coin pocket.",
      helpful: 19,
    },
    {
      id: "pb-2",
      author: "Chris V.",
      rating: 4,
      date: "2 weeks ago",
      title: "Stays put during intervals",
      body: "Sweatproof seal held up through humid outdoor runs and battery hits the advertised 8 hours.",
      helpful: 8,
    },
  ],
  "echo-speaker": [
    {
      id: "es-1",
      author: "Jordan B.",
      rating: 4,
      date: "3 weeks ago",
      title: "Way louder than its size suggests",
      body: "Clipped it to my backpack for a weekend campout—easily lasted two days on one charge.",
      helpful: 9,
    },
    {
      id: "es-2",
      author: "Priya S.",
      rating: 5,
      date: "1 month ago",
      title: "Zero fuss pairing",
      body: "Connects in a second and survived a splash by the sink without a hiccup.",
      helpful: 4,
    },
  ],
  "time-keeper": [
    {
      id: "tk-1",
      author: "Nadia W.",
      rating: 5,
      date: "4 days ago",
      title: "A full week away from the charger",
      body: "Always-on screen stays readable in direct sunlight and sleep tracking matches my chest strap closely.",
      helpful: 22,
    },
    {
      id: "tk-2",
      author: "Omar H.",
      rating: 5,
      date: "2 weeks ago",
      title: "Clean UI, no bloat",
      body: "Fast GPS lock before runs and comfortable enough to wear overnight.",
      helpful: 10,
    },
  ],
  "focus-band": [
    {
      id: "fb-1",
      author: "Tessa L.",
      rating: 4,
      date: "2 weeks ago",
      title: "Forget it is even on my wrist",
      body: "Exactly what I wanted: step and sleep trends without constant notifications buzzing.",
      helpful: 12,
    },
    {
      id: "fb-2",
      author: "Ben C.",
      rating: 4,
      date: "1 month ago",
      title: "Two-week battery is real",
      body: "Swapping straps takes seconds and it still has 20% left after twelve days.",
      helpful: 5,
    },
  ],
  "power-brick": [
    {
      id: "pk-1",
      author: "Rohan D.",
      rating: 5,
      date: "1 week ago",
      title: "Fast-charges my laptop in a pinch",
      body: "65W USB-C output keeps both my phone and ultrabook topped off on long flights.",
      helpful: 16,
    },
    {
      id: "pk-2",
      author: "Hannah G.",
      rating: 4,
      date: "3 weeks ago",
      title: "Built like a tank",
      body: "LED charge meter is super clear and it holds multiple full phone charges.",
      helpful: 7,
    },
  ],
  "clip-cam": [
    {
      id: "cc-1",
      author: "Leo F.",
      rating: 5,
      date: "6 days ago",
      title: "Magnetic mount goes everywhere",
      body: "Snapped it onto my bike stem and chest strap—stabilized 4K footage looks surprisingly smooth.",
      helpful: 13,
    },
    {
      id: "cc-2",
      author: "Zoe A.",
      rating: 4,
      date: "1 month ago",
      title: "Waterproof straight out of the box",
      body: "Took it snorkeling without a housing and had zero fogging or leaks.",
      helpful: 6,
    },
  ],
};

const RATING_BREAKDOWN = [5, 4, 3, 2, 1] as const;

export default function Reviews({
  productId,
  productName,
  rating,
}: {
  productId: string;
  productName: string;
  rating: number;
}) {
  const [filterStars, setFilterStars] = useState<number | null>(null);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  const reviews = useMemo(
    () =>
      REVIEWS_BY_PRODUCT[productId] ?? [
        {
          id: `${productId}-default`,
          author: "Alex R.",
          rating: Math.round(rating),
          date: "2 weeks ago",
          title: `Reliable everyday ${productName}`,
          body: "Solid build quality and performs just as described in the specs.",
          helpful: 4,
        },
      ],
    [productId, productName, rating]
  );

  const distribution = useMemo(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const review of reviews) {
      counts[review.rating] = (counts[review.rating] ?? 0) + 1;
    }
    return counts;
  }, [reviews]);

  const visibleReviews =
    filterStars === null
      ? reviews
      : reviews.filter((review) => review.rating === filterStars);

  function toggleHelpful(id: string) {
    setHelpfulVotes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <div className="section-head">
        <h2 id="reviews-heading" className="section-title">
          Customer reviews
        </h2>
        <span className="section-count">{reviews.length} verified reviews</span>
      </div>

      <div className="reviews-layout">
        <aside className="reviews-summary">
          <div className="reviews-score">
            <span className="reviews-avg">{rating.toFixed(1)}</span>
            <Stars rating={rating} />
          </div>
          <div className="reviews-bars">
            {RATING_BREAKDOWN.map((star) => {
              const count = distribution[star] ?? 0;
              const pct = reviews.length
                ? Math.round((count / reviews.length) * 100)
                : 0;
              return (
                <button
                  key={star}
                  type="button"
                  className={`reviews-bar-row ${
                    filterStars === star ? "reviews-bar-active" : ""
                  }`}
                  onClick={() =>
                    setFilterStars((curr) => (curr === star ? null : star))
                  }
                >
                  <span className="reviews-bar-label">{star}★</span>
                  <span className="reviews-bar-track" aria-hidden="true">
                    <span
                      className="reviews-bar-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="reviews-bar-count">{count}</span>
                </button>
              );
            })}
          </div>
          {filterStars !== null && (
            <button
              type="button"
              className="reviews-reset"
              onClick={() => setFilterStars(null)}
            >
              Show all ratings
            </button>
          )}
        </aside>

        <div className="reviews-list">
          {visibleReviews.length === 0 ? (
            <p className="reviews-empty">
              No {filterStars}-star reviews yet for {productName}.
            </p>
          ) : (
            visibleReviews.map((review) => {
              const voted = Boolean(helpfulVotes[review.id]);
              return (
                <article key={review.id} className="review-card">
                  <div className="review-head">
                    <Stars rating={review.rating} />
                    <span className="review-meta">
                      {review.author} · {review.date}
                    </span>
                  </div>
                  <h3 className="review-title">{review.title}</h3>
                  <p className="review-body">{review.body}</p>
                  <button
                    type="button"
                    className={`review-helpful ${
                      voted ? "review-helpful-active" : ""
                    }`}
                    onClick={() => toggleHelpful(review.id)}
                  >
                    Helpful ({review.helpful + (voted ? 1 : 0)})
                  </button>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

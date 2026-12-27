import {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Star,
} from 'lucide-react';
import {VERIFIED_REVIEWS} from '../data/centreData';
import {Reveal} from './Reveal';

export function PatientFeedbackSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const hasReviews = VERIFIED_REVIEWS.length > 0;

  useEffect(() => {
    if (!hasReviews || paused) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % VERIFIED_REVIEWS.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [hasReviews, paused]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!hasReviews || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      setActiveSlide((prev) =>
        delta < 0
          ? (prev + 1) % VERIFIED_REVIEWS.length
          : (prev - 1 + VERIFIED_REVIEWS.length) % VERIFIED_REVIEWS.length,
      );
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-20 sm:py-24 lg:py-32 bg-[#F5F7FB] border-b border-[#E4E9F2]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-[660px] mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0067F4] mb-3">
            Reviews &amp; Feedback
          </p>
          <h2
            id="reviews-heading"
            className="font-display font-bold text-[#161C29] tracking-[-0.025em] leading-[1.14]"
            style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
          >
            Patient Feedback
          </h2>
          <p className="mt-4 text-[15.5px] text-[#4D586B] leading-relaxed">
            Patient experiences and feedback help visitors learn more about a
            healthcare centre.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12 max-w-[820px] mx-auto">
          {!hasReviews ? (
            <div className="rounded-xl bg-white border border-[#E4E9F2] px-7 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_54px_-34px_rgba(14,21,37,0.16)]">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#EEF5FF] text-[#0067F4] mb-6">
                <MessageSquareQuote className="w-6 h-6" strokeWidth={1.6} />
              </div>

              <p className="font-display text-lg sm:text-xl font-semibold text-[#161C29] max-w-[46ch] mx-auto leading-relaxed">
                Patient reviews will be displayed here when verified feedback
                becomes available.
              </p>

              <p className="mt-3 text-sm text-[#6C778A] max-w-[48ch] mx-auto leading-relaxed">
                No fabricated ratings, placeholder quotes, or unverified
                testimonials are published on this website.
              </p>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0E1525] text-white text-sm font-semibold hover:bg-[#0067F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
                >
                  <span>Contact the Centre</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : (
            <div
              className="rounded-xl bg-white border border-[#E4E9F2] px-7 py-12 sm:px-12 sm:py-14 text-center shadow-[0_24px_54px_-34px_rgba(14,21,37,0.16)]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {(() => {
                const review = VERIFIED_REVIEWS[activeSlide];
                return (
                  <div key={review.id} className="animate-hero-text">
                    <div
                      className="flex items-center justify-center gap-1 mb-6"
                      aria-label={`Rated ${review.rating} out of 5`}
                    >
                      {Array.from({length: 5}).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'text-[#0067F4] fill-[#0067F4]'
                              : 'text-[#CBD5E1]'
                          }`}
                        />
                      ))}
                    </div>
                    <blockquote className="font-display text-lg sm:text-xl font-medium text-[#161C29] leading-relaxed max-w-[58ch] mx-auto">
                      &ldquo;{review.content}&rdquo;
                    </blockquote>
                    <p className="mt-6 text-sm font-semibold text-[#161C29]">
                      {review.reviewerName}
                    </p>
                    <p className="mt-1 text-xs text-[#6C778A]">
                      {review.dateLabel}
                    </p>
                  </div>
                );
              })()}

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) =>
                        (prev - 1 + VERIFIED_REVIEWS.length) %
                        VERIFIED_REVIEWS.length,
                    )
                  }
                  aria-label="Previous review"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E9F2] text-[#161C29] hover:border-[#0067F4] hover:text-[#0067F4] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  {VERIFIED_REVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to review ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide
                          ? 'w-6 bg-[#0067F4]'
                          : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % VERIFIED_REVIEWS.length)
                  }
                  aria-label="Next review"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E9F2] text-[#161C29] hover:border-[#0067F4] hover:text-[#0067F4] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
} from 'lucide-react';
import {CENTRE_INFO, HERO_SLIDES} from '../data/centreData';
import {SafeImage} from './SafeImage';

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const slideCount = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.1) {
        setParallaxY(Math.min(y * 0.2, 120));
      }
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      aria-label="Featured highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#0E1525] overflow-hidden"
    >
      {/* Full-bleed background slider canvas */}
      <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[82vh] max-h-[880px] flex flex-col justify-between">
        {/* Background Images with Cross-Fade + Ken Burns + Subtle Parallax */}
        <div
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{transform: `translate3d(0, ${parallaxY}px, 0)`}}
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fallbackLabel={CENTRE_INFO.doctorName}
                  className={`w-full h-full object-cover object-center ${
                    isActive ? 'animate-ken-burns' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}

          {/* Bright, controlled layered scrim keeping imagery luminous yet ensuring crisp contrast */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#0E1525]/82 via-[#0E1525]/48 to-[#0E1525]/18" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#0E1525]/70 via-transparent to-[#0E1525]/35" />

          {/* Subtle ambient architectural floating shape inspired by Betheme Classic */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute -right-24 top-1/4 w-[440px] h-[440px] rounded-full bg-[#0067F4]/18 blur-[110px] z-20 animate-float-slow pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/3 -bottom-24 w-[320px] h-[320px] rounded-full bg-[#38BDF8]/12 blur-[90px] z-20 pointer-events-none"
          />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-30 flex-1 flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
          <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-[740px]">
              {/* Main Centre Identity */}
              <div
                key={`brand-${activeSlide.id}`}
                className="animate-hero-text mb-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#A8CBFF]">
                  <span>{CENTRE_INFO.doctorName}</span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="font-bengali text-[13px] sm:text-sm text-white/90">
                    {CENTRE_INFO.bengaliName}
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-white/40">
                    ·
                  </span>
                  <span className="hidden sm:inline text-white/80">
                    {activeSlide.accentLabel}
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-[13px] tracking-[0.02em] text-white/80">
                  {CENTRE_INFO.centreName}
                </p>
              </div>

              {/* Dynamic Slide Headline */}
              <h1
                key={`heading-${activeSlide.id}`}
                className="animate-hero-text-delay-1 font-display font-bold text-white tracking-[-0.025em] leading-[1.08]"
                style={{fontSize: 'clamp(2.2rem, 5vw, 4.15rem)'}}
              >
                {activeSlide.heading}
              </h1>

              {/* Supporting Brand Statement & Dynamic Slide Description */}
              <p
                key={`desc-${activeSlide.id}`}
                className="animate-hero-text-delay-2 mt-5 text-base sm:text-lg lg:text-[19px] text-white/90 leading-[1.6] max-w-[600px]"
              >
                {activeSlide.description}
              </p>

              <p
                key={`sub-${activeSlide.id}`}
                className="animate-hero-text-delay-2 mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-[580px]"
              >
                Better Health Begins With the Right Care. Discover a thoughtful
                approach to liver care, internal medicine, and overall wellness
                in Mukundapur, Kolkata.
              </p>

              {/* CTA Actions */}
              <div
                key={`cta-${activeSlide.id}`}
                className="animate-hero-text-delay-3 mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href={activeSlide.ctaHref}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#0067F4] text-white text-sm font-semibold hover:bg-[#0050C2] transition-all duration-200 shadow-[0_12px_28px_-10px_rgba(0,103,244,0.65)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={CENTRE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white/12 backdrop-blur-md border border-white/30 text-white text-sm font-semibold hover:bg-white hover:text-[#0E1525] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>{CENTRE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slider Controls & Classic Pagination Bar */}
        <div className="relative z-30 border-t border-white/12 bg-[#0E1525]/55 backdrop-blur-md">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
            {/* Pagination Indicators with Live Progress */}
            <div
              className="flex items-center gap-3 sm:gap-5 flex-1 min-w-0"
              role="tablist"
              aria-label="Hero slides"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${index + 1}: ${slide.heading}`}
                    onClick={() => goToSlide(index)}
                    className="group flex flex-col items-start gap-2 flex-1 max-w-[180px] py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4] rounded-sm"
                  >
                    <span
                      className={`text-[11px] sm:text-xs font-medium tracking-[0.04em] tabular-nums transition-colors truncate w-full ${
                        isActive
                          ? 'text-white'
                          : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      0{index + 1}
                      <span className="hidden md:inline text-white/40 mx-1.5">
                        ·
                      </span>
                      <span className="hidden md:inline">
                        {index === 0
                          ? 'Your Health'
                          : index === 1
                            ? 'Patient Focus'
                            : 'Better Tomorrow'}
                      </span>
                    </span>
                    <span className="relative block w-full h-[2px] bg-white/20 overflow-hidden rounded-full">
                      {isActive && (
                        <span
                          key={`prog-${activeIndex}-${isPaused ? 'paused' : 'run'}`}
                          className={`block h-full bg-[#0067F4] ${
                            isPaused ? 'w-full' : 'animate-slide-progress'
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Arrow Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-white/25 text-white hover:bg-white hover:text-[#0E1525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-white/25 text-white hover:bg-white hover:text-[#0E1525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Classic BeTheme Full-Width Info Strip directly beneath the Hero */}
      <div className="relative z-30 bg-white border-b border-[#E4E9F2]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E9F2]">
            <div className="py-5 sm:pr-6 flex items-start gap-3.5">
              <MapPin
                className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6C778A]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#161C29]">
                  Mukundapur, Kolkata 700099
                </p>
              </div>
            </div>

            <div className="py-5 sm:px-6 flex items-start gap-3.5">
              <Phone
                className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6C778A]">
                  Direct Contact
                </p>
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="mt-1 inline-block text-sm font-semibold text-[#161C29] hover:text-[#0067F4] transition-colors tabular-nums"
                >
                  {CENTRE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="py-5 sm:pr-6 lg:px-6 flex items-start gap-3.5">
              <Clock
                className="w-5 h-5 text-[#0067F4] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6C778A]">
                  Listed Opening
                </p>
                <p className="mt-1 text-sm font-medium text-[#161C29]">
                  Open 24 hours · Call to confirm
                </p>
              </div>
            </div>

            <div className="py-5 sm:pl-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6C778A]">
                  Google Plus Code
                </p>
                <p className="mt-1 text-sm font-medium text-[#161C29] tabular-nums">
                  {CENTRE_INFO.plusCode}
                </p>
              </div>
              <a
                href={CENTRE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0067F4] hover:text-[#0050C2] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Directions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

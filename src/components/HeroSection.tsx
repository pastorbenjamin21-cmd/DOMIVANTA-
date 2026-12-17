import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/marketplaceData';

interface HeroSectionProps {
  onOpenTrustCentre: () => void;
  onExploreProperties: () => void;
  onExploreInvestments: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenTrustCentre,
  onExploreProperties,
  onExploreInvestments,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured West African verified developments"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-screen pt-16 md:pt-20 flex flex-col justify-between overflow-hidden bg-[#0E150F] text-white"
    >
      {/* Full-Screen Background Carousel Layer */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          const isFailed = Boolean(failedSlides[slide.id]);
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {isFailed ? (
                <div className="w-full h-full bg-gradient-to-br from-[#0E150F] via-[#173620] to-[#0E150F]" />
              ) : (
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className="w-full h-full object-cover object-center"
                />
              )}
            </div>
          );
        })}

        {/* Measured Directional Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09100A]/90 via-[#09100A]/68 to-[#09100A]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09100A]/90 via-[#09100A]/15 to-[#09100A]/35" />
      </div>

      {/* Foreground Primary Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5BDF84]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>West Africa</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="font-mono">NGN</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="font-mono">GHS</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="font-mono">XOF</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-bold tracking-tight text-white text-balance">
              Verified property and investment, with the evidence in view
            </h1>

            <p className="font-body text-base md:text-lg leading-relaxed text-[#EBF3E8]/90 max-w-xl text-pretty">
              See what was checked, who is responsible, and what happens next before you buy, rent,
              or commit fractional capital.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExploreInvestments}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-brand-emerald text-white font-label text-sm font-semibold hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors whitespace-nowrap"
              >
                Explore investments
              </button>
              <button
                type="button"
                onClick={onExploreProperties}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white/15 backdrop-blur-sm text-white font-label text-sm font-semibold hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors whitespace-nowrap"
              >
                Explore properties
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Due Diligence & Carousel Controls Dock */}
      <div className="relative z-10 bg-[#09100A]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Active Slide Info & Trust Centre Link */}
          <div className="flex flex-wrap items-center justify-between lg:justify-start gap-4">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5BDF84]">
                <span>Documented due diligence</span>
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="text-white/85">
                  {currentSlide.city}, {currentSlide.country}
                </span>
              </div>
              <p className="text-sm font-medium text-white">
                {currentSlide.title} —{' '}
                <span className="text-white/80 font-normal">
                  {currentSlide.verificationNote}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenTrustCentre}
              className="inline-flex items-center gap-1.5 font-label text-xs sm:text-sm font-semibold text-[#5BDF84] hover:underline whitespace-nowrap shrink-0"
            >
              <span>How checks work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Select hero background slide"
              className="flex items-center gap-1.5 overflow-x-auto"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View ${slide.city}: ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-2.5 py-2 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-brand-emerald text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    <span className="font-mono tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="hidden md:inline ml-1.5">{slide.city}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 pl-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                {isPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

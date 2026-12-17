import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
} from 'lucide-react';
import {
  InvestmentOpportunity,
  PROPERTY_FLOWS,
  PropertyFlowConfig,
  PropertyListing,
} from '../data/marketplaceData';
import { PropertyImage } from './PropertyImage';

interface PropertyFlowsSectionProps {
  properties: PropertyListing[];
  opportunities: InvestmentOpportunity[];
  onInspectProperty: (property: PropertyListing) => void;
  onReviewOpportunity: (opportunity: InvestmentOpportunity) => void;
  onOpenPropertiesFlow: () => void;
  onOpenInvestFlow: () => void;
}

export const PropertyFlowsSection: React.FC<PropertyFlowsSectionProps> = ({
  properties,
  opportunities,
  onInspectProperty,
  onReviewOpportunity,
  onOpenPropertiesFlow,
  onOpenInvestFlow,
}) => {
  const [activeFlowId, setActiveFlowId] = useState<PropertyFlowConfig['id']>('purchase');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const activeFlow = useMemo(
    () => PROPERTY_FLOWS.find((f) => f.id === activeFlowId) || PROPERTY_FLOWS[0],
    [activeFlowId],
  );

  const flowCards = useMemo(() => {
    const propCards = activeFlow.propertyIds
      .map((id) => properties.find((p) => p.id === id))
      .filter((p): p is PropertyListing => Boolean(p))
      .map((p) => ({
        key: p.id,
        kind: 'property' as const,
        refCode: p.refCode,
        title: p.title,
        subtitle: `${p.location} · ${p.listingType}`,
        metricLabel: p.priceDisplay,
        metaLine: p.specs,
        status: p.status,
        imageUrl: p.imageUrl,
        imageAlt: p.imageAlt,
        onAction: () => onInspectProperty(p),
        actionLabel: 'Inspect building',
      }));

    const invCards = activeFlow.investmentIds
      .map((id) => opportunities.find((o) => o.id === id))
      .filter((o): o is InvestmentOpportunity => Boolean(o))
      .map((o) => ({
        key: o.id,
        kind: 'investment' as const,
        refCode: o.refCode,
        title: o.title,
        subtitle: `${o.location} · ${o.sponsor}`,
        metricLabel: `${o.minimumDisplay} min · ${o.projectedDisplay}`,
        metaLine: `${o.termMonths}-month term · ${o.unitsLeft} units left`,
        status: o.status,
        imageUrl: o.imageUrl,
        imageAlt: o.imageAlt,
        onAction: () => onReviewOpportunity(o),
        actionLabel: 'Review terms',
      }));

    return [...propCards, ...invCards];
  }, [activeFlow, properties, opportunities, onInspectProperty, onReviewOpportunity]);

  const cardCount = flowCards.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFlowId]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || cardCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cardCount);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, cardCount]);

  const handlePrev = () => {
    if (cardCount <= 1) return;
    setActiveIndex((prev) => (prev - 1 + cardCount) % cardCount);
  };

  const handleNext = () => {
    if (cardCount <= 1) return;
    setActiveIndex((prev) => (prev + 1) % cardCount);
  };

  return (
    <section
      id="property-flows"
      className="bg-light-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Header & Flow Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-primary">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Property Flows &amp; Architectural Collection</span>
            </div>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
              {activeFlow.headline}
            </h2>
            <p className="text-base text-light-on-surface-variant text-pretty">
              {activeFlow.summary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Property transaction flows"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-light-surface-container-low self-start lg:self-end"
          >
            {PROPERTY_FLOWS.map((flow) => {
              const isSelected = flow.id === activeFlowId;
              return (
                <button
                  key={flow.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFlowId(flow.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-lowest/60'
                  }`}
                >
                  {flow.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Step Flow Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {activeFlow.steps.map((step) => (
            <div
              key={step.number}
              className="p-4 rounded-xl bg-light-surface-container-low flex items-start gap-3"
            >
              <span className="font-mono text-sm font-semibold text-light-primary tabular-nums pt-0.5">
                {step.number}.
              </span>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-title text-sm font-semibold text-light-on-surface">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-light-on-surface-variant">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 3D Auto-Moving Architectural Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative rounded-2xl bg-light-surface-container-low/80 py-8 sm:py-10 px-3 sm:px-6 overflow-hidden"
        >
          {/* Subtle architectural stage floor glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 bottom-6 h-16 rounded-full bg-light-primary/12 blur-2xl"
          />

          <div
            className="relative mx-auto h-[430px] sm:h-[465px] w-full flex items-center justify-center"
            style={{ perspective: '1350px', transformStyle: 'preserve-3d' }}
          >
            {flowCards.map((card, idx) => {
              const isVerified = card.status === 'Verified';
              let offset = idx - activeIndex;
              if (offset > Math.floor(cardCount / 2)) offset -= cardCount;
              if (offset < -Math.floor(cardCount / 2)) offset += cardCount;

              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isBack = !isCenter && !isLeft && !isRight;

              let transform = 'translate3d(0px, 0px, 48px) rotateY(0deg) scale(1)';
              let zIndex = 30;
              let opacity = 1;

              if (isLeft) {
                transform = 'translate3d(-66%, 8px, -135px) rotateY(28deg) scale(0.86)';
                zIndex = 20;
                opacity = 0.88;
              } else if (isRight) {
                transform = 'translate3d(66%, 8px, -135px) rotateY(-28deg) scale(0.86)';
                zIndex = 20;
                opacity = 0.88;
              } else if (isBack) {
                transform = 'translate3d(0px, 16px, -280px) rotateY(0deg) scale(0.72)';
                zIndex = 10;
                opacity = 0;
              }

              return (
                <div
                  key={card.key}
                  style={{
                    transform,
                    zIndex,
                    opacity,
                    transformStyle: 'preserve-3d',
                    pointerEvents: isBack ? 'none' : 'auto',
                  }}
                  className="absolute w-[280px] sm:w-[360px] md:w-[400px] transition-[transform,opacity] duration-700 ease-out"
                >
                  <div className={isCenter && isAutoPlaying ? 'animate-3d-float' : ''}>
                    <article
                      onClick={() => {
                        if (!isCenter) setActiveIndex(idx);
                      }}
                      className={`rounded-xl overflow-hidden flex flex-col justify-between bg-light-surface-container-lowest transition-all duration-300 ${
                        isCenter
                          ? 'shadow-[0_26px_54px_-14px_rgba(14,21,15,0.34)]'
                          : 'shadow-[0_14px_30px_-10px_rgba(14,21,15,0.2)] cursor-pointer hover:shadow-[0_18px_36px_-10px_rgba(14,21,15,0.26)]'
                      }`}
                    >
                      <div>
                        <div className="relative h-52 sm:h-56 overflow-hidden">
                          <PropertyImage
                            src={card.imageUrl}
                            alt={card.imageAlt}
                            label={card.title}
                            className={`w-full h-full object-cover ${
                              isCenter && isAutoPlaying ? 'animate-3d-drift' : ''
                            }`}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent"
                          />
                          <span className="absolute bottom-2.5 left-3 font-mono text-[11px] font-semibold text-white/95 bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded tabular-nums">
                            {card.refCode}
                          </span>
                        </div>

                        <div className="p-4 sm:p-5 flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${
                                isVerified
                                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                                  : 'bg-warning-container text-on-warning-container'
                              }`}
                            >
                              {isVerified ? (
                                <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{card.status}</span>
                            </span>
                            <span className="text-xs text-light-on-surface-variant capitalize">
                              {card.kind} dossier
                            </span>
                          </div>

                          <div>
                            <h3 className="font-title text-base font-semibold text-light-on-surface truncate">
                              {card.title}
                            </h3>
                            <p className="text-xs text-light-on-surface-variant mt-0.5 truncate">
                              {card.subtitle}
                            </p>
                          </div>

                          <p className="font-title text-sm font-bold text-light-on-surface tabular-nums">
                            {card.metricLabel}
                          </p>
                          <p className="text-xs text-light-on-surface-variant truncate">
                            {card.metaLine}
                          </p>
                        </div>
                      </div>

                      <footer className="px-4 sm:px-5 py-3 bg-light-surface-container-low flex items-center justify-between">
                        <span className="text-xs text-light-on-surface-variant">
                          {isCenter ? 'Active 3D preview' : 'Click to focus'}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isCenter) {
                              setActiveIndex(idx);
                            } else {
                              card.onAction();
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline whitespace-nowrap"
                        >
                          <span>{isCenter ? card.actionLabel : 'Focus card'}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </footer>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3D Carousel Controls & Auto-Motion Toggle */}
          <div className="relative z-30 mt-5 flex flex-wrap items-center justify-between gap-3 pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous 3D property card"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container-lowest text-light-on-surface shadow-xs hover:bg-light-surface-container transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next 3D property card"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container-lowest text-light-on-surface shadow-xs hover:bg-light-surface-container transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause automatic 3D motion' : 'Resume automatic 3D motion'}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-md bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface shadow-xs hover:bg-light-surface-container transition-colors"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    <span>Auto 3D: On</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    <span>Auto 3D: Paused</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="3D property slides">
              {flowCards.map((card, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={card.key}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Focus ${card.title}`}
                    aria-pressed={isSelected}
                    className={`h-2 rounded-xs transition-all duration-300 ${
                      isSelected
                        ? 'w-7 bg-light-primary'
                        : 'w-2.5 bg-light-outline-variant hover:bg-light-outline'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onOpenInvestFlow}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-light-surface-container-low text-sm font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
          >
            <span>Explore Invest Marketplace ({opportunities.length} opportunities)</span>
            <ArrowRight className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenPropertiesFlow}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-light-surface-container-low text-sm font-semibold text-light-primary hover:bg-light-primary hover:text-white transition-colors duration-200"
          >
            <span>Open full Properties Marketplace Flow ({properties.length} listings)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

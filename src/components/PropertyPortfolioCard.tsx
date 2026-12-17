import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
} from 'lucide-react';
import { PropertyListing } from '../data/marketplaceData';
import { PropertyImage } from './PropertyImage';

export type CarouselEffectMode = 'stretch' | 'bulge' | 'drum' | 'stack';

export type PortfolioCardVisualState = 'active' | 'adjacent' | 'distant';

export const CAROUSEL_MOTION = {
  SWEEP_DURATION_MS: 480,
  HOVER_DURATION_MS: 220,
  TAB_SLIDE_MS: 320,
  WHEEL_DEBOUNCE_MS: 140,
  SPRING_EASE: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  GLIDE_EASE: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export const EFFECT_MODES: { id: CarouselEffectMode; label: string }[] = [
  { id: 'stretch', label: 'Stretch' },
  { id: 'bulge', label: 'Bulge' },
  { id: 'drum', label: 'Drum' },
  { id: 'stack', label: 'Stack' },
];

interface PropertyPortfolioCardProps {
  property: PropertyListing;
  visualState: PortfolioCardVisualState;
  effect: CarouselEffectMode;
  /** Signed slot distance from center card (-2..+2), including fractional drag delta */
  signedOffset: number;
  /** Normalized sweep velocity (0 at rest, up to 1 during rapid drag/scroll) */
  sweepVelocity: number;
  isSaved: boolean;
  onSelect: () => void;
  onInspect: () => void;
  onToggleSave: () => void;
}

/**
 * Computes GPU-only 3D perspective transforms matching the optical modes of
 * the "A tiny update to my portfolio" interactive card showcase.
 */
function computeCardTransform(
  offset: number,
  effect: CarouselEffectMode,
  sweepVelocity: number,
  isHovered: boolean,
  isPressed: boolean,
): {
  transform: string;
  opacity: number;
  filter: string;
  zIndex: number;
} {
  const abs = Math.abs(offset);
  const clampedOffset = Math.max(-2.4, Math.min(2.4, offset));
  const isCenter = abs < 0.35;
  const hoverScale = isCenter && isHovered ? 1.018 : 1;
  const pressScale = isCenter && isPressed ? 0.985 : 1;
  const extraScale = hoverScale * pressScale;

  // Responsive horizontal spread step
  const xStepPct = effect === 'stack' ? 68 : effect === 'drum' ? 84 : 92;
  const txPct = clampedOffset * xStepPct;

  let scale = 1;
  let rotateY = 0;
  let skewY = 0;
  let tz = 0;
  let scaleX = 1;
  let blurPx = 0;

  if (effect === 'stretch') {
    scale = Math.max(0.7, 1 - abs * 0.14);
    rotateY = -clampedOffset * 14;
    const stretchFlare = Math.min(1, abs * 0.55 + sweepVelocity * 0.45);
    scaleX = 1 + stretchFlare * 0.11;
    skewY = clampedOffset * (3.2 + sweepVelocity * 4.5);
    blurPx = abs > 0.35 ? Math.min(3, abs * 1.15 + sweepVelocity * 1.6) : sweepVelocity * 0.7;
    tz = -abs * 56;
  } else if (effect === 'bulge') {
    scale = isCenter ? 1.035 : Math.max(0.72, 0.86 - abs * 0.08);
    rotateY = -clampedOffset * 18;
    tz = isCenter ? 28 : -abs * 78;
    blurPx = abs > 0.5 ? Math.min(2, abs * 0.85) : 0;
  } else if (effect === 'drum') {
    const theta = clampedOffset * 0.52;
    scale = Math.max(0.74, Math.cos(theta * 0.7));
    rotateY = -clampedOffset * 28;
    tz = -Math.abs(Math.sin(theta)) * 130;
    blurPx = abs > 0.85 ? 1.2 : 0;
  } else {
    // 'stack'
    scale = Math.max(0.76, 1 - abs * 0.12);
    rotateY = -clampedOffset * 6;
    tz = -abs * 70;
  }

  const finalScale = scale * extraScale;
  const opacity = abs > 1.85 ? 0 : Math.max(0.32, 1 - abs * 0.32);
  const zIndex = Math.round(30 - abs * 10);

  return {
    transform: `translate3d(${txPct}%, 0, ${tz.toFixed(1)}px) scale(${finalScale.toFixed(4)}) scaleX(${scaleX.toFixed(4)}) rotateY(${rotateY.toFixed(2)}deg) skewY(${skewY.toFixed(2)}deg)`,
    opacity,
    filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
    zIndex,
  };
}

export const PropertyPortfolioCard: React.FC<PropertyPortfolioCardProps> = ({
  property,
  visualState,
  effect,
  signedOffset,
  sweepVelocity,
  isSaved,
  onSelect,
  onInspect,
  onToggleSave,
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const isActive = visualState === 'active';
  const isVerified = property.status === 'Verified';
  const computed = computeCardTransform(signedOffset, effect, sweepVelocity, hovered, pressed);

  const handleCardActivation = () => {
    if (isActive) {
      onInspect();
    } else {
      onSelect();
    }
  };

  return (
    <article
      aria-roledescription="slide"
      aria-label={`${property.title}, ${property.priceDisplay}, ${property.status}`}
      aria-current={isActive ? 'true' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        transform: computed.transform,
        opacity: computed.opacity,
        filter: computed.filter,
        zIndex: computed.zIndex,
        transition:
          sweepVelocity > 0.25
            ? 'none'
            : `transform ${CAROUSEL_MOTION.SWEEP_DURATION_MS}ms ${CAROUSEL_MOTION.GLIDE_EASE}, opacity ${CAROUSEL_MOTION.SWEEP_DURATION_MS}ms ${CAROUSEL_MOTION.GLIDE_EASE}, filter ${CAROUSEL_MOTION.SWEEP_DURATION_MS}ms ${CAROUSEL_MOTION.GLIDE_EASE}`,
        willChange: 'transform, opacity, filter',
      }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[272px] sm:w-[328px] md:w-[364px] h-[380px] sm:h-[430px] md:h-[462px] select-none"
    >
      <div
        role="button"
        tabIndex={isActive ? 0 : -1}
        onClick={handleCardActivation}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardActivation();
          }
        }}
        aria-label={
          isActive
            ? `Inspect full title dossier for ${property.title}`
            : `Focus ${property.title}`
        }
        className={`group relative w-full h-full rounded-[22px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
          isActive
            ? 'shadow-[var(--shadow-carousel-active)]'
            : 'shadow-[0_14px_34px_rgba(11,18,12,0.12)]'
        }`}
      >
        {/* Full-Bleed Verified Property Image */}
        <PropertyImage
          src={property.imageUrl}
          alt={property.imageAlt}
          label={property.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Optical Sheen Highlight (GPU Transform/Opacity Only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-tr from-transparent via-white/12 to-white/24"
        />

        {/* Chromatic Optical Rim on Stretch Side Cards */}
        {effect === 'stretch' && !isActive && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[22px] bg-gradient-to-r from-brand-emerald/25 via-transparent to-light-primary/25 mix-blend-screen"
          />
        )}

        {/* Measured Top Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-contact-bg/85 via-contact-bg/40 to-transparent"
        />

        {/* Measured Bottom Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-contact-bg/92 via-contact-bg/55 to-transparent"
        />

        {/* Top Editorial Content: Title + Subtitle + Bookmark Touch Target */}
        <div className="absolute inset-x-0 top-0 p-5 sm:p-6 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-white tracking-tight leading-snug line-clamp-2">
              {property.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm font-medium text-white/85 truncate">
              {property.location} · {property.listingType}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            aria-label={
              isSaved
                ? `Remove ${property.title} from saved`
                : `Save ${property.title}`
            }
            className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isSaved
                ? 'bg-light-primary text-white shadow-md'
                : 'bg-black/45 text-white backdrop-blur-md hover:bg-light-primary'
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Bottom Editorial Content: Price / Status Left, Ref ID & Inspect Cue Right */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/95 mb-1">
              {isVerified ? (
                <BadgeCheck className="w-3.5 h-3.5 text-light-inverse-primary shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-warning-container shrink-0" aria-hidden="true" />
              )}
              <span>{property.status}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{property.responsibleParty}</span>
            </div>
            <p className="font-title text-lg sm:text-xl font-bold text-white tabular-nums tracking-tight">
              {property.priceDisplay}
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-end gap-1">
            <span className="font-mono text-xs text-white/85 tabular-nums">
              {property.refCode}
            </span>
            {isActive && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-light-inverse-primary">
                <span>Inspect</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

interface PropertyCarouselStageProps {
  properties: PropertyListing[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onInspectProperty: (property: PropertyListing) => void;
}

export const PropertyCarouselStage: React.FC<PropertyCarouselStageProps> = ({
  properties,
  activeIndex,
  onChangeIndex,
  savedIds,
  onToggleSave,
  onInspectProperty,
}) => {
  const [effect, setEffect] = useState<CarouselEffectMode>('stretch');
  const [dragFraction, setDragFraction] = useState(0);
  const [sweepVelocity, setSweepVelocity] = useState(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const movedDistanceRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);

  const count = properties.length;

  const wrapOffset = useCallback(
    (itemIdx: number, centerPos: number) => {
      if (count === 0) return 0;
      let diff = itemIdx - centerPos;
      if (count > 2) {
        const half = count / 2;
        while (diff > half) diff -= count;
        while (diff < -half) diff += count;
      }
      return diff;
    },
    [count],
  );

  const stepIndex = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      const next = ((activeIndex + delta) % count + count) % count;
      setSweepVelocity(0.65);
      onChangeIndex(next);
      window.setTimeout(() => setSweepVelocity(0), CAROUSEL_MOTION.SWEEP_DURATION_MS * 0.65);
    },
    [activeIndex, count, onChangeIndex],
  );

  useEffect(() => {
    return () => {
      if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    };
  }, []);

  if (count === 0) return null;

  const activeProperty = properties[activeIndex] ?? properties[0];
  const activeModeIndex = EFFECT_MODES.findIndex((m) => m.id === effect);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow button clicks inside cards without hijacking clicks
    if ((e.target as HTMLElement).closest('button')) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    movedDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    movedDistanceRef.current = Math.max(movedDistanceRef.current, Math.abs(dx));

    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    const instVel = Math.min(1, Math.abs(e.clientX - lastXRef.current) / dt);
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;

    // 260px drag corresponds to 1 card shift
    setDragFraction(-dx / 260);
    setSweepVelocity(instVel);
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const threshold = 0.22;
    if (dragFraction > threshold) {
      stepIndex(1);
    } else if (dragFraction < -threshold) {
      stepIndex(-1);
    }
    setDragFraction(0);
    window.setTimeout(() => setSweepVelocity(0), 180);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(primaryDelta) < 8) return;
    e.preventDefault();
    wheelAccumRef.current += primaryDelta;
    if (Math.abs(wheelAccumRef.current) >= 48) {
      stepIndex(wheelAccumRef.current > 0 ? 1 : -1);
      wheelAccumRef.current = 0;
    }
    if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    wheelTimerRef.current = window.setTimeout(() => {
      wheelAccumRef.current = 0;
    }, CAROUSEL_MOTION.WHEEL_DEBOUNCE_MS);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepIndex(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepIndex(-1);
    }
  };

  const centerPosition = activeIndex + dragFraction;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Perspective Card Carousel Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Interactive verified properties deck — drag, scroll, or use arrow keys"
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={finishDrag}
        onWheel={handleWheel}
        className="relative w-full h-[440px] sm:h-[490px] md:h-[525px] overflow-hidden rounded-3xl bg-light-surface-container-lowest shadow-[0_12px_36px_rgba(14,21,15,0.06)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary touch-pan-y"
        style={{ perspective: '1300px' }}
      >
        {/* Subtle Radial Stage Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(0,107,51,0.06),transparent_64%)]"
        />

        {/* Previous / Next Touch-Safe Navigation Controls */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => stepIndex(-1)}
              aria-label="Previous property"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-light-surface-container-low/95 text-light-on-surface hover:bg-light-primary hover:text-white shadow-md flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepIndex(1)}
              aria-label="Next property"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-light-surface-container-low/95 text-light-on-surface hover:bg-light-primary hover:text-white shadow-md flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Cards Layer */}
        <div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {properties.map((property, index) => {
            const offset = wrapOffset(index, centerPosition);
            if (Math.abs(offset) > 2.35 && count > 4) return null;

            const abs = Math.abs(offset);
            const visualState: PortfolioCardVisualState =
              abs < 0.35 ? 'active' : abs < 1.35 ? 'adjacent' : 'distant';

            return (
              <PropertyPortfolioCard
                key={property.id}
                property={property}
                visualState={visualState}
                effect={effect}
                signedOffset={offset}
                sweepVelocity={sweepVelocity}
                isSaved={savedIds.includes(property.id)}
                onSelect={() => {
                  if (movedDistanceRef.current > 8) return;
                  onChangeIndex(index);
                }}
                onInspect={() => {
                  if (movedDistanceRef.current > 8) return;
                  onInspectProperty(property);
                }}
                onToggleSave={() => onToggleSave(property.id)}
              />
            );
          })}
        </div>

        {/* Counter Readout */}
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 text-xs font-mono text-light-on-surface-variant tabular-nums">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="hidden sm:inline font-sans font-medium text-light-on-surface">
            Click active card to inspect dossier
          </span>
        </div>
      </div>

      {/* Floating Segmented Control Matching Gahan Rao Effect Bar */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div
          role="tablist"
          aria-label="Carousel transition effect"
          className="relative inline-grid grid-cols-4 p-1.5 rounded-full bg-light-surface-container-lowest shadow-[0_8px_28px_rgba(14,21,15,0.08)]"
        >
          {/* Sliding Active Indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/4)] rounded-full bg-contact-bg"
            style={{
              transform: `translateX(${activeModeIndex * 100}%)`,
              transition: `transform ${CAROUSEL_MOTION.TAB_SLIDE_MS}ms ${CAROUSEL_MOTION.SPRING_EASE}`,
            }}
          />
          {EFFECT_MODES.map((mode) => {
            const selected = effect === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setEffect(mode.id)}
                className={`relative z-10 min-h-[40px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  selected
                    ? 'text-white'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onInspectProperty(activeProperty)}
          className="min-h-[44px] px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
        >
          Inspect active listing
        </button>
      </div>
    </div>
  );
};

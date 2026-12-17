import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  ArrowLeft,
  ArrowDown,
  ArrowRight,
  ShieldCheck,
  Building2,
  Search,
  X,
  Lock,
  Scale,
  AlertTriangle,
  ChevronDown,
  Calculator,
  Pause,
  Play,
} from 'lucide-react';
import {
  INVESTOR_FAQS,
  InvestmentOpportunity,
  VerificationStatus,
  formatMoney,
} from '../data/marketplaceData';
import { PropertyImage } from './PropertyImage';

interface GalleryShowcaseTile {
  id: string;
  imageUrl: string;
  imageAlt: string;
  caption: string;
  opportunityId: string;
}

const INVEST_GALLERY_ROW_1: GalleryShowcaseTile[] = [
  {
    id: 'gal-1',
    imageUrl: '/src/assets/images/inv_vi_waterfront_1797511209929.jpg',
    imageAlt: 'Victoria Island Waterfront Residences development in Lagos',
    caption: 'Victoria Island Waterfront',
    opportunityId: 'inv-vi-waterfront',
  },
  {
    id: 'gal-2',
    imageUrl: '/src/assets/images/hero_accra_skyline_residences_1797511499277.jpg',
    imageAlt: 'Airport Residential Courtyard Avenue in Accra',
    caption: 'Airport Residential Suites',
    opportunityId: 'inv-airport-suites',
  },
  {
    id: 'gal-3',
    imageUrl: '/src/assets/images/inv_abidjan_logistics_1797511209455.jpg',
    imageAlt: 'Abidjan Logistics and Cold-Chain Hub in Côte d’Ivoire',
    caption: 'Abidjan Logistics Hub',
    opportunityId: 'inv-abidjan-logistics',
  },
  {
    id: 'gal-4',
    imageUrl: '/src/assets/images/bldg_yaba_student_lofts_1797511401991.jpg',
    imageAlt: 'Yaba Tech Corridor Student Lofts in Lagos',
    caption: 'Yaba Tech Corridor Lofts',
    opportunityId: 'inv-yaba-student',
  },
  {
    id: 'gal-5',
    imageUrl: '/src/assets/images/bldg_dakar_coastal_tower_1797511402251.jpg',
    imageAlt: 'Almadies Atlantic Serviced Residences in Dakar',
    caption: 'Almadies Atlantic Residences',
    opportunityId: 'inv-dakar-hospitality',
  },
  {
    id: 'gal-6',
    imageUrl: '/src/assets/images/bldg_victoria_island_retail_1797511402093.jpg',
    imageAlt: 'Adeola Odeku Commercial Core plaza in Victoria Island',
    caption: 'Adeola Odeku Commercial Core',
    opportunityId: 'inv-adeola-commercial',
  },
  {
    id: 'gal-7',
    imageUrl: '/src/assets/images/hero_lagos_mixed_use_1797511207388.jpg',
    imageAlt: 'Contemporary mixed-use waterfront tower in Lagos',
    caption: 'Lagos Mixed-Use Waterfront',
    opportunityId: 'inv-vi-waterfront',
  },
  {
    id: 'gal-8',
    imageUrl: '/src/assets/images/bldg_abuja_villa_1797511400770.jpg',
    imageAlt: 'Maitama courtyard residential estate in Abuja',
    caption: 'Maitama Courtyard Residences',
    opportunityId: 'inv-yaba-student',
  },
];

const INVEST_GALLERY_ROW_2: GalleryShowcaseTile[] = [
  {
    id: 'gal-9',
    imageUrl: '/src/assets/images/hero_abidjan_lagoon_tower_1797511500042.jpg',
    imageAlt: 'Ébrié Lagoon Waterfront Residences in Abidjan',
    caption: 'Ébrié Lagoon Commercial SPV',
    opportunityId: 'inv-abidjan-logistics',
  },
  {
    id: 'gal-10',
    imageUrl: '/src/assets/images/prop_east_legon_apartments_1797511208454.jpg',
    imageAlt: 'East Legon & Airport Residential apartments in Accra',
    caption: 'Accra Serviced Courtyard',
    opportunityId: 'inv-airport-suites',
  },
  {
    id: 'gal-11',
    imageUrl: '/src/assets/images/prop_ikoyi_office_1797511208635.jpg',
    imageAlt: 'Ikoyi & Victoria Island commercial floor plate in Lagos',
    caption: 'Victoria Island Grade-A Core',
    opportunityId: 'inv-adeola-commercial',
  },
  {
    id: 'gal-12',
    imageUrl: '/src/assets/images/hero_dakar_atlantic_promenade_1797511502401.jpg',
    imageAlt: 'Dakar Atlantic Corniche coastal residences',
    caption: 'Dakar Corniche Suites',
    opportunityId: 'inv-dakar-hospitality',
  },
  {
    id: 'gal-13',
    imageUrl: '/src/assets/images/prop_lekki_terrace_1797511208801.jpg',
    imageAlt: 'Lekki Phase 1 modern residential terrace in Lagos',
    caption: 'Lagos Peninsula Residential',
    opportunityId: 'inv-vi-waterfront',
  },
  {
    id: 'gal-14',
    imageUrl: '/src/assets/images/bldg_cocody_duplex_1797511401295.jpg',
    imageAlt: 'Cocody modern development in Abidjan',
    caption: 'Cocody Institutional Asset',
    opportunityId: 'inv-abidjan-logistics',
  },
  {
    id: 'gal-15',
    imageUrl: '/src/assets/images/bldg_cantonments_suites_1797511401320.jpg',
    imageAlt: 'Cantonments hospitality suites in Accra',
    caption: 'Cantonments Hospitality SPV',
    opportunityId: 'inv-airport-suites',
  },
  {
    id: 'gal-16',
    imageUrl: '/src/assets/images/hero_abuja_courtyard_estate_1797511501105.jpg',
    imageAlt: 'Abuja architectural courtyard development',
    caption: 'Abuja Urban Yield Block',
    opportunityId: 'inv-yaba-student',
  },
];

interface InvestmentsSectionProps {
  opportunities: InvestmentOpportunity[];
  onReviewTerms: (opportunity: InvestmentOpportunity) => void;
  onBackHome: () => void;
  onOpenDevelop: () => void;
  onOpenTrustCentre: () => void;
}

export const InvestmentsSection: React.FC<InvestmentsSectionProps> = ({
  opportunities,
  onReviewTerms,
  onBackHome,
  onOpenDevelop,
  onOpenTrustCentre,
}) => {
  const [countryFilter, setCountryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | VerificationStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [galleryProgress, setGalleryProgress] = useState<number>(0.36);
  const [galleryHovered, setGalleryHovered] = useState<boolean>(false);
  const [galleryPlaying, setGalleryPlaying] = useState<boolean>(true);
  const directionRef = useRef<1 | -1>(1);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!galleryPlaying || galleryHovered || prefersReducedMotion) return;

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      setGalleryProgress((prev) => {
        let next = prev + directionRef.current * dt * 0.045;
        if (next >= 1) {
          next = 1;
          directionRef.current = -1;
        } else if (next <= 0) {
          next = 0;
          directionRef.current = 1;
        }
        return next;
      });
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [galleryPlaying, galleryHovered]);

  // Interactive Portfolio Yield Estimator state
  const [calcCurrency, setCalcCurrency] = useState<'NGN' | 'GHS' | 'XOF'>('NGN');
  const [calcAmount, setCalcAmount] = useState<number>(2000000);
  const [calcYieldPct, setCalcYieldPct] = useState<number>(15.2);
  const [calcMonths, setCalcMonths] = useState<number>(24);

  const hasActiveFilters =
    countryFilter !== 'All' ||
    statusFilter !== 'All' ||
    searchQuery.trim().length > 0;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return opportunities.filter((item) => {
      if (countryFilter !== 'All' && item.country !== countryFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q) &&
        !item.sponsor.toLowerCase().includes(q) &&
        !item.assetClass.toLowerCase().includes(q) &&
        !item.refCode.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [opportunities, countryFilter, statusFilter, searchQuery]);

  const resetFilters = () => {
    setCountryFilter('All');
    setStatusFilter('All');
    setSearchQuery('');
  };

  const handleCurrencyChange = (nextCurrency: 'NGN' | 'GHS' | 'XOF') => {
    setCalcCurrency(nextCurrency);
    if (nextCurrency === 'NGN') setCalcAmount(2000000);
    if (nextCurrency === 'GHS') setCalcAmount(25000);
    if (nextCurrency === 'XOF') setCalcAmount(1500000);
  };

  const estAnnualDistribution = Math.round(calcAmount * (calcYieldPct / 100));
  const estTotalHorizonDistribution = Math.round(estAnnualDistribution * (calcMonths / 12));
  const estTotalOutcome = calcAmount + estTotalHorizonDistribution;

  const currencyStep = calcCurrency === 'GHS' ? 5000 : 250000;
  const currencyMin = calcCurrency === 'GHS' ? 5000 : 250000;
  const currencyMax = calcCurrency === 'GHS' ? 250000 : 20000000;

  return (
    <section
      id="invest-flow"
      className="bg-light-surface-container-low min-h-screen pt-16 md:pt-20"
    >
      {/* Dedicated Invest Page Header */}
      <div className="bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:underline whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to landing page</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenTrustCentre}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-surface-container-low text-xs sm:text-sm font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200 whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
                <span>Public Trust Ledger</span>
              </button>
              <button
                type="button"
                onClick={onOpenDevelop}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>Submit development project</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-semibold text-light-primary">
                Fractional Capital Marketplace · {filtered.length} of {opportunities.length}{' '}
                opportunities shown
              </span>
              <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
                Invest in verified West African real estate, unit by unit
              </h1>
              <p className="text-base text-light-on-surface-variant text-pretty">
                Review SPV ownership terms, independent cost audits, custodial escrow protections,
                and plain-language risks before reserving fractional units.
              </p>
            </div>

            {/* 3-Step Capital Allocation Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:max-w-xl w-full">
              <div className="p-3 rounded-lg bg-light-secondary-container/50 text-xs">
                <span className="font-mono font-semibold text-light-primary">
                  01. Evaluate
                </span>
                <p className="text-light-on-surface font-medium mt-0.5">
                  Compare terms &amp; yield
                </p>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low text-xs">
                <span className="font-mono font-semibold text-light-on-surface-variant">
                  02. Verify
                </span>
                <p className="text-light-on-surface-variant mt-0.5">
                  Inspect title &amp; SPV audit
                </p>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low text-xs">
                <span className="font-mono font-semibold text-light-on-surface-variant">
                  03. Commit
                </span>
                <p className="text-light-on-surface-variant mt-0.5">
                  Reserve via trustee escrow
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Staggered Two-Row Property Image Showcase (Reference UI) */}
      <div
        className="w-full bg-[#F3EFE4] py-12 md:py-16 overflow-hidden"
        onMouseEnter={() => setGalleryHovered(true)}
        onMouseLeave={() => setGalleryHovered(false)}
      >
        {/* Editorial Offset Title Block */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10 md:mb-12">
          <div className="md:pl-[16%] lg:pl-[20%] max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] md:leading-[1.03] font-bold tracking-tight text-[#252A2C] text-balance">
              Assets that
              <br />
              make capital
              <br />
              work harder
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4A504C] leading-relaxed">
              Verified West African developments — click any property to inspect SPV terms and
              escrow checks.
            </p>
          </div>
        </div>

        {/* Full-Bleed Staggered Rows */}
        <div className="flex flex-col gap-5 select-none">
          {/* Row 1 */}
          <div
            className="flex items-center gap-5 w-max will-change-transform"
            style={{
              transform: `translate3d(${(-4 - galleryProgress * 22).toFixed(3)}%, 0, 0)`,
            }}
          >
            {INVEST_GALLERY_ROW_1.map((tile) => {
              const linkedOpp =
                opportunities.find((o) => o.id === tile.opportunityId) || opportunities[0];
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => linkedOpp && onReviewTerms(linkedOpp)}
                  aria-label={`Inspect investment terms for ${linkedOpp ? linkedOpp.title : tile.caption}`}
                  className="group relative w-[250px] sm:w-[320px] lg:w-[370px] h-[165px] sm:h-[205px] lg:h-[225px] shrink-0 rounded-2xl overflow-hidden bg-light-surface-container-lowest shadow-[0_10px_28px_rgba(14,21,15,0.1)] hover:shadow-[0_18px_38px_rgba(0,107,51,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-all duration-300 text-left"
                >
                  <PropertyImage
                    src={tile.imageUrl}
                    alt={tile.imageAlt}
                    label={tile.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-light-primary/95 via-light-primary/30 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                    <span className="font-mono text-[11px] font-semibold tracking-wide text-white/90">
                      {linkedOpp ? `${linkedOpp.refCode} · ${linkedOpp.projectedDisplay}` : 'Verified Asset'}
                    </span>
                    <span className="font-title text-sm sm:text-base font-bold leading-snug">
                      {linkedOpp ? linkedOpp.title : tile.caption}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-white">
                      <span>Review terms</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Row 2 (Staggered horizontal offset relative to Row 1) */}
          <div
            className="flex items-center gap-5 w-max will-change-transform"
            style={{
              transform: `translate3d(${(-13 - galleryProgress * 18).toFixed(3)}%, 0, 0)`,
            }}
          >
            {INVEST_GALLERY_ROW_2.map((tile) => {
              const linkedOpp =
                opportunities.find((o) => o.id === tile.opportunityId) || opportunities[0];
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => linkedOpp && onReviewTerms(linkedOpp)}
                  aria-label={`Inspect investment terms for ${linkedOpp ? linkedOpp.title : tile.caption}`}
                  className="group relative w-[250px] sm:w-[320px] lg:w-[370px] h-[165px] sm:h-[205px] lg:h-[225px] shrink-0 rounded-2xl overflow-hidden bg-light-surface-container-lowest shadow-[0_10px_28px_rgba(14,21,15,0.1)] hover:shadow-[0_18px_38px_rgba(0,107,51,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-all duration-300 text-left"
                >
                  <PropertyImage
                    src={tile.imageUrl}
                    alt={tile.imageAlt}
                    label={tile.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-light-primary/95 via-light-primary/30 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                    <span className="font-mono text-[11px] font-semibold tracking-wide text-white/90">
                      {linkedOpp ? `${linkedOpp.refCode} · ${linkedOpp.projectedDisplay}` : 'Verified Asset'}
                    </span>
                    <span className="font-title text-sm sm:text-base font-bold leading-snug">
                      {linkedOpp ? linkedOpp.title : tile.caption}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-white">
                      <span>Review terms</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Track & Explore Link (matching reference UI) */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => setGalleryPlaying((prev) => !prev)}
            aria-label={galleryPlaying ? 'Pause property gallery motion' : 'Play property gallery motion'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/8 hover:bg-light-primary hover:text-white text-[#252A2C] transition-colors duration-200"
          >
            {galleryPlaying ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Scroll property image showcase"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(galleryProgress * 100)}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              setGalleryProgress(ratio);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') setGalleryProgress((p) => Math.min(1, p + 0.1));
              if (e.key === 'ArrowLeft') setGalleryProgress((p) => Math.max(0, p - 0.1));
            }}
            className="relative w-56 sm:w-80 md:w-96 h-2 rounded-full bg-[#D8D3C6] cursor-pointer overflow-hidden"
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#252A2C] transition-[width] duration-75"
              style={{ width: `${Math.max(18, Math.round(18 + galleryProgress * 82))}%` }}
            />
          </div>

          <a
            href="#invest-opportunities-grid"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4A504C] hover:text-light-primary transition-colors whitespace-nowrap"
          >
            <span>See all {opportunities.length} opportunities</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Invest Workspace */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col gap-12">
        {/* Interactive Fractional Scenario Estimator — Institutional Workbench */}
        <div className="bg-light-surface-container-lowest rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(14,21,15,0.06)] flex flex-col gap-8">
          {/* Top Header Bar with Integrated Currency Switcher */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-light-primary">
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Fractional Yield &amp; Horizon Estimator</span>
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-light-on-surface text-balance">
                Model your allocation &amp; projected cashflow
              </h2>
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                Adjust ticket size, target annual yield, and lock-in horizon to simulate
                non-compounded pre-tax distributions across supported West African currencies.
              </p>
            </div>

            <div
              role="group"
              aria-label="Select settlement currency"
              className="inline-flex items-center p-1.5 rounded-xl bg-light-surface-container-low self-start md:self-end shrink-0"
            >
              {(
                [
                  { code: 'NGN', label: 'NGN · Naira' },
                  { code: 'GHS', label: 'GHS · Cedi' },
                  { code: 'XOF', label: 'XOF · CFA' },
                ] as const
              ).map(({ code, label }) => {
                const active = calcCurrency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleCurrencyChange(code)}
                    className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-colors duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-xs'
                        : 'text-light-on-surface-variant hover:bg-light-primary hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Asymmetric Modeling Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Interactive Control Deck */}
            <div className="lg:col-span-6 rounded-2xl bg-light-surface-container-low p-6 sm:p-7 flex flex-col justify-between gap-7">
              {/* Ticket Size + Quick Presets */}
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="calc-amount"
                    className="text-sm font-semibold text-light-on-surface"
                  >
                    Capital commitment
                  </label>
                  <span className="font-mono text-lg font-bold text-light-primary tabular-nums">
                    {formatMoney(calcAmount, calcCurrency)}
                  </span>
                </div>
                <input
                  id="calc-amount"
                  type="range"
                  min={currencyMin}
                  max={currencyMax}
                  step={currencyStep}
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] font-mono text-light-on-surface-variant tabular-nums">
                  <span>{formatMoney(currencyMin, calcCurrency)}</span>
                  <span>{formatMoney(currencyMax / 2, calcCurrency)}</span>
                  <span>{formatMoney(currencyMax, calcCurrency)}</span>
                </div>

                {/* Quick Ticket Presets */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {(calcCurrency === 'GHS'
                    ? [10000, 25000, 75000, 150000]
                    : [500000, 2000000, 5000000, 10000000]
                  ).map((preset) => {
                    const selected = calcAmount === preset;
                    const compactLabel =
                      preset >= 1000000
                        ? `${preset / 1000000}M`
                        : `${preset / 1000}k`;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCalcAmount(preset)}
                        className={`py-2 px-2 rounded-lg font-mono text-xs font-semibold transition-colors duration-200 ${
                          selected
                            ? 'bg-light-primary text-light-on-primary shadow-xs'
                            : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-primary hover:text-white'
                        }`}
                      >
                        {calcCurrency} {compactLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Assumed Yield Slider */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="calc-yield"
                    className="text-sm font-semibold text-light-on-surface"
                  >
                    Target annual distribution rate
                  </label>
                  <span className="font-mono text-base font-bold text-light-on-surface tabular-nums">
                    {calcYieldPct.toFixed(1)}% p.a.
                  </span>
                </div>
                <input
                  id="calc-yield"
                  type="range"
                  min={10}
                  max={18}
                  step={0.2}
                  value={calcYieldPct}
                  onChange={(e) => setCalcYieldPct(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] font-mono text-light-on-surface-variant">
                  <span>10.0% Conservative</span>
                  <span>14.5% Benchmark</span>
                  <span>18.0% Core+</span>
                </div>
              </div>

              {/* Holding Horizon Selector */}
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-light-on-surface">
                  SPV holding horizon
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { months: 18, note: 'Short cycle' },
                    { months: 24, note: 'Standard SPV' },
                    { months: 36, note: 'Yield core' },
                  ].map(({ months, note }) => {
                    const selected = calcMonths === months;
                    return (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setCalcMonths(months)}
                        className={`p-3 rounded-xl text-left transition-colors duration-200 ${
                          selected
                            ? 'bg-light-primary text-light-on-primary shadow-sm'
                            : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-primary hover:text-white group'
                        }`}
                      >
                        <span className="block font-mono text-sm font-bold tabular-nums">
                          {months} months
                        </span>
                        <span
                          className={`block text-[11px] mt-0.5 ${
                            selected
                              ? 'text-white/85'
                              : 'text-light-on-surface-variant group-hover:text-white/85'
                          }`}
                        >
                          {note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: High-Contrast Institutional Yield Output Panel */}
            <div className="lg:col-span-6 rounded-2xl bg-contact-bg text-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_40px_rgba(11,18,12,0.16)]">
              {/* Headline Maturity Metric */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-contact-muted">
                    Projected Value at Maturity ({calcMonths} mo)
                  </span>
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-contact-surface text-brand-emerald tabular-nums">
                    +{((estTotalHorizonDistribution / calcAmount) * 100).toFixed(1)}% total gain
                  </span>
                </div>
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums mt-1">
                  {formatMoney(estTotalOutcome, calcCurrency)}
                </p>
              </div>

              {/* Dynamic Principal vs Projected Return Visual Bar */}
              <div className="flex flex-col gap-2.5">
                <div className="w-full h-3.5 rounded-full bg-contact-surface overflow-hidden flex">
                  <div
                    className="h-full bg-white/30 transition-all duration-300"
                    style={{
                      width: `${Math.round((calcAmount / estTotalOutcome) * 100)}%`,
                    }}
                  />
                  <div
                    className="h-full bg-brand-emerald transition-all duration-300"
                    style={{
                      width: `${Math.max(
                        4,
                        100 - Math.round((calcAmount / estTotalOutcome) * 100),
                      )}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-contact-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-white/30 inline-block" />
                    Principal ({Math.round((calcAmount / estTotalOutcome) * 100)}%)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-brand-emerald font-medium">
                    <span className="w-2.5 h-2.5 rounded-xs bg-brand-emerald inline-block" />
                    Est. Yield ({100 - Math.round((calcAmount / estTotalOutcome) * 100)}%)
                  </span>
                </div>
              </div>

              {/* 3-Column Metric Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 sm:p-5 rounded-xl bg-contact-surface">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-contact-muted">
                    Principal
                  </p>
                  <p className="font-mono text-sm sm:text-base font-bold text-white tabular-nums mt-1">
                    {formatMoney(calcAmount, calcCurrency)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-contact-muted">
                    Annual Yield
                  </p>
                  <p className="font-mono text-sm sm:text-base font-bold text-brand-emerald tabular-nums mt-1">
                    {formatMoney(estAnnualDistribution, calcCurrency)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-contact-muted">
                    Total Return
                  </p>
                  <p className="font-mono text-sm sm:text-base font-bold text-white tabular-nums mt-1">
                    {formatMoney(estTotalHorizonDistribution, calcCurrency)}
                  </p>
                </div>
              </div>

              {/* Footer Regulatory Note + Action */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-contact-muted leading-relaxed max-w-sm">
                  Non-compounded pre-tax illustration. Actual returns depend on asset occupancy,
                  construction completion, and exit pricing.
                </p>
                <a
                  href="#invest-opportunities-grid"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-brand-emerald text-white text-xs font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  <span>Compare live SPVs</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar + Investment Opportunities Grid */}
        <div id="invest-opportunities-grid" className="flex flex-col gap-6 scroll-mt-24">
          <div className="bg-light-surface-container-lowest rounded-xl p-4 shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project, city, sponsor, or DMV ID..."
                aria-label="Search investment opportunities"
                className="w-full pl-9 pr-8 py-2 rounded-md bg-light-surface-container-low text-sm text-light-on-surface placeholder:text-light-outline focus:outline-2 focus:outline-light-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-outline hover:text-light-on-surface"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-light-on-surface-variant">
                <span>Market</span>
                <select
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="rounded-md bg-light-surface-container-low px-2.5 py-1.5 text-sm font-medium text-light-on-surface focus:outline-2 focus:outline-light-primary"
                >
                  <option value="All">All West Africa</option>
                  <option value="Nigeria">Nigeria</option>
                  <option value="Ghana">Ghana</option>
                  <option value="Côte d'Ivoire">Côte d&apos;Ivoire</option>
                  <option value="Senegal">Senegal</option>
                </select>
              </label>

              <div
                role="group"
                aria-label="Filter investments by verification status"
                className="inline-flex items-center p-1 rounded-md bg-light-surface-container-low"
              >
                {(['All', 'Verified', 'Under review'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                      statusFilter === status
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-light-primary hover:underline whitespace-nowrap"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-xl p-10 text-center shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col items-center gap-3">
              <p className="font-title text-lg font-semibold text-light-on-surface">
                No investment opportunities match these filters
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
              >
                Show all opportunities
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filtered.map((item) => {
                const isVerified = item.status === 'Verified';
                return (
                  <article
                    key={item.id}
                    className="h-full bg-light-surface-container-lowest rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(14,21,15,0.06)] hover:shadow-[0_14px_32px_rgba(14,21,15,0.12)] flex flex-col justify-between transition-shadow"
                  >
                    <div>
                      <div className="p-6 flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            role="status"
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold ${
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
                            <span>{item.status}</span>
                          </span>
                          <span className="font-mono text-xs font-medium text-light-on-surface-variant tabular-nums">
                            {item.refCode}
                          </span>
                        </div>

                        <header>
                          <h2 className="font-title text-xl font-semibold text-light-on-surface">
                            {item.title}
                          </h2>
                          <p className="text-xs text-light-on-surface-variant mt-0.5">
                            {item.location} · {item.sponsor}
                          </p>
                          <p className="text-xs text-light-primary font-medium mt-1.5">
                            {item.assetClass}
                          </p>
                        </header>

                        <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-light-surface-container-low">
                          <div>
                            <p className="text-xs text-light-on-surface-variant">
                              Minimum
                            </p>
                            <p className="font-title text-base font-semibold text-light-on-surface tabular-nums">
                              {item.minimumDisplay}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-light-on-surface-variant">
                              Projected (est.)
                            </p>
                            <p className="font-title text-base font-semibold text-light-primary tabular-nums">
                              {item.projectedDisplay}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-light-on-surface-variant">
                              Allocation committed
                            </span>
                            <span className="font-semibold text-light-on-surface tabular-nums">
                              {item.committedPct}% ({item.unitsLeft} units left)
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                            <div
                              className="h-full bg-brand-emerald rounded-full transition-all duration-300"
                              style={{ width: `${item.committedPct}%` }}
                            />
                          </div>
                        </div>

                        <p className="text-xs text-light-on-surface-variant">
                          Escrow: {item.escrowBank}
                        </p>
                      </div>
                    </div>

                    <footer className="px-6 py-4 bg-light-surface-container-low flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-light-on-surface-variant tabular-nums">
                        {item.termMonths}-month term
                      </span>
                      <button
                        type="button"
                        onClick={() => onReviewTerms(item)}
                        className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
                      >
                        Review terms
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Investor Safeguards & Governance Structures */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-light-surface-container-lowest shadow-[0_8px_24px_rgba(14,21,15,0.05)] flex flex-col gap-2.5">
            <Lock className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <h3 className="font-title text-base font-semibold text-light-on-surface">
              Ring-fenced custodial escrow
            </h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Investor commitments remain in named trustee or bank custodial accounts and disburse
              only against verified construction or closing milestones.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-light-surface-container-lowest shadow-[0_8px_24px_rgba(14,21,15,0.05)] flex flex-col gap-2.5">
            <Scale className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <h3 className="font-title text-base font-semibold text-light-on-surface">
              Audited SPV title separation
            </h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Each development is ring-fenced in a dedicated SPV holding the verified C of O,
              Lands Commission lease, ACD, or Titre Foncier.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-light-surface-container-lowest shadow-[0_8px_24px_rgba(14,21,15,0.05)] flex flex-col gap-2.5">
            <AlertTriangle className="w-5 h-5 text-warning" aria-hidden="true" />
            <h3 className="font-title text-base font-semibold text-light-on-surface">
              Plain-language risk disclosure
            </h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Every raise documents cost-inflation, occupancy, illiquidity, and local currency
              factors upfront. No return projection is ever guaranteed.
            </p>
          </div>
        </div>

        {/* Investor FAQ */}
        <div className="bg-light-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_8px_24px_rgba(14,21,15,0.05)]">
          <h2 className="font-headline text-xl md:text-2xl font-bold text-light-on-surface mb-4">
            Investor safeguards &amp; frequently asked questions
          </h2>
          <div className="flex flex-col gap-3">
            {INVESTOR_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="p-4 rounded-lg bg-light-surface-container-low"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-title text-sm md:text-base font-semibold text-light-on-surface hover:text-light-primary transition-colors duration-150"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-light-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-light-on-surface-variant max-w-3xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  Search,
  Bookmark,
  X,
  ArrowLeft,
  ShieldCheck,
  Tag,
  ArrowUpRight,
} from 'lucide-react';
import { PropertyListing, VerificationStatus } from '../data/marketplaceData';
import { PropertyCarouselStage } from './PropertyPortfolioCard';
import { PropertyImage } from './PropertyImage';

interface PropertiesSectionProps {
  properties: PropertyListing[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onInspectProperty: (property: PropertyListing) => void;
  onBackHome: () => void;
  onOpenSell: () => void;
  onOpenTrustCentre: () => void;
}

export const PropertiesSection: React.FC<PropertiesSectionProps> = ({
  properties,
  savedIds,
  onToggleSave,
  onInspectProperty,
  onBackHome,
  onOpenSell,
  onOpenTrustCentre,
}) => {
  const [countryFilter, setCountryFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | VerificationStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const hasActiveFilters =
    countryFilter !== 'All' ||
    typeFilter !== 'All' ||
    statusFilter !== 'All' ||
    searchQuery.trim().length > 0;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return properties.filter((item) => {
      if (countryFilter !== 'All' && item.country !== countryFilter) return false;
      if (typeFilter !== 'All' && item.listingType !== typeFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q) &&
        !item.responsibleParty.toLowerCase().includes(q) &&
        !item.refCode.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [properties, countryFilter, typeFilter, statusFilter, searchQuery]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const resetFilters = () => {
    setCountryFilter('All');
    setTypeFilter('All');
    setStatusFilter('All');
    setSearchQuery('');
    setActiveIndex(0);
  };

  return (
    <section
      id="properties-flow"
      className="bg-light-surface-container-low min-h-screen pt-16 md:pt-20"
    >
      {/* Dedicated Flow Header */}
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
                onClick={onOpenSell}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <Tag className="w-4 h-4" aria-hidden="true" />
                <span>List a property</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-semibold text-light-primary">
                Verified Property Acquisition Flow · {filtered.length} of {properties.length} listings shown
              </span>
              <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
                Browse verified properties across West Africa
              </h1>
              <p className="text-base text-light-on-surface-variant text-pretty">
                Filter by market, transaction type, or verification status, then sweep the interactive
                card stage and inspect full title records before requesting a viewing.
              </p>
            </div>

            {/* 3-Step Flow Progress Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:max-w-xl w-full">
              <div className="p-3 rounded-lg bg-light-secondary-container/50 text-xs">
                <span className="font-mono font-semibold text-light-primary">
                  01. Shortlist
                </span>
                <p className="text-light-on-surface font-medium mt-0.5">
                  Filter verified listings
                </p>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low text-xs">
                <span className="font-mono font-semibold text-light-on-surface-variant">
                  02. Inspect
                </span>
                <p className="text-light-on-surface-variant mt-0.5">
                  Review title &amp; reviewer
                </p>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low text-xs">
                <span className="font-mono font-semibold text-light-on-surface-variant">
                  03. Transact
                </span>
                <p className="text-light-on-surface-variant mt-0.5">
                  Book viewing &amp; escrow
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Interactive Showcase Stage */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col gap-10">
        <div className="bg-light-surface-container-lowest rounded-xl p-4 shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Search city, neighborhood, developer, or ID..."
              aria-label="Search properties"
              className="w-full pl-9 pr-8 py-2 rounded-md bg-light-surface-container-low text-sm text-light-on-surface placeholder:text-light-outline focus:outline-2 focus:outline-light-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveIndex(0);
                }}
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
                onChange={(e) => {
                  setCountryFilter(e.target.value);
                  setActiveIndex(0);
                }}
                className="rounded-md bg-light-surface-container-low px-2.5 py-1.5 text-sm font-medium text-light-on-surface focus:outline-2 focus:outline-light-primary"
              >
                <option value="All">All West Africa</option>
                <option value="Nigeria">Nigeria</option>
                <option value="Ghana">Ghana</option>
                <option value="Côte d'Ivoire">Côte d&apos;Ivoire</option>
                <option value="Senegal">Senegal</option>
              </select>
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-light-on-surface-variant">
              <span>Type</span>
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setActiveIndex(0);
                }}
                className="rounded-md bg-light-surface-container-low px-2.5 py-1.5 text-sm font-medium text-light-on-surface focus:outline-2 focus:outline-light-primary"
              >
                <option value="All">All types</option>
                <option value="For sale">For sale</option>
                <option value="Commercial rent">Commercial rent</option>
                <option value="Residential rent">Residential rent</option>
              </select>
            </label>

            <div
              role="group"
              aria-label="Filter by verification status"
              className="inline-flex items-center p-1 rounded-md bg-light-surface-container-low"
            >
              {(['All', 'Verified', 'Under review'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(status);
                    setActiveIndex(0);
                  }}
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

        {/* Interactive Perspective Carousel Stage + Directory Strip */}
        {filtered.length === 0 ? (
          <div className="bg-light-surface-container-lowest rounded-xl p-10 text-center shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col items-center gap-3">
            <p className="font-title text-lg font-semibold text-light-on-surface">
              No listings match these filters
            </p>
            <p className="text-sm text-light-on-surface-variant max-w-md">
              Try clearing your search term or widening the country and verification status filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-1 px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              Show all listings
            </button>
          </div>
        ) : (
          <>
            <PropertyCarouselStage
              properties={filtered}
              activeIndex={safeActiveIndex}
              onChangeIndex={setActiveIndex}
              savedIds={savedIds}
              onToggleSave={onToggleSave}
              onInspectProperty={onInspectProperty}
            />

            {/* Complete Directory Index Strip (Zero Borders, Deep Green Hover) */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-headline text-lg font-bold text-light-on-surface">
                  All matching property records
                </h2>
                <span className="text-xs font-mono text-light-on-surface-variant tabular-nums">
                  Select a card to center or inspect
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((property, index) => {
                  const isVerified = property.status === 'Verified';
                  const isSaved = savedIds.includes(property.id);
                  const isCentered = index === safeActiveIndex;

                  return (
                    <article
                      key={property.id}
                      className={`group rounded-xl p-4 transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                        isCentered
                          ? 'bg-light-primary text-white shadow-[0_12px_28px_rgba(0,107,51,0.22)]'
                          : 'bg-light-surface-container-lowest hover:bg-light-primary text-light-on-surface shadow-[0_6px_18px_rgba(14,21,15,0.05)]'
                      }`}
                      onClick={() => setActiveIndex(index)}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                          <PropertyImage
                            src={property.imageUrl}
                            alt={property.imageAlt}
                            label={property.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                            {isVerified ? (
                              <BadgeCheck
                                className={`w-3.5 h-3.5 shrink-0 transition-colors duration-200 ${
                                  isCentered
                                    ? 'text-light-inverse-primary'
                                    : 'text-light-primary group-hover:text-light-inverse-primary'
                                }`}
                                aria-hidden="true"
                              />
                            ) : (
                              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span
                              className={`font-mono tabular-nums transition-colors duration-200 ${
                                isCentered
                                  ? 'text-white/90'
                                  : 'text-light-on-surface-variant group-hover:text-white/90'
                              }`}
                            >
                              {property.refCode}
                            </span>
                          </div>
                          <h3
                            className={`font-title text-sm font-bold truncate transition-colors duration-200 ${
                              isCentered ? 'text-white' : 'text-light-on-surface group-hover:text-white'
                            }`}
                          >
                            {property.title}
                          </h3>
                          <p
                            className={`text-xs font-semibold tabular-nums transition-colors duration-200 ${
                              isCentered
                                ? 'text-white/90'
                                : 'text-light-primary group-hover:text-white/95'
                            }`}
                          >
                            {property.priceDisplay}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(property.id);
                          }}
                          aria-label={
                            isSaved
                              ? `Remove ${property.title} from saved`
                              : `Save ${property.title}`
                          }
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                            isCentered
                              ? 'bg-white/15 text-white hover:bg-white/25'
                              : 'bg-light-surface-container-low text-light-on-surface group-hover:bg-white/15 group-hover:text-white'
                          }`}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectProperty(property);
                          }}
                          aria-label={`Inspect ${property.title}`}
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                            isCentered
                              ? 'bg-white text-light-primary hover:bg-light-surface-container-low'
                              : 'bg-light-surface-container-low text-light-primary group-hover:bg-white group-hover:text-light-primary'
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

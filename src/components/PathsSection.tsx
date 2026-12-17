import React from 'react';
import { Home, PieChart, Building2, Tag, ArrowRight } from 'lucide-react';

interface PathsSectionProps {
  onSelectBuyOrRent: () => void;
  onSelectInvest: () => void;
  onSelectDevelop: () => void;
  onSelectSell: () => void;
}

export const PathsSection: React.FC<PathsSectionProps> = ({
  onSelectBuyOrRent,
  onSelectInvest,
  onSelectDevelop,
  onSelectSell,
}) => {
  return (
    <section id="paths" className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface">
          Choose your path
        </h2>
        <p className="text-base text-light-on-surface-variant max-w-prose">
          Dedicated experiences for property seekers, fractional investors, developers, and property
          owners.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        <button
          type="button"
          onClick={onSelectBuyOrRent}
          className="h-full text-left bg-light-surface-container-lowest hover:bg-light-primary rounded-xl p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(14,21,15,0.06)] hover:shadow-[0_14px_32px_rgba(0,107,51,0.22)] transition-colors duration-200 group"
        >
          <div className="flex flex-col gap-3">
            <Home className="w-6 h-6 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
            <h3 className="font-title text-xl font-semibold text-light-on-surface group-hover:text-white transition-colors duration-200">
              Buy or rent
            </h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant group-hover:text-white/90 transition-colors duration-200">
              Search verified residential and commercial listings by location, price, and type.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-light-primary group-hover:text-white group-hover:underline transition-colors duration-200">
            <span>Browse properties</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={onSelectInvest}
          className="h-full text-left bg-light-surface-container-lowest hover:bg-light-primary rounded-xl p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(14,21,15,0.06)] hover:shadow-[0_14px_32px_rgba(0,107,51,0.22)] transition-colors duration-200 group"
        >
          <div className="flex flex-col gap-3">
            <PieChart className="w-6 h-6 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
            <h3 className="font-title text-xl font-semibold text-light-on-surface group-hover:text-white transition-colors duration-200">Invest</h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant group-hover:text-white/90 transition-colors duration-200">
              Review investment terms, risks, and supporting documents before committing capital.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-light-primary group-hover:text-white group-hover:underline transition-colors duration-200">
            <span>View opportunities</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={onSelectDevelop}
          className="h-full text-left bg-light-surface-container-lowest hover:bg-light-primary rounded-xl p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(14,21,15,0.06)] hover:shadow-[0_14px_32px_rgba(0,107,51,0.22)] transition-colors duration-200 group"
        >
          <div className="flex flex-col gap-3">
            <Building2 className="w-6 h-6 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
            <h3 className="font-title text-xl font-semibold text-light-on-surface group-hover:text-white transition-colors duration-200">Develop</h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant group-hover:text-white/90 transition-colors duration-200">
              Submit verified development projects, reach qualified investors, and report progress.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-light-primary group-hover:text-white group-hover:underline transition-colors duration-200">
            <span>Partner with us</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={onSelectSell}
          className="h-full text-left bg-light-surface-container-lowest hover:bg-light-primary rounded-xl p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(14,21,15,0.06)] hover:shadow-[0_14px_32px_rgba(0,107,51,0.22)] transition-colors duration-200 group"
        >
          <div className="flex flex-col gap-3">
            <Tag className="w-6 h-6 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
            <h3 className="font-title text-xl font-semibold text-light-on-surface group-hover:text-white transition-colors duration-200">
              Sell property
            </h3>
            <p className="text-sm leading-relaxed text-light-on-surface-variant group-hover:text-white/90 transition-colors duration-200">
              Complete guided verification, publish credible listings, and manage buyer inquiries.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-light-primary group-hover:text-white group-hover:underline transition-colors duration-200">
            <span>List a property</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </section>
  );
};

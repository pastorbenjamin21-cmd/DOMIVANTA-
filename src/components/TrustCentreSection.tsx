import React from 'react';
import { ShieldCheck, FileCheck2, UserCheck, CalendarCheck2, Scale } from 'lucide-react';

interface TrustCentreSectionProps {
  onOpenTrustCentre: () => void;
}

export const TrustCentreSection: React.FC<TrustCentreSectionProps> = ({
  onOpenTrustCentre,
}) => {
  return (
    <section
      id="trust-centre"
      className="bg-light-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface">
              How verification works
            </h2>
            <p className="text-base leading-relaxed text-light-on-surface-variant max-w-prose text-pretty">
              A badge alone is never enough. Every property, developer, and investment opportunity
              records what was reviewed, who checked it, when it was verified, and what risks
              remain.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenTrustCentre}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Explore Trust Centre</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-light-surface-container-low flex flex-col gap-2">
              <FileCheck2 className="w-5 h-5 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-base font-semibold text-light-on-surface">
                1. What is checked
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                Ownership title, building permits, developer corporate registration, and financial
                assumptions.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-light-surface-container-low flex flex-col gap-2">
              <UserCheck className="w-5 h-5 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-base font-semibold text-light-on-surface">
                2. Who checks it
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                Named DOMIVANTA compliance and legal reviewers. Users can never award themselves
                verified status.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-light-surface-container-low flex flex-col gap-2">
              <CalendarCheck2 className="w-5 h-5 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-base font-semibold text-light-on-surface">
                3. When it was checked
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                Exact verification timestamp and revalidation schedule so expired records lose
                Verified status automatically.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-light-surface-container-low flex flex-col gap-2">
              <Scale className="w-5 h-5 text-light-primary" aria-hidden="true" />
              <h3 className="font-title text-base font-semibold text-light-on-surface">
                4. Scope and limits
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                Plain-language disclosure of what verification covers and what market or construction
                risks remain.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

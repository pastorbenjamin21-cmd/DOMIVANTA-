import React from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  FileText,
  HelpCircle,
  Mail,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  CONTACT_INFO,
  MARKETPLACE_POLICIES,
  PolicyId,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/marketplaceData';
import { WhatsAppIcon } from './WhatsAppWidget';

interface PolicyPageProps {
  activePolicyId: PolicyId;
  onSelectPolicy: (id: PolicyId) => void;
  onBackHome: () => void;
  onOpenFaq: () => void;
  onOpenTrustCentre: () => void;
  onOpenReport: () => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({
  activePolicyId,
  onSelectPolicy,
  onBackHome,
  onOpenFaq,
  onOpenTrustCentre,
  onOpenReport,
}) => {
  const activePolicy =
    MARKETPLACE_POLICIES.find((p) => p.id === activePolicyId) ?? MARKETPLACE_POLICIES[0];

  return (
    <section
      id="policies"
      className="bg-light-surface-container-low min-h-screen pt-16 md:pt-20"
    >
      {/* Dedicated Policy Center Header */}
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
                onClick={onOpenFaq}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-surface-container-low text-xs sm:text-sm font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200 whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
                <span>FAQ</span>
              </button>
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
                onClick={onOpenReport}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>Report suspicious activity</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-primary mb-2">
                Governance &amp; Legal Standards
              </p>
              <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-light-on-surface">
                Legal, Compliance &amp; Marketplace Policies
              </h1>
              <p className="mt-2 text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                Every rule governing property verification, buyer &amp; investor KYC, ring-fenced
                escrow settlement, privacy, risk disclosure, and platform conduct across DOMIVANTA.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left shrink-0">
              <div className="px-4 py-3 rounded-lg bg-light-surface-container-low">
                <p className="font-title text-lg font-bold text-light-on-surface tabular-nums">
                  {MARKETPLACE_POLICIES.length}
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Published policies
                </p>
              </div>
              <div className="px-4 py-3 rounded-lg bg-light-surface-container-low">
                <p className="font-title text-lg font-bold text-light-primary">
                  7 Markets
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  West Africa scope
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1 px-4 py-3 rounded-lg bg-light-surface-container-low">
                <p className="font-mono text-sm font-bold text-light-on-surface">
                  Dec 2026
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Latest revision
                </p>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet quick switcher */}
          <div className="lg:hidden flex flex-wrap gap-2 pt-2">
            {MARKETPLACE_POLICIES.map((policy) => {
              const selected = policy.id === activePolicy.id;
              return (
                <button
                  key={policy.id}
                  type="button"
                  onClick={() => onSelectPolicy(policy.id)}
                  className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-primary hover:text-white'
                  }`}
                >
                  {policy.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Policy Reader Layout */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Index */}
        <aside className="hidden lg:flex lg:col-span-4 flex-col gap-4 sticky top-24">
          <div className="p-4 rounded-xl bg-light-surface-container-lowest shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col gap-1.5">
            <p className="px-2 pb-2 font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
              Policy Directory ({MARKETPLACE_POLICIES.length})
            </p>
            {MARKETPLACE_POLICIES.map((policy, idx) => {
              const selected = policy.id === activePolicy.id;
              return (
                <button
                  key={policy.id}
                  type="button"
                  onClick={() => onSelectPolicy(policy.id)}
                  aria-current={selected ? 'page' : undefined}
                  className={`w-full px-3 py-2.5 rounded-md text-left flex items-center gap-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <span className="font-mono text-xs tabular-nums opacity-75">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{policy.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-xl bg-light-surface-container-lowest shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-light-on-surface">
              <Scale className="w-4 h-4 text-light-primary" aria-hidden="true" />
              <span>Compliance &amp; Legal Enquiries</span>
            </div>
            <p className="text-xs text-light-on-surface-variant leading-relaxed">
              Need clarification on title verification rules, escrow refunds, or data privacy?
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello DOMIVANTA Compliance, I have a question regarding the ${activePolicy.title}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={buildMailtoUrl(
                  `Policy Enquiry: ${activePolicy.title}`,
                  `Hello DOMIVANTA Compliance,\n\nI have a question regarding the ${activePolicy.title}:`,
                )}
                className="group inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
              >
                <Mail className="w-3.5 h-3.5 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Main Policy Document */}
        <article className="lg:col-span-8 rounded-xl bg-light-surface-container-lowest p-6 sm:p-8 flex flex-col gap-6 shadow-[0_8px_24px_rgba(14,21,15,0.06)]">
          <div className="flex flex-col gap-3 pb-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-secondary-container text-light-on-secondary-container font-semibold">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activePolicy.shortLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <CalendarCheck className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                <span>Effective: {activePolicy.effectiveDate}</span>
              </span>
            </div>

            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface">
              {activePolicy.title}
            </h2>

            <p className="text-xs text-light-on-surface-variant">
              <strong className="text-light-on-surface">Applies to: </strong>
              {activePolicy.appliesTo}
            </p>

            <div className="p-4 rounded-lg bg-light-surface-container-low text-sm text-light-on-surface leading-relaxed">
              {activePolicy.summary}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {activePolicy.clauses.map((group) => (
              <div key={group.heading} className="flex flex-col gap-2.5">
                <h3 className="font-title text-base sm:text-lg font-bold text-light-on-surface">
                  {group.heading}
                </h3>
                <div className="flex flex-col gap-2.5 text-sm text-light-on-surface-variant leading-relaxed">
                  {group.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Policy Document Footer Actions */}
          <div className="pt-5 mt-2 rounded-lg p-4 bg-light-surface-container-low flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-light-on-surface-variant">
              Direct compliance contact:{' '}
              <span className="font-mono font-semibold text-light-on-surface">
                {CONTACT_INFO.whatsappDisplay}
              </span>{' '}
              ·{' '}
              <span className="font-medium text-light-on-surface">
                {CONTACT_INFO.email}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello DOMIVANTA, I have an enquiry regarding the ${activePolicy.title}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Ask on WhatsApp</span>
              </a>
              <a
                href={buildMailtoUrl(
                  `Compliance Policy Enquiry: ${activePolicy.title}`,
                  `Hello DOMIVANTA Compliance,\n\nI have an enquiry regarding the ${activePolicy.title}:`,
                )}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                <span>Email compliance</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

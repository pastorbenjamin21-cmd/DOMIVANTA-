import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Mail,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FAQ_CATEGORIES,
  FaqCategory,
  GENERAL_FAQS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/marketplaceData';
import { WhatsAppIcon } from './WhatsAppWidget';

interface FaqPageProps {
  onBackHome: () => void;
  onNavigateProperties: () => void;
  onNavigateInvest: () => void;
  onOpenTrustCentre: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({
  onBackHome,
  onNavigateProperties,
  onNavigateInvest,
  onOpenTrustCentre,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['faq-ver-1', 'faq-buy-1']);
  const [enquiryText, setEnquiryText] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GENERAL_FAQS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.answer.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allVisibleExpanded =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.includes(item.id));

  const handleToggleAllVisible = () => {
    if (allVisibleExpanded) {
      const visibleSet = new Set(filteredFaqs.map((item) => item.id));
      setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      setOpenIds((prev) => Array.from(new Set([...prev, ...filteredFaqs.map((item) => item.id)])));
    }
  };

  const hasFilters = selectedCategory !== 'All' || searchQuery.trim().length > 0;
  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const enquiryMessage = enquiryText.trim()
    ? `Hello DOMIVANTA Enquiry Desk: ${enquiryText.trim()}`
    : 'Hello DOMIVANTA, I have a question after reading the FAQ page.';

  return (
    <section
      id="faq"
      className="bg-light-surface-container-low min-h-screen pt-16 md:pt-20"
    >
      {/* Dedicated FAQ Page Header */}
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
              <a
                href={buildWhatsAppUrl('Hello DOMIVANTA, I need help with an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp · {CONTACT_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-primary mb-2">
                Help &amp; Verification Guide
              </p>
              <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-light-on-surface">
                Frequently Asked Questions
              </h1>
              <p className="mt-2 text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                Clear answers on West African title verification, property viewings, fractional SPV
                investing, ring-fenced escrow, and direct enquiries.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left shrink-0">
              <div className="px-4 py-3 rounded-lg bg-light-surface-container-low">
                <p className="font-title text-lg font-bold text-light-on-surface tabular-nums">
                  {GENERAL_FAQS.length}
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Verified answers
                </p>
              </div>
              <div className="px-4 py-3 rounded-lg bg-light-surface-container-low">
                <p className="font-title text-lg font-bold text-light-primary tabular-nums">
                  90 days
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Revalidation cycle
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1 px-4 py-3 rounded-lg bg-light-surface-container-low">
                <p className="font-mono text-sm font-bold text-light-on-surface tabular-nums">
                  {CONTACT_INFO.whatsappDisplay}
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  Direct WhatsApp
                </p>
              </div>
            </div>
          </div>

          {/* Search and Category Controls */}
          <div className="flex flex-col md:flex-row gap-3 pt-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title checks, escrow, C of O, yields, WhatsApp..."
                aria-label="Search frequently asked questions"
                className="w-full pl-9 pr-9 py-2.5 rounded-md bg-light-surface-container-low text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear FAQ search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', ...FAQ_CATEGORIES] as const).map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-primary hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Accordion List */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-light-on-surface-variant tabular-nums">
              Showing {filteredFaqs.length} of {GENERAL_FAQS.length} questions
            </p>
            <div className="flex items-center gap-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-light-primary hover:underline"
                >
                  Reset filters
                </button>
              )}
              {filteredFaqs.length > 0 && (
                <button
                  type="button"
                  onClick={handleToggleAllVisible}
                  className="text-xs font-semibold text-light-on-surface hover:text-light-primary transition-colors"
                >
                  {allVisibleExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              )}
            </div>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="p-8 rounded-lg bg-light-surface-container-lowest shadow-[0_6px_20px_rgba(14,21,15,0.05)] text-center flex flex-col items-center gap-3">
              <HelpCircle className="w-8 h-8 text-light-outline" aria-hidden="true" />
              <p className="font-title text-base font-semibold text-light-on-surface">
                No matching FAQ entries found
              </p>
              <p className="text-sm text-light-on-surface-variant max-w-md">
                Try clearing your search filter or message our enquiry team directly on WhatsApp or
                email.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
              >
                Show all FAQs
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openIds.includes(faq.id);
                return (
                  <div
                    key={faq.id}
                    className="rounded-lg bg-light-surface-container-lowest shadow-[0_4px_14px_rgba(14,21,15,0.04)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-light-surface-container-low/60 transition-colors"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-primary">
                          {faq.category}
                        </span>
                        <span className="font-title text-sm sm:text-base font-semibold text-light-on-surface">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-light-on-surface-variant shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-light-primary' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 text-sm text-light-on-surface-variant leading-relaxed bg-light-surface-container-low/45">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Direct Enquiry Desk & Quick Links */}
        <aside className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-24">
          <div className="p-6 rounded-xl bg-light-surface-container-lowest shadow-[0_8px_24px_rgba(14,21,15,0.06)] flex flex-col gap-4">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-light-primary">
                Direct Enquiry Desk
              </p>
              <h2 className="font-title text-lg font-bold text-light-on-surface mt-1">
                Still have a specific question?
              </h2>
              <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                Reach our transaction &amp; verification desk directly on WhatsApp or email ({CONTACT_INFO.deskHours}).
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-light-surface-container-low flex flex-col gap-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-light-on-surface-variant">
                  WhatsApp line
                </span>
                <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                  {CONTACT_INFO.whatsappDisplay}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-light-on-surface-variant">
                  Email desk
                </span>
                <span className="font-mono font-medium text-light-on-surface truncate">
                  {CONTACT_INFO.email}
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="faq-enquiry-note"
                className="block text-xs font-semibold text-light-on-surface mb-1"
              >
                Your question or listing reference (optional)
              </label>
              <textarea
                id="faq-enquiry-note"
                rows={3}
                value={enquiryText}
                onChange={(e) => setEnquiryText(e.target.value)}
                placeholder="Ask about title verification, viewings, or unit allocations..."
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-xs text-light-on-surface focus:outline-2 focus:outline-light-primary resize-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl(enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Enquire on WhatsApp ({CONTACT_INFO.whatsappDisplay})</span>
              </a>

              <a
                href={buildMailtoUrl('DOMIVANTA General Enquiry', enquiryMessage)}
                className="group w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
              >
                <Mail className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200 shrink-0" aria-hidden="true" />
                <span>Email {CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-light-surface-container-lowest shadow-[0_6px_20px_rgba(14,21,15,0.05)] flex flex-col gap-3">
            <h3 className="font-title text-sm font-bold text-light-on-surface">
              Continue exploring
            </h3>
            <button
              type="button"
              onClick={onNavigateProperties}
              className="group w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
            >
              <span>Browse verified properties</span>
              <ArrowRight className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNavigateInvest}
              className="group w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
            >
              <span>Explore fractional investments</span>
              <ArrowRight className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
};

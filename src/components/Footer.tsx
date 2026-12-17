import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CONTACT_PAGE_DATA,
  ContactChannelPill,
  MARKETPLACE_POLICIES,
  PolicyId,
  buildWhatsAppUrl,
} from '../data/marketplaceData';

export type FooterDocTopic =
  | 'about'
  | 'contact'
  | 'help'
  | 'terms'
  | 'privacy'
  | 'cookies'
  | 'risks';

interface FooterProps {
  onOpenDoc: (topic: FooterDocTopic) => void;
  onOpenFaq: () => void;
  onOpenContact: () => void;
  onOpenPolicy: (policyId?: PolicyId) => void;
  onOpenReport: () => void;
  onBackHome?: () => void;
  onNavigateProperties?: () => void;
  onNavigateInvest?: () => void;
  onOpenTrustCentre?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDoc,
  onOpenFaq,
  onOpenContact,
  onOpenPolicy,
  onOpenReport,
  onBackHome,
  onNavigateProperties,
  onNavigateInvest,
  onOpenTrustCentre,
}) => {
  const data = CONTACT_PAGE_DATA;
  const footerRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return !('IntersectionObserver' in window);
  });
  const [copied, setCopied] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState('');

  useEffect(() => {
    if (hasEntered || !footerRef.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, [hasEntered]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(data.primaryEmail);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError('');
    setNewsletterSuccess('');
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterSuccess(data.newsletter.successMessage);
    setNewsletterEmail('');
  };

  const handlePillAction = (pill: ContactChannelPill) => {
    if (pill.actionType === 'properties') onNavigateProperties?.();
    if (pill.actionType === 'invest') onNavigateInvest?.();
    if (pill.actionType === 'trust') onOpenTrustCentre?.();
  };

  const wordmarkLetters = data.wordmark.split('');

  const handleWordmarkActivate = () => {
    if (onBackHome) {
      onBackHome();
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const WordmarkDisplay = (
    <div
      className="group/wordmark relative inline-flex items-baseline cursor-pointer select-none overflow-hidden py-1"
      onClick={handleWordmarkActivate}
      role="button"
      tabIndex={0}
      aria-label={`${data.wordmark} — Return to top`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleWordmarkActivate();
        }
      }}
    >
      <div className="flex items-baseline leading-[0.88] font-display font-extrabold tracking-[-0.04em] text-[clamp(2.5rem,8.5vw,7rem)]">
        {wordmarkLetters.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="relative inline-block overflow-hidden"
            style={{
              transform: hasEntered ? 'translateY(0)' : 'translateY(100%)',
              opacity: hasEntered ? 1 : 0,
              transition: `transform var(--duration-editorial-sweep) var(--ease-editorial) ${idx * 45}ms, opacity var(--duration-editorial-sweep) var(--ease-editorial) ${idx * 45}ms`,
            }}
          >
            <span
              className="block text-white transition-transform duration-550 editorial-ease group-hover/wordmark:-translate-y-full"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              {char}
            </span>
            <span
              aria-hidden="true"
              className="block absolute inset-0 text-brand-emerald translate-y-full transition-transform duration-550 editorial-ease group-hover/wordmark:translate-y-0"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              {char}
            </span>
          </span>
        ))}
        <span
          aria-hidden="true"
          className="ml-1.5 sm:ml-2.5 inline-block w-[0.22em] h-[0.22em] rounded-full bg-brand-emerald transition-transform duration-550 editorial-ease group-hover/wordmark:scale-125"
          style={{
            transform: hasEntered ? 'translateY(0)' : 'translateY(100%)',
            opacity: hasEntered ? 1 : 0,
            transitionDelay: `${wordmarkLetters.length * 45}ms`,
          }}
        />
      </div>
    </div>
  );

  return (
    <footer
      ref={footerRef}
      aria-label="DOMIVANTA Footer & Regional Contacts"
      className="bg-contact-bg text-white pt-14 md:pt-20 pb-8 md:pb-10 overflow-x-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-8 flex flex-col justify-between gap-12">
        <div className="flex flex-wrap w-full justify-between gap-y-12">
          {/* LEFT COLUMN: Eyebrow + Giant Copy Email + 3 Contact Columns + Newsletter + Desktop Wordmark */}
          <div className="w-full md:w-[58%] lg:w-[66%] md:pr-8 lg:pr-12 flex flex-col justify-between gap-12">
            <div>
              <div
                style={{
                  transform: hasEntered ? 'translateY(0)' : 'translateY(20px)',
                  opacity: hasEntered ? 1 : 0,
                  transition:
                    'transform var(--duration-editorial-sweep) var(--ease-editorial), opacity var(--duration-editorial-sweep) var(--ease-editorial)',
                }}
              >
                <p className="font-label text-lg sm:text-xl font-medium text-white leading-normal">
                  {data.eyebrow}
                </p>

                <div className="mt-3 sm:mt-4">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${data.primaryEmail}`}
                    className="group relative inline-flex items-center min-h-[44px] max-w-full text-left font-display text-[clamp(1.25rem,3.4vw,2.85rem)] leading-[1.2] font-normal text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-emerald cursor-pointer"
                  >
                    <span className="break-all sm:break-normal">{data.primaryEmail}</span>

                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute left-0 right-0 -bottom-2 h-[3px] bg-white origin-right scale-x-100 group-hover:scale-x-0 group-focus-visible:scale-x-0 transition-transform duration-550 editorial-ease"
                    />
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute left-0 right-0 -bottom-2 h-[3px] bg-brand-emerald origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-550 editorial-ease delay-150"
                    />

                    <span
                      role="status"
                      className={`pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg bg-white text-contact-bg text-sm font-medium shadow-xl whitespace-nowrap origin-center transition-[transform,opacity] duration-550 editorial-ease ${
                        copied
                          ? 'scale-100 opacity-100'
                          : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100'
                      }`}
                    >
                      {copied && <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />}
                      <span>{copied ? data.copiedHint : data.copyHint}</span>
                    </span>
                  </button>
                  {copied && (
                    <p className="sm:hidden mt-1.5 text-xs font-medium text-brand-emerald">
                      {data.copiedHint}
                    </p>
                  )}
                </div>
              </div>

              {/* 3-Column Contact Details */}
              <div
                className="flex flex-col md:flex-row flex-wrap mt-10 md:mt-12 gap-8 md:gap-0"
                style={{
                  transform: hasEntered ? 'translateY(0)' : 'translateY(20px)',
                  opacity: hasEntered ? 1 : 0,
                  transition:
                    'transform var(--duration-editorial-sweep) var(--ease-editorial) 90ms, opacity var(--duration-editorial-sweep) var(--ease-editorial) 90ms',
                }}
              >
                <div>
                  <p className="text-base sm:text-lg font-medium text-white">
                    {data.columns.enquiriesLabel}
                  </p>
                  <a
                    href={`mailto:${data.columns.enquiriesEmail}`}
                    className="inline-flex items-center min-h-[44px] mt-1 text-base sm:text-lg font-light text-contact-muted hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald transition-colors duration-300"
                  >
                    {data.columns.enquiriesEmail}
                  </a>
                </div>

                <div className="md:pl-8 lg:pl-14">
                  <p className="text-base sm:text-lg font-medium text-white">
                    {data.columns.addressLabel}
                  </p>
                  <address className="not-italic mt-1">
                    <a
                      href={data.columns.addressMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] text-base sm:text-lg font-light leading-snug text-contact-muted hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald transition-colors duration-300"
                    >
                      <span>
                        {data.columns.addressLine1}
                        <br />
                        {data.columns.addressLine2}
                      </span>
                    </a>
                  </address>
                </div>

                <div className="md:pl-8 lg:pl-14">
                  <p className="text-base sm:text-lg font-medium text-white">
                    {data.columns.phoneLabel}
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        'Hello DOMIVANTA, I am reaching out from your website.',
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Message ${data.columns.phoneDisplay} on WhatsApp`}
                      className="inline-flex items-center min-h-[44px] text-base sm:text-lg font-light text-contact-muted underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald transition-colors duration-300 tabular-nums"
                    >
                      {data.columns.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Newsletter / Verified Listing Alerts Form */}
              <div
                className="mt-10 md:mt-12 max-w-[35rem]"
                style={{
                  transform: hasEntered ? 'translateY(0)' : 'translateY(20px)',
                  opacity: hasEntered ? 1 : 0,
                  transition:
                    'transform var(--duration-editorial-sweep) var(--ease-editorial) 180ms, opacity var(--duration-editorial-sweep) var(--ease-editorial) 180ms',
                }}
              >
                <p className="text-base sm:text-lg font-medium text-white leading-normal">
                  {data.newsletter.heading}
                </p>

                <form onSubmit={handleNewsletterSubmit} className="relative mt-4">
                  <div className="relative flex items-center">
                    <input
                      type="email"
                      id="footer-alerts-email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder={data.newsletter.placeholder}
                      aria-label={data.newsletter.placeholder}
                      className="peer w-full bg-transparent text-xl sm:text-2xl font-normal text-white placeholder:text-contact-muted/75 py-3 pr-14 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-emerald rounded-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-contact-muted/60 transition-transform duration-300 peer-focus:bg-brand-emerald peer-focus:scale-y-200"
                    />
                    <button
                      type="submit"
                      aria-label={data.newsletter.submitAriaLabel}
                      className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-end text-white hover:text-brand-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald transition-transform duration-300 hover:translate-x-1"
                    >
                      <svg
                        width="24"
                        height="25"
                        viewBox="0 0 24 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M1.00032 12.8478L21.613 12.8478"
                          stroke="currentColor"
                          strokeWidth="1.53425"
                          strokeLinecap="square"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M11.8486 2L22.6974 12.8488L11.8486 23.6975"
                          stroke="currentColor"
                          strokeWidth="1.53425"
                          strokeLinecap="square"
                        />
                      </svg>
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="mt-2.5 text-sm text-[#FFB4AB]">
                      {newsletterError}
                    </p>
                  )}
                  {newsletterSuccess && (
                    <p role="status" className="mt-2.5 text-sm text-brand-emerald">
                      {newsletterSuccess}
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Bottom Left Wordmark (Tablet & Desktop) */}
            <div className="hidden md:block pt-4">{WordmarkDisplay}</div>
          </div>

          {/* MIDDLE COLUMN: Pill-Shaped Channel Links */}
          <div
            className="w-full md:w-[21%] lg:w-[17%] flex flex-col justify-end"
            style={{
              transform: hasEntered ? 'translateY(0)' : 'translateY(20px)',
              opacity: hasEntered ? 1 : 0,
              transition:
                'transform var(--duration-editorial-sweep) var(--ease-editorial) 240ms, opacity var(--duration-editorial-sweep) var(--ease-editorial) 240ms',
            }}
          >
            <nav aria-label="Footer direct channels">
              <ul className="flex flex-wrap md:flex-col items-start gap-2.5 md:gap-3">
                {data.channelPills.map((pill) => {
                  const pillClasses =
                    'inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-full bg-contact-surface text-white font-label text-sm sm:text-base font-normal uppercase tracking-[-0.0175em] hover:bg-white hover:text-contact-bg hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald transition-[background-color,color,transform] duration-300 ease-in-out whitespace-nowrap';

                  return (
                    <li key={pill.id}>
                      {pill.actionType === 'external' && pill.href ? (
                        <a
                          href={pill.href}
                          target={pill.href.startsWith('http') ? '_blank' : undefined}
                          rel={pill.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          aria-label={pill.ariaLabel}
                          className={pillClasses}
                        >
                          {pill.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePillAction(pill)}
                          aria-label={pill.ariaLabel}
                          className={pillClasses}
                        >
                          {pill.label}
                        </button>
                      )}
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-full bg-contact-surface text-white font-label text-sm sm:text-base font-normal uppercase tracking-[-0.0175em] hover:bg-white hover:text-contact-bg hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald transition-[background-color,color,transform] duration-300 ease-in-out whitespace-nowrap"
                  >
                    CONTACT DESK
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          {/* RIGHT COLUMN: Policies, About/Help/Report, FAQ Callout & Copyright */}
          <div
            className="w-full md:w-[21%] lg:w-[17%] flex flex-col justify-between items-start md:items-end gap-8"
            style={{
              transform: hasEntered ? 'translateY(0)' : 'translateY(20px)',
              opacity: hasEntered ? 1 : 0,
              transition:
                'transform var(--duration-editorial-sweep) var(--ease-editorial) 300ms, opacity var(--duration-editorial-sweep) var(--ease-editorial) 300ms',
            }}
          >
            <div className="flex flex-col items-start md:items-end gap-1.5">
              {MARKETPLACE_POLICIES.map((policy) => (
                <button
                  key={policy.id}
                  type="button"
                  onClick={() => onOpenPolicy(policy.id)}
                  aria-label={`Read ${policy.shortLabel}`}
                  className="group relative inline-flex items-center min-h-[40px] py-1.5 text-left md:text-right text-sm font-normal uppercase tracking-[-0.0175em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald"
                >
                  <span>{policy.shortLabel}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 inset-x-0 h-[2px] bg-white origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-in-out"
                  />
                </button>
              ))}

              <div className="flex flex-wrap md:justify-end gap-x-4 gap-y-1 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDoc('about')}
                  className="text-xs uppercase tracking-wider text-contact-muted hover:text-white transition-colors"
                >
                  About
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDoc('help')}
                  className="text-xs uppercase tracking-wider text-contact-muted hover:text-white transition-colors"
                >
                  Help
                </button>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="text-xs uppercase tracking-wider text-brand-emerald hover:text-white transition-colors"
                >
                  Report Issue
                </button>
              </div>

              <p className="mt-3 text-sm sm:text-base font-normal uppercase tracking-[-0.0175em] text-white">
                {data.faqCalloutLabel}
              </p>

              <svg
                width="21"
                height="21"
                viewBox="0 0 21 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="my-1.5 text-brand-emerald md:self-end"
              >
                <path
                  d="M4 4L17 17M17 17V6.5M17 17H6.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>

              <button
                type="button"
                onClick={onOpenFaq}
                aria-label="Visit DOMIVANTA Frequently Asked Questions"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-brand-emerald text-white font-headline text-sm font-bold tracking-tight hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <path d="M18 3L4 13.5V22H11.5L18 16.8L24.5 22H32V13.5L18 3Z" fill="currentColor" />
                  <rect x="4" y="25.5" width="28" height="5.5" fill="currentColor" />
                </svg>
                <span>{data.faqBadgeTitle}</span>
              </button>
            </div>

            <div className="w-full flex flex-col items-start md:items-end md:text-right text-xs sm:text-sm text-contact-muted gap-1.5">
              <p>{data.copyrightLine}</p>
              <p>{data.rightsLine}</p>
              <p className="font-mono text-xs text-contact-muted/80">
                NGN · GHS · XOF · SLE · LRD · GMD
              </p>
            </div>

            {/* Mobile Wordmark */}
            <div className="w-full md:hidden pt-2">{WordmarkDisplay}</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

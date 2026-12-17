import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Building2,
  ChevronDown,
  FileCheck2,
  HelpCircle,
  Landmark,
  Layers,
  Menu,
  MessageSquare,
  PhoneCall,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { PolicyId } from '../data/marketplaceData';

export interface UserSession {
  name: string;
  email: string;
  role: 'Buyer / Renter' | 'Investor' | 'Developer' | 'Property Owner';
}

export type AppNavView =
  | 'home'
  | 'properties'
  | 'invest'
  | 'faq'
  | 'policies'
  | 'contact'
  | 'login';

interface HeaderProps {
  activeSection: string;
  currentView: AppNavView;
  user: UserSession | null;
  savedCount: number;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProperties: () => void;
  onNavigateInvest: () => void;
  onNavigateFaq: () => void;
  onNavigateContact: () => void;
  onOpenPolicy: (policyId?: PolicyId) => void;
  onOpenTrustCentre: () => void;
  onOpenSell: () => void;
  onOpenDevelop: () => void;
  onOpenReport: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenPortal: () => void;
  onLogout: () => void;
}

type MegaMenuKey = 'properties' | 'invest' | 'resources';

interface MegaFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  iconBg: string;
  iconColor: string;
  onSelect: () => void;
}

interface MegaExploreLink {
  label: string;
  onSelect: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  currentView,
  user,
  savedCount,
  onNavigateHome,
  onNavigateProperties,
  onNavigateInvest,
  onNavigateFaq,
  onNavigateContact,
  onOpenPolicy,
  onOpenTrustCentre,
  onOpenSell,
  onOpenDevelop,
  onOpenReport,
  onOpenAuth,
  onOpenPortal,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  const headerWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerWrapRef.current && !headerWrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const runAction = (fn: () => void) => {
    closeAll();
    fn();
  };

  const MEGA_CONTENT: Record<
    MegaMenuKey,
    {
      sectionLabel: string;
      exploreLabel: string;
      features: MegaFeatureItem[];
      explore: MegaExploreLink[];
    }
  > = {
    properties: {
      sectionLabel: 'MARKETPLACE',
      exploreLabel: 'EXPLORE',
      features: [
        {
          id: 'verified-homes',
          title: 'Verified Listings',
          description: 'Browse inspected residences and estates across West Africa',
          icon: Building2,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onNavigateProperties,
        },
        {
          id: 'title-ledger',
          title: 'Title & Deed Ledger',
          description: 'Verify named reviewers, survey checks, and expiry dates',
          icon: ShieldCheck,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onOpenTrustCentre,
        },
        {
          id: 'property-flows',
          title: 'Property Flows',
          description: 'Track live acquisition and rental onboarding lifecycles',
          icon: Layers,
          iconBg: 'bg-warning-container/80',
          iconColor: 'text-on-warning-container',
          onSelect: () => onNavigateHome('property-flows'),
        },
        {
          id: 'list-property',
          title: 'List a Property',
          description: 'Submit title documents for guided legal verification',
          icon: FileCheck2,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onOpenSell,
        },
        {
          id: 'direct-enquiries',
          title: 'WhatsApp & Enquiries',
          description: 'Schedule viewings directly with regional compliance desks',
          icon: PhoneCall,
          iconBg: 'bg-light-surface-container-low',
          iconColor: 'text-light-on-surface',
          onSelect: onNavigateContact,
        },
        {
          id: 'saved-portal',
          title: 'Saved Dossiers',
          description: 'Review bookmarked properties and booked viewing requests',
          icon: Bookmark,
          iconBg: 'bg-light-surface-container-low',
          iconColor: 'text-light-on-surface',
          onSelect: onOpenPortal,
        },
      ],
      explore: [
        { label: 'Browse all properties', onSelect: onNavigateProperties },
        { label: 'Public Trust Centre', onSelect: onOpenTrustCentre },
        { label: 'Member Access Pass', onSelect: () => onOpenAuth('login') },
      ],
    },
    invest: {
      sectionLabel: 'FRACTIONAL INVESTING',
      exploreLabel: 'EXPLORE',
      features: [
        {
          id: 'fractional-spvs',
          title: 'Fractional SPVs',
          description: 'Co-own vetted residential and commercial yield assets',
          icon: TrendingUp,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onNavigateInvest,
        },
        {
          id: 'yield-estimator',
          title: 'Yield & Horizon Model',
          description: 'Simulate local currency commitments across NGN, GHS, and XOF',
          icon: Landmark,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onNavigateInvest,
        },
        {
          id: 'developer-intake',
          title: 'Developer Onboarding',
          description: 'Submit capital raises for QS budget and title compliance audit',
          icon: Building2,
          iconBg: 'bg-warning-container/80',
          iconColor: 'text-on-warning-container',
          onSelect: onOpenDevelop,
        },
        {
          id: 'trustee-escrow',
          title: 'Trustee Escrow',
          description: 'Milestone-gated disbursements protected by named bank trustees',
          icon: ShieldCheck,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onOpenTrustCentre,
        },
        {
          id: 'risk-disclosures',
          title: 'Risk Disclosures',
          description: 'Inspect liquidity horizons, occupancy risk, and FX guidance',
          icon: Scale,
          iconBg: 'bg-light-surface-container-low',
          iconColor: 'text-light-on-surface',
          onSelect: () => onOpenPolicy('risks'),
        },
        {
          id: 'investor-portal',
          title: 'Allocation Tracker',
          description: 'Monitor recorded SPV unit reservations and compliance status',
          icon: Layers,
          iconBg: 'bg-light-surface-container-low',
          iconColor: 'text-light-on-surface',
          onSelect: onOpenPortal,
        },
      ],
      explore: [
        { label: 'Explore SPV opportunities', onSelect: onNavigateInvest },
        { label: 'Escrow & verification rules', onSelect: () => onOpenPolicy('verification-policy') },
        { label: 'Submit a development', onSelect: onOpenDevelop },
      ],
    },
    resources: {
      sectionLabel: 'TRUST & GOVERNANCE',
      exploreLabel: 'EXPLORE',
      features: [
        {
          id: 'faq-guide',
          title: 'Verification FAQ',
          description: 'Answers on land titles, revalidation, and escrow protection',
          icon: HelpCircle,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: onNavigateFaq,
        },
        {
          id: 'marketplace-policies',
          title: 'Platform Policies',
          description: 'Terms, Privacy, Cookies, Verification Standards & Governance',
          icon: Scale,
          iconBg: 'bg-light-secondary-container/70',
          iconColor: 'text-light-primary',
          onSelect: () => onOpenPolicy('terms'),
        },
        {
          id: 'contact-desk',
          title: 'Contact Regional Desk',
          description: 'Reach Lagos, Accra, and Abidjan staff on WhatsApp or email',
          icon: MessageSquare,
          iconBg: 'bg-light-surface-container-low',
          iconColor: 'text-light-on-surface',
          onSelect: onNavigateContact,
        },
        {
          id: 'report-activity',
          title: 'Report Suspicious Activity',
          description: 'Escalate title discrepancies or off-platform payment requests',
          icon: ShieldAlert,
          iconBg: 'bg-warning-container/80',
          iconColor: 'text-on-warning-container',
          onSelect: onOpenReport,
        },
      ],
      explore: [
        { label: 'Public Trust Centre', onSelect: onOpenTrustCentre },
        { label: 'Read frequently asked questions', onSelect: onNavigateFaq },
        { label: 'Contact & Regional Desks', onSelect: onNavigateContact },
      ],
    },
  };

  const activeMegaData = openMenu ? MEGA_CONTENT[openMenu] : null;

  return (
    <div ref={headerWrapRef} className="fixed top-0 inset-x-0 z-40">
      {/* Main Top Bar Matching Stacker Clean Bar Structure */}
      <header className="relative z-20 bg-white/94 backdrop-blur-xl shadow-[0_6px_24px_rgba(11,18,12,0.06)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Left Zone: Brand Lockup + Clean Navigation Links */}
          <div className="flex items-center gap-6 lg:gap-10 min-w-0">
            <button
              type="button"
              onClick={() => runAction(() => onNavigateHome('top'))}
              className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
            >
              <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <path d="M18 3L4 13.5V22H11.5L18 16.8L24.5 22H32V13.5L18 3Z" fill="#00A552" />
                <rect x="4" y="25.5" width="28" height="5.5" fill="#00A552" />
              </svg>
              <span className="font-headline text-xl font-bold tracking-tight text-brand-ink">
                DOMIVANTA
              </span>
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                aria-expanded={openMenu === 'properties'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'properties' ? null : 'properties'))
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  openMenu === 'properties' || currentView === 'properties'
                    ? 'text-brand-ink font-semibold bg-light-surface-container-low'
                    : 'text-light-on-surface-variant hover:text-brand-ink'
                }`}
              >
                <span>Properties</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'properties' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                aria-expanded={openMenu === 'invest'}
                aria-haspopup="true"
                onClick={() => setOpenMenu((prev) => (prev === 'invest' ? null : 'invest'))}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  openMenu === 'invest' || currentView === 'invest'
                    ? 'text-brand-ink font-semibold bg-light-surface-container-low'
                    : 'text-light-on-surface-variant hover:text-brand-ink'
                }`}
              >
                <span>Invest</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'invest' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                aria-expanded={openMenu === 'resources'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'resources' ? null : 'resources'))
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  openMenu === 'resources' ||
                  currentView === 'faq' ||
                  currentView === 'policies' ||
                  currentView === 'contact'
                    ? 'text-brand-ink font-semibold bg-light-surface-container-low'
                    : 'text-light-on-surface-variant hover:text-brand-ink'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'resources' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => runAction(() => onNavigateHome('trust-centre'))}
                className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  currentView === 'home' && activeSection === 'trust-centre'
                    ? 'text-brand-ink font-semibold bg-light-surface-container-low'
                    : 'text-light-on-surface-variant hover:text-brand-ink'
                }`}
              >
                Trust Centre
              </button>
            </nav>
          </div>

          {/* Right Zone: Pill Account / Auth Controls Matching Stacker Reference */}
          <div className="flex items-center gap-2.5 shrink-0">
            {savedCount > 0 && (
              <button
                type="button"
                onClick={() => runAction(onOpenPortal)}
                aria-label={`View saved items and portfolio (${savedCount})`}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface text-xs font-semibold hover:bg-light-primary hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">Saved ({savedCount})</span>
              </button>
            )}

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runAction(onOpenPortal)}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                  <span className="max-w-[130px] truncate">{user.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => runAction(onLogout)}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-light-surface-container-low text-sm font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
                >
                  Log out
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => runAction(() => onOpenAuth('login'))}
                  className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-light-surface-container-low text-sm font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => runAction(() => onOpenAuth('signup'))}
                  className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-contact-bg text-white text-sm font-semibold hover:bg-light-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Get started
                </button>
              </>
            )}

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-primary hover:text-white transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Stacker-Style Elevated Mega-Menu Dropdown */}
      {activeMegaData && (
        <div
          role="region"
          aria-label={`${openMenu} menu`}
          className="hidden lg:block animate-pane-stagger bg-white rounded-b-[28px] shadow-[0_28px_70px_rgba(11,18,12,0.14)]"
        >
          <div className="max-w-7xl mx-auto px-8 py-9 grid grid-cols-12 gap-10">
            {/* Left 8 Columns: 2x3 Feature Grid */}
            <div className="col-span-8">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-light-outline mb-5">
                {activeMegaData.sectionLabel}
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {activeMegaData.features.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => runAction(item.onSelect)}
                      className="group flex items-start gap-3.5 p-3 -ml-3 rounded-xl text-left hover:bg-light-surface-container-low transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${item.iconBg} ${item.iconColor} group-hover:bg-light-primary group-hover:text-white transition-colors duration-200`}
                      >
                        <IconComponent className="w-4 h-4" aria-hidden={true} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-title text-sm font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-light-on-surface-variant">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Columns: Clean Editorial Explore Links */}
            <div className="col-span-4 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-light-outline mb-5">
                  {activeMegaData.exploreLabel}
                </p>
                <ul className="flex flex-col gap-3">
                  {activeMegaData.explore.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => runAction(link.onSelect)}
                        className="text-left font-headline text-lg font-semibold text-light-on-surface hover:text-light-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl px-4 py-5 shadow-[0_18px_40px_rgba(11,18,12,0.12)] rounded-b-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => runAction(onNavigateProperties)}
              className={`min-h-[44px] py-2.5 px-3 text-left rounded-xl font-label text-sm font-semibold ${
                currentView === 'properties'
                  ? 'bg-light-primary text-white'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Properties
            </button>
            <button
              type="button"
              onClick={() => runAction(onNavigateInvest)}
              className={`min-h-[44px] py-2.5 px-3 text-left rounded-xl font-label text-sm font-semibold ${
                currentView === 'invest'
                  ? 'bg-light-primary text-white'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Invest
            </button>
            <button
              type="button"
              onClick={() => runAction(() => onNavigateHome('trust-centre'))}
              className="min-h-[44px] py-2.5 px-3 text-left rounded-xl font-label text-sm font-semibold text-light-on-surface hover:bg-light-surface-container-low"
            >
              Trust Centre
            </button>
            <button
              type="button"
              onClick={() => runAction(onNavigateFaq)}
              className={`min-h-[44px] py-2.5 px-3 text-left rounded-xl font-label text-sm font-semibold ${
                currentView === 'faq'
                  ? 'bg-light-primary text-white'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              FAQ &amp; Policies
            </button>
            <button
              type="button"
              onClick={() => runAction(onNavigateContact)}
              className={`min-h-[44px] py-2.5 px-3 text-left rounded-xl font-label text-sm font-semibold ${
                currentView === 'contact'
                  ? 'bg-light-primary text-white'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Contact
            </button>

            <div className="mt-3 pt-3 flex flex-wrap items-center gap-2">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => runAction(onOpenPortal)}
                    className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-sm font-semibold"
                  >
                    Account ({user.name})
                  </button>
                  <button
                    type="button"
                    onClick={() => runAction(onLogout)}
                    className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-surface-container-low text-sm font-semibold text-light-on-surface"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => runAction(() => onOpenAuth('login'))}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-low text-sm font-semibold text-light-on-surface"
                >
                  Log in
                </button>
              )}
              {savedCount > 0 && (
                <button
                  type="button"
                  onClick={() => runAction(onOpenPortal)}
                  className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-surface-container-low text-sm font-semibold text-light-primary"
                >
                  Saved ({savedCount})
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

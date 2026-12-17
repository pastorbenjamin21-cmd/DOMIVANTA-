/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  INVESTMENT_OPPORTUNITIES,
  InvestmentOpportunity,
  PROPERTY_LISTINGS,
  PolicyId,
  PropertyListing,
  formatMoney,
} from './data/marketplaceData';
import { AppNavView, Header, UserSession } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PathsSection } from './components/PathsSection';
import { PropertiesSection } from './components/PropertiesSection';
import { PropertyFlowsSection } from './components/PropertyFlowsSection';
import { InvestmentsSection } from './components/InvestmentsSection';
import { TrustCentreSection } from './components/TrustCentreSection';
import { FaqPage } from './components/FaqPage';
import { PolicyPage } from './components/PolicyPage';
import { ContactPage } from './components/ContactPage';
import { LoginPage } from './components/LoginPage';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { Footer, FooterDocTopic } from './components/Footer';
import {
  InvestmentCommitmentRecord,
  InvestmentTermsModal,
  PropertyInquiryRecord,
  PropertyInspectionModal,
} from './components/InspectionModal';
import {
  FooterDocModal,
  PortalModal,
  ReportModal,
  SubmissionModal,
  TrustCentreModal,
} from './components/MarketplaceModals';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getInitialView(): AppNavView {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#properties-flow') return 'properties';
  if (window.location.hash === '#invest-flow') return 'invest';
  if (window.location.hash === '#faq') return 'faq';
  if (window.location.hash === '#policies') return 'policies';
  if (window.location.hash === '#contact') return 'contact';
  if (window.location.hash === '#login') return 'login';
  return 'home';
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppNavView>(getInitialView);
  const [activePolicyId, setActivePolicyId] = useState<PolicyId>('terms');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [opportunities, setOpportunities] = useState<InvestmentOpportunity[]>(
    INVESTMENT_OPPORTUNITIES,
  );

  const [user, setUser] = useState<UserSession | null>(() =>
    readStorage<UserSession | null>('domivanta_user', null),
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>('domivanta_saved', []),
  );
  const [inquiries, setInquiries] = useState<PropertyInquiryRecord[]>(() =>
    readStorage<PropertyInquiryRecord[]>('domivanta_inquiries', []),
  );
  const [commitments, setCommitments] = useState<InvestmentCommitmentRecord[]>(() =>
    readStorage<InvestmentCommitmentRecord[]>('domivanta_commitments', []),
  );

  const [inspectingProperty, setInspectingProperty] = useState<PropertyListing | null>(null);
  const [reviewingOpportunity, setReviewingOpportunity] =
    useState<InvestmentOpportunity | null>(null);
  const [trustCentreOpen, setTrustCentreOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<'login' | 'signup'>('login');
  const [submissionMode, setSubmissionMode] = useState<'develop' | 'sell' | null>(null);
  const [portalOpen, setPortalOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [footerDoc, setFooterDoc] = useState<FooterDocTopic | null>(null);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('domivanta_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('domivanta_user');
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('domivanta_saved', JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('domivanta_inquiries', JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem('domivanta_commitments', JSON.stringify(commitments));
    } catch {
      // ignore
    }
  }, [commitments]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#properties-flow') {
        setCurrentView('properties');
      } else if (window.location.hash === '#invest-flow') {
        setCurrentView('invest');
      } else if (window.location.hash === '#faq') {
        setCurrentView('faq');
      } else if (window.location.hash === '#policies') {
        setCurrentView('policies');
      } else if (window.location.hash === '#contact') {
        setCurrentView('contact');
      } else if (window.location.hash === '#login') {
        setCurrentView('login');
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (currentView !== 'home') return;
    const sectionIds = ['top', 'paths', 'property-flows', 'trust-centre'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const navigateToPropertiesFlow = () => {
    setCurrentView('properties');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#properties-flow') {
        window.history.pushState(null, '', '#properties-flow');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToInvestFlow = () => {
    setCurrentView('invest');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#invest-flow') {
        window.history.pushState(null, '', '#invest-flow');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToFaq = () => {
    setCurrentView('faq');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#faq') {
        window.history.pushState(null, '', '#faq');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToPolicies = (policyId: PolicyId = 'terms') => {
    setActivePolicyId(policyId);
    setCurrentView('policies');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#policies') {
        window.history.pushState(null, '', '#policies');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToContact = () => {
    setCurrentView('contact');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#contact') {
        window.history.pushState(null, '', '#contact');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToLogin = (mode: 'login' | 'signup' = 'login') => {
    setLoginMode(mode);
    setCurrentView('login');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#login') {
        window.history.pushState(null, '', '#login');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToHomeSection = (sectionId = 'top') => {
    setCurrentView('home');
    if (typeof window !== 'undefined') {
      const nextHash = sectionId === 'top' ? '#top' : `#${sectionId}`;
      window.history.pushState(null, '', nextHash);
      window.requestAnimationFrame(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmitInquiry = (
    payload: Omit<PropertyInquiryRecord, 'id' | 'createdAt'>,
  ): PropertyInquiryRecord => {
    const record: PropertyInquiryRecord = {
      ...payload,
      id: `INQ-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [record, ...prev]);
    return record;
  };

  const handleCommitUnits = (
    opportunity: InvestmentOpportunity,
    units: number,
  ): InvestmentCommitmentRecord => {
    const amount = units * opportunity.minimumAmount;
    const isVerified = opportunity.status === 'Verified';
    const record: InvestmentCommitmentRecord = {
      id: `ALC-${Math.floor(10000 + Math.random() * 89999)}`,
      opportunityId: opportunity.id,
      title: opportunity.title,
      refCode: opportunity.refCode,
      units,
      amountDisplay: formatMoney(amount, opportunity.currency),
      statusLabel: isVerified ? 'Escrow reservation recorded' : 'Priority waitlist recorded',
      createdAt: new Date().toISOString(),
    };
    setCommitments((prev) => [record, ...prev]);

    if (isVerified) {
      setOpportunities((prev) =>
        prev.map((item) => {
          if (item.id !== opportunity.id) return item;
          const nextUnitsLeft = Math.max(0, item.unitsLeft - units);
          const nextCommittedPct = Math.min(
            100,
            Math.round(((item.totalUnits - nextUnitsLeft) / item.totalUnits) * 100),
          );
          return {
            ...item,
            unitsLeft: nextUnitsLeft,
            committedPct: nextCommittedPct,
          };
        }),
      );
    }

    return record;
  };

  const savedProperties = useMemo(
    () => PROPERTY_LISTINGS.filter((p) => savedIds.includes(p.id)),
    [savedIds],
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-light-primary focus:text-light-on-primary focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        currentView={currentView}
        user={user}
        savedCount={savedIds.length + commitments.length + inquiries.length}
        onNavigateHome={navigateToHomeSection}
        onNavigateProperties={navigateToPropertiesFlow}
        onNavigateInvest={navigateToInvestFlow}
        onNavigateFaq={navigateToFaq}
        onNavigateContact={navigateToContact}
        onOpenPolicy={(policyId) => navigateToPolicies(policyId ?? 'terms')}
        onOpenTrustCentre={() => setTrustCentreOpen(true)}
        onOpenSell={() => setSubmissionMode('sell')}
        onOpenDevelop={() => setSubmissionMode('develop')}
        onOpenReport={() => setReportOpen(true)}
        onOpenAuth={(mode) => navigateToLogin(mode)}
        onOpenPortal={() => setPortalOpen(true)}
        onLogout={() => setUser(null)}
      />

      <main id="main-content" className="flex-1">
        {currentView === 'properties' && (
          <PropertiesSection
            properties={PROPERTY_LISTINGS}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onInspectProperty={(property) => setInspectingProperty(property)}
            onBackHome={() => navigateToHomeSection('top')}
            onOpenSell={() => setSubmissionMode('sell')}
            onOpenTrustCentre={() => setTrustCentreOpen(true)}
          />
        )}

        {currentView === 'invest' && (
          <InvestmentsSection
            opportunities={opportunities}
            onReviewTerms={(opportunity) => setReviewingOpportunity(opportunity)}
            onBackHome={() => navigateToHomeSection('top')}
            onOpenDevelop={() => setSubmissionMode('develop')}
            onOpenTrustCentre={() => setTrustCentreOpen(true)}
          />
        )}

        {currentView === 'faq' && (
          <FaqPage
            onBackHome={() => navigateToHomeSection('top')}
            onNavigateProperties={navigateToPropertiesFlow}
            onNavigateInvest={navigateToInvestFlow}
            onOpenTrustCentre={() => setTrustCentreOpen(true)}
          />
        )}

        {currentView === 'policies' && (
          <PolicyPage
            activePolicyId={activePolicyId}
            onSelectPolicy={(id) => setActivePolicyId(id)}
            onBackHome={() => navigateToHomeSection('top')}
            onOpenFaq={navigateToFaq}
            onOpenTrustCentre={() => setTrustCentreOpen(true)}
            onOpenReport={() => setReportOpen(true)}
          />
        )}

        {currentView === 'contact' && (
          <ContactPage
            onBackHome={() => navigateToHomeSection('top')}
            onNavigateProperties={navigateToPropertiesFlow}
            onNavigateInvest={navigateToInvestFlow}
            onNavigateFaq={navigateToFaq}
            onOpenPolicy={(policyId) => navigateToPolicies(policyId)}
            onOpenTrustCentre={() => setTrustCentreOpen(true)}
          />
        )}

        {currentView === 'login' && (
          <LoginPage
            key={loginMode}
            initialMode={loginMode}
            user={user}
            onAuthenticate={(session) => setUser(session)}
            onBackHome={() => navigateToHomeSection('top')}
            onNavigateProperties={navigateToPropertiesFlow}
            onNavigateInvest={navigateToInvestFlow}
            onOpenTrustCentre={() => setTrustCentreOpen(true)}
            onOpenPortal={() => setPortalOpen(true)}
          />
        )}

        {currentView === 'home' && (
          <>
            <HeroSection
              onOpenTrustCentre={() => setTrustCentreOpen(true)}
              onExploreProperties={navigateToPropertiesFlow}
              onExploreInvestments={navigateToInvestFlow}
            />

            <PathsSection
              onSelectBuyOrRent={navigateToPropertiesFlow}
              onSelectInvest={navigateToInvestFlow}
              onSelectDevelop={() => setSubmissionMode('develop')}
              onSelectSell={() => setSubmissionMode('sell')}
            />

            <PropertyFlowsSection
              properties={PROPERTY_LISTINGS}
              opportunities={opportunities}
              onInspectProperty={(property) => setInspectingProperty(property)}
              onReviewOpportunity={(opportunity) => setReviewingOpportunity(opportunity)}
              onOpenPropertiesFlow={navigateToPropertiesFlow}
              onOpenInvestFlow={navigateToInvestFlow}
            />

            <TrustCentreSection onOpenTrustCentre={() => setTrustCentreOpen(true)} />
          </>
        )}
      </main>

      {currentView !== 'contact' && (
        <Footer
          onOpenDoc={(topic) => setFooterDoc(topic)}
          onOpenFaq={navigateToFaq}
          onOpenContact={navigateToContact}
          onOpenPolicy={(policyId) => navigateToPolicies(policyId ?? 'terms')}
          onOpenReport={() => setReportOpen(true)}
          onBackHome={() => navigateToHomeSection('top')}
          onNavigateProperties={navigateToPropertiesFlow}
          onNavigateInvest={navigateToInvestFlow}
          onOpenTrustCentre={() => setTrustCentreOpen(true)}
        />
      )}

      <WhatsAppWidget />

      {/* Interactive Modals */}
      <PropertyInspectionModal
        key={inspectingProperty?.id || 'prop-modal'}
        property={inspectingProperty}
        isSaved={inspectingProperty ? savedIds.includes(inspectingProperty.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setInspectingProperty(null)}
        onSubmitInquiry={handleSubmitInquiry}
        defaultUserEmail={user?.email}
        defaultUserName={user?.name}
      />

      <InvestmentTermsModal
        key={reviewingOpportunity?.id || 'inv-modal'}
        opportunity={reviewingOpportunity}
        onClose={() => setReviewingOpportunity(null)}
        onCommitUnits={handleCommitUnits}
        defaultUserEmail={user?.email}
      />

      <TrustCentreModal
        open={trustCentreOpen}
        onClose={() => setTrustCentreOpen(false)}
        properties={PROPERTY_LISTINGS}
        opportunities={opportunities}
        onInspectProperty={(property) => setInspectingProperty(property)}
        onReviewOpportunity={(opportunity) => setReviewingOpportunity(opportunity)}
      />

      <SubmissionModal
        key={submissionMode || 'submission'}
        mode={submissionMode}
        onClose={() => setSubmissionMode(null)}
      />

      <PortalModal
        open={portalOpen}
        onClose={() => setPortalOpen(false)}
        user={user}
        savedProperties={savedProperties}
        inquiries={inquiries}
        commitments={commitments}
        onInspectProperty={(property) => setInspectingProperty(property)}
      />

      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} />

      <FooterDocModal topic={footerDoc} onClose={() => setFooterDoc(null)} />
    </div>
  );
}

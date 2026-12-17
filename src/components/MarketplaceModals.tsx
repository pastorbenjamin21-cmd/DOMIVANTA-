import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  CheckCircle2,
  Search,
  ShieldAlert,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CURRENCY_COVERAGE,
  InvestmentOpportunity,
  PropertyListing,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/marketplaceData';
import { ModalShell } from './ModalShell';
import { UserSession } from './Header';
import {
  InvestmentCommitmentRecord,
  PropertyInquiryRecord,
} from './InspectionModal';
import { FooterDocTopic } from './Footer';
import { WhatsAppIcon } from './WhatsAppWidget';

/* 1. Trust Centre Lookup Modal */
interface TrustCentreModalProps {
  open: boolean;
  onClose: () => void;
  properties: PropertyListing[];
  opportunities: InvestmentOpportunity[];
  onInspectProperty: (property: PropertyListing) => void;
  onReviewOpportunity: (opportunity: InvestmentOpportunity) => void;
}

export const TrustCentreModal: React.FC<TrustCentreModalProps> = ({
  open,
  onClose,
  properties,
  opportunities,
  onInspectProperty,
  onReviewOpportunity,
}) => {
  const [query, setQuery] = useState('');

  const records = useMemo(() => {
    const q = query.trim().toLowerCase();
    const combined = [
      ...properties.map((p) => ({
        kind: 'Property' as const,
        refCode: p.refCode,
        title: p.title,
        location: p.location,
        party: p.responsibleParty,
        status: p.status,
        reviewer: p.verification.reviewer,
        verifiedAt: p.verification.verifiedAt,
        revalidationDue: p.verification.revalidationDue,
        onOpen: () => {
          onClose();
          onInspectProperty(p);
        },
      })),
      ...opportunities.map((o) => ({
        kind: 'Investment' as const,
        refCode: o.refCode,
        title: o.title,
        location: o.location,
        party: o.sponsor,
        status: o.status,
        reviewer: o.verification.reviewer,
        verifiedAt: o.verification.verifiedAt,
        revalidationDue: o.verification.revalidationDue,
        onOpen: () => {
          onClose();
          onReviewOpportunity(o);
        },
      })),
    ];

    if (!q) return combined;
    return combined.filter(
      (r) =>
        r.refCode.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.party.toLowerCase().includes(q) ||
        r.reviewer.toLowerCase().includes(q),
    );
  }, [properties, opportunities, query, onClose, onInspectProperty, onReviewOpportunity]);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="DOMIVANTA Trust Centre & Public Verification Ledger"
      subtitle="Search any listing or investment reference ID to verify its reviewer, timestamp, and revalidation schedule."
      maxWidthClass="max-w-4xl"
    >
      <div className="flex flex-col gap-6">
        <div className="relative">
          <Search
            className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lookup reference ID (e.g. DMV-NG-104, PROP-NG-401), sponsor, or reviewer..."
            className="w-full pl-9 pr-4 py-2.5 rounded-md bg-light-surface-container-low text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
          />
        </div>

        <div className="overflow-x-auto rounded-lg bg-light-surface-container-low/45">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-light-surface-container-low text-light-on-surface-variant">
                <th className="py-3 px-4 font-semibold">Ref ID</th>
                <th className="py-3 px-4 font-semibold">Asset &amp; Responsible Party</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Named Reviewer</th>
                <th className="py-3 px-4 font-semibold">Revalidation</th>
                <th className="py-3 px-4 font-semibold text-right">Dossier</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec, idx) => (
                <tr key={rec.refCode} className={idx % 2 === 1 ? 'bg-light-surface-container-low/55 hover:bg-light-surface-container-low' : 'bg-light-surface-container-lowest hover:bg-light-surface-container-low'}>
                  <td className="py-3 px-4 font-mono font-semibold text-light-on-surface tabular-nums whitespace-nowrap">
                    {rec.refCode}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-light-on-surface">{rec.title}</p>
                    <p className="text-light-on-surface-variant">
                      {rec.kind} · {rec.party}
                    </p>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-semibold ${
                        rec.status === 'Verified'
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-warning-container text-on-warning-container'
                      }`}
                    >
                      {rec.status === 'Verified' ? (
                        <BadgeCheck className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Clock className="w-3 h-3" aria-hidden="true" />
                      )}
                      {rec.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-light-on-surface">{rec.reviewer}</p>
                    <p className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {rec.verifiedAt}
                    </p>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-light-on-surface-variant whitespace-nowrap">
                    {rec.revalidationDue}
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={rec.onOpen}
                      className="font-semibold text-light-primary hover:underline"
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="font-title text-sm font-semibold text-light-on-surface mb-3">
            West Africa Currency &amp; Registry Coverage
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CURRENCY_COVERAGE.map((c) => (
              <div
                key={c.code}
                className="p-3.5 rounded-lg bg-light-surface-container-low text-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-semibold text-light-primary">
                    {c.code}
                  </span>
                  <span className="font-semibold text-light-on-surface">
                    {c.country}
                  </span>
                </div>
                <p className="text-light-on-surface-variant">
                  {c.regulatorContext}
                </p>
                <p className="text-light-on-surface-variant mt-1">
                  {c.settlementRail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

/* 2. Auth / Onboarding Modal */
interface AuthModalProps {
  open: boolean;
  mode: 'login' | 'signup';
  onClose: () => void;
  onAuthenticate: (session: UserSession) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  mode,
  onClose,
  onAuthenticate,
}) => {
  const [tab, setTab] = useState<'login' | 'signup'>(mode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserSession['role']>('Investor');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    const displayName =
      name.trim() ||
      email
        .trim()
        .split('@')[0]
        .replace(/[._-]/g, ' ');
    onAuthenticate({
      name: displayName,
      email: email.trim(),
      role,
    });
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={tab === 'login' ? 'Log in to DOMIVANTA' : 'Create your DOMIVANTA account'}
      subtitle="Access verified title dossiers, track property inspections, and manage fractional allocations."
      maxWidthClass="max-w-md"
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 p-1 rounded-md bg-light-surface-container-low">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`py-2 text-xs font-semibold rounded transition-colors ${
              tab === 'login'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                : 'text-light-on-surface-variant'
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setTab('signup')}
            className={`py-2 text-xs font-semibold rounded transition-colors ${
              tab === 'signup'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                : 'text-light-on-surface-variant'
            }`}
          >
            Get started
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {tab === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-light-on-surface mb-1">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amaka Okafor"
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Primary path
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserSession['role'])}
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            >
              <option value="Investor">Fractional Investor</option>
              <option value="Buyer / Renter">Property Buyer / Renter</option>
              <option value="Developer">Real Estate Developer</option>
              <option value="Property Owner">Property Owner / Seller</option>
            </select>
          </div>

          {error && (
            <p className="text-xs font-medium text-light-error bg-light-error-container px-3 py-2 rounded">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
          >
            {tab === 'login' ? 'Continue to marketplace' : 'Create verified profile'}
          </button>
        </form>
      </div>
    </ModalShell>
  );
};

/* 3. Developer / Seller Guided Intake Modal */
interface SubmissionModalProps {
  mode: 'develop' | 'sell' | null;
  onClose: () => void;
}

export const SubmissionModal: React.FC<SubmissionModalProps> = ({ mode, onClose }) => {
  const [organization, setOrganization] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [location, setLocation] = useState('Lagos, Nigeria');
  const [titleType, setTitleType] = useState("Certificate of Occupancy / Governor's Consent");
  const [targetAmount, setTargetAmount] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  if (!mode) return null;

  const isDev = mode === 'develop';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!organization.trim() || !regNumber.trim()) {
      setError('Organization name and corporate/owner registration ID are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setError('Please enter a valid contact email.');
      return;
    }
    const code = `${isDev ? 'DEV' : 'LIST'}-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedRef(code);
  };

  return (
    <ModalShell
      open={Boolean(mode)}
      onClose={onClose}
      title={isDev ? 'Submit Development Project for Verification' : 'List a Property with Guided Verification'}
      subtitle="No listing or investment receives Verified status without independent DOMIVANTA compliance review."
      maxWidthClass="max-w-xl"
    >
      {submittedRef ? (
        <div className="p-5 rounded-lg bg-light-secondary-container/60 flex flex-col gap-3">
          <div className="flex items-center gap-2 font-semibold text-base text-light-on-secondary-container">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>Verification intake opened</span>
          </div>
          <p className="text-sm text-light-on-surface">
            Your intake dossier <span className="font-mono font-semibold">{submittedRef}</span> has
            been assigned to our regional review desk for <strong>{location}</strong>. Status is
            set to <strong>Under review</strong> until title and corporate checks conclude.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="self-start px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-light-on-surface mb-1">
                {isDev ? 'Developer company name' : 'Owner / Agency name'}
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder={isDev ? 'Meridian Developments Ltd' : 'Crestline Homes Ltd'}
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-light-on-surface mb-1">
                Corporate / RC / TIN number
              </label>
              <input
                type="text"
                value={regNumber}
                onChange={(e) => setRegNumber(e.target.value)}
                placeholder="e.g. RC 1482910"
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm font-mono focus:outline-2 focus:outline-light-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-light-on-surface mb-1">
                City &amp; country
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              >
                <option>Lagos, Nigeria</option>
                <option>Abuja, Nigeria</option>
                <option>Accra, Ghana</option>
                <option>Abidjan, Côte d&apos;Ivoire</option>
                <option>Freetown, Sierra Leone</option>
                <option>Monrovia, Liberia</option>
                <option>Banjul, The Gambia</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-light-on-surface mb-1">
                {isDev ? 'Target capital raise' : 'Asking price / annual rent'}
              </label>
              <input
                type="text"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder={isDev ? 'NGN 500,000,000' : 'NGN 185,000,000'}
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Primary title documentation available
            </label>
            <select
              value={titleType}
              onChange={(e) => setTitleType(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            >
              <option>Certificate of Occupancy / Governor&apos;s Consent</option>
              <option>Lands Commission Land Title Certificate (Ghana)</option>
              <option>Arrêté de Concession Définitive - ACD (Côte d&apos;Ivoire)</option>
              <option>Registered Conveyance &amp; Survey Plan</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Compliance contact email
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="compliance@company.com"
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-light-error bg-light-error-container px-3 py-2 rounded">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="text-xs text-light-on-surface-variant inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
              Reviewed by named DOMIVANTA legal staff
            </span>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              Start verification
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
};

/* 4. Saved Items & Activity Portal Modal */
interface PortalModalProps {
  open: boolean;
  onClose: () => void;
  user: UserSession | null;
  savedProperties: PropertyListing[];
  inquiries: PropertyInquiryRecord[];
  commitments: InvestmentCommitmentRecord[];
  onInspectProperty: (property: PropertyListing) => void;
}

export const PortalModal: React.FC<PortalModalProps> = ({
  open,
  onClose,
  user,
  savedProperties,
  inquiries,
  commitments,
  onInspectProperty,
}) => {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={user ? `${user.name} — Marketplace Activity` : 'Saved Listings & Activity'}
      subtitle={user ? `${user.role} · ${user.email}` : 'Saved properties, inspections, and unit reservations'}
      maxWidthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-title text-sm font-semibold text-light-on-surface mb-2">
            Saved properties ({savedProperties.length})
          </h3>
          {savedProperties.length === 0 ? (
            <p className="text-xs text-light-on-surface-variant p-3 rounded-md bg-light-surface-container-low">
              No properties saved yet. Use the bookmark button on any property card to track it.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {savedProperties.map((p) => (
                <li
                  key={p.id}
                  className="p-3 rounded-md bg-light-surface-container-low flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-light-on-surface">
                      {p.title}
                    </p>
                    <p className="text-xs text-light-on-surface-variant">
                      {p.location} · {p.priceDisplay}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectProperty(p);
                    }}
                    className="text-xs font-semibold text-light-primary hover:underline whitespace-nowrap"
                  >
                    Inspect details
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3 className="font-title text-sm font-semibold text-light-on-surface mb-2">
            Investment reservations ({commitments.length})
          </h3>
          {commitments.length === 0 ? (
            <p className="text-xs text-light-on-surface-variant p-3 rounded-md bg-light-surface-container-low">
              No fractional unit reservations yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {commitments.map((c) => (
                <li
                  key={c.id}
                  className="p-3 rounded-md bg-light-surface-container-low flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-light-on-surface text-sm">
                      {c.title}
                    </p>
                    <p className="text-light-on-surface-variant">
                      {c.units} unit(s) · {c.amountDisplay} · {c.statusLabel}
                    </p>
                  </div>
                  <span className="font-mono text-light-primary font-semibold">
                    {c.id}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3 className="font-title text-sm font-semibold text-light-on-surface mb-2">
            Inspection inquiries ({inquiries.length})
          </h3>
          {inquiries.length === 0 ? (
            <p className="text-xs text-light-on-surface-variant p-3 rounded-md bg-light-surface-container-low">
              No property inspection requests submitted yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {inquiries.map((inq) => (
                <li
                  key={inq.id}
                  className="p-3 rounded-md bg-light-surface-container-low flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-light-on-surface text-sm">
                      {inq.propertyTitle}
                    </p>
                    <p className="text-light-on-surface-variant">
                      Preferred date: {inq.preferredDate} · {inq.email}
                    </p>
                  </div>
                  <span className="font-mono text-light-primary font-semibold">
                    {inq.id}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </ModalShell>
  );
};

/* 5. Report Suspicious Activity Modal */
interface ReportModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({ open, onClose }) => {
  const [refCode, setRefCode] = useState('');
  const [reason, setReason] = useState('Suspected title or ownership discrepancy');
  const [details, setDetails] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedCode(`SEC-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Report Suspicious Activity"
      subtitle="Escalate unverified claims, off-platform payment requests, or title discrepancies directly to DOMIVANTA Compliance."
      maxWidthClass="max-w-lg"
    >
      {submittedCode ? (
        <div className="p-5 rounded-lg bg-light-secondary-container/60 flex flex-col gap-3">
          <div className="flex items-center gap-2 font-semibold text-sm text-light-on-secondary-container">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>Compliance escalation logged ({submittedCode})</span>
          </div>
          <p className="text-xs text-light-on-surface">
            Our Trust &amp; Safety team reviews all escalations within 4 business hours and places
            affected listings on immediate hold where warranted.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="self-start px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Listing or investment reference ID (optional)
            </label>
            <input
              type="text"
              value={refCode}
              onChange={(e) => setRefCode(e.target.value)}
              placeholder="e.g. PROP-NG-512 or DMV-NG-104"
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm font-mono focus:outline-2 focus:outline-light-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Issue category
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            >
              <option>Suspected title or ownership discrepancy</option>
              <option>Agent requested direct off-escrow cash transfer</option>
              <option>Misrepresented construction progress</option>
              <option>Unauthorized use of developer identity</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-light-on-surface mb-1">
              Evidence or description
            </label>
            <textarea
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe what happened and include any dates or registry references..."
              className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-sm focus:outline-2 focus:outline-light-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
          >
            Submit compliance report
          </button>
        </form>
      )}
    </ModalShell>
  );
};

/* 6. Footer Info Document Modal */
const DOC_CONTENT: Record<FooterDocTopic, { title: string; body: string[] }> = {
  about: {
    title: 'About DOMIVANTA',
    body: [
      'DOMIVANTA is a West African verified real estate marketplace and fractional property investment platform serving Nigeria (NGN), Ghana (GHS), Côte d’Ivoire (XOF), Sierra Leone (SLE), Liberia (LRD), and The Gambia (GMD).',
      'We publish the underlying evidence behind every badge—recording what documents were reviewed, which named compliance analyst signed off, when verification occurred, and when revalidation expires.',
    ],
  },
  contact: {
    title: 'Regional Desks & Direct Enquiries',
    body: [
      `Direct WhatsApp Enquiry Line: ${CONTACT_INFO.whatsappDisplay} (${CONTACT_INFO.whatsappFormatted}) · ${CONTACT_INFO.deskHours}`,
      `Direct Email Enquiries: ${CONTACT_INFO.email}`,
      'Lagos Compliance & Title Desk: 14 Adeola Odeku Street, Victoria Island, Lagos',
      'Accra & Abidjan Desks: Airport Residential (Accra) · Plateau (Abidjan)',
    ],
  },
  help: {
    title: 'Marketplace Help & Verification FAQ',
    body: [
      'What does "Verified" mean? It means a named DOMIVANTA compliance reviewer checked land title registry records, municipal permits, and seller/developer corporate standing as of the listed timestamp.',
      'What does "Under review" mean? Initial documentation was received, or a scheduled revalidation is underway. Funds cannot be released to a sponsor while an asset is Under review.',
    ],
  },
  terms: {
    title: 'Platform Terms of Use',
    body: [
      'DOMIVANTA acts as a verification-first marketplace and transaction coordinator. Sellers, letting agents, and development sponsors remain legally responsible for the accuracy of representations and physical asset delivery.',
      'No user or developer may self-certify a listing. Verified status automatically lapses upon reaching its scheduled revalidation date.',
    ],
  },
  privacy: {
    title: 'Privacy & Data Protection',
    body: [
      'Personal identification and KYC documentation submitted for property inquiries or fractional investment reservations are processed strictly for anti-money-laundering compliance and title transfer coordination.',
      'Inquiries saved in this browser session remain stored locally on your device unless cleared.',
    ],
  },
  cookies: {
    title: 'Cookie & Local Storage Notice',
    body: [
      'DOMIVANTA uses essential browser storage to remember your saved properties, inspection inquiries, and active session preferences without third-party ad tracking.',
    ],
  },
  risks: {
    title: 'Investment Risk Disclosures',
    body: [
      'Fractional real estate participation involves illiquidity risk, construction completion risk, tenant occupancy fluctuations, and local currency (NGN, GHS, XOF) purchasing-power variability.',
      'Projected returns displayed on opportunity cards are forward-looking estimates derived from developer feasibility assumptions and are never guaranteed.',
    ],
  },
};

interface FooterDocModalProps {
  topic: FooterDocTopic | null;
  onClose: () => void;
}

export const FooterDocModal: React.FC<FooterDocModalProps> = ({ topic, onClose }) => {
  if (!topic) return null;
  const content = DOC_CONTENT[topic];
  return (
    <ModalShell
      open={Boolean(topic)}
      onClose={onClose}
      title={content.title}
      maxWidthClass="max-w-lg"
    >
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-light-on-surface-variant">
        {content.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}

        {topic === 'contact' && (
          <div className="pt-3 mt-1 flex flex-wrap gap-2.5">
            <a
              href={buildWhatsAppUrl('Hello DOMIVANTA, I would like to make an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp ({CONTACT_INFO.whatsappDisplay})</span>
            </a>
            <a
              href={buildMailtoUrl('DOMIVANTA General Enquiry', 'Hello DOMIVANTA,\n\nI would like to enquire about:')}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
            >
              <Mail className="w-4 h-4 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
              <span>Email {CONTACT_INFO.email}</span>
            </a>
          </div>
        )}
      </div>
    </ModalShell>
  );
};

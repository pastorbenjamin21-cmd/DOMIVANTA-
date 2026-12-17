import React, { useState } from 'react';
import {
  BadgeCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Bookmark,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import {
  CONTACT_INFO,
  PropertyListing,
  InvestmentOpportunity,
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatMoney,
} from '../data/marketplaceData';
import { ModalShell } from './ModalShell';
import { PropertyImage } from './PropertyImage';
import { WhatsAppIcon } from './WhatsAppWidget';

export interface PropertyInquiryRecord {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  email: string;
  preferredDate: string;
  message: string;
  createdAt: string;
}

export interface InvestmentCommitmentRecord {
  id: string;
  opportunityId: string;
  title: string;
  refCode: string;
  units: number;
  amountDisplay: string;
  statusLabel: string;
  createdAt: string;
}

interface PropertyInspectionModalProps {
  property: PropertyListing | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onSubmitInquiry: (inquiry: Omit<PropertyInquiryRecord, 'id' | 'createdAt'>) => PropertyInquiryRecord;
  defaultUserEmail?: string;
  defaultUserName?: string;
}

export const PropertyInspectionModal: React.FC<PropertyInspectionModalProps> = ({
  property,
  isSaved,
  onToggleSave,
  onClose,
  onSubmitInquiry,
  defaultUserEmail = '',
  defaultUserName = '',
}) => {
  const [name, setName] = useState(defaultUserName);
  const [email, setEmail] = useState(defaultUserEmail);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<PropertyInquiryRecord | null>(null);

  if (!property) return null;

  const isVerified = property.status === 'Verified';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    const record = onSubmitInquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      name: name.trim(),
      email: email.trim(),
      preferredDate: preferredDate || 'Flexible',
      message: message.trim() || 'Requesting full title dossier and physical viewing.',
    });
    setSubmittedRecord(record);
  };

  return (
    <ModalShell
      open={Boolean(property)}
      onClose={onClose}
      title={property.title}
      subtitle={`${property.location} · ${property.listingType} · Ref ${property.refCode}`}
      maxWidthClass="max-w-4xl"
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-5 flex flex-col gap-3">
            <PropertyImage
              src={property.imageUrl}
              alt={property.imageAlt}
              label={property.title}
              className="w-full h-52 object-cover rounded-lg"
            />
            <div className="p-4 rounded-lg bg-light-surface-container-low flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span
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
                  <span>{property.status}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSave(property.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-primary hover:underline"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved' : 'Save listing'}</span>
                </button>
              </div>
              <p className="font-title text-2xl font-bold text-light-on-surface tabular-nums">
                {property.priceDisplay}
              </p>
              <p className="text-xs text-light-on-surface-variant">
                {property.specs}
              </p>
              <div className="pt-2 mt-1 text-xs flex flex-col gap-1">
                <div>
                  <span className="text-light-on-surface-variant">
                    Responsible party:{' '}
                  </span>
                  <span className="font-semibold text-light-on-surface">
                    {property.responsibleParty}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">
                    Registration:{' '}
                  </span>
                  <span className="font-mono text-light-on-surface">
                    {property.partyRegNo}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">
                    Title document:{' '}
                  </span>
                  <span className="font-medium text-light-on-surface">
                    {property.titleDocument}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-5">
            <div>
              <h3 className="font-title text-base font-semibold text-light-on-surface mb-1">
                Property overview
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                {property.description}
              </p>
            </div>

            {/* Verification Ledger */}
            <div className="p-4 rounded-lg bg-light-surface-container-low flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-surface">
                  <ShieldCheck className="w-4 h-4 text-light-primary" aria-hidden="true" />
                  <span>Verification Evidence Ledger</span>
                </div>
                <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                  {property.verification.verifiedAt}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-light-on-surface-variant">
                    Reviewed by:{' '}
                  </span>
                  <span className="font-semibold text-light-on-surface">
                    {property.verification.reviewer}
                  </span>
                  <span className="block text-light-on-surface-variant">
                    {property.verification.reviewerRole}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">
                    Next revalidation:{' '}
                  </span>
                  <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                    {property.verification.revalidationDue}
                  </span>
                </div>
              </div>

              <ul className="flex flex-col gap-2 pt-1">
                {property.verification.checks.map((check) => (
                  <li
                    key={check.label}
                    className="p-2.5 rounded-md bg-light-surface-container-lowest shadow-2xs flex items-start gap-2.5"
                  >
                    {check.status === 'Passed' ? (
                      <CheckCircle2
                        className="w-4 h-4 text-light-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="w-4 h-4 text-warning shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="text-xs">
                      <span className="font-semibold text-light-on-surface">{check.label}</span>
                      <span className="mx-1.5 text-light-outline">·</span>
                      <span
                        className={
                          check.status === 'Passed'
                            ? 'text-light-primary font-semibold'
                            : 'text-warning font-semibold'
                        }
                      >
                        {check.status}
                      </span>
                      <p className="text-light-on-surface-variant mt-0.5">{check.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-light-on-surface-variant leading-relaxed">
                <strong className="text-light-on-surface">
                  Scope &amp; limits:{' '}
                </strong>
                {property.verification.limitsDisclosure}
              </p>
            </div>

            {/* Inquiry Form & Direct Channels */}
            {submittedRecord ? (
              <div className="p-4 rounded-lg bg-light-secondary-container/60 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-light-on-secondary-container font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Inspection request logged</span>
                </div>
                <p className="text-xs text-light-on-surface">
                  Reference <span className="font-mono font-semibold">{submittedRecord.id}</span>{' '}
                  sent to <strong>{property.responsibleParty}</strong>. A copy of the verification
                  summary was queued for <strong>{submittedRecord.email}</strong>.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello DOMIVANTA, I logged inspection request ${submittedRecord.id} for ${property.title} (${property.refCode}) on ${submittedRecord.preferredDate}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>Follow up on WhatsApp ({CONTACT_INFO.whatsappDisplay})</span>
                  </a>
                  <a
                    href={buildMailtoUrl(
                      `Property Inspection Enquiry: ${property.title} (${property.refCode})`,
                      `Reference: ${submittedRecord.id}\nProperty: ${property.title} (${property.refCode})\nPreferred date: ${submittedRecord.preferredDate}\nMessage: ${submittedRecord.message}`,
                    )}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    <span>Email {CONTACT_INFO.email}</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <h3 className="font-title text-sm font-semibold text-light-on-surface">
                    Request physical inspection or full title dossier
                  </h3>
                  {error && (
                    <p className="text-xs font-medium text-light-error bg-light-error-container px-3 py-2 rounded">
                      {error}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      aria-label="Full name"
                      className="px-3 py-2 rounded-md bg-light-surface-container-low text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className="px-3 py-2 rounded-md bg-light-surface-container-low text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-label="Preferred inspection date"
                      className="px-3 py-2 rounded-md bg-light-surface-container-low text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Questions on title or viewing time..."
                      aria-label="Message"
                      className="px-3 py-2 rounded-md bg-light-surface-container-low text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
                    >
                      Submit inspection request
                    </button>
                  </div>
                </form>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-light-on-surface-variant">
                    Or enquire directly with DOMIVANTA:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello DOMIVANTA, I would like to enquire about ${property.title} (${property.refCode} · ${property.location}).${
                          message.trim() ? ` Note: ${message.trim()}` : ''
                        }`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-secondary-container/55 text-xs font-semibold text-light-on-secondary-container hover:bg-light-secondary-container transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `Enquiry: ${property.title} (${property.refCode})`,
                        `Hello DOMIVANTA,\n\nI would like to make an enquiry regarding ${property.title} (${property.refCode} in ${property.location}).\nPreferred viewing date: ${
                          preferredDate || 'Flexible'
                        }\nNotes: ${message.trim() || 'Please share inspection availability and title dossier details.'}`,
                      )}
                      className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
                    >
                      <Mail className="w-3.5 h-3.5 text-light-primary group-hover:text-white transition-colors duration-200" aria-hidden="true" />
                      <span>Email enquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

interface InvestmentTermsModalProps {
  opportunity: InvestmentOpportunity | null;
  onClose: () => void;
  onCommitUnits: (
    opportunity: InvestmentOpportunity,
    units: number,
    email: string,
  ) => InvestmentCommitmentRecord;
  defaultUserEmail?: string;
}

export const InvestmentTermsModal: React.FC<InvestmentTermsModalProps> = ({
  opportunity,
  onClose,
  onCommitUnits,
  defaultUserEmail = '',
}) => {
  const [activeTab, setActiveTab] = useState<'terms' | 'evidence' | 'risks'>('terms');
  const [units, setUnits] = useState(2);
  const [email, setEmail] = useState(defaultUserEmail);
  const [acknowledgedRisks, setAcknowledgedRisks] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<InvestmentCommitmentRecord | null>(null);

  if (!opportunity) return null;

  const isVerified = opportunity.status === 'Verified';
  const clampedUnits = Math.max(1, Math.min(opportunity.unitsLeft, units));
  const totalCapital = clampedUnits * opportunity.minimumAmount;
  const estAnnualReturn = Math.round(totalCapital * (opportunity.projectedYieldPct / 100));

  const handleCommit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for escrow documentation.');
      return;
    }
    if (!acknowledgedRisks) {
      setError('Please confirm you have read the key risks and non-guaranteed yield notice.');
      return;
    }
    const created = onCommitUnits(opportunity, clampedUnits, email.trim());
    setReceipt(created);
  };

  return (
    <ModalShell
      open={Boolean(opportunity)}
      onClose={onClose}
      title={opportunity.title}
      subtitle={`${opportunity.location} · ${opportunity.sponsor} · ${opportunity.refCode}`}
      maxWidthClass="max-w-4xl"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
          <div className="flex flex-wrap items-center gap-3">
            <span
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
              <span>{opportunity.status}</span>
            </span>
            <span className="text-xs text-light-on-surface-variant">
              {opportunity.assetClass}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Investment documentation sections"
            className="inline-flex items-center p-1 rounded-md bg-light-surface-container-low"
          >
            {(
              [
                { id: 'terms', label: 'Terms & Calculator' },
                { id: 'evidence', label: 'Verification Ledger' },
                { id: 'risks', label: 'Key Risks' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'terms' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-lg bg-light-surface-container-low">
                <div>
                  <p className="text-xs text-light-on-surface-variant">
                    Unit price (min)
                  </p>
                  <p className="font-title text-base font-bold text-light-on-surface tabular-nums">
                    {opportunity.minimumDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-on-surface-variant">
                    Projected yield (est.)
                  </p>
                  <p className="font-title text-base font-bold text-light-primary tabular-nums">
                    {opportunity.projectedDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-on-surface-variant">
                    Horizon
                  </p>
                  <p className="font-title text-sm font-semibold text-light-on-surface tabular-nums">
                    {opportunity.termMonths} months
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-on-surface-variant">
                    Units remaining
                  </p>
                  <p className="font-title text-sm font-semibold text-light-on-surface tabular-nums">
                    {opportunity.unitsLeft} / {opportunity.totalUnits}
                  </p>
                </div>
              </div>

              <div className="text-xs flex flex-col gap-2 p-4 rounded-lg bg-light-surface-container-low">
                <div>
                  <span className="text-light-on-surface-variant">
                    Payout schedule:{' '}
                  </span>
                  <span className="font-medium text-light-on-surface">
                    {opportunity.payoutSchedule}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">
                    Escrow / Custodian:{' '}
                  </span>
                  <span className="font-medium text-light-on-surface">
                    {opportunity.escrowBank}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">
                    Sponsor Registration:{' '}
                  </span>
                  <span className="font-mono text-light-on-surface">
                    {opportunity.sponsorRegNo}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-warning-container/60 text-xs text-on-warning-container flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Projected returns are non-guaranteed estimates based on sponsor feasibility models.
                  Real estate investments carry capital and liquidity risk.
                </span>
              </div>
            </div>

            <div className="md:col-span-6 p-5 rounded-lg bg-light-surface-container-low flex flex-col gap-4">
              <h3 className="font-title text-base font-semibold text-light-on-surface">
                {isVerified ? 'Reserve fractional units' : 'Join priority allocation waitlist'}
              </h3>

              {receipt ? (
                <div className="p-4 rounded-lg bg-light-secondary-container/60 flex flex-col gap-3">
                  <div className="flex items-center gap-2 font-semibold text-sm text-light-on-secondary-container">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{receipt.statusLabel}</span>
                  </div>
                  <p className="text-xs text-light-on-surface">
                    Allocation reference <span className="font-mono font-semibold">{receipt.id}</span>{' '}
                    recorded for <strong>{receipt.units} unit(s)</strong> (
                    <strong className="tabular-nums">{receipt.amountDisplay}</strong>). Escrow
                    instructions have been prepared for <strong>{email}</strong>.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello DOMIVANTA, I reserved ${receipt.units} unit(s) for ${opportunity.title} (${opportunity.refCode}), Ref: ${receipt.id}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `Investment Allocation Enquiry: ${opportunity.title} (${receipt.id})`,
                        `Allocation Ref: ${receipt.id}\nOpportunity: ${opportunity.title} (${opportunity.refCode})\nUnits: ${receipt.units} (${receipt.amountDisplay})`,
                      )}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                      <span>Email desk</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCommit} className="flex flex-col gap-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <label htmlFor="unit-range" className="font-semibold text-light-on-surface">
                        Units to reserve
                      </label>
                      <span className="font-mono font-semibold text-light-primary tabular-nums">
                        {clampedUnits} unit{clampedUnits > 1 ? 's' : ''}
                      </span>
                    </div>
                    <input
                      id="unit-range"
                      type="range"
                      min={1}
                      max={Math.min(50, opportunity.unitsLeft)}
                      value={clampedUnits}
                      onChange={(e) => setUnits(Number(e.target.value))}
                      className="w-full accent-light-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-3 rounded-md bg-light-surface-container-lowest shadow-2xs">
                    <div>
                      <p className="text-xs text-light-on-surface-variant">Capital commitment</p>
                      <p className="font-mono text-sm font-semibold text-light-on-surface tabular-nums">
                        {formatMoney(totalCapital, opportunity.currency)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-light-on-surface-variant">Est. annual distribution</p>
                      <p className="font-mono text-sm font-semibold text-light-primary tabular-nums">
                        {formatMoney(estAnnualReturn, opportunity.currency)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-light-on-surface mb-1">
                      Investor email for terms sheet
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="investor@domain.com"
                      className="w-full px-3 py-2 rounded-md bg-light-surface-container-lowest text-sm text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                  </div>

                  <label className="flex items-start gap-2 text-xs text-light-on-surface-variant cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acknowledgedRisks}
                      onChange={(e) => setAcknowledgedRisks(e.target.checked)}
                      className="mt-0.5 rounded text-light-primary focus:ring-light-primary"
                    />
                    <span>
                      I understand that projected returns are estimates, capital is at risk, and
                      escrow release is tied to verified milestones.
                    </span>
                  </label>

                  {error && (
                    <p className="text-xs font-medium text-light-error bg-light-error-container px-3 py-2 rounded">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-md bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    {isVerified
                      ? `Reserve ${clampedUnits} unit${clampedUnits > 1 ? 's' : ''}`
                      : 'Join verification waitlist'}
                  </button>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-light-on-surface-variant">
                      Questions on SPV or escrow?
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello DOMIVANTA, I have an investment enquiry about ${opportunity.title} (${opportunity.refCode}) for ${clampedUnits} unit(s).`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                      </a>
                      <span className="text-light-outline">·</span>
                      <a
                        href={buildMailtoUrl(
                          `Investment Enquiry: ${opportunity.title} (${opportunity.refCode})`,
                          `Hello DOMIVANTA,\n\nI would like to enquire about ${opportunity.title} (${opportunity.refCode} · ${opportunity.location}).`,
                        )}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-light-on-surface hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {activeTab === 'evidence' && (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-lg bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-light-on-surface-variant">
                  Compliance reviewer:{' '}
                </span>
                <strong className="text-light-on-surface">
                  {opportunity.verification.reviewer}
                </strong>
                <span className="text-light-on-surface-variant">
                  {' '}
                  ({opportunity.verification.reviewerRole})
                </span>
              </div>
              <div className="font-mono tabular-nums text-light-on-surface">
                Checked: {opportunity.verification.verifiedAt} · Revalidate:{' '}
                {opportunity.verification.revalidationDue}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {opportunity.verification.checks.map((check) => (
                <div
                  key={check.label}
                  className="p-4 rounded-lg bg-light-surface-container-low flex items-start gap-3"
                >
                  {check.status === 'Passed' ? (
                    <CheckCircle2
                      className="w-4 h-4 text-light-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Clock
                      className="w-4 h-4 text-warning shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="text-xs">
                    <p className="font-semibold text-light-on-surface">
                      {check.label} · {check.status}
                    </p>
                    <p className="text-light-on-surface-variant mt-1">
                      {check.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-light-on-surface-variant leading-relaxed">
              <strong className="text-light-on-surface">Scope &amp; limits: </strong>
              {opportunity.verification.limitsDisclosure}
            </p>
          </div>
        )}

        {activeTab === 'risks' && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-light-on-surface-variant">
              Every investment opportunity on DOMIVANTA includes plain-language risk disclosures
              identified during legal and financial review:
            </p>
            <ul className="flex flex-col gap-2.5">
              {opportunity.keyRisks.map((risk, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-lg bg-light-surface-container-low flex items-start gap-3 text-sm text-light-on-surface"
                >
                  <AlertTriangle
                    className="w-4 h-4 text-warning shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </ModalShell>
  );
};

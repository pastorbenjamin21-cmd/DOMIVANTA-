import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { UserSession } from './Header';
import { EventTicketPass, TICKET_MOTION } from './EventTicketPass';

interface LoginPageProps {
  initialMode?: 'login' | 'signup';
  user: UserSession | null;
  onAuthenticate: (session: UserSession) => void;
  onBackHome: () => void;
  onNavigateProperties: () => void;
  onNavigateInvest: () => void;
  onOpenTrustCentre: () => void;
  onOpenPortal: () => void;
}

type DuoPaneStage = 'form' | 'activated' | 'timeline';

interface OnboardingStep {
  time: string;
  title: string;
  subtitle: string;
  active: boolean;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    time: 'STEP 01',
    title: 'Title & Ownership Verification Desk',
    subtitle: 'Full access to Governor’s Consent & Lands Commission records',
    active: true,
  },
  {
    time: 'STEP 02',
    title: 'Shortlist & Inspection Booking',
    subtitle: 'Save properties and book verified site viewings in Lagos & Accra',
    active: false,
  },
  {
    time: 'STEP 03',
    title: 'Fractional SPV Term Sheets',
    subtitle: 'Review audited feasibility models and reserve trustee escrow units',
    active: false,
  },
  {
    time: 'STEP 04',
    title: 'Session Sync & Saved Portfolio',
    subtitle: 'Track reservations, inquiries, and compliance escalations anytime',
    active: false,
  },
];

export const LoginPage: React.FC<LoginPageProps> = ({
  initialMode = 'login',
  user,
  onAuthenticate,
  onBackHome,
  onNavigateProperties,
  onNavigateInvest,
  onOpenTrustCentre,
  onOpenPortal,
}) => {
  const [tab, setTab] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserSession['role']>(user?.role ?? 'Investor');
  const [error, setError] = useState('');
  const [paneStage, setPaneStage] = useState<DuoPaneStage>(user ? 'activated' : 'form');
  const [workspaceSynced, setWorkspaceSynced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (tab === 'signup' && !name.trim()) {
      setError('Please enter your full name to issue a member pass.');
      return;
    }
    const resolvedName =
      name.trim() ||
      trimmedEmail
        .split('@')[0]
        .replace(/[._-]/g, ' ');

    onAuthenticate({
      name: resolvedName,
      email: trimmedEmail,
      role,
    });
    setName(resolvedName);
    setPaneStage('activated');
  };

  return (
    <section
      id="login"
      aria-label="DOMIVANTA Member Access"
      className="min-h-screen bg-light-surface-container-low pt-24 md:pt-28 pb-16 px-4 md:px-8 flex flex-col items-center justify-center"
    >
      {/* Duo Container Frame matching Abati Samuel's split stage proportions */}
      <div className="w-full max-w-5xl bg-light-surface-container-lowest rounded-[28px] shadow-[0_24px_64px_rgba(11,18,12,0.09)] overflow-hidden">
        {/* Duo Top Bar */}
        <div className="px-6 sm:px-8 pt-6 pb-2 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              if (paneStage === 'timeline') {
                setPaneStage('activated');
              } else {
                onBackHome();
              }
            }}
            aria-label={paneStage === 'timeline' ? 'Back to pass confirmation' : 'Back to landing page'}
            className="w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-primary hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-light-on-surface-variant">
            <Lock className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
            <span>Verified Member Pass · 2026</span>
          </div>
        </div>

        {/* Duo Split Stage: Hanging Ticket Left + Interactive Auth/Confirmation/Schedule Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 sm:px-10 pb-10 pt-2">
          {/* Left Pane: Hanging Interactive Event Ticket */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-light-surface-container-low/70 rounded-2xl px-4 pb-6 pt-0 overflow-hidden">
            <EventTicketPass
              memberName={name}
              memberEmail={email}
              memberRole={role}
              isAuthenticated={paneStage !== 'form' || Boolean(user)}
              mode={tab}
            />
            <p className="text-xs text-light-on-surface-variant text-center mt-1">
              Grab or drag your pass to inspect swing physics
            </p>
          </div>

          {/* Right Pane: Stateful Auth Form -> Pass Activated -> Access Timeline */}
          <div className="lg:col-span-7 flex flex-col justify-center max-w-md w-full mx-auto">
            {paneStage === 'form' && (
              <div
                key="form"
                className="animate-pane-stagger flex flex-col gap-5"
              >
                <div>
                  <span className="text-xs font-semibold text-light-primary">
                    DOMIVANTA Access Control
                  </span>
                  <h1 className="mt-1 font-headline text-2xl sm:text-3xl font-bold tracking-tight text-light-on-surface">
                    {tab === 'login' ? 'Sign in to your pass' : 'Issue your verified pass'}
                  </h1>
                  <p className="mt-1.5 text-sm text-light-on-surface-variant">
                    Watch your member pass update live as you enter your details, then confirm to
                    unlock title dossiers and SPV reservations.
                  </p>
                </div>

                {/* Clean Segmented Toggle */}
                <div
                  role="tablist"
                  aria-label="Authentication mode"
                  className="grid grid-cols-2 p-1 rounded-full bg-light-surface-container-low"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'login'}
                    onClick={() => {
                      setTab('login');
                      setError('');
                    }}
                    className={`min-h-[42px] rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      tab === 'login'
                        ? 'bg-contact-bg text-white shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'signup'}
                    onClick={() => {
                      setTab('signup');
                      setError('');
                    }}
                    className={`min-h-[42px] rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      tab === 'signup'
                        ? 'bg-contact-bg text-white shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    Create account
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {tab === 'signup' && (
                    <div>
                      <label
                        htmlFor="login-fullname"
                        className="block text-xs font-semibold text-light-on-surface mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="login-fullname"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Amaka Okafor"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-light-surface-container-low text-sm text-light-on-surface placeholder:text-light-outline focus:outline-2 focus:outline-light-primary"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold text-light-on-surface mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-light-surface-container-low text-sm text-light-on-surface placeholder:text-light-outline focus:outline-2 focus:outline-light-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-semibold text-light-on-surface mb-1.5"
                      >
                        Passcode
                      </label>
                      <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-light-surface-container-low text-sm text-light-on-surface placeholder:text-light-outline focus:outline-2 focus:outline-light-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="login-role"
                        className="block text-xs font-semibold text-light-on-surface mb-1.5"
                      >
                        Primary path
                      </label>
                      <select
                        id="login-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value as UserSession['role'])}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-light-surface-container-low text-sm font-medium text-light-on-surface focus:outline-2 focus-visible:outline-light-primary"
                      >
                        <option value="Investor">Investor</option>
                        <option value="Buyer / Renter">Buyer / Renter</option>
                        <option value="Developer">Developer</option>
                        <option value="Property Owner">Property Owner</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-light-error bg-light-error-container px-3.5 py-2.5 rounded-lg"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-1 w-full min-h-[48px] px-6 py-3 rounded-full bg-contact-bg text-white text-sm font-semibold hover:bg-light-primary active:scale-[0.98] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    {tab === 'login' ? 'Verify & activate pass' : 'Create pass & enter'}
                  </button>
                </form>
              </div>
            )}

            {paneStage === 'activated' && (
              <div
                key="activated"
                className="animate-pane-stagger flex flex-col items-center text-center gap-5 py-4"
              >
                <div className="w-12 h-12 rounded-full bg-light-primary text-white flex items-center justify-center shadow-md">
                  <BadgeCheck className="w-6 h-6" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-light-primary">Pass activated.</p>
                  <h2 className="mt-1 font-headline text-2xl font-bold text-light-on-surface">
                    Welcome, {name || user?.name || 'Member'}
                  </h2>
                  <p className="mt-2 text-sm text-light-on-surface-variant">
                    Lagos · Accra · Abidjan · {role}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-contact-bg text-white text-xs font-mono font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" aria-hidden="true" />
                  <span>{role} ACCESS</span>
                </span>

                <div className="w-full flex flex-col gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setPaneStage('timeline')}
                    className="w-full min-h-[48px] px-6 py-3 rounded-full bg-contact-bg text-white text-sm font-semibold hover:bg-light-primary active:scale-[0.98] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    See verification roadmap
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={onNavigateProperties}
                      className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
                    >
                      Browse properties
                    </button>
                    <button
                      type="button"
                      onClick={onNavigateInvest}
                      className="min-h-[44px] px-4 py-2.5 rounded-full bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
                    >
                      Explore SPVs
                    </button>
                  </div>
                </div>

                <p className="text-xs text-light-on-surface-variant">
                  Your DOMIVANTA pass is saved to this browser session.{' '}
                  <button
                    type="button"
                    onClick={() => setPaneStage('form')}
                    className="font-semibold text-light-primary hover:underline"
                  >
                    Switch profile
                  </button>
                </p>
              </div>
            )}

            {paneStage === 'timeline' && (
              <div
                key="timeline"
                className="animate-pane-stagger flex flex-col gap-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-xs font-semibold text-light-on-surface">
                    <Sparkles className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    <span>Your onboarding roadmap</span>
                  </span>
                  <span className="text-xs font-mono text-light-on-surface-variant">
                    {role}
                  </span>
                </div>

                {/* Vertical Timeline Matching Reference Sequence */}
                <ol className="relative pl-6 flex flex-col gap-5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[7px] top-2 bottom-2 w-px bg-[repeating-linear-gradient(180deg,var(--color-light-outline-variant)_0_4px,transparent_4px_8px)]"
                  />
                  {ONBOARDING_STEPS.map((step, idx) => (
                    <li
                      key={step.time}
                      className="relative animate-pane-stagger"
                      style={{
                        animationDelay: `${idx * TICKET_MOTION.TIMELINE_STAGGER_MS}ms`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-6 top-1 w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                          step.active
                            ? 'bg-contact-bg ring-4 ring-light-secondary-container'
                            : 'bg-light-outline-variant'
                        }`}
                      />
                      <p className="font-mono text-xs font-semibold text-light-on-surface tabular-nums">
                        {step.time}
                      </p>
                      <p className="text-sm font-semibold text-light-on-surface mt-0.5">
                        {step.title}
                      </p>
                      <p className="text-xs text-light-on-surface-variant mt-0.5">
                        {step.subtitle}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setWorkspaceSynced(true);
                      window.setTimeout(() => onOpenPortal(), 320);
                    }}
                    className={`w-full min-h-[48px] px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      workspaceSynced
                        ? 'bg-light-primary text-white'
                        : 'bg-contact-bg text-white hover:bg-light-primary'
                    }`}
                  >
                    {workspaceSynced && <Check className="w-4 h-4" aria-hidden="true" />}
                    <span>
                      {workspaceSynced ? 'Opened member workspace' : 'Sync pass to workspace'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenTrustCentre}
                    className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
                  >
                    Open Public Trust Ledger
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

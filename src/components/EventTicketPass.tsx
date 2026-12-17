import React, { useEffect, useRef, useState } from 'react';
import { QrCode, ShieldCheck } from 'lucide-react';
import { UserSession } from './Header';

export const TICKET_MOTION = {
  SWING_DURATION_MS: 650,
  PANE_REVEAL_MS: 380,
  BUTTON_PRESS_MS: 160,
  TIMELINE_STAGGER_MS: 65,
  SPRING_EASE: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  GLIDE_EASE: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export type TicketPassState = 'idle' | 'hover' | 'dragging' | 'activated';

interface EventTicketPassProps {
  memberName: string;
  memberEmail: string;
  memberRole: UserSession['role'];
  isAuthenticated: boolean;
  mode: 'login' | 'signup';
  passCode?: string;
  onNudge?: () => void;
}

/**
 * Tactile hanging lanyard verification pass inspired by the
 * "Event ticket interaction for the iPhone Duo" showcase.
 * Suspended from its top eyelet with pointer drag + spring pendulum swing.
 */
export const EventTicketPass: React.FC<EventTicketPassProps> = ({
  memberName,
  memberEmail,
  memberRole,
  isAuthenticated,
  mode,
  passCode = 'DMV-2026-4829',
  onNudge,
}) => {
  const [ticketState, setTicketState] = useState<TicketPassState>('idle');
  const [angleDeg, setAngleDeg] = useState<number>(-2.2);
  const [pullY, setPullY] = useState<number>(0);
  const [tiltX, setTiltX] = useState<number>(0);

  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Trigger a satisfying celebratory swing when authentication completes
  useEffect(() => {
    if (!isAuthenticated) return;
    setTicketState('activated');
    setAngleDeg(9.5);
    const t1 = window.setTimeout(() => setAngleDeg(-4.2), 240);
    const t2 = window.setTimeout(() => setAngleDeg(1.4), 520);
    const t3 = window.setTimeout(() => setAngleDeg(-1.6), 780);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isAuthenticated]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    setTicketState('dragging');
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        setTiltX(relX * -8);
      }
      return;
    }
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;
    const nextAngle = Math.max(-24, Math.min(24, dx * 0.14));
    const nextPull = Math.max(-4, Math.min(18, dy * 0.12));
    setAngleDeg(nextAngle);
    setPullY(nextPull);
  };

  const releaseDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setTicketState(isAuthenticated ? 'activated' : 'idle');
    // Spring overshoot opposite before settling
    const rebound = -angleDeg * 0.32;
    setAngleDeg(rebound);
    setPullY(0);
    onNudge?.();
    window.setTimeout(() => {
      setAngleDeg(-1.8);
    }, 240);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setAngleDeg((prev) => Math.max(-18, prev - 7));
      window.setTimeout(() => setAngleDeg(-1.8), 320);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setAngleDeg((prev) => Math.min(18, prev + 7));
      window.setTimeout(() => setAngleDeg(-1.8), 320);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setAngleDeg(8);
      window.setTimeout(() => setAngleDeg(-4), 220);
      window.setTimeout(() => setAngleDeg(-1.8), 480);
      onNudge?.();
    }
  };

  const displayName =
    memberName.trim() ||
    (memberEmail.includes('@') ? memberEmail.split('@')[0].replace(/[._-]/g, ' ') : 'GUEST MEMBER');

  const bars = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2];

  return (
    <div
      className="relative flex flex-col items-center justify-start pt-0 pb-6 select-none"
      style={{ perspective: '1000px' }}
    >
      {/* Top Lanyard Cord Anchored to Viewport Ceiling */}
      <div className="relative z-20 flex flex-col items-center pointer-events-none">
        <svg
          width="48"
          height="54"
          viewBox="0 0 48 54"
          fill="none"
          aria-hidden="true"
          className="text-contact-bg -mb-3"
        >
          <path d="M16 0L22 46" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M32 0L26 46" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Swinging Die-Cut Access Pass Card */}
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={`DOMIVANTA verification pass for ${displayName}. Drag or press arrow keys to swing pass.`}
        aria-pressed={ticketState === 'dragging'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={releaseDrag}
        onPointerCancel={releaseDrag}
        onMouseEnter={() => {
          if (!draggingRef.current) setTicketState(isAuthenticated ? 'activated' : 'hover');
        }}
        onMouseLeave={() => {
          if (!draggingRef.current) {
            setTicketState(isAuthenticated ? 'activated' : 'idle');
            setTiltX(0);
          }
        }}
        onKeyDown={handleKeyDown}
        className={`relative w-[278px] sm:w-[296px] cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-light-primary rounded-2xl ${
          ticketState === 'idle' ? 'animate-ticket-sway' : ''
        }`}
        style={{
          transformOrigin: '50% 10px',
          transform: `translate3d(0, ${pullY}px, 0) rotateZ(${angleDeg}deg) rotateY(${tiltX}deg)`,
          transition:
            ticketState === 'dragging'
              ? 'none'
              : `transform ${TICKET_MOTION.SWING_DURATION_MS}ms ${TICKET_MOTION.SPRING_EASE}`,
          willChange: 'transform',
        }}
      >
        {/* Ticket Body */}
        <div
          className="relative overflow-hidden rounded-[20px] bg-ticket-paper text-ticket-ink shadow-[var(--shadow-ticket-card)] px-5 pt-4 pb-5"
        >
          {/* Top Metallic Grommet Eyelet */}
          <div className="flex justify-center mb-2">
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-contact-bg ring-4 ring-light-surface-container flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            </span>
          </div>

          {/* Ticket Header: Brand + Pass Badge + House Mark */}
          <div className="flex items-start justify-between gap-2 pb-3.5">
            <div>
              <span className="font-headline text-xl font-extrabold tracking-tight text-brand-ink">
                DOMIVANTA
              </span>
              <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-light-primary">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAuthenticated ? 'Active Pass · 2026' : mode === 'login' ? 'Member Sign-In' : 'New Access Pass'}</span>
              </div>
            </div>

            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path d="M18 3L4 13.5V22H11.5L18 16.8L24.5 22H32V13.5L18 3Z" fill="#00A552" />
              <rect x="4" y="25.5" width="28" height="5.5" fill="#006B33" />
            </svg>
          </div>

          {/* Perforated Dashed Seam + Side Notches */}
          <div className="relative flex items-center my-1">
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-light-surface-container-low -ml-7 shrink-0"
            />
            <div className="flex-1 h-px bg-[repeating-linear-gradient(90deg,var(--color-light-outline-variant)_0_4px,transparent_4px_8px)]" />
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-light-surface-container-low -mr-7 shrink-0"
            />
          </div>

          {/* Upper Metadata Split */}
          <div className="grid grid-cols-2 gap-3 py-3 text-[10px] font-mono uppercase tracking-wider text-light-on-surface-variant">
            <div className="leading-relaxed">
              <p className="font-semibold text-light-on-surface">TITLE</p>
              <p>ESCROW</p>
              <p>DEEDS</p>
              <p>LEDGER</p>
            </div>
            <div className="leading-relaxed text-right">
              <p className="font-semibold text-light-on-surface">LAGOS · ACCRA</p>
              <p>ABIDJAN · DAKAR</p>
              <p className="mt-1 text-light-primary font-semibold">
                {isAuthenticated ? 'CLEARED' : 'PENDING'}
              </p>
            </div>
          </div>

          {/* Central Bold Graphic Poster Panel (Matches Figma Config Block) */}
          <div className="relative overflow-hidden rounded-xl bg-contact-bg text-white p-4 min-h-[146px] flex flex-col justify-between">
            {/* Geometric Architectural Emerald/Green Accent Shapes */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 w-24 h-24 rounded-full bg-brand-emerald/85" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 bottom-0 w-16 h-20 rounded-t-full bg-light-primary" />
            <div aria-hidden="true" className="pointer-events-none absolute right-14 -bottom-3 w-12 h-12 rounded-full bg-light-inverse-primary/90" />

            {/* Specular Sweep Layer on Hover / Drag */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 transition-opacity duration-300 ${
                ticketState === 'hover' || ticketState === 'dragging' ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <p className="relative z-10 font-headline text-xl font-bold leading-[1.08] tracking-tight max-w-[165px]">
              Verify before you commit.
            </p>

            <div className="relative z-10 flex items-end justify-between gap-2 pt-6">
              <div className="text-[10px] font-mono leading-tight text-white/85">
                <p>DOMIVANTA</p>
                <p>Marketplace</p>
                <p>Pass 2026</p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-light-inverse-primary font-semibold">
                {isAuthenticated ? 'Verified Session' : 'Drag to inspect'}
              </span>
            </div>
          </div>

          {/* Lower 3-Column Live Member Details */}
          <div className="grid grid-cols-3 gap-2 py-3.5 text-[9px] font-mono uppercase tracking-wide">
            <div className="min-w-0">
              <p className="text-light-on-surface-variant">ACCESS</p>
              <p className="font-semibold text-light-on-surface truncate mt-0.5">{memberRole}</p>
            </div>
            <div className="min-w-0">
              <p className="text-light-on-surface-variant">PASS ID</p>
              <p className="font-semibold text-light-on-surface truncate mt-0.5 tabular-nums">
                {passCode}
              </p>
            </div>
            <div className="min-w-0 text-right">
              <p className="text-light-on-surface-variant">MEMBER</p>
              <p className="font-semibold text-light-on-surface truncate mt-0.5">
                {displayName}
              </p>
            </div>
          </div>

          {/* Perforated Dashed Seam + Side Notches */}
          <div className="relative flex items-center my-1">
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-light-surface-container-low -ml-7 shrink-0"
            />
            <div className="flex-1 h-px bg-[repeating-linear-gradient(90deg,var(--color-light-outline-variant)_0_4px,transparent_4px_8px)]" />
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-light-surface-container-low -mr-7 shrink-0"
            />
          </div>

          {/* Bottom Scannable Barcode & Pass Footer */}
          <div className="pt-3 flex items-end justify-between gap-3">
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <div className="flex items-stretch h-8 gap-[2px]" aria-hidden="true">
                {bars.map((width, idx) => (
                  <span
                    key={idx}
                    className="bg-contact-bg rounded-[1px]"
                    style={{ width: `${width * 2}px` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-widest text-light-on-surface-variant tabular-nums">
                DMV2026 48291 001
              </span>
            </div>

            <div className="shrink-0 flex flex-col items-end text-right text-[9px] font-mono text-light-on-surface-variant">
              <div className="flex items-center gap-1 text-light-on-surface font-semibold">
                <span>SCAN TO VERIFY</span>
                <QrCode className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
              </div>
              <span className="mt-0.5">domivanta.africa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Mail, Send, X } from 'lucide-react';
import {
  CONTACT_INFO,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/marketplaceData';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.04 3C8.86 3 3 8.83 3 16c0 2.54.73 4.92 2 6.95L3.35 29l6.23-1.63A12.96 12.96 0 0 0 16.04 29C23.22 29 29.08 23.17 29.08 16S23.22 3 16.04 3Zm0 23.63a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.7.97.99-3.6-.25-.4A10.56 10.56 0 0 1 5.4 16c0-5.86 4.78-10.63 10.64-10.63 5.87 0 10.65 4.77 10.65 10.63s-4.78 10.63-10.65 10.63Zm5.84-7.96c-.32-.16-1.9-.94-2.19-1.05-.3-.1-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.15-.15.32-.37.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.48 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

const QUICK_TOPICS = [
  'Property inspection enquiry',
  'Fractional investment terms',
  'Title verification check',
  'List a property or project',
];

export const WhatsAppWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(QUICK_TOPICS[0]);
  const [note, setNote] = useState('');

  const fullMessage = note.trim()
    ? `Hello DOMIVANTA (${topic}): ${note.trim()}`
    : `Hello DOMIVANTA, I would like to make an enquiry regarding: ${topic}.`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="DOMIVANTA WhatsApp & Email Enquiry Desk"
          className="w-[calc(100vw-2.5rem)] max-w-[340px] rounded-xl bg-light-surface-container-lowest shadow-[0_20px_50px_rgba(14,21,15,0.22)] overflow-hidden"
        >
          <div className="bg-light-primary text-light-on-primary px-4 py-3.5 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/15 shrink-0">
                <WhatsAppIcon className="w-5 h-5" />
              </span>
              <div>
                <p className="font-title text-sm font-bold leading-tight">
                  DOMIVANTA Enquiry Desk
                </p>
                <p className="text-xs text-light-on-primary/85 mt-0.5">
                  {CONTACT_INFO.deskHours}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp enquiry box"
              className="p-1 rounded hover:bg-white/15 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 flex flex-col gap-3">
            <div>
              <label
                htmlFor="wa-topic-select"
                className="block text-xs font-semibold text-light-on-surface mb-1"
              >
                Enquiry topic
              </label>
              <select
                id="wa-topic-select"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-xs font-medium text-light-on-surface focus:outline-2 focus:outline-light-primary"
              >
                {QUICK_TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="wa-note-input"
                className="block text-xs font-semibold text-light-on-surface mb-1"
              >
                Message or property reference ID
              </label>
              <textarea
                id="wa-note-input"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Interested in PROP-NG-401 viewing this week..."
                className="w-full px-3 py-2 rounded-md bg-light-surface-container-low text-xs text-light-on-surface focus:outline-2 focus:outline-light-primary resize-none"
              />
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <a
                href={buildWhatsAppUrl(fullMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp ({CONTACT_INFO.whatsappDisplay})</span>
                <Send className="w-3.5 h-3.5 ml-auto" aria-hidden="true" />
              </a>

              <a
                href={buildMailtoUrl(`DOMIVANTA Enquiry: ${topic}`, fullMessage)}
                className="group w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-primary hover:text-white transition-colors duration-200"
              >
                <Mail className="w-3.5 h-3.5 text-light-primary group-hover:text-white transition-colors duration-200 shrink-0" aria-hidden="true" />
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat' : 'Open WhatsApp enquiry chat (07069026283)'}
        className="group relative inline-flex items-center gap-2.5 h-13 px-4 rounded-xl bg-light-primary text-light-on-primary shadow-[0_12px_28px_rgba(0,107,51,0.38)] hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-all duration-150"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <WhatsAppIcon className="w-6 h-6" />
        )}
        <span className="hidden sm:inline font-label text-xs font-semibold whitespace-nowrap">
          {open ? 'Close chat' : 'WhatsApp'}
        </span>
      </button>
    </div>
  );
};

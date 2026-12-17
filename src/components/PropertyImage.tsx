import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  label?: string;
}

export const PropertyImage: React.FC<PropertyImageProps> = ({
  src,
  alt,
  className = 'w-full h-52 object-cover',
  label,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} relative flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container-low via-light-surface-variant to-light-secondary-container/60 text-light-on-surface-variant overflow-hidden`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 400 240"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 210V110L125 55L210 110V210" stroke="#006B33" strokeWidth="2" />
          <path d="M180 210V78L275 35L360 78V210" stroke="#00A552" strokeWidth="2" />
          <line x1="20" y1="210" x2="380" y2="210" stroke="#006B33" strokeWidth="2" />
        </svg>
        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
          <div className="w-10 h-10 rounded-md bg-light-surface-container-lowest/90 shadow-xs flex items-center justify-center text-light-primary">
            <Building2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-medium text-light-on-surface-variant max-w-[240px] truncate">
            {label || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

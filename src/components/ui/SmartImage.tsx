import React, { useEffect, useState } from 'react';
import { BookOpen, MonitorCheck, Building2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

const isSafeImageSrc = (src: string): boolean => {
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (src === 'svg:academic-hall') {
    return (
      <div
        className={`relative overflow-hidden bg-slate-100 flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 320 200"
          className="w-full h-full max-w-[260px] text-[#173B73]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="30" width="280" height="140" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M50 75 L160 45 L270 75" stroke="#173B73" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="70" y1="85" x2="70" y2="145" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <line x1="115" y1="85" x2="115" y2="145" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <line x1="160" y1="85" x2="160" y2="145" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="205" y1="85" x2="205" y2="145" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <line x1="250" y1="85" x2="250" y2="145" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <line x1="45" y1="150" x2="275" y2="150" stroke="#173B73" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#173B73]">
          <Building2 className="w-3.5 h-3.5" />
          <span>{fallbackTitle || alt}</span>
        </div>
      </div>
    );
  }

  if (src === 'svg:test-center') {
    return (
      <div
        className={`relative overflow-hidden bg-slate-100 flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 320 200"
          className="w-full h-full max-w-[260px]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="28" y="28" width="264" height="144" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="48" y="48" width="130" height="84" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="60" y="62" width="76" height="8" rx="2" fill="#173B73" />
          <rect x="60" y="80" width="96" height="6" rx="2" fill="#CBD5E1" />
          <rect x="60" y="94" width="84" height="6" rx="2" fill="#CBD5E1" />
          <rect x="60" y="108" width="54" height="10" rx="2" fill="#2563EB" />
          <rect x="194" y="48" width="78" height="84" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="212" cy="68" r="7" fill="#2563EB" />
          <circle cx="234" cy="68" r="7" fill="#173B73" />
          <circle cx="256" cy="68" r="7" fill="#F59E0B" />
          <circle cx="212" cy="90" r="7" fill="#CBD5E1" />
          <circle cx="234" cy="90" r="7" fill="#2563EB" />
          <circle cx="256" cy="90" r="7" fill="#CBD5E1" />
          <rect x="202" y="110" width="62" height="10" rx="2" fill="#E2E8F0" />
          <line x1="120" y1="148" x2="200" y2="148" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#173B73]">
          <MonitorCheck className="w-3.5 h-3.5" />
          <span>{fallbackTitle || alt}</span>
        </div>
      </div>
    );
  }

  if (errored || !isSafeImageSrc(src)) {
    return (
      <div
        className={`bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-7 h-7 text-[#173B73] mb-2" />
        <p className="text-xs font-medium text-[#172033] line-clamp-2 max-w-[200px]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};

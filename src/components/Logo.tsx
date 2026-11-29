import React from 'react'

/** CodePath mark: coding brackets that open into a path, with a forward arrow. */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="CodePath">
      <defs>
        <linearGradient id="cp-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#20B99A" />
          <stop offset="100%" stopColor="#159A83" />
        </linearGradient>
        <linearGradient id="cp-grad2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#159A83" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="url(#cp-grad)" />
      <path d="M18.5 15.5 11 24l7.5 8.5" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
      <path d="M29.5 15.5 37 24l-7.5 8.5" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <path d="M15 24h18" stroke="url(#cp-grad2)" strokeWidth="3.2" strokeLinecap="round" opacity="0.001" />
      <path d="M20.5 24h12" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="m28.5 19.5 5 4.5-5 4.5" fill="none" stroke="#CFF0E8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-9 w-9 shrink-0" />
      {!compact && (
        <span className="leading-none">
          <span className="block text-[19px] font-extrabold tracking-tight text-ink dark:text-white">CodePath</span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-600 dark:text-primary-300">Learning Hub</span>
        </span>
      )}
    </span>
  )
}

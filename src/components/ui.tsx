import React, { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { subscribeToasts, type ToastItem } from '../lib/toast'

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

type ButtonProps = {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'outline' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  iconEnd?: string
  full?: boolean
  disabled?: boolean
  type?: 'button' | 'submit'
  className?: string
  onClick?: () => void
  ariaLabel?: string
}

const variants: Record<string, string> = {
  primary: 'bg-primary-600 text-white shadow-soft hover:bg-primary-700 active:scale-[.99]',
  secondary: 'bg-accent-500 text-white hover:bg-accent-600 shadow-soft',
  soft: 'bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-900/40 dark:text-primary-100 dark:hover:bg-primary-900/60',
  ghost: 'text-ink hover:bg-black/5 dark:text-slate-100 dark:hover:bg-white/10',
  outline: 'border border-line bg-white text-ink hover:bg-canvas dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}

const sizes: Record<string, string> = {
  sm: 'text-[13px] px-3 py-1.5 gap-1.5 rounded-lg',
  md: 'text-sm px-4 py-2.5 gap-2 rounded-xl',
  lg: 'text-[15px] px-6 py-3.5 gap-2.5 rounded-xl',
}

export function Button({ children, variant = 'primary', size = 'md', icon, iconEnd, full, disabled, type = 'button', className, onClick, ariaLabel }: ButtonProps) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={cx(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        full && 'w-full',
        className
      )}
    >
      {icon && <Icon name={icon} className="h-[18px] w-[18px]" />}
      {children}
      {iconEnd && <Icon name={iconEnd} className="h-[18px] w-[18px] rtl:rotate-180" />}
    </button>
  )
}

export function Card({ children, className, as: As = 'div' }: { children: React.ReactNode; className?: string; as?: any }) {
  return <As className={cx('rounded-2xl border border-line bg-white shadow-soft dark:border-slate-700 dark:bg-slate-800/70', className)}>{children}</As>
}

export function Badge({ children, tone = 'neutral', className }: { children: React.ReactNode; tone?: 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'rose'; className?: string }) {
  const tones: Record<string, string> = {
    neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200',
    primary: 'bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-100',
    accent: 'bg-accent-50 text-accent-600 dark:bg-accent-500/20 dark:text-accent-100',
    success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200',
    warning: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200',
    rose: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200',
  }
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold', tones[tone], className)}>{children}</span>
}

export function ProgressBar({ value, className, tone = 'primary' }: { value: number; className?: string; tone?: 'primary' | 'accent' | 'success' }) {
  const colors = { primary: 'bg-primary-500', accent: 'bg-accent-500', success: 'bg-emerald-500' }
  return (
    <div className={cx('h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700', className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cx('h-full rounded-full transition-[width] duration-500', colors[tone])} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function Ring({ value, size = 88, stroke = 8, label, sub }: { value: number; size?: number; stroke?: number; label?: string; sub?: string }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-slate-200 dark:text-slate-700" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} className="text-primary-500 transition-[stroke-dashoffset] duration-700" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[15px] font-extrabold leading-none">{label ?? `${Math.round(pct)}%`}</span>
        {sub && <span className="mt-0.5 text-[10px] font-medium cp-muted">{sub}</span>}
      </div>
    </div>
  )
}

export function SectionHeading({ title, sub, action, icon }: { title: string; sub?: string; action?: React.ReactNode; icon?: string }) {
  return (
    <div className="mb-3.5 flex items-end justify-between gap-3">
      <div>
        <h2 className="flex items-center gap-2 text-[17px] font-bold tracking-tight">
          {icon && <Icon name={icon} className="h-[18px] w-[18px] text-primary-600" />}
          {title}
        </h2>
        {sub && <p className="mt-0.5 text-[13px] cp-muted">{sub}</p>}
      </div>
      {action}
    </div>
  )
}

export function Stat({ value, label, icon, tone = 'primary' }: { value: string | number; label: string; icon: string; tone?: 'primary' | 'accent' | 'amber' | 'rose' }) {
  const tones = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200',
    accent: 'bg-accent-50 text-accent-600 dark:bg-accent-500/20 dark:text-accent-100',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-200',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-200',
  }
  return (
    <Card className="p-3.5">
      <div className={cx('mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl', tones[tone])}>
        <Icon name={icon} className="h-[18px] w-[18px]" />
      </div>
      <div className="text-[22px] font-extrabold leading-none tracking-tight">{value}</div>
      <div className="mt-1 text-[12px] font-medium cp-muted">{label}</div>
    </Card>
  )
}

export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; footer?: React.ReactNode }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="w-full max-w-lg animate-pop rounded-t-2xl bg-white p-5 shadow-xl dark:bg-slate-800 sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-[17px] font-bold">{title}</h3>
          <button onClick={onClose} aria-label="close" className="rounded-lg p-1 text-slate-400 hover:bg-black/5">
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <div className="text-sm cp-muted">{children}</div>
        {footer && <div className="mt-5 flex flex-wrap justify-end gap-2">{footer}</div>}
      </div>
    </div>
  )
}

export function ToastHost() {
  const [items, setItems] = useState<ToastItem[]>([])
  useEffect(
    () =>
      subscribeToasts((item) => {
        setItems((prev) => [...prev, item])
        setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== item.id)), 3400)
      }),
    []
  )
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-6" aria-live="polite">
      {items.map((i) => (
        <div
          key={i.id}
          className={cx(
            'animate-fade-up rounded-full px-4 py-2.5 text-[13px] font-semibold shadow-lg',
            i.kind === 'xp' && 'bg-primary-600 text-white',
            i.kind === 'badge' && 'bg-amber-400 text-amber-950',
            i.kind === 'error' && 'bg-rose-600 text-white',
            i.kind === 'info' && 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
          )}
        >
          {i.text}
        </div>
      ))}
    </div>
  )
}

export function Chip({ active, children, onClick, icon }: { active?: boolean; children: React.ReactNode; onClick?: () => void; icon?: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors',
        active
          ? 'border-primary-600 bg-primary-600 text-white'
          : 'border-line bg-white text-slate-600 hover:border-primary-300 hover:text-primary-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
      )}
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
    </button>
  )
}

export function EmptyState({ icon = 'spark', title, body, action }: { icon?: string; title: string; body?: string; action?: React.ReactNode }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
      <div className="mb-1 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="text-[15px] font-bold">{title}</h3>
      {body && <p className="max-w-sm text-[13px] cp-muted">{body}</p>}
      {action && <div className="mt-3">{action}</div>}
    </Card>
  )
}

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative">
      <pre className="cp-code cp-scroll">{code}</pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
          } catch {
            setCopied(false)
          }
        }}
        className="absolute end-2 top-2 inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[11px] font-semibold text-white/90 backdrop-blur hover:bg-white/20"
        aria-label={label ?? 'copy code'}
      >
        <Icon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5" />
        {copied ? '✓' : ''}
      </button>
    </div>
  )
}

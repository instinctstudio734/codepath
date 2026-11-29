import React, { useState } from 'react'
import { Link, navigate, useRoute } from '../lib/router'
import { useStore } from '../lib/store'
import { useLang, levelProgress, levelNameKey } from '../lib/i18n'
import { Logo, LogoMark } from './Logo'
import { Icon } from './Icon'
import { ProgressBar } from './ui'
import { cx } from './ui'

const DESKTOP_NAV = [
  { key: 'home', icon: 'home', to: '/home' },
  { key: 'explore', icon: 'explore', to: '/explore' },
  { key: 'practice', icon: 'practice', to: '/practice' },
  { key: 'playground', icon: 'code', to: '/playground' },
  { key: 'simulator', icon: 'monitor', to: '/simulator' },
  { key: 'projects', icon: 'projects', to: '/projects' },
  { key: 'progress', icon: 'progress', to: '/progress' },
  { key: 'saved', icon: 'saved', to: '/saved' },
  { key: 'achievements', icon: 'trophy', to: '/achievements' },
]

const BOTTOM_NAV = [
  { key: 'home', icon: 'home', to: '/home' },
  { key: 'explore', icon: 'explore', to: '/explore' },
  { key: 'practice', icon: 'practice', to: '/practice' },
  { key: 'progress', icon: 'progress', to: '/progress' },
  { key: 'settings', icon: 'settings', to: '/settings' },
]

function LangToggle({ compact = false }: { compact?: boolean }) {
  const { s, api } = useStore()
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-line text-[11px] font-bold dark:border-slate-600">
      {(['ar', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => api.setLang(l)}
          aria-pressed={s.lang === l}
          className={cx('px-2.5 py-1.5', s.lang === l ? 'bg-primary-600 text-white' : 'bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-300')}
        >
          {compact ? l.toUpperCase() : l === 'ar' ? 'العربية' : 'English'}
        </button>
      ))}
    </div>
  )
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { t } = useLang()
  const { s } = useStore()
  const { page } = useRoute()
  const [sheet, setSheet] = useState(false)
  const lp = levelProgress(s.xp)

  const active = (key: string) => page === key || (key === 'explore' && page === 'path') || (key === 'home' && page === '')

  return (
    <div className="min-h-screen bg-canvas text-ink dark:bg-slate-900 dark:text-slate-100">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-[248px] flex-col border-e border-line bg-white px-4 py-5 dark:border-slate-700 dark:bg-slate-800/60 lg:flex">
        <Link to="/home" ariaLabel="CodePath">
          <Logo />
        </Link>

        <nav className="mt-7 flex flex-1 flex-col gap-1" aria-label="Main">
          {DESKTOP_NAV.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className={cx(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold transition-colors',
                active(item.key)
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-100'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50'
              )}
            >
              <Icon name={item.icon} className="h-[18px] w-[18px]" />
              {t('nav.' + item.key)}
            </Link>
          ))}
          <div className="my-2 h-px bg-line dark:bg-slate-700" />
          <Link
            to="/settings"
            className={cx(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold',
              page === 'settings' ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-100' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300'
            )}
          >
            <Icon name="settings" className="h-[18px] w-[18px]" />
            {t('nav.settings')}
          </Link>
          <Link
            to="/about"
            className={cx(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold',
              page === 'about' ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-100' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300'
            )}
          >
            <Icon name="info" className="h-[18px] w-[18px]" />
            {t('nav.about')}
          </Link>
        </nav>

        <div className="rounded-2xl border border-line bg-canvas p-3 dark:border-slate-700 dark:bg-slate-900/40">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold">
            <span className="cp-muted">{t(levelNameKey(s.xp))}</span>
            <span className="text-primary-600 dark:text-primary-300">{s.xp} XP</span>
          </div>
          <ProgressBar value={lp.pct} />
          <p className="mt-1.5 text-[10.5px] cp-muted">
            {t('common.level')} {lp.level} · {lp.end - s.xp} {t('common.xp')}
          </p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-line bg-white/95 px-4 py-2.5 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 lg:hidden">
        <Link to="/home" ariaLabel="CodePath">
          <span className="flex items-center gap-2">
            <LogoMark className="h-8 w-8" />
            <span className="text-[16px] font-extrabold tracking-tight">CodePath</span>
          </span>
        </Link>
        <div className="flex items-center gap-1.5">
          <button onClick={() => navigate('/search')} aria-label={t('nav.search')} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Icon name="search" className="h-5 w-5" />
          </button>
          <LangToggle compact />
          <button onClick={() => setSheet(true)} aria-label={t('nav.menu')} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Icon name="menu" className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Desktop top bar */}
      <div className="sticky top-0 z-20 hidden items-center justify-between gap-4 border-b border-line bg-canvas/90 px-8 py-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 lg:ms-[248px] lg:flex">
        <button
          onClick={() => navigate('/search')}
          className="flex w-72 items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-[13px] text-slate-400 hover:border-primary-300 dark:border-slate-700 dark:bg-slate-800"
        >
          <Icon name="search" className="h-4 w-4" />
          {t('search.placeholder')}
        </button>
        <div className="flex items-center gap-3">
          <LangToggle />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-[12px] font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-100">
            <Icon name="spark" className="h-3.5 w-3.5" />
            {s.xp} XP
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1080px] px-4 pb-28 pt-5 sm:px-6 lg:ms-[248px] lg:max-w-none lg:px-8 lg:pb-12 lg:pt-6">
        <div className="mx-auto w-full max-w-[900px]">{children}</div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-white/97 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/97 lg:hidden" aria-label="Bottom">
        {BOTTOM_NAV.map((item) => (
          <button
            key={item.key}
            onClick={() => navigate(item.to)}
            className={cx('flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold', active(item.key) ? 'text-primary-600 dark:text-primary-300' : 'text-slate-400')}
            aria-current={active(item.key) ? 'page' : undefined}
          >
            <Icon name={item.icon} className="h-[21px] w-[21px]" />
            {t('nav.' + item.key)}
          </button>
        ))}
      </nav>

      {/* Mobile sheet */}
      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSheet(false)} />
          <div className="absolute inset-x-0 bottom-0 animate-fade-up rounded-t-2xl bg-white p-4 dark:bg-slate-800">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[15px] font-bold">{t('nav.menu')}</span>
              <button onClick={() => setSheet(false)} aria-label={t('common.close')} className="rounded-lg p-1.5 text-slate-400">
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[...DESKTOP_NAV, { key: 'search', icon: 'search', to: '/search' }, { key: 'settings', icon: 'settings', to: '/settings' }, { key: 'about', icon: 'info', to: '/about' }].map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setSheet(false)
                    navigate(item.to)
                  }}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-line px-2 py-3 text-[11px] font-semibold dark:border-slate-700"
                >
                  <Icon name={item.icon} className="h-5 w-5 text-primary-600 dark:text-primary-300" />
                  {t('nav.' + item.key)}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-canvas p-3 dark:bg-slate-900/40">
              <div className="mb-1 flex justify-between text-[11px] font-bold">
                <span>{t(levelNameKey(s.xp))}</span>
                <span className="text-primary-600 dark:text-primary-300">{s.xp} XP</span>
              </div>
              <ProgressBar value={lp.pct} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

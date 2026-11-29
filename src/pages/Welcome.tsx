import React from 'react'
import { LogoMark } from '../components/Logo'
import { Button, Card } from '../components/ui'
import { Icon } from '../components/Icon'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { navigate } from '../lib/router'

export default function Welcome() {
  const { t } = useLang()
  const { s, api } = useStore()

  return (
    <div className="min-h-screen bg-canvas dark:bg-slate-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cp-grid-bg opacity-60" />
        <div className="pointer-events-none absolute -top-32 start-1/4 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-8 sm:pt-14">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-10 w-10" />
              <div>
                <p className="text-[17px] font-extrabold leading-none tracking-tight">CodePath</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">{t('brand.hub')}</p>
              </div>
            </div>
            <div className="inline-flex overflow-hidden rounded-full border border-line bg-white text-[11px] font-bold dark:border-slate-600 dark:bg-slate-800">
              {(['ar', 'en'] as const).map((l) => (
                <button key={l} onClick={() => api.setLang(l)} className={s.lang === l ? 'bg-primary-600 px-3 py-1.5 text-white' : 'px-3 py-1.5 text-slate-500'}>
                  {l === 'ar' ? 'العربية' : 'English'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold text-primary-700 shadow-soft dark:bg-slate-800 dark:text-primary-200">
                <Icon name="spark" className="h-3.5 w-3.5" />
                {t('welcome.eyebrow')}
              </span>
              <h1 className="mt-4 text-[32px] font-extrabold leading-[1.15] tracking-tight sm:text-[42px]">{t('welcome.title')}</h1>
              <p className="mt-1 text-[15px] font-bold text-primary-700 dark:text-primary-300">{t('brand.tagline')}</p>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed cp-muted">{t('welcome.sub')}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button size="lg" icon="play" onClick={() => navigate(s.onboarded ? '/home' : '/onboarding')}>
                  {t('common.startLearning')}
                </Button>
                <Button size="lg" variant="outline" icon="explore" onClick={() => navigate('/explore')}>
                  {t('common.explorePaths')}
                </Button>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[12px] cp-muted">
                <Icon name="lock" className="h-3.5 w-3.5" />
                {t('welcome.noAccount')}
              </p>
            </div>

            <Card className="overflow-hidden p-0">
              <div className="bg-gradient-to-br from-primary-600 to-primary-400 p-5">
                <svg viewBox="0 0 320 180" className="w-full" role="img" aria-label="illustration">
                  <rect x="20" y="24" width="180" height="112" rx="10" fill="#ffffff" opacity="0.96" />
                  <rect x="32" y="38" width="70" height="8" rx="4" fill="#159A83" />
                  <rect x="32" y="54" width="120" height="6" rx="3" fill="#CFF0E8" />
                  <rect x="32" y="66" width="96" height="6" rx="3" fill="#CFF0E8" />
                  <rect x="32" y="86" width="52" height="34" rx="6" fill="#E8F7F3" />
                  <rect x="92" y="86" width="52" height="34" rx="6" fill="#DBEAFE" />
                  <rect x="152" y="86" width="34" height="34" rx="6" fill="#FEF3C7" />
                  <rect x="150" y="146" width="60" height="8" rx="4" fill="#ffffff" opacity="0.6" />
                  <circle cx="248" cy="66" r="34" fill="#ffffff" opacity="0.18" />
                  <path d="M232 66l10 11 22-24" stroke="#ffffff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="262" cy="128" r="18" fill="#ffffff" opacity="0.28" />
                  <path d="M255 128h14M263 121l7 7-7 7" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="grid gap-3 p-4">
                {[
                  { icon: 'explore', title: t('welcome.f1.title'), desc: t('welcome.f1.desc') },
                  { icon: 'book', title: t('welcome.f2.title'), desc: t('welcome.f2.desc') },
                  { icon: 'code', title: t('welcome.f3.title'), desc: t('welcome.f3.desc') },
                ].map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                      <Icon name={f.icon} className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold leading-tight">{f.title}</p>
                      <p className="text-[12px] leading-snug cp-muted">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

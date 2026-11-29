import React, { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { Button } from './ui'
import { useLang } from '../lib/i18n'

type BipEvent = Event & { prompt: () => Promise<void>; userChoice?: Promise<{ outcome: string }> }

const DISMISS_KEY = 'codepath.install.dismissed'

export default function InstallBar() {
  const { t } = useLang()
  const [deferred, setDeferred] = useState<BipEvent | null>(null)
  const [ios, setIos] = useState(false)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY) === '1') return
    if (window.matchMedia('(display-mode: standalone)').matches) return
    const ua = navigator.userAgent
    const isIos = /iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && 'ontouchend' in document)
    const isSafari = /^((?!chrome|android).)*safari/i.test(ua)
    setIos(isIos && isSafari)
    setHidden(false)
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BipEvent)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  if (hidden) return null
  if (!deferred && !ios) return null

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1')
    setHidden(true)
  }

  return (
    <div className="fixed inset-x-0 bottom-[68px] z-40 px-3 sm:bottom-4 sm:start-4 sm:end-auto sm:max-w-sm">
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-lift dark:border-slate-700 dark:bg-slate-800">
        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
          <Icon name="download" className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold leading-tight">{t('install.title')}</p>
          <p className="mt-0.5 text-[11px] leading-snug cp-muted">{ios ? t('install.iosHint') : t('install.body')}</p>
        </div>
        {deferred ? (
          <Button
            size="sm"
            onClick={async () => {
              try {
                await deferred.prompt()
              } finally {
                setDeferred(null)
                dismiss()
              }
            }}
          >
            {t('install.button')}
          </Button>
        ) : (
          <button onClick={dismiss} className="rounded-lg p-1 text-slate-400" aria-label={t('install.later')}>
            <Icon name="close" className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

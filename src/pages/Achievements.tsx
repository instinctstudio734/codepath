import React from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { ACHIEVEMENTS } from '../data/achievements'
import { Card, Badge, ProgressBar, cx } from '../components/ui'
import { Icon } from '../components/Icon'

const TIER: Record<string, string> = {
  bronze: 'from-amber-100 to-orange-100 text-amber-700 dark:from-amber-900/30 dark:to-orange-900/20 dark:text-amber-200',
  silver: 'from-slate-100 to-slate-200 text-slate-600 dark:from-slate-700/40 dark:to-slate-800/40 dark:text-slate-200',
  gold: 'from-yellow-100 to-amber-200 text-yellow-700 dark:from-yellow-900/30 dark:to-amber-900/20 dark:text-yellow-200',
}

export default function Achievements() {
  const { t, L } = useLang()
  const { s } = useStore()
  const unlocked = ACHIEVEMENTS.filter((a) => s.achievements.includes(a.id))
  const pct = (unlocked.length / ACHIEVEMENTS.length) * 100

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('ach.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('ach.sub')}</p>
        <div className="mt-3 flex items-center gap-2">
          <ProgressBar value={pct} className="max-w-[240px]" />
          <span className="text-[11.5px] font-semibold cp-muted">
            {unlocked.length} / {ACHIEVEMENTS.length}
          </span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((a) => {
          const on = s.achievements.includes(a.id)
          return (
            <Card key={a.id} className={cx('p-4', !on && 'opacity-70')}>
              <div className="flex items-start gap-3">
                <span className={cx('inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-[20px]', on ? TIER[a.tier] : 'from-slate-100 to-slate-200 grayscale dark:from-slate-700 dark:to-slate-800')}>
                  {on ? a.icon : <Icon name="lock" className="h-4 w-4 text-slate-400" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[13.5px] font-extrabold leading-snug">{L(a.title)}</h3>
                    {on && <Icon name="check" className="h-3.5 w-3.5 text-emerald-500" />}
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed cp-muted">{L(a.description)}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <Badge tone={a.tier === 'gold' ? 'warning' : a.tier === 'silver' ? 'neutral' : 'accent'}>{t('tier.' + a.tier)}</Badge>
                    {!on && <span className="text-[10.5px] cp-muted">{t('ach.lockedHint')}: {L(a.hint)}</span>}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

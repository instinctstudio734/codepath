import React, { useMemo, useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore, completedInPath } from '../lib/store'
import { PATHS } from '../data/paths'
import { lessonsOfPath } from '../data/lessons'
import { Card, ProgressBar, Chip, SectionHeading, Badge, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link } from '../lib/router'

export default function Explore() {
  const { t, L } = useLang()
  const { s } = useStore()
  const [q, setQ] = useState('')
  const [level, setLevel] = useState('all')

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return PATHS.filter((p) => {
      if (level !== 'all' && p.level !== level) return false
      if (!needle) return true
      const inPath = (p.title.ar + ' ' + p.title.en + ' ' + p.description.ar + ' ' + p.description.en).toLowerCase().includes(needle)
      const inLessons = lessonsOfPath(p.id).some((l) => (l.title.ar + ' ' + l.title.en).toLowerCase().includes(needle))
      return inPath || inLessons
    })
  }, [q, level])

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('explore.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('explore.sub')}</p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Icon name="search" className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('explore.searchPlaceholder')}
            className="w-full rounded-xl border border-line bg-white py-2.5 pe-3 ps-9 text-[13.5px] outline-none focus:border-primary-400 dark:border-slate-700 dark:bg-slate-800"
            aria-label={t('common.search')}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Chip active={level === 'all'} onClick={() => setLevel('all')}>
            {t('common.all')}
          </Chip>
          <Chip active={level === 'beginner'} onClick={() => setLevel('beginner')}>
            {t('level.beginner')}
          </Chip>
          <Chip active={level === 'easy'} onClick={() => setLevel('easy')}>
            {t('level.easy')}
          </Chip>
          <Chip active={level === 'intermediate'} onClick={() => setLevel('intermediate')}>
            {t('level.intermediate')}
          </Chip>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-8 text-center text-[13px] cp-muted">{t('explore.noPaths')}</Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => {
            const prog = completedInPath(s, p.id)
            return (
              <Link key={p.id} to={'/path/' + p.id} className="block">
                <Card className="h-full p-4 transition-shadow hover:shadow-lift">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                      <Icon name={p.icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[15px] font-extrabold leading-tight">{L(p.title)}</h2>
                      <p className="mt-0.5 text-[12px] cp-muted">{L(p.tagline)}</p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-3 text-[12.5px] leading-relaxed cp-muted">{L(p.description)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <Badge tone="primary">
                      <Icon name="book" className="h-3 w-3" />
                      {p.modules.reduce((n, m) => n + m.lessons.length, 0)} {t('common.lessons')}
                    </Badge>
                    <Badge tone="neutral">
                      <Icon name="clock" className="h-3 w-3" />
                      {p.hours} {t('common.minutes') === 'min' ? 'h' : 'ساعة'}
                    </Badge>
                    <Badge tone={p.level === 'beginner' ? 'success' : p.level === 'easy' ? 'accent' : 'warning'}>{t('level.' + p.level)}</Badge>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <ProgressBar value={prog.pct} className="h-1.5" />
                    <span className={cx('shrink-0 text-[11px] font-bold', prog.pct === 100 ? 'text-emerald-600' : 'cp-muted')}>{prog.pct}%</span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      )}

      <SectionHeading title={t('home.quick')} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: 'practice', label: t('nav.practice'), to: '/practice' },
          { icon: 'code', label: t('nav.playground'), to: '/playground' },
          { icon: 'monitor', label: t('nav.simulator'), to: '/simulator' },
          { icon: 'projects', label: t('nav.projects'), to: '/projects' },
        ].map((q2) => (
          <Link key={q2.to} to={q2.to} className="rounded-2xl border border-line bg-white p-3 shadow-soft dark:border-slate-700 dark:bg-slate-800">
            <Icon name={q2.icon} className="mb-2 h-5 w-5 text-primary-600 dark:text-primary-300" />
            <span className="block text-[12.5px] font-bold">{q2.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

import React, { useMemo } from 'react'
import { useLang, levelProgress, levelNameKey, dayKey, weekdayShort, formatDate } from '../lib/i18n'
import { useStore, completedInPath } from '../lib/store'
import { PATHS } from '../data/paths'
import { LESSONS, LESSON_BY_ID } from '../data/lessons'
import { Card, Badge, ProgressBar, Ring, SectionHeading, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link } from '../lib/router'

export default function ProgressPage() {
  const { t, L, lang } = useLang()
  const { s } = useStore()
  const lp = levelProgress(s.xp)

  const doneCount = Object.keys(s.completedLessons).length
  const overall = Math.round((doneCount / LESSONS.length) * 100)

  const week = useMemo(() => {
    const labels = weekdayShort(s.lang)
    const out: { label: string; value: number; isToday: boolean }[] = []
    const now = new Date()
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(now.getDate() - i)
      const k = dayKey(d)
      out.push({ label: labels[(d.getDay() + 1) % 7] ?? '', value: s.activity[k] ?? 0, isToday: i === 0 })
    }
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.activity, s.lang])
  const maxWeek = Math.max(1, ...week.map((w) => w.value))

  const quizzes = Object.entries(s.quizResults).sort((a, b) => b[1].at - a[1].at)
  const recent = Object.entries(s.completedLessons)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('progress.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('progress.sub')}</p>
      </div>

      <Card className="flex flex-wrap items-center gap-5 p-4">
        <Ring value={overall} size={96} label={`${overall}%`} sub={t('progress.overall')} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="text-[26px] font-extrabold leading-none">{s.xp}</span>
            <span className="text-[12px] font-semibold cp-muted">XP</span>
            <Badge tone="primary">{t(levelNameKey(s.xp))}</Badge>
          </div>
          <p className="mt-1 text-[11.5px] cp-muted">
            {t('lvl.' + lp.level)} · {s.xp - lp.start} / {lp.end - lp.start} XP
          </p>
          <ProgressBar value={lp.pct} className="mt-2 max-w-[280px]" />
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Badge tone="neutral">{doneCount} / {LESSONS.length} {t('common.lessons')}</Badge>
            <Badge tone="neutral">{Object.keys(s.completedProjects).length} {t('common.projects')}</Badge>
            <Badge tone="neutral">{s.achievements.length} {t('nav.achievements')}</Badge>
          </div>
        </div>
      </Card>

      <div>
        <SectionHeading title={t('progress.activity')} sub={t('home.weeklySub')} />
        <Card className="p-4">
          <div className="flex items-end justify-between gap-1.5">
            {week.map((d, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-[86px] w-full items-end justify-center">
                  <div
                    className={cx('w-full max-w-[26px] rounded-t-md', d.isToday ? 'bg-primary-500' : 'bg-primary-200 dark:bg-primary-900/60')}
                    style={{ height: `${Math.max(4, (d.value / maxWeek) * 82)}px` }}
                    title={`${d.value}`}
                  />
                </div>
                <span className={cx('text-[10px]', d.isToday ? 'font-bold text-primary-700 dark:text-primary-300' : 'cp-muted')}>{d.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[11px] cp-muted">
            {week.reduce((a, w) => a + w.value, 0)} {t('common.lessons')} · {t('common.week')}
          </p>
        </Card>
      </div>

      <div>
        <SectionHeading title={t('progress.byPath')} />
        <div className="space-y-2">
          {PATHS.map((p) => {
            const cp = completedInPath(s, p.id)
            return (
              <Link key={p.id} to={'/path/' + p.id}>
                <Card className="flex items-center gap-3 p-3.5 hover:border-primary-300">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                    <Icon name={p.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[13px] font-bold">{L(p.title)}</span>
                      <span className="shrink-0 text-[11px] font-semibold cp-muted">{cp.done}/{cp.total}</span>
                    </div>
                    <ProgressBar value={cp.pct} className="mt-1.5" tone={cp.pct === 100 ? 'success' : 'primary'} />
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <SectionHeading title={t('progress.quizScores')} />
          <Card className="p-4">
            {quizzes.length === 0 ? (
              <p className="text-[12.5px] cp-muted">{t('progress.noQuizzes')}</p>
            ) : (
              <ul className="space-y-2">
                {quizzes.slice(0, 8).map(([id, r]) => {
                  const lesson = LESSON_BY_ID[id]
                  const pct = Math.round((r.score / Math.max(1, r.total)) * 100)
                  return (
                    <li key={id} className="flex items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-[12px]">{lesson ? L(lesson.title) : id}</span>
                      <Badge tone={pct >= 80 ? 'success' : pct >= 50 ? 'warning' : 'rose'}>{pct}%</Badge>
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        </div>
        <div>
          <SectionHeading title={t('progress.recent')} />
          <Card className="p-4">
            {recent.length === 0 ? (
              <p className="text-[12.5px] cp-muted">{t('progress.noActivity')}</p>
            ) : (
              <ul className="space-y-2">
                {recent.map(([id, ts]) => {
                  const lesson = LESSON_BY_ID[id]
                  return (
                    <li key={id} className="flex items-center gap-2">
                      <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <Link to={'/lesson/' + id} className="min-w-0 flex-1 truncate text-[12px] font-medium hover:text-primary-700">
                        {lesson ? L(lesson.title) : id}
                      </Link>
                      <span className="shrink-0 text-[10.5px] cp-muted">{formatDate(ts, lang)}</span>
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

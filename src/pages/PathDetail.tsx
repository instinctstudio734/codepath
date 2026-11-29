import React from 'react'
import { useLang, hoursLabel } from '../lib/i18n'
import { useStore, completedInPath } from '../lib/store'
import { PATH_BY_ID } from '../data/paths'
import { LESSON_BY_ID } from '../data/lessons'
import { PROJECTS } from '../data/projects'
import { Card, ProgressBar, Badge, Button, Ring, SectionHeading } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link, navigate } from '../lib/router'
import { EmptyState } from '../components/ui'

export default function PathDetail({ id }: { id: string }) {
  const { t, L, A, lang } = useLang()
  const { s } = useStore()
  const path = PATH_BY_ID[id]

  if (!path) {
    return (
      <EmptyState
        icon="explore"
        title={t('common.noResults')}
        action={
          <Button onClick={() => navigate('/explore')} icon="explore">
            {t('common.explorePaths')}
          </Button>
        }
      />
    )
  }

  const prog = completedInPath(s, path.id)
  const allIds = path.modules.flatMap((m) => m.lessons)
  const firstIncomplete = allIds.find((lid) => !s.completedLessons[lid]) ?? allIds[0]
  const relatedProjects = PROJECTS.filter((p) => p.lessonIds.some((lid) => allIds.includes(lid)))

  return (
    <div className="space-y-5">
      <Link to="/explore" className="inline-flex items-center gap-1 text-[12.5px] font-bold text-primary-700 dark:text-primary-300">
        <Icon name="chevron" className="h-4 w-4 rotate-180 rtl:rotate-0" />
        {t('nav.explore')}
      </Link>

      <Card className="overflow-hidden p-0">
        <div className="bg-gradient-to-br from-primary-600 to-primary-500 p-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold">
                <Icon name={path.icon} className="h-3.5 w-3.5" />
                {t('level.' + path.level)}
              </div>
              <h1 className="text-[23px] font-extrabold leading-tight tracking-tight">{L(path.title)}</h1>
              <p className="mt-1 text-[13px] text-white/85">{L(path.tagline)}</p>
            </div>
            <Ring value={prog.pct} size={64} stroke={6} label={`${prog.pct}%`} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-[12px] font-semibold text-white/90">
            <span className="inline-flex items-center gap-1">
              <Icon name="book" className="h-4 w-4" />
              {allIds.length} {t('common.lessons')}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon name="grid" className="h-4 w-4" />
              {path.modules.length} {t('common.modules')}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon name="clock" className="h-4 w-4" />
              {path.hours} {hoursLabel(path.hours, lang)} · {t('path.estTime')}
            </span>
          </div>
        </div>
        <div className="p-4">
          <p className="text-[13px] leading-relaxed cp-muted">{L(path.description)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button icon="play" onClick={() => navigate('/lesson/' + firstIncomplete)}>
              {prog.done > 0 ? t('path.continuePath') : t('path.startPath')}
            </Button>
            <Button variant="outline" icon="practice" onClick={() => navigate('/practice')}>
              {t('nav.practice')}
            </Button>
          </div>
        </div>
      </Card>

      <div>
        <SectionHeading title={t('path.objectives')} icon="check" />
        <Card className="p-4">
          <ul className="grid gap-2 sm:grid-cols-2">
            {A(path.objectives).map((o, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px]">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div>
        <SectionHeading title={t('path.modules')} sub={`${prog.done} / ${prog.total}`} />
        <div className="space-y-3">
          {path.modules.map((m, mi) => {
            const lessons = m.lessons.map((lid) => LESSON_BY_ID[lid]).filter(Boolean)
            const done = lessons.filter((l) => s.completedLessons[l.id]).length
            return (
              <Card key={m.id} className="overflow-hidden p-0">
                <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 dark:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-[11.5px] font-extrabold text-primary-700 dark:bg-primary-900/40 dark:text-primary-200">
                      {mi + 1}
                    </span>
                    <h3 className="text-[13.5px] font-bold">{L(m.title)}</h3>
                  </div>
                  <Badge tone={done === lessons.length && lessons.length > 0 ? 'success' : 'neutral'}>
                    {done}/{lessons.length}
                  </Badge>
                </div>
                <ul>
                  {lessons.map((l) => {
                    const isDone = !!s.completedLessons[l.id]
                    return (
                      <li key={l.id}>
                        <Link to={'/lesson/' + l.id} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/40">
                          <span
                            className={
                              'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ' +
                              (isDone ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 text-transparent dark:border-slate-600')
                            }
                          >
                            <Icon name="check" className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-semibold">{L(l.title)}</span>
                            <span className="block truncate text-[11.5px] cp-muted">{l.minutes} {t('common.minutes')}</span>
                          </span>
                          {l.review === 'draft' && <Badge tone="warning">{t('lesson.reviewDraft')}</Badge>}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>

      {relatedProjects.length > 0 && (
        <div>
          <SectionHeading title={t('nav.projects')} />
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedProjects.slice(0, 2).map((p) => (
              <Link key={p.id} to={'/project/' + p.id} className="block">
                <Card className="p-3.5 transition-shadow hover:shadow-lift">
                  <p className="text-[13px] font-bold">{L(p.title)}</p>
                  <p className="mt-0.5 line-clamp-2 text-[12px] cp-muted">{L(p.description)}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {prog.pct === 100 && (
        <Card className="border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
          <div className="flex items-start gap-3">
            <Icon name="trophy" className="mt-0.5 h-5 w-5 text-emerald-600" />
            <div>
              <p className="text-[14px] font-bold text-emerald-800 dark:text-emerald-200">{t('path.complete')}</p>
              <p className="mt-1 text-[12.5px] text-emerald-800/80 dark:text-emerald-200/80">{t('path.certificateBody')}</p>
            </div>
          </div>
        </Card>
      )}

      <div className="h-2" />
      <ProgressBar value={prog.pct} />
    </div>
  )
}

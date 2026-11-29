import React, { useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { PROJECTS } from '../data/projects'
import { PATHS } from '../data/paths'
import { Card, Badge, Chip, Button, ProgressBar } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link } from '../lib/router'

export default function Projects() {
  const { t, L } = useLang()
  const { s } = useStore()
  const [cat, setCat] = useState('all')

  const list = PROJECTS.filter((p) => cat === 'all' || p.category === cat)
  const done = Object.keys(s.completedProjects).length

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('projects.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('projects.sub')}</p>
        <div className="mt-3 flex items-center gap-2">
          <ProgressBar value={(done / PROJECTS.length) * 100} className="max-w-[220px]" />
          <span className="text-[11.5px] font-semibold cp-muted">
            {done} / {PROJECTS.length}
          </span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <Chip active={cat === 'all'} onClick={() => setCat('all')}>
          {t('common.all')}
        </Chip>
        {PATHS.map((p) => (
          <Chip key={p.id} active={cat === p.id} onClick={() => setCat(p.id)}>
            {L(p.title)}
          </Chip>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {list.map((p) => {
          const isDone = !!s.completedProjects[p.id]
          return (
            <Card key={p.id} className="flex flex-col p-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                  <Icon name="projects" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-extrabold leading-snug">{L(p.title)}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <Badge tone="neutral">{t('level.' + p.difficulty)}</Badge>
                    <Badge tone="primary">{p.lessonIds.length} {t('common.lessons')}</Badge>
                    {isDone && <Badge tone="success">{t('projects.finished')}</Badge>}
                  </div>
                </div>
              </div>
              <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed cp-muted">{L(p.description)}</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-[11px] cp-muted">{t('projects.xp')}</span>
                <Link to={'/project/' + p.id}>
                  <Button size="sm" variant={isDone ? 'outline' : 'primary'} iconEnd="chevron">
                    {isDone ? t('common.viewAll') : t('common.start')}
                  </Button>
                </Link>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

import React, { useMemo, useState } from 'react'
import { useLang } from '../lib/i18n'
import { LESSONS } from '../data/lessons'
import { PATHS, PATH_BY_ID } from '../data/paths'
import { PROJECTS } from '../data/projects'
import { PRACTICE } from '../data/practice'
import { Card, Badge, Chip, EmptyState } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link } from '../lib/router'
import type { L10n } from '../lib/types'

type Hit = { key: string; type: 'lesson' | 'path' | 'project' | 'practice'; id: string; title: L10n; sub: string; to: string; text: string; pathId?: string }

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()
}

const SUGGESTIONS = ['المجلدات', 'الفأرة', 'HTML', 'CSS', 'JavaScript', 'بايثون', 'الأمان', 'Excel', 'الإنترنت']

export default function Search() {
  const { t, L } = useLang()
  const [q, setQ] = useState('')
  const [type, setType] = useState<'all' | Hit['type']>('all')

  const index = useMemo<Hit[]>(() => {
    const out: Hit[] = []
    LESSONS.forEach((l) => {
      const path = PATH_BY_ID[l.pathId]
      out.push({
        key: 'lesson-' + l.id,
        type: 'lesson',
        id: l.id,
        title: l.title,
        sub: (path ? L(path.title) : '') + ' · ' + t('common.lesson'),
        to: '/lesson/' + l.id,
        pathId: l.pathId,
        text: [l.title.ar, l.title.en, l.description.ar, l.description.en, ...l.sections.map((s) => s.body.ar + ' ' + s.body.en), ...l.objectives.ar, ...l.objectives.en, l.pathId].join(' '),
      })
    })
    PATHS.forEach((p) => {
      out.push({
        key: 'path-' + p.id,
        type: 'path',
        id: p.id,
        title: p.title,
        sub: t('common.path'),
        to: '/path/' + p.id,
        text: [p.title.ar, p.title.en, p.description.ar, p.description.en, p.tagline.ar, p.tagline.en, ...p.objectives.ar, ...p.objectives.en].join(' '),
      })
    })
    PROJECTS.forEach((p) => {
      out.push({
        key: 'proj-' + p.id,
        type: 'project',
        id: p.id,
        title: p.title,
        sub: t('common.project'),
        to: '/project/' + p.id,
        text: [p.title.ar, p.title.en, p.description.ar, p.description.en, ...p.objectives.ar, ...p.objectives.en].join(' '),
      })
    })
    PRACTICE.forEach((p) => {
      out.push({
        key: 'prac-' + p.id,
        type: 'practice',
        id: p.id,
        title: p.title,
        sub: t('practice.title'),
        to: '/practice',
        text: [p.title.ar, p.title.en, p.prompt.ar, p.prompt.en].join(' '),
      })
    })
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const nq = norm(q)
  const results = nq.length < 2 ? [] : index.filter((h) => (type === 'all' || h.type === type) && norm(h.text).includes(nq))
  const shown = results.slice(0, 40)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('search.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('search.sub')}</p>
      </div>

      <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2.5 shadow-soft dark:border-slate-700 dark:bg-slate-800">
        <Icon name="search" className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('search.placeholder')}
          aria-label={t('search.title')}
          className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-slate-400"
        />
        {q && (
          <button onClick={() => setQ('')} aria-label={t('common.clear')} className="rounded-lg p-1 text-slate-400">
            <Icon name="close" className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: t('search.allTypes') },
          { id: 'lesson', label: t('common.lesson') },
          { id: 'path', label: t('common.path') },
          { id: 'project', label: t('common.project') },
          { id: 'practice', label: t('common.practice') },
        ].map((c) => (
          <Chip key={c.id} active={type === c.id} onClick={() => setType(c.id as typeof type)}>
            {c.label}
          </Chip>
        ))}
      </div>

      {nq.length < 2 ? (
        <div>
          <p className="mb-2 text-[12px] font-bold cp-muted">{t('search.suggestions')}</p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => setQ(s)} className="rounded-full border border-line px-3 py-1.5 text-[12px] font-semibold hover:border-primary-300 dark:border-slate-700">
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : shown.length === 0 ? (
        <EmptyState icon="search" title={t('common.noResults')} body={t('search.placeholder')} />
      ) : (
        <div className="space-y-2">
          <p className="text-[11.5px] font-semibold cp-muted">{results.length} {t('common.results')}</p>
          {shown.map((h) => (
            <Link key={h.key} to={h.to}>
              <Card className="flex items-center gap-3 p-3 hover:border-primary-300">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                  <Icon name={h.type === 'lesson' ? 'book' : h.type === 'path' ? 'explore' : h.type === 'project' ? 'projects' : 'practice'} className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold">{L(h.title)}</p>
                  <p className="truncate text-[11px] cp-muted">{h.sub}</p>
                </div>
                <Icon name="chevron" className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180" />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

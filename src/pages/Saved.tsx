import React from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { LESSON_BY_ID } from '../data/lessons'
import { PATH_BY_ID } from '../data/paths'
import { Card, Badge, Button, EmptyState } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link, navigate } from '../lib/router'

export default function Saved() {
  const { t, L } = useLang()
  const { s, api } = useStore()
  const items = s.saved.map((id) => LESSON_BY_ID[id]).filter(Boolean)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('saved.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('saved.sub')}</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon="saved"
          title={t('saved.title')}
          body={t('saved.empty')}
          action={
            <Button size="sm" onClick={() => navigate('/explore')} icon="explore">
              {t('common.explorePaths')}
            </Button>
          }
        />
      ) : (
        <div className="space-y-2">
          {items.map((lesson) => {
            const path = PATH_BY_ID[lesson.pathId]
            const done = !!s.completedLessons[lesson.id]
            return (
              <Card key={lesson.id} className="flex items-center gap-3 p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                  <Icon name="book" className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <Link to={'/lesson/' + lesson.id} className="block truncate text-[13px] font-bold hover:text-primary-700">
                    {L(lesson.title)}
                  </Link>
                  <p className="truncate text-[11px] cp-muted">
                    {path ? L(path.title) : ''} · {lesson.minutes} {t('common.min')}
                  </p>
                </div>
                {done && <Badge tone="success">{t('common.completed')}</Badge>}
                <button
                  onClick={() => api.toggleSave(lesson.id)}
                  aria-label={t('common.remove')}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-900/20"
                >
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

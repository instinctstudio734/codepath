import React, { useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { PROJECT_BY_ID } from '../data/projects'
import { LESSON_BY_ID } from '../data/lessons'
import { Card, Badge, Button, SectionHeading, CodeBlock } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link, navigate } from '../lib/router'
import { toast } from '../lib/toast'

export default function ProjectDetail({ id }: { id: string }) {
  const { t, L, A } = useLang()
  const { s, api } = useStore()
  const project = PROJECT_BY_ID[id]
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  if (!project) {
    return (
      <div className="py-16 text-center">
        <p className="text-[14px] font-bold">{t('common.noResults')}</p>
        <Button className="mt-3" size="sm" onClick={() => navigate('/projects')} icon="chevron">
          {t('nav.projects')}
        </Button>
      </div>
    )
  }

  const isDone = !!s.completedProjects[project.id]
  const checklist = A(project.checklist)
  const checkedCount = Object.values(checked).filter(Boolean).length

  return (
    <div className="space-y-5">
      <Link to="/projects" className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary-700 dark:text-primary-300">
        <Icon name="chevron" className="h-3.5 w-3.5 rotate-180 rtl:rotate-0" />
        {t('nav.projects')}
      </Link>

      <div>
        <h1 className="text-[24px] font-extrabold leading-tight tracking-tight">{L(project.title)}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge tone="neutral">{t('level.' + project.difficulty)}</Badge>
          <Badge tone="primary">{t('projects.xp')}</Badge>
          {isDone && <Badge tone="success">{t('projects.finished')}</Badge>}
        </div>
        <p className="mt-2 text-[13.5px] leading-relaxed cp-muted">{L(project.description)}</p>
      </div>

      <Card className="p-4">
        <h2 className="text-[14px] font-extrabold">{t('common.objectives')}</h2>
        <ul className="mt-2 space-y-1.5">
          {A(project.objectives).map((o, i) => (
            <li key={i} className="flex items-start gap-2 text-[12.5px]">
              <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-600" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        <Card className="p-4">
          <h2 className="text-[14px] font-extrabold">{t('projects.requirements')}</h2>
          <ul className="mt-2 space-y-1.5">
            {A(project.requirements).map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-[12.5px]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-4">
          <h2 className="text-[14px] font-extrabold">{t('projects.checklist')}</h2>
          <p className="mt-0.5 text-[11px] cp-muted">
            {checkedCount} / {checklist.length}
          </p>
          <ul className="mt-2 space-y-1.5">
            {checklist.map((c, i) => (
              <li key={i}>
                <label className="flex cursor-pointer items-start gap-2 text-[12.5px]">
                  <input
                    type="checkbox"
                    checked={!!checked[i]}
                    onChange={(e) => setChecked({ ...checked, [i]: e.target.checked })}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-primary-600"
                  />
                  <span className={checked[i] ? 'line-through opacity-60' : ''}>{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-4">
        <h2 className="text-[14px] font-extrabold">{t('common.steps')}</h2>
        <ol className="mt-2 space-y-2">
          {A(project.steps).map((step, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[12.5px]">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">{i + 1}</span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </Card>

      {project.starter && (
        <div>
          <SectionHeading title={t('projects.starter')} />
          <CodeBlock code={project.starter} label={L(project.title)} />
        </div>
      )}

      <Card className="p-4">
        <h2 className="text-[14px] font-extrabold">{t('projects.extensions')}</h2>
        <ul className="mt-2 space-y-1.5">
          {A(project.extensions).map((e, i) => (
            <li key={i} className="flex items-start gap-2 text-[12.5px]">
              <Icon name="spark" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span>{e}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-4">
        <h2 className="text-[14px] font-extrabold">{t('projects.guidance')}</h2>
        <p className="mt-1 text-[12.5px] leading-relaxed cp-muted">{t('projects.buildIn')}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.lessonIds.map((lid) => {
            const lesson = LESSON_BY_ID[lid]
            if (!lesson) return null
            return (
              <Link key={lid} to={'/lesson/' + lid} className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11.5px] font-semibold hover:border-primary-300 dark:border-slate-700">
                <Icon name="book" className="h-3 w-3 text-primary-600" />
                {L(lesson.title)}
              </Link>
            )
          })}
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          icon="check"
          onClick={() => {
            if (isDone) return
            api.completeProject(project.id)
            toast(t('projects.finished'), 'xp')
          }}
          disabled={isDone}
        >
          {isDone ? t('projects.finished') : t('projects.finish')}
        </Button>
        {isDone && <span className="text-[11.5px] cp-muted">{t('common.done')} · {t('common.xp')}</span>}
      </div>
    </div>
  )
}

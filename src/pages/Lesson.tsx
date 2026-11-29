import React, { useMemo, useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { LESSON_BY_ID, lessonsOfPath } from '../data/lessons'
import { PATH_BY_ID } from '../data/paths'
import { Card, ProgressBar, Badge, Button, CodeBlock, EmptyState, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { RichText } from '../lib/markdown'
import { Link, navigate } from '../lib/router'
import { toast } from '../lib/toast'

function QuizBlock({ lessonId, questions }: { lessonId: string; questions: import('../lib/types').QuizQuestion[] }) {
  const { t, L } = useLang()
  const { api } = useStore()
  const [answers, setAnswers] = useState<Record<string, number[]>>({})
  const [submitted, setSubmitted] = useState(false)

  const toggle = (qid: string, idx: number, multi: boolean) => {
    if (submitted) return
    setAnswers((prev) => {
      const cur = prev[qid] ?? []
      if (multi) return { ...prev, [qid]: cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx] }
      return { ...prev, [qid]: [idx] }
    })
  }

  const score = questions.reduce((acc, q) => {
    const given = (answers[q.id] ?? []).slice().sort().join(',')
    const right = q.answer.slice().sort().join(',')
    return acc + (given === right ? 1 : 0)
  }, 0)

  const submit = () => {
    setSubmitted(true)
    api.setQuizResult(lessonId, score, questions.length)
  }

  return (
    <Card className="p-4">
      <div className="mb-1 flex items-center gap-2">
        <Icon name="check" className="h-4 w-4 text-primary-600" />
        <h2 className="text-[15px] font-extrabold">{t('lesson.quizTitle')}</h2>
      </div>
      <p className="mb-4 text-[12.5px] cp-muted">{t('lesson.quizSub')}</p>

      <div className="space-y-4">
        {questions.map((q, qi) => {
          const multi = q.answer.length > 1
          const chosen = answers[q.id] ?? []
          return (
            <div key={q.id} className="rounded-xl border border-line p-3.5 dark:border-slate-700">
              <p className="mb-2 text-[13.5px] font-bold">
                {qi + 1}. {L(q.q)}
              </p>
              <p className="mb-2 text-[11px] font-semibold cp-muted">{multi ? t('quiz.pickMany') : t('quiz.pickOne')}</p>
              <div className="grid gap-1.5">
                {q.options.map((o, oi) => {
                  const isChosen = chosen.includes(oi)
                  const isRight = q.answer.includes(oi)
                  const showState = submitted && (isRight || isChosen)
                  return (
                    <button
                      key={oi}
                      onClick={() => toggle(q.id, oi, multi)}
                      className={cx(
                        'flex items-center gap-2.5 rounded-lg border px-3 py-2 text-start text-[12.5px] transition-colors',
                        showState && isRight && 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
                        showState && !isRight && isChosen && 'border-rose-300 bg-rose-50 dark:bg-rose-900/20',
                        !showState && (isChosen ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-line hover:border-primary-300 dark:border-slate-700')
                      )}
                      aria-pressed={isChosen}
                    >
                      <span
                        className={cx(
                          'inline-flex h-4 w-4 shrink-0 items-center justify-center border',
                          multi ? 'rounded-[4px]' : 'rounded-full',
                          isChosen ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 dark:border-slate-600'
                        )}
                      >
                        {isChosen && <Icon name="check" className="h-2.5 w-2.5" />}
                      </span>
                      <span className="flex-1">{L(o)}</span>
                      {showState && isRight && <Icon name="check" className="h-4 w-4 text-emerald-600" />}
                      {showState && !isRight && isChosen && <Icon name="x" className="h-4 w-4 text-rose-500" />}
                    </button>
                  )
                })}
              </div>
              {submitted && (
                <div className="mt-2.5 rounded-lg bg-canvas p-2.5 text-[12px] dark:bg-slate-900/50">
                  <span className="font-bold">{t('common.explanation')}: </span>
                  <span className="cp-muted">{L(q.explain)}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!submitted ? (
          <Button onClick={submit} disabled={Object.keys(answers).length === 0} icon="check">
            {t('quiz.submit')}
          </Button>
        ) : (
          <>
            <Badge tone={score === questions.length ? 'success' : 'primary'}>
              {t('common.score')}: {score} / {questions.length}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              icon="refresh"
              onClick={() => {
                setAnswers({})
                setSubmitted(false)
              }}
            >
              {t('quiz.retry')}
            </Button>
          </>
        )}
      </div>
    </Card>
  )
}

export default function LessonPage({ id }: { id: string }) {
  const { t, L, A } = useLang()
  const { s, api } = useStore()
  const lesson = LESSON_BY_ID[id]
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const siblings = useMemo(() => (lesson ? lessonsOfPath(lesson.pathId) : []), [lesson])
  if (!lesson) {
    return (
      <EmptyState
        icon="book"
        title={t('common.noResults')}
        action={
          <Button onClick={() => navigate('/explore')} icon="explore">
            {t('common.explorePaths')}
          </Button>
        }
      />
    )
  }
  const path = PATH_BY_ID[lesson.pathId]
  const module = path?.modules.find((m) => m.id === lesson.moduleId)
  const idx = siblings.findIndex((l) => l.id === lesson.id)
  const prev = idx > 0 ? siblings[idx - 1] : null
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
  const isDone = !!s.completedLessons[lesson.id]
  const isSaved = s.saved.includes(lesson.id)
  const pct = siblings.length ? Math.round(((idx + 1) / siblings.length) * 100) : 0

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold cp-muted">
        <Link to="/explore" className="hover:text-primary-700">
          {t('nav.explore')}
        </Link>
        <Icon name="chevron" className="h-3.5 w-3.5 rtl:rotate-180" />
        <Link to={'/path/' + lesson.pathId} className="hover:text-primary-700">
          {path ? L(path.title) : ''}
        </Link>
        <Icon name="chevron" className="h-3.5 w-3.5 rtl:rotate-180" />
        <span className="text-slate-500 dark:text-slate-400">{module ? L(module.title) : ''}</span>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Badge tone="primary">
            {t('common.lesson')} {idx + 1} / {siblings.length}
          </Badge>
          <Badge tone="neutral">
            <Icon name="clock" className="h-3 w-3" />
            {lesson.minutes} {t('common.minutes')}
          </Badge>
          <Badge tone={lesson.level === 'beginner' ? 'success' : lesson.level === 'easy' ? 'accent' : 'warning'}>{t('level.' + lesson.level)}</Badge>
          <Badge tone={lesson.review === 'draft' ? 'warning' : 'success'}>{lesson.review === 'draft' ? t('lesson.reviewDraft') : t('lesson.reviewVerified')}</Badge>
          {isDone && (
            <Badge tone="success">
              <Icon name="check" className="h-3 w-3" />
              {t('common.completed')}
            </Badge>
          )}
        </div>
        <h1 className="text-[25px] font-extrabold leading-tight tracking-tight sm:text-[28px]">{L(lesson.title)}</h1>
        <p className="mt-1.5 text-[13.5px] cp-muted">{L(lesson.description)}</p>
        <ProgressBar value={pct} className="mt-3 h-1.5" />
      </div>

      <Card className="border-primary-100 bg-primary-50/50 p-4 dark:border-primary-900 dark:bg-primary-900/20">
        <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-primary-700 dark:text-primary-300">{t('lesson.objectives')}</p>
        <ul className="grid gap-1.5">
          {A(lesson.objectives).map((o, i) => (
            <li key={i} className="flex items-start gap-2 text-[13px]">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </Card>

      <article className="space-y-5">
        {lesson.sections.map((sec, i) => (
          <section key={i}>
            {sec.heading && <h2 className="mb-2 text-[17px] font-extrabold tracking-tight">{L(sec.heading)}</h2>}
            <RichText text={L(sec.body)} className="text-[14px] leading-[1.75]" />
          </section>
        ))}

        {lesson.steps && (
          <Card className="p-4">
            <h2 className="mb-2.5 flex items-center gap-2 text-[15px] font-extrabold">
              <Icon name="practice" className="h-4 w-4 text-primary-600" />
              {t('common.steps')}
            </h2>
            <ol className="space-y-2">
              {A(lesson.steps).map((st, i) => (
                <li key={i} className="flex gap-2.5 text-[13px]">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[11px] font-extrabold text-primary-700 dark:bg-primary-900/50 dark:text-primary-200">
                    {i + 1}
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          </Card>
        )}

        {lesson.example && (
          <Card className="p-4">
            <h2 className="mb-2 flex items-center gap-2 text-[15px] font-extrabold">
              <Icon name="code" className="h-4 w-4 text-accent-500" />
              {t('common.example')}
            </h2>
            <p className="text-[13px] leading-relaxed cp-muted">{L(lesson.example)}</p>
            {lesson.example.code && (
              <div className="mt-3">
                <CodeBlock code={lesson.example.code} />
              </div>
            )}
          </Card>
        )}

        {lesson.practice && (
          <Card className="p-4">
            <h2 className="mb-2 flex items-center gap-2 text-[15px] font-extrabold">
              <Icon name="practice" className="h-4 w-4 text-primary-600" />
              {t('lesson.practiceTitle')}
            </h2>
            <p className="text-[13px] leading-relaxed cp-muted">{L(lesson.practice)}</p>
            {lesson.practice.items && (
              <ul className="mt-3 space-y-1.5">
                {A(lesson.practice.items).map((item, i) => (
                  <li key={i}>
                    <label className="flex cursor-pointer items-start gap-2.5 rounded-lg px-1 py-1 text-[13px] hover:bg-slate-50 dark:hover:bg-slate-700/40">
                      <input
                        type="checkbox"
                        checked={!!checked[i]}
                        onChange={(e) => setChecked((prev) => ({ ...prev, [i]: e.target.checked }))}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#159A83]"
                      />
                      <span className={checked[i] ? 'cp-muted line-through' : ''}>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}

        <QuizBlock lessonId={lesson.id} questions={lesson.quiz} />

        <Card className="p-4">
          <h2 className="mb-2 text-[15px] font-extrabold">{t('common.summary')}</h2>
          <p className="text-[13.5px] leading-relaxed cp-muted">{L(lesson.summary)}</p>
        </Card>

        <Card className={cx('p-4', lesson.review === 'draft' ? 'border-amber-200 bg-amber-50/60 dark:border-amber-800/60 dark:bg-amber-900/15' : 'border-emerald-200 bg-emerald-50/60')}>
          <div className="flex items-start gap-2.5">
            <Icon name={lesson.review === 'draft' ? 'warning' : 'check'} className={cx('mt-0.5 h-4 w-4 shrink-0', lesson.review === 'draft' ? 'text-amber-600' : 'text-emerald-600')} />
            <div>
              <p className="text-[13px] font-bold">{lesson.review === 'draft' ? t('lesson.reviewDraft') : t('lesson.reviewVerified')}</p>
              <p className="mt-0.5 text-[12px] leading-relaxed cp-muted">{lesson.review === 'draft' ? t('lesson.reviewDraftBody') : t('lesson.reviewVerified')}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <h2 className="mb-2 flex items-center gap-2 text-[15px] font-extrabold">
            <Icon name="globe" className="h-4 w-4 text-primary-600" />
            {t('common.sources')}
          </h2>
          <ul className="space-y-1.5">
            {lesson.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-[12.5px] font-semibold text-accent-600 hover:underline dark:text-accent-100">
                  <Icon name="globe" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {src.title}
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </article>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={isDone ? 'soft' : 'primary'}
          icon={isDone ? 'check' : 'spark'}
          onClick={() => {
            if (isDone) {
              const nextState = { ...s.completedLessons }
              delete nextState[lesson.id]
              api.set({ completedLessons: nextState })
              return
            }
            api.completeLesson(lesson.id, lesson.pathId)
            toast(t('lesson.completedToast'), 'xp')
          }}
        >
          {isDone ? t('common.markIncomplete') : t('common.markComplete')}
        </Button>
        <Button
          variant="outline"
          icon="saved"
          onClick={() => {
            api.toggleSave(lesson.id)
            toast(isSaved ? t('lesson.removedToast') : t('lesson.savedToast'), 'info')
          }}
        >
          {isSaved ? t('common.remove') : t('common.saveLesson')}
        </Button>
        <span className="ms-auto text-[11.5px] cp-muted">{t('lesson.xpEarned')}</span>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4 dark:border-slate-700">
        {prev ? (
          <Button variant="outline" size="sm" onClick={() => navigate('/lesson/' + prev.id)}>
            <Icon name="chevron" className="h-4 w-4 rotate-180 rtl:rotate-0" />
            {t('lesson.prevLesson')}
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button size="sm" onClick={() => navigate('/lesson/' + next.id)}>
            {t('lesson.nextLesson')}
            <Icon name="chevron" className="h-4 w-4 rtl:rotate-180" />
          </Button>
        ) : (
          <Badge tone="success">{t('lesson.finishedPath')}</Badge>
        )}
      </div>
    </div>
  )
}

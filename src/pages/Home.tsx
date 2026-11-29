import React, { useMemo } from 'react'
import { useLang, levelProgress, levelNameKey, dayKey, weekdayShort } from '../lib/i18n'
import { useStore, completedInPath } from '../lib/store'
import { LESSONS, LESSON_BY_ID } from '../data/lessons'
import { PATHS } from '../data/paths'
import { PROJECTS } from '../data/projects'
import { ACHIEVEMENTS } from '../data/achievements'
import { Card, ProgressBar, Ring, SectionHeading, Stat, Badge, Button, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { Link, navigate } from '../lib/router'

function todayKey() {
  return dayKey()
}

export default function Home() {
  const { t, L } = useLang()
  const { s } = useStore()
  const lp = levelProgress(s.xp)

  const doneCount = Object.keys(s.completedLessons).length
  const pathsStarted = PATHS.filter((p) => completedInPath(s, p.id).done > 0).length
  const quizList = Object.values(s.quizResults)
  const quizAvg = quizList.length ? Math.round((quizList.reduce((a, q) => a + q.score / Math.max(1, q.total), 0) / quizList.length) * 100) : 0

  const week = useMemo(() => {
    const labels = weekdayShort(s.lang)
    const out: { label: string; value: number; isToday: boolean }[] = []
    const now = new Date()
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)
      out.push({ label: labels[d.getDay()], value: s.activity[dayKey(d)] ?? 0, isToday: i === 0 })
    }
    return out
  }, [s.activity, s.lang])
  const maxWeek = Math.max(1, ...week.map((w) => w.value))
  const todayLessons = s.activity[todayKey()] ?? 0

  const lastLesson = s.lastLesson ? LESSON_BY_ID[s.lastLesson] : null

  const recommended = useMemo(() => {
    const notDone = LESSONS.filter((l) => !s.completedLessons[l.id])
    const preferred = s.interests.length ? notDone.filter((l) => s.interests.includes(l.pathId)) : []
    const pool = preferred.length >= 3 ? preferred : notDone
    return pool.slice(0, 3)
  }, [s.completedLessons, s.interests])

  const recentAchievements = ACHIEVEMENTS.filter((a) => s.achievements.includes(a.id)).slice(-3).reverse()
  const goalPct = s.dailyGoal > 0 ? Math.min(100, Math.round((todayLessons / Math.max(1, s.dailyGoal / 10)) * 100)) : 0

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight sm:text-[27px]">
            {t('home.greeting')} 👋
          </h1>
          <p className="mt-0.5 text-[13px] cp-muted">{t('home.greetingSub')}</p>
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
          <Ring value={lp.pct} size={44} stroke={5} label={String(lp.level)} />
          <div className="pe-1">
            <p className="text-[12px] font-bold leading-none">{t(levelNameKey(s.xp))}</p>
            <p className="mt-1 text-[11px] cp-muted">{s.xp} XP</p>
          </div>
        </div>
      </div>

      {/* Continue + daily goal */}
      <div className="grid gap-3 md:grid-cols-[1.6fr_1fr]">
        <Card className="relative overflow-hidden p-4">
          <div className="pointer-events-none absolute -end-8 -top-8 h-28 w-28 rounded-full bg-primary-100/60 dark:bg-primary-900/30" />
          <div className="relative">
            <p className="mb-2 text-[11.5px] font-bold uppercase tracking-wide text-primary-700 dark:text-primary-300">{t('common.continueLearning')}</p>
            {lastLesson ? (
              <>
                <h2 className="text-[17px] font-extrabold leading-snug">{L(lastLesson.title)}</h2>
                <p className="mt-0.5 text-[12.5px] cp-muted">{L(lastLesson.description)}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Button size="sm" icon="play" onClick={() => navigate('/lesson/' + lastLesson.id)}>
                    {t('common.continue')}
                  </Button>
                  <Badge tone="neutral">
                    <Icon name="clock" className="h-3 w-3" />
                    {lastLesson.minutes} {t('common.minutes')}
                  </Badge>
                  {s.completedLessons[lastLesson.id] && (
                    <Badge tone="success">
                      <Icon name="check" className="h-3 w-3" />
                      {t('common.completed')}
                    </Badge>
                  )}
                </div>
              </>
            ) : (
              <>
                <h2 className="text-[16px] font-bold leading-snug">{t('home.emptyContinue')}</h2>
                <Button size="sm" className="mt-3" icon="explore" onClick={() => navigate('/explore')}>
                  {t('common.explorePaths')}
                </Button>
              </>
            )}
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-4">
          {s.dailyGoal > 0 ? (
            <>
              <Ring value={goalPct} size={72} stroke={7} label={`${todayLessons}`} sub={t('common.lesson')} />
              <div>
                <p className="text-[13px] font-bold">{t('home.dailyGoal')}</p>
                <p className="text-[12px] cp-muted">
                  {todayLessons} / {Math.max(1, Math.round(s.dailyGoal / 10))} {t('common.lessons')}
                </p>
                <button onClick={() => navigate('/settings')} className="mt-1.5 text-[11.5px] font-bold text-primary-700 underline-offset-2 hover:underline dark:text-primary-300">
                  {t('home.setGoal')}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-700">
                <Icon name="clock" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[13px] font-bold">{t('home.goalOff')}</p>
                <button onClick={() => navigate('/settings')} className="mt-1.5 text-[11.5px] font-bold text-primary-700 hover:underline dark:text-primary-300">
                  {t('home.setGoal')}
                </button>
              </div>
            </>
          )}
        </Card>
      </div>

      {/* Stats */}
      <div>
        <SectionHeading title={t('home.stats')} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <Stat icon="book" value={doneCount} label={t('home.lessonsDone')} />
          <Stat icon="explore" value={pathsStarted} label={t('home.pathsStarted')} tone="accent" />
          <Stat icon="spark" value={s.xp} label={t('home.totalXp')} tone="amber" />
          <Stat icon="projects" value={Object.keys(s.completedProjects).length} label={t('home.projectsDone')} tone="rose" />
          <Stat icon="check" value={quizList.length ? quizAvg + '%' : '—'} label={t('home.quizAvg')} tone="primary" />
        </div>
      </div>

      {/* Weekly activity */}
      <Card className="p-4">
        <SectionHeading title={t('home.weekly')} sub={t('home.weeklySub')} />
        <div className="flex items-end justify-between gap-2 pt-1">
          {week.map((d, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex h-24 w-full items-end justify-center">
                <div
                  className={cx('w-full max-w-[34px] rounded-lg transition-all', d.value ? 'bg-primary-500' : 'bg-slate-200 dark:bg-slate-700', d.isToday && 'ring-2 ring-primary-300')}
                  style={{ height: `${Math.max(6, (d.value / maxWeek) * 100)}%` }}
                  title={`${d.value}`}
                />
              </div>
              <span className={cx('text-[10.5px] font-semibold', d.isToday ? 'text-primary-700 dark:text-primary-300' : 'cp-muted')}>{d.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Paths */}
      <div>
        <SectionHeading
          title={t('home.paths')}
          action={
            <Link to="/explore" className="text-[12px] font-bold text-primary-700 hover:underline dark:text-primary-300">
              {t('common.viewAll')}
            </Link>
          }
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {PATHS.map((p) => {
            const prog = completedInPath(s, p.id)
            return (
              <Link key={p.id} to={'/path/' + p.id} className="block">
                <Card className="p-3.5 transition-shadow hover:shadow-lift">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200">
                      <Icon name={p.icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-bold">{L(p.title)}</p>
                      <p className="truncate text-[11.5px] cp-muted">{L(p.tagline)}</p>
                    </div>
                    <span className="text-[11px] font-bold cp-muted">{prog.pct}%</span>
                  </div>
                  <ProgressBar value={prog.pct} className="mt-2.5 h-1.5" />
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recommended */}
      <div>
        <SectionHeading title={t('home.recommended')} sub={t('home.recommendedSub')} />
        <div className="grid gap-3">
          {recommended.map((l) => {
            const path = PATHS.find((p) => p.id === l.pathId)
            return (
              <Link key={l.id} to={'/lesson/' + l.id} className="block">
                <Card className="flex items-center gap-3 p-3.5 transition-shadow hover:shadow-lift">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-500/20 dark:text-accent-100">
                    <Icon name={path?.icon ?? 'book'} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-bold">{L(l.title)}</p>
                    <p className="truncate text-[11.5px] cp-muted">
                      {path ? L(path.title) : ''} · {l.minutes} {t('common.minutes')}
                    </p>
                  </div>
                  <Icon name="chevron" className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180" />
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Quick access */}
      <div>
        <SectionHeading title={t('home.quick')} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: 'explore', label: t('nav.explore'), to: '/explore' },
            { icon: 'practice', label: t('nav.practice'), to: '/practice' },
            { icon: 'projects', label: t('nav.projects'), to: '/projects' },
            { icon: 'saved', label: t('nav.saved'), to: '/saved' },
          ].map((q) => (
            <button key={q.to} onClick={() => navigate(q.to)} className="rounded-2xl border border-line bg-white p-3 text-start shadow-soft transition-shadow hover:shadow-lift dark:border-slate-700 dark:bg-slate-800">
              <Icon name={q.icon} className="mb-2 h-5 w-5 text-primary-600 dark:text-primary-300" />
              <span className="block text-[12.5px] font-bold">{q.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div>
        <SectionHeading
          title={t('home.achievements')}
          action={
            <Link to="/achievements" className="text-[12px] font-bold text-primary-700 hover:underline dark:text-primary-300">
              {t('common.viewAll')}
            </Link>
          }
        />
        {recentAchievements.length ? (
          <div className="grid gap-3 sm:grid-cols-3">
            {recentAchievements.map((a) => (
              <Card key={a.id} className="flex items-center gap-3 p-3.5">
                <span className="text-2xl">{a.icon}</span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold">{L(a.title)}</p>
                  <p className="truncate text-[11.5px] cp-muted">{L(a.description)}</p>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-4 text-[13px] cp-muted">{t('home.noAchievements')}</Card>
        )}
      </div>

      <div className="h-2" />
      <p className="pb-2 text-center text-[11px] cp-muted">
        {PROJECTS.length} {t('common.projects')} · {LESSONS.length} {t('common.lessons')} · {PATHS.length} {t('common.paths')}
      </p>
    </div>
  )
}

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { Lang, LearnerState } from './types'
import { ACHIEVEMENTS } from '../data/achievements'
import { PATHS } from '../data/paths'
import { dayKey } from './i18n'
import { toast } from './toast'

const KEY = 'codepath.state.v1'

export const initialState: LearnerState = {
  version: 1,
  onboarded: false,
  lang: 'ar',
  theme: 'light',
  sound: true,
  fontScale: 1,
  reduceMotion: false,
  interests: [],
  startLevel: '',
  goal: '',
  dailyGoal: 15,
  xp: 0,
  completedLessons: {},
  quizResults: {},
  completedProjects: {},
  practiceDone: {},
  saved: [],
  achievements: [],
  activity: {},
  lastLesson: null,
  lastPath: null,
  completedPaths: [],
}

function load(): LearnerState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initialState
    const parsed = JSON.parse(raw) as Partial<LearnerState>
    return { ...initialState, ...parsed }
  } catch {
    return initialState
  }
}

type Api = {
  set: (patch: Partial<LearnerState>) => void
  setLang: (lang: Lang) => void
  completeLesson: (id: string, pathId: string) => void
  setQuizResult: (lessonId: string, score: number, total: number) => void
  completeProject: (id: string) => void
  markPractice: (id: string) => void
  toggleSave: (id: string) => void
  touchLesson: (id: string, pathId: string) => void
  resetProgress: () => void
}

const StoreCtx = createContext<{ s: LearnerState; api: Api } | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<LearnerState>(load)
  const firstRun = useRef(true)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s))
    } catch {
      /* storage may be full or blocked; the app keeps working for this session */
    }
  }, [s])

  // Award any achievements that became true, and announce them.
  const settle = useCallback((next: LearnerState): LearnerState => {
    const earned = new Set(next.achievements)
    const fresh: string[] = []
    for (const a of ACHIEVEMENTS) {
      if (!earned.has(a.id) && a.check(next)) {
        earned.add(a.id)
        fresh.push(a.id)
      }
    }
    if (!fresh.length) return next
    for (const id of fresh) {
      const a = ACHIEVEMENTS.find((x) => x.id === id)!
      setTimeout(() => toast(next.lang === 'ar' ? `🏅 ${a.title.ar}` : `🏅 ${a.title.en}`, 'badge'), 350)
    }
    return { ...next, achievements: Array.from(earned) }
  }, [])

  const set = useCallback(
    (patch: Partial<LearnerState>) => {
      setS((prev) => settle({ ...prev, ...patch }))
    },
    [settle]
  )

  const api = useMemo<Api>(
    () => ({
      set,
      setLang: (lang) => set({ lang }),
      touchLesson: (id, pathId) => set({ lastLesson: id, lastPath: pathId }),
      completeLesson: (id, pathId) => {
        setS((prev) => {
          if (prev.completedLessons[id]) return { ...prev, lastLesson: id, lastPath: pathId }
          const today = dayKey()
          const activity = { ...prev.activity, [today]: (prev.activity[today] ?? 0) + 1 }
          let next: LearnerState = {
            ...prev,
            xp: prev.xp + 20,
            completedLessons: { ...prev.completedLessons, [id]: Date.now() },
            activity,
            lastLesson: id,
            lastPath: pathId,
          }
          toast(prev.lang === 'ar' ? '+٢٠ نقطة خبرة' : '+20 XP', 'xp')
          // path completion bonus
          const path = PATHS.find((p) => p.id === pathId)
          if (path && !prev.completedPaths.includes(pathId)) {
            const ids = path.modules.flatMap((m) => m.lessons)
            if (ids.every((lid) => next.completedLessons[lid])) {
              next = { ...next, xp: next.xp + 100, completedPaths: [...next.completedPaths, pathId] }
              setTimeout(() => toast(prev.lang === 'ar' ? '🏁 مكافأة إتمام مسار: ١٠٠ نقطة' : '🏁 Path completion bonus: 100 XP', 'xp'), 250)
            }
          }
          return settle(next)
        })
      },
      setQuizResult: (lessonId, score, total) => {
        setS((prev) => {
          const existing = prev.quizResults[lessonId]
          const first = !existing
          const next: LearnerState = {
            ...prev,
            xp: first ? prev.xp + 10 : prev.xp,
            quizResults: {
              ...prev.quizResults,
              [lessonId]: { score: Math.max(score, existing?.score ?? 0), total, at: Date.now() },
            },
          }
          if (first) toast(prev.lang === 'ar' ? '+١٠ نقاط لإتمام الاختبار' : '+10 XP for the quiz', 'xp')
          return settle(next)
        })
      },
      completeProject: (id) => {
        setS((prev) => {
          if (prev.completedProjects[id]) return prev
          toast(prev.lang === 'ar' ? '+٥٠ نقطة للمشروع' : '+50 XP for the project', 'xp')
          return settle({ ...prev, xp: prev.xp + 50, completedProjects: { ...prev.completedProjects, [id]: Date.now() } })
        })
      },
      markPractice: (id) => {
        setS((prev) => (prev.practiceDone[id] ? prev : settle({ ...prev, practiceDone: { ...prev.practiceDone, [id]: Date.now() } })))
      },
      toggleSave: (id) => {
        setS((prev) => ({
          ...prev,
          saved: prev.saved.includes(id) ? prev.saved.filter((x) => x !== id) : [...prev.saved, id],
        }))
      },
      resetProgress: () => {
        const keep: LearnerState = { ...initialState, lang: s.lang, theme: s.theme, onboarded: true, dailyGoal: s.dailyGoal }
        setS(keep)
        toast(s.lang === 'ar' ? 'تم مسح التقدم' : 'Progress reset', 'info')
      },
    }),
    [set, settle, s.lang, s.theme, s.dailyGoal]
  )

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    settle(s)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <StoreCtx.Provider value={{ s, api }}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

export function completedInPath(s: LearnerState, pathId: string) {
  const path = PATHS.find((p) => p.id === pathId)
  if (!path) return { done: 0, total: 0, pct: 0 }
  const ids = path.modules.flatMap((m) => m.lessons)
  const done = ids.filter((id) => s.completedLessons[id]).length
  return { done, total: ids.length, pct: ids.length ? Math.round((done / ids.length) * 100) : 0 }
}

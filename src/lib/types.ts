export type Lang = 'ar' | 'en'
export type L10n = { ar: string; en: string }
export type Level = 'beginner' | 'easy' | 'intermediate'

export interface QuizQuestion {
  id: string
  q: L10n
  options: L10n[]
  answer: number[]
  explain: L10n
}

export interface LessonSection {
  heading?: L10n
  body: L10n
}

export interface Lesson {
  id: string
  pathId: string
  moduleId: string
  order: number
  title: L10n
  description: L10n
  level: Level
  minutes: number
  objectives: { ar: string[]; en: string[] }
  sections: LessonSection[]
  steps?: { ar: string[]; en: string[] }
  example?: { ar: string; en: string; code?: string; codeLang?: string }
  practice?: { ar: string; en: string; items?: { ar: string[]; en: string[] } }
  quiz: QuizQuestion[]
  summary: L10n
  sources: { title: string; url: string }[]
  review: 'draft' | 'verified'
}

export interface Module {
  id: string
  title: L10n
  lessons: string[]
}

export interface Path {
  id: string
  title: L10n
  tagline: L10n
  description: L10n
  level: Level
  hours: number
  icon: string
  hue: string
  objectives: { ar: string[]; en: string[] }
  modules: Module[]
}

export type PracticeKind = 'mcq' | 'matching' | 'blank' | 'order' | 'scenario'

export interface PracticeItem {
  id: string
  category: string
  kind: PracticeKind
  title: L10n
  prompt: L10n
  difficulty: Level
  hint?: L10n
  explain: L10n
  options?: L10n[]
  answer?: number[]
  pairs?: { left: L10n; right: L10n }[]
  sentence?: { ar: string; en: string }
  blanks?: { ar: string[]; en: string[] }
  order?: L10n[]
}

export interface Project {
  id: string
  title: L10n
  category: string
  description: L10n
  difficulty: Level
  objectives: { ar: string[]; en: string[] }
  requirements: { ar: string[]; en: string[] }
  steps: { ar: string[]; en: string[] }
  checklist: { ar: string[]; en: string[] }
  extensions: { ar: string[]; en: string[] }
  starter?: string
  lessonIds: string[]
}

export interface Achievement {
  id: string
  title: L10n
  description: L10n
  icon: string
  tier: 'bronze' | 'silver' | 'gold'
}

export interface LearnerState {
  version: number
  onboarded: boolean
  lang: Lang
  theme: 'light' | 'dark'
  sound: boolean
  fontScale: number
  reduceMotion: boolean
  interests: string[]
  startLevel: string
  goal: string
  dailyGoal: number
  xp: number
  completedLessons: Record<string, number>
  quizResults: Record<string, { score: number; total: number; at: number }>
  completedProjects: Record<string, number>
  practiceDone: Record<string, number>
  saved: string[]
  achievements: string[]
  activity: Record<string, number>
  lastLesson: string | null
  lastPath: string | null
  completedPaths: string[]
}

import type { Lesson } from '../../lib/types'
import { computerBasicsA } from './computer-basics-a'
import { computerBasicsB } from './computer-basics-b'
import { windowsLessons } from './windows'
import { webLessons } from './web'
import { pythonLessons } from './python'
import { productivityLessons } from './productivity'
import { csLessons } from './cs'

export const LESSONS: Lesson[] = [
  ...computerBasicsA,
  ...computerBasicsB,
  ...windowsLessons,
  ...webLessons,
  ...pythonLessons,
  ...productivityLessons,
  ...csLessons,
].sort((a, b) => a.order - b.order)

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]))

export function lessonsOfPath(pathId: string) {
  return LESSONS.filter((l) => l.pathId === pathId)
}
export function lessonIndexInPath(id: string) {
  const lesson = LESSON_BY_ID[id]
  if (!lesson) return -1
  return lessonsOfPath(lesson.pathId).findIndex((l) => l.id === id)
}

import React, { useMemo, useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { PRACTICE, PRACTICE_CATEGORIES } from '../data/practice'
import type { PracticeItem } from '../lib/types'
import { Card, Badge, Button, Chip, SectionHeading, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { toast } from '../lib/toast'

function Mcq({ item, done }: { item: PracticeItem; done: boolean }) {
  const { t, L } = useLang()
  const { api } = useStore()
  const [picked, setPicked] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const [hint, setHint] = useState(false)
  const multi = (item.answer?.length ?? 0) > 1
  const correct = picked.slice().sort().join(',') === (item.answer ?? []).slice().sort().join(',')

  return (
    <div>
      <p className="text-[13.5px] leading-relaxed">{L(item.prompt)}</p>
      <div className="mt-3 grid gap-1.5">
        {(item.options ?? []).map((o, i) => {
          const on = picked.includes(i)
          const right = item.answer?.includes(i)
          const show = checked && (right || on)
          return (
            <button
              key={i}
              onClick={() => !checked && setPicked((p) => (multi ? (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]) : [i]))}
              className={cx(
                'flex items-center gap-2.5 rounded-lg border px-3 py-2 text-start text-[12.5px]',
                show && right && 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
                show && !right && on && 'border-rose-300 bg-rose-50 dark:bg-rose-900/20',
                !show && (on ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-line hover:border-primary-300 dark:border-slate-700')
              )}
            >
              <span className={cx('inline-flex h-4 w-4 items-center justify-center border', multi ? 'rounded-[4px]' : 'rounded-full', on ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 dark:border-slate-600')}>
                {on && <Icon name="check" className="h-2.5 w-2.5" />}
              </span>
              <span className="flex-1">{L(o)}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!checked ? (
          <>
            <Button size="sm" onClick={() => { setChecked(true); if (correct) { api.markPractice(item.id); toast(t('common.correct'), 'xp') } }} disabled={!picked.length} icon="check">
              {t('practice.checkAnswers')}
            </Button>
            {item.hint && (
              <Button size="sm" variant="ghost" onClick={() => setHint(true)}>
                {t('common.hint')}
              </Button>
            )}
          </>
        ) : (
          <>
            <Badge tone={correct ? 'success' : 'rose'}>{correct ? t('common.correct') : t('common.incorrect')}</Badge>
            <Button size="sm" variant="outline" icon="refresh" onClick={() => { setPicked([]); setChecked(false) }}>
              {t('common.tryAgain')}
            </Button>
          </>
        )}
        {done && <Badge tone="success">{t('practice.done')}</Badge>}
      </div>
      {hint && item.hint && !checked && <p className="mt-2 rounded-lg bg-amber-50 p-2 text-[12px] text-amber-800 dark:bg-amber-900/20 dark:text-amber-200">💡 {L(item.hint)}</p>}
      {checked && (
        <p className="mt-2 rounded-lg bg-canvas p-2.5 text-[12px] dark:bg-slate-900/50">
          <span className="font-bold">{t('common.explanation')}: </span>
          <span className="cp-muted">{L(item.explain)}</span>
        </p>
      )}
    </div>
  )
}

function Matching({ item }: { item: PracticeItem }) {
  const { t, L } = useLang()
  const { api } = useStore()
  const pairs = item.pairs ?? []
  const [selected, setSelected] = useState<number | null>(null)
  const [matched, setMatched] = useState<Record<number, number>>({})
  const [wrong, setWrong] = useState<number | null>(null)
  const rights = useMemo(() => pairs.map((_, i) => i).sort(() => Math.random() - 0.5), [pairs.length])

  const allDone = Object.keys(matched).length === pairs.length

  return (
    <div>
      <p className="text-[13.5px] leading-relaxed">{L(item.prompt)}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="space-y-1.5">
          {pairs.map((p, i) => (
            <button
              key={i}
              disabled={matched[i] !== undefined}
              onClick={() => setSelected(i)}
              className={cx(
                'w-full rounded-lg border px-2.5 py-2 text-start text-[12px] font-semibold',
                matched[i] !== undefined ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200' : selected === i ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-line hover:border-primary-300 dark:border-slate-700'
              )}
            >
              {L(p.left)}
            </button>
          ))}
        </div>
        <div className="space-y-1.5">
          {rights.map((ri) => {
            const owner = Object.entries(matched).find(([, v]) => v === ri)
            return (
              <button
                key={ri}
                disabled={!!owner}
                onClick={() => {
                  if (selected === null) return
                  if (selected === ri) {
                    const next = { ...matched, [selected]: ri }
                    setMatched(next)
                    setSelected(null)
                    if (Object.keys(next).length === pairs.length) {
                      api.markPractice(item.id)
                      toast(t('practice.correctAll'), 'xp')
                    }
                  } else {
                    setWrong(ri)
                    setTimeout(() => setWrong(null), 700)
                  }
                }}
                className={cx(
                  'w-full rounded-lg border px-2.5 py-2 text-start text-[12px]',
                  owner ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200' : wrong === ri ? 'border-rose-400 bg-rose-50' : 'border-line hover:border-primary-300 dark:border-slate-700'
                )}
              >
                {L(pairs[ri].right)}
              </button>
            )
          })}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Badge tone={allDone ? 'success' : 'neutral'}>
          {Object.keys(matched).length} / {pairs.length} {t('practice.matched')}
        </Badge>
        <Button size="sm" variant="ghost" icon="refresh" onClick={() => { setMatched({}); setSelected(null) }}>
          {t('common.restart')}
        </Button>
      </div>
      {allDone && <p className="mt-2 rounded-lg bg-canvas p-2.5 text-[12px] dark:bg-slate-900/50"><span className="font-bold">{t('common.explanation')}: </span><span className="cp-muted">{L(item.explain)}</span></p>}
    </div>
  )
}

function Blank({ item }: { item: PracticeItem }) {
  const { t, L, lang } = useLang()
  const { api } = useStore()
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState(false)
  const expected = (item.blanks?.[lang] ?? []).map((x) => x.toLowerCase().trim())
  const ok = expected.includes(value.toLowerCase().trim())

  return (
    <div>
      <p className="text-[13.5px] leading-relaxed">{L(item.prompt)}</p>
      <div className="mt-3 flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 rounded-lg border border-line bg-white px-3 py-2 font-mono text-[13px] outline-none focus:border-primary-400 dark:border-slate-700 dark:bg-slate-900"
          placeholder="…"
          dir="ltr"
          aria-label={t('common.yourAnswer')}
        />
        <Button size="sm" onClick={() => { setChecked(true); if (ok) { api.markPractice(item.id); toast(t('common.correct'), 'xp') } }} icon="check">
          {t('practice.checkAnswers')}
        </Button>
      </div>
      {checked && (
        <p className="mt-2 rounded-lg bg-canvas p-2.5 text-[12px] dark:bg-slate-900/50">
          <Badge tone={ok ? 'success' : 'rose'}>{ok ? t('common.correct') : t('common.incorrect')}</Badge>{' '}
          <span className="font-bold">{t('common.solution')}: </span>
          <code className="rounded bg-primary-50 px-1.5 py-0.5 font-mono text-primary-800 dark:bg-primary-900/40 dark:text-primary-100">{expected[0]}</code>
          <br />
          <span className="cp-muted">{L(item.explain)}</span>
        </p>
      )}
    </div>
  )
}

function Ordering({ item }: { item: PracticeItem }) {
  const { t, L } = useLang()
  const { api } = useStore()
  const steps = item.order ?? []
  const [placed, setPlaced] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const remaining = steps.map((_, i) => i).filter((i) => !placed.includes(i))
  const correct = placed.join(',') === steps.map((_, i) => i).join(',')

  return (
    <div>
      <p className="text-[13.5px] leading-relaxed">{L(item.prompt)}</p>
      <p className="mt-1 text-[11.5px] cp-muted">{t('practice.orderHint')}</p>
      <div className="mt-3 space-y-1.5">
        {placed.map((pi, k) => (
          <div key={k} className="flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-2.5 py-2 text-[12.5px] dark:border-primary-800 dark:bg-primary-900/30">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">{k + 1}</span>
            <span className="flex-1">{L(steps[pi])}</span>
            {!checked && (
              <button onClick={() => setPlaced(placed.filter((x) => x !== pi))} aria-label="remove" className="text-slate-400">
                <Icon name="x" className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
        {remaining.map((ri) => (
          <button
            key={ri}
            onClick={() => !checked && setPlaced([...placed, ri])}
            className="w-full rounded-lg border border-line px-2.5 py-2 text-start text-[12.5px] hover:border-primary-300 dark:border-slate-700"
          >
            {L(steps[ri])}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => { setChecked(true); if (correct) { api.markPractice(item.id); toast(t('common.correct'), 'xp') } }} disabled={placed.length !== steps.length} icon="check">
          {t('practice.checkAnswers')}
        </Button>
        <Button size="sm" variant="ghost" icon="refresh" onClick={() => { setPlaced([]); setChecked(false) }}>
          {t('common.restart')}
        </Button>
        {checked && <Badge tone={correct ? 'success' : 'rose'}>{correct ? t('common.correct') : t('common.incorrect')}</Badge>}
      </div>
      {checked && <p className="mt-2 rounded-lg bg-canvas p-2.5 text-[12px] dark:bg-slate-900/50"><span className="font-bold">{t('common.explanation')}: </span><span className="cp-muted">{L(item.explain)}</span></p>}
    </div>
  )
}

export default function Practice() {
  const { t, L } = useLang()
  const { s } = useStore()
  const [category, setCategory] = useState('all')
  const [kind, setKind] = useState('all')
  const [open, setOpen] = useState<string | null>(null)

  const list = PRACTICE.filter((p) => (category === 'all' || p.category === category) && (kind === 'all' || p.kind === kind))
  const doneCount = Object.keys(s.practiceDone).filter((k) => k.startsWith('p-')).length

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('practice.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('practice.sub')}</p>
        <p className="mt-2 text-[12px] font-semibold text-primary-700 dark:text-primary-300">
          {doneCount} / {PRACTICE.length}
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Chip active={category === 'all'} onClick={() => setCategory('all')}>
            {t('common.all')}
          </Chip>
          {PRACTICE_CATEGORIES.map((c) => (
            <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
              {L(c.title)}
            </Chip>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: t('common.all') },
            { id: 'mcq', label: t('practice.mcq') },
            { id: 'matching', label: t('practice.matching') },
            { id: 'blank', label: t('practice.blank') },
            { id: 'order', label: t('practice.order') },
            { id: 'scenario', label: t('practice.scenario') },
          ].map((k) => (
            <Chip key={k.id} active={kind === k.id} onClick={() => setKind(k.id)}>
              {k.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {list.map((item) => {
          const isOpen = open === item.id
          const done = !!s.practiceDone[item.id]
          return (
            <Card key={item.id} className="overflow-hidden p-0">
              <button onClick={() => setOpen(isOpen ? null : item.id)} className="flex w-full items-center gap-3 px-4 py-3 text-start">
                <span className={cx('inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', done ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200' : 'bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-200')}>
                  <Icon name={done ? 'check' : 'practice'} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold">{L(item.title)}</span>
                  <span className="block truncate text-[11.5px] cp-muted">
                    {t('practice.' + item.kind)} · {t('level.' + item.difficulty)}
                  </span>
                </span>
                <Icon name={isOpen ? 'chevronDown' : 'chevron'} className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180" />
              </button>
              {isOpen && (
                <div className="border-t border-line px-4 py-3 dark:border-slate-700">
                  {item.kind === 'matching' ? <Matching item={item} /> : item.kind === 'blank' ? <Blank item={item} /> : item.kind === 'order' ? <Ordering item={item} /> : <Mcq item={item} done={done} />}
                </div>
              )}
            </Card>
          )
        })}
      </div>

      <SectionHeading title={t('nav.playground')} />
      <Card className="flex items-center justify-between gap-3 p-4">
        <p className="text-[13px] cp-muted">{t('play.sub')}</p>
        <Button size="sm" icon="code" onClick={() => (window.location.hash = '#/playground')}>
          {t('play.title')}
        </Button>
      </Card>
    </div>
  )
}

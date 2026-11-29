import React, { useState } from 'react'
import { Button, Card, Chip, ProgressBar } from '../components/ui'
import { Icon } from '../components/Icon'
import { LogoMark } from '../components/Logo'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { navigate } from '../lib/router'
import { PATHS } from '../data/paths'

export default function Onboarding() {
  const { t, L } = useLang()
  const { s, api } = useStore()
  const [step, setStep] = useState(0)
  const [interests, setInterests] = useState<string[]>(s.interests)
  const [level, setLevel] = useState(s.startLevel || 'new')
  const [goal, setGoal] = useState(s.goal || 'confidence')
  const [daily, setDaily] = useState(s.dailyGoal || 15)

  const steps = 4
  const finish = () => {
    api.set({ onboarded: true, interests, startLevel: level, goal, dailyGoal: daily })
    navigate('/home')
  }

  const levelOptions = [
    { id: 'new', label: t('onb.level.new') },
    { id: 'some', label: t('onb.level.some') },
    { id: 'programmer', label: t('onb.level.programmer') },
  ]
  const goalOptions = [
    { id: 'confidence', label: t('onb.goal.confidence') },
    { id: 'job', label: t('onb.goal.job') },
    { id: 'build', label: t('onb.goal.build') },
    { id: 'curious', label: t('onb.goal.curious') },
  ]
  const dailyOptions = [10, 15, 20, 30, 0]

  return (
    <div className="min-h-screen bg-canvas px-4 py-8 dark:bg-slate-900">
      <div className="mx-auto max-w-xl">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LogoMark className="h-9 w-9" />
            <span className="text-[16px] font-extrabold">CodePath</span>
          </div>
          <Button variant="ghost" size="sm" onClick={finish}>
            {t('common.skip')}
          </Button>
        </div>

        <div className="mb-2 flex items-center justify-between text-[11.5px] font-bold cp-muted">
          <span>
            {t('onb.step')} {step + 1} / {steps}
          </span>
          <span>{Math.round(((step + 1) / steps) * 100)}%</span>
        </div>
        <ProgressBar value={((step + 1) / steps) * 100} className="mb-5" />

        <Card className="p-5">
          {step === 0 && (
            <>
              <h1 className="text-[22px] font-extrabold tracking-tight">{t('onb.title')}</h1>
              <p className="mt-1 text-[13px] cp-muted">{t('onb.interestsSub')}</p>
              <h2 className="mt-5 mb-2 text-[14px] font-bold">{t('onb.interests')}</h2>
              <div className="flex flex-wrap gap-2">
                {PATHS.map((p) => {
                  const on = interests.includes(p.id)
                  return (
                    <Chip key={p.id} active={on} icon={p.icon} onClick={() => setInterests((prev) => (on ? prev.filter((x) => x !== p.id) : [...prev, p.id]))}>
                      {L(p.title)}
                    </Chip>
                  )
                })}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h1 className="text-[22px] font-extrabold tracking-tight">{t('onb.level')}</h1>
              <div className="mt-4 grid gap-2">
                {levelOptions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setLevel(o.id)}
                    className={
                      'flex items-center justify-between rounded-xl border px-4 py-3 text-start text-[13.5px] font-semibold transition-colors ' +
                      (level === o.id ? 'border-primary-600 bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-100' : 'border-line hover:border-primary-300 dark:border-slate-700')
                    }
                  >
                    {o.label}
                    {level === o.id && <Icon name="check" className="h-4 w-4 text-primary-600" />}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-[22px] font-extrabold tracking-tight">{t('onb.goal')}</h1>
              <div className="mt-4 grid gap-2">
                {goalOptions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setGoal(o.id)}
                    className={
                      'flex items-center justify-between rounded-xl border px-4 py-3 text-start text-[13.5px] font-semibold transition-colors ' +
                      (goal === o.id ? 'border-primary-600 bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-100' : 'border-line hover:border-primary-300 dark:border-slate-700')
                    }
                  >
                    {o.label}
                    {goal === o.id && <Icon name="check" className="h-4 w-4 text-primary-600" />}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="text-[22px] font-extrabold tracking-tight">{t('onb.daily')}</h1>
              <p className="mt-1 text-[13px] cp-muted">{t('onb.dailySub')}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {dailyOptions.map((d) => (
                  <Chip key={d} active={daily === d} onClick={() => setDaily(d)}>
                    {d === 0 ? t('settings.goalOff') : `${d} ${t('common.minutes')}`}
                  </Chip>
                ))}
              </div>
            </>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={() => (step === 0 ? navigate('/welcome') : setStep(step - 1))} icon="chevron">
              {t('common.back')}
            </Button>
            {step < steps - 1 ? (
              <Button onClick={() => setStep(step + 1)} iconEnd="chevron">
                {t('common.next')}
              </Button>
            ) : (
              <Button onClick={finish} iconEnd="check">
                {t('common.startLearning')}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

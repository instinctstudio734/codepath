import React, { useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { Card, Badge, Button, Chip, Modal, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { toast } from '../lib/toast'

const GOALS = [0, 10, 15, 20, 30, 45]

function Row({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3 last:border-0 dark:border-slate-700">
      <div className="min-w-0">
        <p className="text-[13px] font-bold">{title}</p>
        {sub && <p className="text-[11px] cp-muted">{sub}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cx('relative h-6 w-11 rounded-full transition-colors', on ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600')}
    >
      <span className={cx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all', on ? 'start-[22px]' : 'start-0.5')} />
    </button>
  )
}

export default function Settings() {
  const { t, L, lang } = useLang()
  const { s, api } = useStore()
  const [confirm, setConfirm] = useState(false)
  const [typed, setTyped] = useState('')

  const resetWord = lang === 'ar' ? 'مسح' : 'reset'

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('settings.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('settings.sub')}</p>
      </div>

      <Card className="px-4 py-1">
        <p className="pt-3 text-[11px] font-bold uppercase tracking-wide cp-muted">{t('settings.language')}</p>
        <Row title={t('common.language')} sub={t('settings.sub')}>
          <div className="inline-flex overflow-hidden rounded-lg border border-line text-[12px] font-bold dark:border-slate-600">
            {(['ar', 'en'] as const).map((l) => (
              <button key={l} onClick={() => api.setLang(l)} className={cx('px-3 py-1.5', s.lang === l ? 'bg-primary-600 text-white' : 'bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-300')}>
                {l === 'ar' ? t('common.arabic') : t('common.english')}
              </button>
            ))}
          </div>
        </Row>
      </Card>

      <Card className="px-4 py-1">
        <p className="pt-3 text-[11px] font-bold uppercase tracking-wide cp-muted">{t('settings.appearance')}</p>
        <Row title={t('settings.theme')}>
          <div className="inline-flex gap-1.5">
            <Chip active={s.theme === 'light'} onClick={() => api.set({ theme: 'light' })}>
              ☀️ {t('settings.light')}
            </Chip>
            <Chip active={s.theme === 'dark'} onClick={() => api.set({ theme: 'dark' })}>
              🌙 {t('settings.dark')}
            </Chip>
          </div>
        </Row>
        <Row title={t('settings.fontScale')} sub={`${Math.round(s.fontScale * 100)}%`}>
          <div className="flex gap-1.5">
            {[0.9, 1, 1.1, 1.2].map((v) => (
              <Chip key={v} active={Math.abs(s.fontScale - v) < 0.01} onClick={() => api.set({ fontScale: v })}>
                {Math.round(v * 100)}%
              </Chip>
            ))}
          </div>
        </Row>
        <Row title={t('settings.reduceMotion')}>
          <Switch on={s.reduceMotion} onChange={(v) => api.set({ reduceMotion: v })} label={t('settings.reduceMotion')} />
        </Row>
        <Row title={t('settings.sound')}>
          <Switch on={s.sound} onChange={(v) => api.set({ sound: v })} label={t('settings.sound')} />
        </Row>
      </Card>

      <Card className="px-4 py-1">
        <p className="pt-3 text-[11px] font-bold uppercase tracking-wide cp-muted">{t('settings.learning')}</p>
        <Row title={t('settings.dailyGoal')} sub={s.dailyGoal ? `${s.dailyGoal} ${t('common.minutesLong')}` : t('settings.goalOff')}>
          <div className="flex flex-wrap justify-end gap-1.5">
            {GOALS.map((g) => (
              <Chip key={g} active={s.dailyGoal === g} onClick={() => api.set({ dailyGoal: g })}>
                {g === 0 ? t('settings.goalOff') : `${g} ${t('common.min')}`}
              </Chip>
            ))}
          </div>
        </Row>
      </Card>

      <Card className="px-4 py-1">
        <p className="pt-3 text-[11px] font-bold uppercase tracking-wide cp-muted">{t('settings.data')}</p>
        <Row title={t('settings.data')} sub={t('settings.dataBody')}>
          <Badge tone="success">🔒 {t('common.saved')}</Badge>
        </Row>
        <Row title={t('settings.resetProgress')} sub={t('settings.exportNote')}>
          <Button size="sm" variant="danger" icon="trash" onClick={() => { setTyped(''); setConfirm(true) }}>
            {t('settings.resetProgress')}
          </Button>
        </Row>
      </Card>

      <p className="text-center text-[11px] cp-muted">
        {t('brand.name')} · {t('about.version')} 1.0.0
      </p>

      <Modal open={confirm} onClose={() => setConfirm(false)} title={t('settings.resetConfirmTitle')}>
        <p className="text-[13px] leading-relaxed cp-muted">{t('settings.resetConfirmBody')}</p>
        <label className="mt-3 block text-[11.5px] font-semibold">{t('settings.resetType')}</label>
        <input
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-[13px] outline-none focus:border-primary-400 dark:border-slate-600 dark:bg-slate-900"
          dir="auto"
        />
        <div className="mt-3 flex justify-end gap-2">
          <Button size="sm" variant="ghost" onClick={() => setConfirm(false)}>
            {t('common.cancel')}
          </Button>
          <Button
            size="sm"
            variant="danger"
            disabled={typed.trim() !== resetWord}
            onClick={() => {
              api.resetProgress()
              setConfirm(false)
              toast(t('settings.resetDone'), 'info')
            }}
            icon="trash"
          >
            {t('settings.resetProgress')}
          </Button>
        </div>
      </Modal>
    </div>
  )
}

import React from 'react'
import { useLang } from '../lib/i18n'
import { Card, SectionHeading, Badge } from '../components/ui'
import { Logo, LogoMark } from '../components/Logo'
import { LESSONS } from '../data/lessons'
import { PATHS } from '../data/paths'
import { PROJECTS } from '../data/projects'
import { PRACTICE } from '../data/practice'

export default function About() {
  const { t } = useLang()
  const stats = [
    { v: PATHS.length, k: 'common.paths' },
    { v: LESSONS.length, k: 'common.lessons' },
    { v: PRACTICE.length, k: 'common.practice' },
    { v: PROJECTS.length, k: 'common.projects' },
  ]
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <LogoMark className="h-14 w-14" />
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight">{t('about.title')}</h1>
          <p className="mt-0.5 text-[13px] cp-muted">{t('brand.tagline')}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.k} className="p-3 text-center">
            <p className="text-[22px] font-extrabold text-primary-600 dark:text-primary-300">{s.v}</p>
            <p className="text-[11px] font-semibold cp-muted">{t(s.k)}</p>
          </Card>
        ))}
      </div>

      <div>
        <SectionHeading title={t('about.missionTitle')} />
        <Card className="p-4">
          <p className="text-[13.5px] leading-relaxed">{t('about.mission')}</p>
        </Card>
      </div>

      <div>
        <SectionHeading title={t('about.contentTitle')} />
        <Card className="p-4">
          <p className="text-[13.5px] leading-relaxed">{t('about.content')}</p>
        </Card>
      </div>

      <div>
        <SectionHeading title={t('about.privacyTitle')} />
        <Card className="p-4">
          <p className="text-[13.5px] leading-relaxed">{t('about.privacy')}</p>
        </Card>
      </div>

      <div>
        <SectionHeading title={t('about.techTitle')} />
        <Card className="flex flex-wrap items-center gap-2 p-4">
          <Badge tone="primary">React</Badge>
          <Badge tone="primary">TypeScript</Badge>
          <Badge tone="primary">Tailwind CSS</Badge>
          <Badge tone="primary">PWA</Badge>
          <p className="w-full text-[13px] leading-relaxed cp-muted">{t('about.tech')}</p>
        </Card>
      </div>

      <p className="pb-2 text-center text-[11px] cp-muted">
        {t('brand.name')} · {t('about.version')} 1.0.0
      </p>
    </div>
  )
}

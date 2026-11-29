import React, { useEffect } from 'react'
import { StoreProvider, useStore } from './lib/store'
import { LangProvider, useLang } from './lib/i18n'
import { RouterProvider, useRoute, navigate } from './lib/router'
import Layout from './components/Layout'
import InstallBar from './components/InstallBar'
import { ToastHost } from './components/ui'
import Welcome from './pages/Welcome'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import Explore from './pages/Explore'
import PathDetail from './pages/PathDetail'
import LessonPage from './pages/Lesson'
import Practice from './pages/Practice'
import Playground from './pages/Playground'
import Simulator from './pages/Simulator'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Achievements from './pages/Achievements'
import ProgressPage from './pages/ProgressPage'
import Saved from './pages/Saved'
import Search from './pages/Search'
import Settings from './pages/Settings'
import About from './pages/About'

function Routed() {
  const { page, param } = useRoute()
  const { s } = useStore()
  const { t } = useLang()

  switch (page) {
    case '':
    case 'welcome':
      return <Welcome />
    case 'onboarding':
      return <Onboarding />
    case 'home':
      return <Home />
    case 'explore':
      return <Explore />
    case 'path':
      return <PathDetail id={param} />
    case 'lesson':
      return <LessonPage id={param} />
    case 'practice':
      return <Practice />
    case 'playground':
      return <Playground />
    case 'simulator':
      return <Simulator />
    case 'projects':
      return <Projects />
    case 'project':
      return <ProjectDetail id={param} />
    case 'achievements':
      return <Achievements />
    case 'progress':
      return <ProgressPage />
    case 'saved':
      return <Saved />
    case 'search':
      return <Search />
    case 'settings':
      return <Settings />
    case 'about':
      return <About />
    default:
      return (
        <div className="py-16 text-center">
          <p className="text-[15px] font-bold">{t('common.noResults')}</p>
          <button onClick={() => navigate('/home')} className="mt-3 text-[13px] font-semibold text-primary-600 underline">
            {t('nav.home')}
          </button>
        </div>
      )
  }
}

function Chrome() {
  const { s } = useStore()
  const { page } = useRoute()

  useEffect(() => {
    const root = document.documentElement
    root.lang = s.lang
    root.dir = s.lang === 'ar' ? 'rtl' : 'ltr'
    root.classList.toggle('dark', s.theme === 'dark')
    root.classList.toggle('reduce-motion', s.reduceMotion)
    root.style.setProperty('--cp-font-scale', String(s.fontScale))
  }, [s.lang, s.theme, s.reduceMotion, s.fontScale])

  const bare = page === '' || page === 'welcome' || page === 'onboarding'

  if (bare) {
    return (
      <>
        <Routed />
        <ToastHost />
      </>
    )
  }
  return (
    <>
      <Layout>
        <Routed />
      </Layout>
      <InstallBar />
      <ToastHost />
    </>
  )
}

function LangGate() {
  const { s } = useStore()
  return (
    <LangProvider lang={s.lang}>
      <Chrome />
    </LangProvider>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <RouterProvider>
        <LangGate />
      </RouterProvider>
    </StoreProvider>
  )
}

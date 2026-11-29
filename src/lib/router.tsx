import React, { createContext, useContext, useEffect, useState } from 'react'

function readPath(): string {
  const raw = window.location.hash.replace(/^#/, '')
  return raw.length ? raw : '/'
}

export function navigate(to: string, opts?: { replace?: boolean }) {
  if (opts?.replace) {
    window.location.replace('#' + to)
  } else if (window.location.hash.replace(/^#/, '') !== to) {
    window.location.hash = to
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

const RouteCtx = createContext<string>('/')

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState(readPath)
  useEffect(() => {
    const onHash = () => {
      setPath(readPath())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return <RouteCtx.Provider value={path}>{children}</RouteCtx.Provider>
}

export function useRoute() {
  const path = useContext(RouteCtx)
  const clean = path.split('?')[0]
  const parts = clean.split('/').filter(Boolean)
  return { path: clean, parts, page: parts[0] ?? '', param: parts[1] ?? '', query: new URLSearchParams(path.split('?')[1] ?? '') }
}

export function Link({
  to,
  className,
  children,
  onClick,
  ariaLabel,
}: {
  to: string
  className?: string
  children: React.ReactNode
  onClick?: () => void
  ariaLabel?: string
}) {
  return (
    <a
      href={'#' + to}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
        navigate(to)
      }}
    >
      {children}
    </a>
  )
}

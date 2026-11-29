import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Progressive Web App: register the service worker so the app installs and works offline.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/codepath/sw.js', { scope: '/codepath/' }).catch(() => {
      /* offline support unavailable, app still works online */
    })
  })
}

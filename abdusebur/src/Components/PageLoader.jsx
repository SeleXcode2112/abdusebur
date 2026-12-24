import { useEffect, useState } from 'react'
import loaderSvg from '../assets/abdusebur-loader.svg'

const MIN_DURATION_MS = 1450 // Matches one full 1.45s cycle of abdusebur-loader.svg
const FADE_DURATION_MS = 420

function getInitialPhase() {
  if (typeof window === 'undefined') return 'done'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'done'
    : 'visible'
}

export function PageLoader({ onDone }) {
  const [phase, setPhase] = useState(getInitialPhase) // visible | fading | done

  useEffect(() => {
    if (phase !== 'visible') return

    let minElapsed = false
    let pageLoaded = document.readyState === 'complete'

    const startFade = () => {
      if (minElapsed && pageLoaded) {
        setPhase('fading')
      }
    }

    const handleLoad = () => {
      pageLoaded = true
      startFade()
    }

    const minTimer = window.setTimeout(() => {
      minElapsed = true
      startFade()
    }, MIN_DURATION_MS)

    if (!pageLoaded) {
      window.addEventListener('load', handleLoad, { once: true })
    }

    return () => {
      window.clearTimeout(minTimer)
      window.removeEventListener('load', handleLoad)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'fading') return

    const doneTimer = window.setTimeout(() => {
      setPhase('done')
      onDone?.()
    }, FADE_DURATION_MS)

    return () => window.clearTimeout(doneTimer)
  }, [phase, onDone])

  if (phase === 'done') return null

  return (
    <div
      className={`page-loader ${phase === 'fading' ? 'is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Abdusebur portfolio"
    >
      <div className="page-loader-card">
        <img
          src={loaderSvg}
          alt="Abdusebur loading"
          className="page-loader-img"
          width="96"
          height="96"
        />
      </div>
      <div className="page-loader-brand">
        <span>A</span>bdusebur
      </div>
      <p className="page-loader-motto">Build. Innovate. Inspire.</p>
    </div>
  )
}

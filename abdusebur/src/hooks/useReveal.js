import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight IntersectionObserver hook for subtle editorial scroll reveals.
 * Respects prefers-reduced-motion automatically.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? '0px 0px -48px 0px',
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible, options.threshold, options.rootMargin])

  return [ref, visible]
}
